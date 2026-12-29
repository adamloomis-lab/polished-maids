// Turns the rendered dog frames into web files. Run after:
//   ONLY=dog-1,...,dog-19 node scripts/kitchen.mjs 420 1.3 assets
// One sheet holding only the part of the picture that moves. Frame 0 is the picture itself, assets/prop-dog.png.
import sharp from "sharp";
import { writeFileSync } from "node:fs";
const N = 19, COLS = 5, raw = f => sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const rest = "assets/prop-dog.png", all = (await sharp(rest).trim({ threshold: 2 }).toBuffer({ resolveWithObject: true })).info;
const left = -all.trimOffsetLeft, top = -all.trimOffsetTop, k = 800 / all.height, W = Math.round(all.width * k), H = 800;
const still = (await raw(rest)), w = still.info.width, frames = await Promise.all(Array.from({ length: N }, (_, i) => raw(`assets/dog-${i + 1}.png`)));
let [a, b, c, d] = [w, w, 0, 0];
for (const f of frames) for (let i = 0; i < f.data.length; i += 4) if ([0, 1, 2, 3].some(n => Math.abs(f.data[i + n] - still.data[i + n]) > 40) && (f.data[i + 3] > 40 || still.data[i + 3] > 40)) { const p = i / 4, x = p % w, y = Math.floor(p / w); a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x + 1); d = Math.max(d, y + 1); }
if (a < left || b < top || c > left + all.width) throw new Error("He jumps out of his own picture.");
// Whole pixels in the finished size, so the moving part lines up with the still one. `pad` is room under his paws for the dip.
const under = Math.max(0, d - top - all.height) + 2, pad = Math.round(under * k);
const x = Math.floor((a - left) * k) - 2, y = Math.floor((b - top) * k) - 2, SOFT = 90, cw = Math.min(W, Math.ceil((c - left) * k) + 2 + SOFT) - x, ch = H + pad - y;
const part = f => sharp(f).ensureAlpha().extract({ left, top, width: all.width, height: all.height + under }).resize(W, H + pad, { fit: "fill" }).png().toBuffer().then(f => sharp(f).extract({ left: x, top: y, width: cw, height: ch }).raw().toBuffer());
// His shadow moves on the big star. Its right edge melts into the still picture, so no line shows.
const calm = await part(rest), cells = await Promise.all(frames.map(async (_, i) => {
  const f = await part(`assets/dog-${i + 1}.png`);
  for (let p = 0; p < f.length; p++) { const m = Math.min(1, (cw - 1 - (Math.floor(p / 4) % cw)) / SOFT); if (m < 1) f[p] = Math.round(calm[p] + (f[p] - calm[p]) * m * m * (3 - 2 * m)); }
  return sharp(f, { raw: { width: cw, height: ch, channels: 4 } }).png().toBuffer();
}));
const sheet = await sharp({ create: { width: cw * COLS, height: ch * Math.ceil(N / COLS), channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(cells.map((input, i) => ({ input, left: (i % COLS) * cw, top: Math.floor(i / COLS) * ch }))).png().toBuffer();
await sharp(sheet).webp({ quality: 76, alphaQuality: 88, effort: 6 }).toFile("client/public/img/dog-bark.webp");
await sharp(sheet).avif({ quality: 46, effort: 6 }).toFile("client/public/img/dog-bark.avif");
writeFileSync("client/src/data/dog.json", JSON.stringify({ size: [W, H], part: [x, y, cw, ch], cols: COLS, pad }) + "\n");
console.log({ W, H, x, y, cw, ch, pad });
