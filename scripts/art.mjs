// Makes the picture files: the hero kitchen sizes, Jess's photo sizes, icons and the share image.
// Run by hand with `npm run art` after changing the art. The results are committed.
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUB = join(ROOT, "client/public");
const srv = createServer((q, s) => {
  try {
    const f = readFileSync(join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname)));
    s.setHeader("Content-Type", /svg$/.test(q.url) ? "image/svg+xml" : /html$/.test(q.url) ? "text/html" : "application/octet-stream");
    s.end(f);
  } catch { s.writeHead(404).end(); }
}).listen(0, "127.0.0.1");
await new Promise(r => srv.once("listening", r));
const base = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch();
const shot = async (path, width, height, scale, transparent) => {
  const p = await b.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  await p.goto(base + path, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ omitBackground: transparent });
  await p.close();
  return png;
};

// The kitchen comes from `node scripts/kitchen.mjs`, which saves its two renders in assets/.
await Promise.all(["clean", "dirty"].flatMap(state => [480, 960].flatMap(w => {
  const img = () => sharp(join(ROOT, `assets/kitchen-${state}.png`)).resize(w);
  return [
    img().avif({ quality: w > 480 ? 50 : 54, effort: 6 }).toFile(join(PUB, `img/kitchen-${state}-${w}.avif`)),
    img().webp({ quality: 74, effort: 6 }).toFile(join(PUB, `img/kitchen-${state}-${w}.webp`)),
  ];
})));

// The props sit on coloured pages, so they keep their clear background and lose the empty margin.
const PROPS = ["vacuum", "spray", "boxes", "towels", "paint", "desk", "oven", "houses", "dog", "bucket"];
const shapes = {};
await Promise.all(PROPS.map(async name => {
  const cut = await sharp(join(ROOT, `assets/prop-${name}.png`)).trim({ threshold: 2 }).png().toBuffer();
  const { width, height } = await sharp(cut).metadata();
  shapes[name] = [Math.round((width / height) * 800), 800];
  for (const h of [400, 800]) {
    const img = () => sharp(cut).resize({ height: h });
    await img().avif({ quality: 56, effort: 6 }).toFile(join(PUB, `img/${name}-${h}.avif`));
    await img().webp({ quality: 78, alphaQuality: 90, effort: 6 }).toFile(join(PUB, `img/${name}-${h}.webp`));
  }
}));
await sharp(join(ROOT, "assets/prop-wiper.png")).trim({ threshold: 2 }).resize({ width: 440 }).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toFile(join(PUB, "img/wiper.webp"));
writeFileSync(join(ROOT, "client/src/data/props.json"), JSON.stringify(shapes, Object.keys(shapes).sort()) + "\n");

// The original is 612 wide. Never blown up.
const jess = () => sharp(join(ROOT, "assets/jess.jpg")).extract({ left: 0, top: 0, width: 612, height: 930 });
for (const w of [400, 612]) {
  await jess().resize(w).avif({ quality: 56 }).toFile(join(PUB, `img/jess-${w}.avif`));
  await jess().resize(w).webp({ quality: 78 }).toFile(join(PUB, `img/jess-${w}.webp`));
}
if (process.argv.includes("--share")) {
  await sharp(await shot("/scripts/og.html", 1200, 630, 1, false)).jpeg({ quality: 86, mozjpeg: true }).toFile(join(PUB, "og.jpg"));
  const icon = readFileSync(join(PUB, "favicon.svg"));
  await sharp(icon, { density: 300 }).resize(180).flatten({ background: "#1F3654" }).png().toFile(join(PUB, "apple-touch-icon.png"));
  await sharp(icon, { density: 300 }).resize(48).png().toFile(join(PUB, "favicon-48.png"));
}
await b.close();
srv.close();
