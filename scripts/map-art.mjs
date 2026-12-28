// Turns the rendered town map into web files. Run after:
//   node scripts/geo.mjs
//   ONLY=map-clean,map-dirty node scripts/kitchen.mjs 420 1.6 assets      (add car-0 to car-15 at 240 1.4 for the vacuum)
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
const A = n => `assets/${n}`, P = n => `client/public/img/${n}`;
const out = async (img, name, q) => { await img().avif({ quality: q, effort: 6 }).toFile(P(`${name}.avif`)); await img().webp({ quality: q + 20, alphaQuality: 88, effort: 6 }).toFile(P(`${name}.webp`)); };
await Promise.all([...[832, 1664].map(w => out(() => sharp(A("map-clean.png")).resize({ width: w }), `map-clean-${w}`, 54)), out(() => sharp(A("map-dirty.png")).resize({ width: 1200 }), "map-dirty", 46)]);

// Sixteen ways the vacuum can face, on one strip, all cut to the same box.
const cars = Array.from({ length: 16 }, (_, i) => A(`car-${i}.png`)), { width: W } = await sharp(cars[0]).metadata();
let [x0, y0, x1, y1] = [W, W, 0, 0];
for (const f of cars) { const { info } = await sharp(f).trim({ threshold: 2 }).toBuffer({ resolveWithObject: true }); x0 = Math.min(x0, -info.trimOffsetLeft); y0 = Math.min(y0, -info.trimOffsetTop); x1 = Math.max(x1, -info.trimOffsetLeft + info.width); y1 = Math.max(y1, -info.trimOffsetTop + info.height); }
const w = x1 - x0, h = y1 - y0, cut = await Promise.all(cars.map(f => sharp(f).extract({ left: x0, top: y0, width: w, height: h }).png().toBuffer()));
await sharp({ create: { width: w * 16, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(cut.map((input, i) => ({ input, left: i * w, top: 0 }))).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toFile(P("map-car.webp"));

const m = JSON.parse(readFileSync(A("map-flat.json"), "utf8")), r = Math.round;
const shape = pts => { let [x, y] = pts[0].map(r), d = `M${x} ${y}l`; const s = []; for (const p of pts.slice(1)) { const [a, b] = p.map(r); if (a === x && b === y) continue; s.push(`${a - x} ${b - y}`); [x, y] = [a, b]; } return d + s.join(" ").replaceAll(" -", "-") + "z"; };
// The wheel spot inside the strip's box: the middle of the frame, a little above its bottom.
const car = { w, h, x: +((W / 2 - x0) / w).toFixed(3), y: +((W * 0.6 - y0) / h).toFixed(3) };
const same = legs => legs.map(l => l.map(p => p.map(r)).filter((p, i, a) => !i || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]));
writeFileSync("client/src/data/map.json", JSON.stringify({ W: m.W, H: m.H, car, towns: Object.fromEntries(Object.entries(m.towns).map(([s, t]) => [s, { p: t.p.map(r), d: t.tiles.map(shape).join("") }])) }) + "\n");
writeFileSync("client/src/data/roads.json", JSON.stringify({ W: m.W, H: m.H, legs: same(m.legs), ways: Object.fromEntries(Object.entries(m.towns).map(([s, t]) => [s, t.way])) }) + "\n");
console.log(car, `${(readFileSync("client/src/data/map.json").length / 1024).toFixed(1)} KB data`);
