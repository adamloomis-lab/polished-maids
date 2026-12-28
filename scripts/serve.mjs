// Serves dist the way Netlify does (folders to index.html, real 404s) for local checks.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync } from "node:zlib";

const DIST = join(fileURLToPath(new URL("..", import.meta.url)), "dist");
const port = Number(process.env.PORT || 4420);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};
const cache = new Map();

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  // Netlify runs this one for real. Locally the page keeps the numbers built into it.
  if (path === "/api/google-reviews")
    return res.writeHead(200, { "Content-Type": "application/json" }).end('{"source":"static-fallback"}');
  let file = normalize(join(DIST, path));
  if (!file.startsWith(DIST)) return res.writeHead(400).end();
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/"))
      return res.writeHead(301, { Location: `${path}/` }).end();
    file = join(file, "index.html");
  }
  const found = existsSync(file);
  if (!found) file = join(DIST, "404.html");
  const type = TYPES[extname(file)] ?? "application/octet-stream";
  const body = readFileSync(file);
  const text = /text|json|svg|xml|javascript/.test(type);
  const headers = { "Content-Type": type, "Cache-Control": "no-cache" };
  if (text && /br/.test(req.headers["accept-encoding"] ?? "")) {
    const key = file + statSync(file).mtimeMs;
    if (!cache.has(key)) cache.set(key, brotliCompressSync(body));
    return res
      .writeHead(found ? 200 : 404, { ...headers, "Content-Encoding": "br" })
      .end(cache.get(key));
  }
  res.writeHead(found ? 200 : 404, headers).end(body);
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
