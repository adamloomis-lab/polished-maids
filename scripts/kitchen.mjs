// Renders the hero kitchen twice from one model, and the props: node scripts/kitchen.mjs [samples] [scale] [outdir]
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const [samples = "900", scale = "1.3", out = join(ROOT, "assets")] = process.argv.slice(2);
const TYPES = { ".js": "text/javascript", ".html": "text/html" };
const srv = createServer((q, s) => {
  try {
    const p = new URL(q.url, "http://x").pathname;
    const f = readFileSync(join(ROOT, p));
    s.setHeader("Content-Type", TYPES[extname(p)] ?? "application/octet-stream");
    s.end(f);
  } catch { s.writeHead(404).end(); }
}).listen(0, "127.0.0.1");
await new Promise(r => srv.once("listening", r));
const b = await chromium.launch({ channel: "chromium", args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
const PROPS = ["vacuum", "spray", "boxes", "towels", "paint", "desk", "oven", "houses", "dog", "bucket", "wiper"];
// `ONLY=dog,oven node scripts/kitchen.mjs` renders just those.
for (const state of process.env.ONLY?.split(",") ?? ["dirty", "clean", ...PROPS]) {
  const p = await b.newPage({ viewport: { width: 1000, height: 1300 } });
  p.on("console", m => ["error", "warning"].includes(m.type()) && console.log(state, m.text().slice(0, 400)));
  p.on("pageerror", e => console.log(state, String(e)));
  const t = Date.now();
  await p.goto(`http://127.0.0.1:${srv.address().port}/scripts/kitchen/index.html?${PROPS.includes(state) ? `prop=${state}` : state}&s=${samples}&k=${scale}`);
  await p.waitForFunction(() => window.done, null, { timeout: 100000 }).catch(async () => console.log("stopped at", await p.evaluate(() => window.progress)));
  const data = await p.evaluate(() => document.querySelector("canvas").toDataURL("image/png"));
  writeFileSync(join(out, PROPS.includes(state) ? `prop-${state}.png` : `kitchen-${state}.png`), Buffer.from(data.split(",")[1], "base64"));
  console.log(state, `${((Date.now() - t) / 1000).toFixed(1)}s`);
  await p.close();
}
await b.close();
srv.close();
