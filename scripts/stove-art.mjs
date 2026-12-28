// Turns the rendered stove poses into web files. Run after:
//   ONLY=stove-0,...,stove-11 node scripts/kitchen.mjs 300 1.6 assets
// One picture of the stove shut, plus a sheet holding only the part that changes as the door comes down.
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
const N = 12, P = n => `client/public/img/${n}`, poses = await Promise.all(Array.from({ length: N }, (_, i) => sharp(`assets/stove-${i}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })));
const { width: W, height: H } = poses[0].info;
const box = test => { let [a, b, c, d] = [W, H, 0, 0]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (test((y * W + x) * 4)) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x + 1); d = Math.max(d, y + 1); } return { left: a, top: b, width: c - a, height: d - b }; };
const all = box(i => poses.some(p => p.data[i + 3] > 6)), a = poses[0].data;
const part = box(i => poses.some(p => Math.abs(p.data[i + 3] - a[i + 3]) > 24 || Math.abs(p.data[i] - a[i]) + Math.abs(p.data[i + 1] - a[i + 1]) + Math.abs(p.data[i + 2] - a[i + 2]) > 60));
for (const h of [480, all.height]) { const img = () => sharp("assets/stove-0.png").extract(all).resize({ height: h }), n = h === 480 ? "stove-480" : "stove-960"; await img().avif({ quality: 56, effort: 6 }).toFile(P(`${n}.avif`)); await img().webp({ quality: 78, alphaQuality: 90, effort: 6 }).toFile(P(`${n}.webp`)); }
const w = Math.round(part.width * 0.8), h = Math.round(part.height * 0.8), cells = await Promise.all(Array.from({ length: N - 1 }, (_, i) => sharp(`assets/stove-${i + 1}.png`).extract(part).resize(w, h).png().toBuffer()));
const sheet = await sharp({ create: { width: w * 4, height: h * 3, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(cells.map((input, i) => ({ input, left: (i % 4) * w, top: Math.floor(i / 4) * h }))).png().toBuffer();
await sharp(sheet).webp({ quality: 76, alphaQuality: 88, effort: 6 }).toFile(P("stove-door.webp")); await sharp(sheet).avif({ quality: 52, effort: 6 }).toFile(P("stove-door.avif"));
const pc = (n, of) => +((n / of) * 100).toFixed(2), k = W / 900, { mouth } = JSON.parse(readFileSync("assets/stove.json", "utf8"));
writeFileSync("client/src/data/stove.json", JSON.stringify({ size: [Math.round((all.width * 960) / all.height), 960], cell: [w, h], door: [pc(part.left - all.left, all.width), pc(part.top - all.top, all.height), pc(part.width, all.width), pc(part.height, all.height)], mouth: mouth.map(([x, y]) => [pc(x * k - all.left, all.width), pc(y * k - all.top, all.height)]) }) + "\n");
