// Renders the hero rooms (messy, clean, and both without the dog), the running dog and the props: node scripts/kitchen.mjs [samples] [scale] [outdir]
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";
import { cut } from "./kitchen/gone.mjs";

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
const jobs = {};
for (const room of ["kitchen", "living", "bathroom"]) for (const state of ["dirty", "clean"]) for (const gone of ["", "-nodog"]) jobs[`${room}-${state}${gone}`] = `room=${room}&${state}${gone && "&nodog"}`;
for (let i = 0; i < 8; i++) jobs[`run-${i}`] = `run=${i / 8}`;
jobs["map-dirty"] = "map&dirty";
jobs["map-clean"] = "map";
for (let i = 0; i < 12; i++) jobs[`stove-${i}`] = `prop=stove&open=${i / 11}`;
for (let i = 0; i < 20; i++) jobs[`dog-${i}`] = `prop=dog&frame=${i}`;
for (let i = 0; i < 16; i++) jobs[`car-${i}`] = `car=${i / 16}`;
for (const p of PROPS) jobs[`prop-${p}`] = `prop=${p}`;
// `ONLY=prop-dog,living-dirty node scripts/kitchen.mjs` renders just those.
for (const state of process.env.ONLY?.split(",") ?? Object.keys(jobs)) {
  const p = await b.newPage({ viewport: { width: 1200, height: 1300 } });
  p.on("console", m => ["error", "warning"].includes(m.type()) && console.log(state, m.text().slice(0, 400)));
  p.on("pageerror", e => console.log(state, String(e)));
  const t = Date.now();
  await p.goto(`http://127.0.0.1:${srv.address().port}/scripts/kitchen/index.html?${jobs[state]}&s=${samples}&k=${scale}`);
  await p.waitForFunction(() => window.done, null, { timeout: 100000 }).catch(async () => console.log("stopped at", await p.evaluate(() => window.progress)));
  const data = await p.evaluate(() => document.querySelector("canvas").toDataURL("image/png"));
  let png = Buffer.from(data.split(",")[1], "base64");
  // Without the dog, only the patch he sat in is needed.
  if (state.endsWith("-nodog")) { const { width, height } = await sharp(png).metadata(); png = await sharp(png).extract(cut(width, height)).png().toBuffer(); }
  writeFileSync(join(out, `${state}.png`), png);
  const meta = await p.evaluate(() => window.meta);
  if (meta) writeFileSync(join(out, state.startsWith("stove") ? "stove.json" : "map-flat.json"), JSON.stringify(meta));
  console.log(state, `${((Date.now() - t) / 1000).toFixed(1)}s`);
  await p.close();
}
await b.close();
srv.close();
