// Real shapes for the town map, from public-domain Census TIGER data. Run by hand when a town is added:
//   node scripts/geo.mjs      writes assets/map.json (then see scripts/map.mjs)
// Units are miles from the middle of Seville: x goes east, y goes south.
import { readFileSync, writeFileSync } from "node:fs";
const API = "https://tigerweb.geo.census.gov/arcgis/rest/services/";
const src = readFileSync("client/src/data/towns.ts", "utf8");
const towns = [...src.matchAll(/slug: "([a-z-]+)", name: "([^"]+)", lat: ([\d.-]+), lng: ([\d.-]+)/g)].map(m => ({ slug: m[1], name: m[2], lat: +m[3], lng: +m[4] }));
const [home] = towns, xy = ([lng, lat]) => [(lng - home.lng) * 52.05, -(lat - home.lat) * 69.1];
const box = [-82.2, 40.86, -81.36, 41.64].join(",");
async function get(layer, where = "1=1", fields = "NAME") {
  const out = [];
  for (let off = 0; ;) {
    const q = new URLSearchParams({ where, geometry: box, geometryType: "esriGeometryEnvelope", inSR: 4326, outSR: 4326, spatialRel: "esriSpatialRelIntersects", outFields: fields, returnGeometry: "true", geometryPrecision: 6, resultOffset: off, resultRecordCount: 1000, f: "json" });
    const d = await (await fetch(`${API}${layer}/query?${q}`)).json();
    if (d.error) throw new Error(layer + JSON.stringify(d.error));
    out.push(...d.features); off += d.features.length;
    if (!d.exceededTransferLimit || !d.features.length) return out;
  }
}
const G = "Generalized_ACS2023/", names = towns.map(t => `BASENAME='${t.name}'`).join(" OR ");
const [counties, cities, townships, primary, secondary] = await Promise.all([
  get(`${G}State_County/MapServer/11`, "STATE='39' AND BASENAME IN ('Medina','Summit','Cuyahoga')", "BASENAME"),
  get(`${G}Places_CouSub_ConCity_SubMCD/MapServer/10`, `STATE='39' AND (${names})`, "BASENAME"),
  get(`${G}Places_CouSub_ConCity_SubMCD/MapServer/7`, "STATE='39' AND COUNTY='153' AND BASENAME IN ('Bath','Copley')", "BASENAME"),
  get("TIGERweb/Transportation/MapServer/2"), get("TIGERweb/Transportation/MapServer/5"),
]);

const seg = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
function thin(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const todo = [[0, pts.length - 1]];
  while (todo.length) { const [a, b] = todo.pop(); let far = 0, at = 0; for (let i = a + 1; i < b; i++) { const d = seg(pts[i], pts[a], pts[b]); if (d > far) [far, at] = [d, i]; } if (far > tol) { keep[at] = 1; todo.push([a, at], [at, b]); } }
  return pts.filter((_, i) => keep[i]);
}
const size = r => Math.abs(r.reduce((s, [x, y], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * y; }, 0) / 2);
const inside = ([x, y], r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const rings = (f, tol, min) => f.geometry.rings.map(g => g.slice(0, -1).map(xy)).filter(g => size(g) > min).map(g => { const k = g.length >> 1; return [...thin(g.slice(0, k + 1), tol).slice(0, -1), ...thin([...g.slice(k), g[0]], tol).slice(0, -1)]; });
const land = counties.map(f => ({ name: f.attributes.BASENAME, rings: rings(f, 0.06, 1) }));
const on = p => land.some(c => c.rings.some(r => inside(p, r)));
const round = p => p.map(n => +n.toFixed(3));

// City limits run down single streets. Shaving off anything thinner than a few blocks leaves the shape you'd recognize.
const edge = (p, r) => Math.min(...r.map((q, i) => seg(p, q, r[(i + 1) % r.length])));
const deep = (p, r) => (inside(p, r) ? 1 : -1) * edge(p, r);
function contour(f, [x0, y0, x1, y1], s = 0.13) {
  const nx = Math.ceil((x1 - x0) / s) + 1, ny = Math.ceil((y1 - y0) / s) + 1, v = Array.from({ length: nx * ny }, (_, i) => f([x0 + (i % nx) * s, y0 + Math.floor(i / nx) * s]) || 1e-9);
  const next = new Map(), pt = new Map();
  const cut = (i, j, a, b) => { const A = j * nx + i + a[0] + a[1] * nx, B = j * nx + i + b[0] + b[1] * nx, k = A < B ? `${A},${B}` : `${B},${A}`, t = v[A] / (v[A] - v[B]); pt.set(k, [x0 + (i + a[0] + (b[0] - a[0]) * t) * s, y0 + (j + a[1] + (b[1] - a[1]) * t) * s]); return k; };
  const C = [[0, 0], [1, 0], [1, 1], [0, 1]];
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const on = C.map(([a, b]) => v[(j + b) * nx + i + a] > 0), ins = [], outs = []; for (let e = 0; e < 4; e++) { const f = (e + 1) % 4; if (on[e] !== on[f]) (on[e] ? outs : ins).push(cut(i, j, C[e], C[f])); } outs.forEach((o, n) => next.set(o, ins[n])); }
  const out = []; while (next.size) { const ring = []; let k = next.keys().next().value; while (next.has(k)) { ring.push(pt.get(k)); const n = next.get(k); next.delete(k); k = n; } if (ring.length > 8) out.push(ring); }
  return out;
}
function soft(ring, r) {
  const xs = ring.map(p => p[0]), ys = ring.map(p => p[1]), b = [Math.min(...xs) - 0.5, Math.min(...ys) - 0.5, Math.max(...xs) + 0.5, Math.max(...ys) + 0.5];
  const core = contour(p => deep(p, ring) - r, b).filter(c => size(c) > 0.12);
  return core.length ? contour(p => Math.max(...core.map(c => deep(p, c))) + r * 0.96, b).filter(c => size(c) > 1.2).map(c => { const k = c.length >> 1; return [...thin(c.slice(0, k + 1), 0.025).slice(0, -1), ...thin([...c.slice(k), c[0]], 0.025).slice(0, -1)]; }) : [ring];
}

/* Roads: pieces joined end to end, kept where there is land */
const joined = feats => {
  const chains = feats.flatMap(f => f.geometry.paths).map(p => p.map(xy)), key = p => `${p[0].toFixed(3)},${p[1].toFixed(3)}`;
  for (let again = true; again;) { again = false; const start = new Map(chains.map((c, i) => [key(c[0]), i])); for (let i = 0; i < chains.length; i++) { const c = chains[i], j = start.get(key(c.at(-1))); if (j !== undefined && j !== i) { chains[i] = c.concat(chains[j].slice(1)); chains.splice(j, 1); again = true; break; } } }
  return chains.flatMap(c => { const out = [[]]; for (const p of c) { if (on(p)) out.at(-1).push(p); else if (out.at(-1).length) out.push([]); } return out.filter(o => o.length > 1); });
};
const us = secondary.filter(f => /^US/.test(f.attributes.NAME)), state = secondary.filter(f => !/^US/.test(f.attributes.NAME));
const length = c => c.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1]) : 0), 0);
const roads = { big: joined(primary), mid: joined(us), small: joined(state) };
for (const k in roads) roads[k] = roads[k].filter(c => length(c) > 0.7).map(c => thin(c, 0.05).map(round));

/* The way to each town along those roads */
const id = new Map(), at = [], near = [], grid = new Map(), cell = (x, y) => `${Math.floor(x / 0.08)},${Math.floor(y / 0.08)}`;
const node = p => { const k = `${p[0].toFixed(3)},${p[1].toFixed(3)}`; if (!id.has(k)) { id.set(k, at.length); at.push(p); near.push([]); const c = cell(...p); grid.set(c, [...(grid.get(c) ?? []), at.length - 1]); } return id.get(k); };
const link = (a, b, w) => { near[a].push([b, w]); near[b].push([a, w]); };
for (const [feats, cost] of [[primary, 0.7], [us, 0.85], [state, 1]]) for (const f of feats) for (const p of f.geometry.paths) for (let i = 1; i < p.length; i++) { const A = xy(p[i - 1]), B = xy(p[i]); if (!on(A) || !on(B)) continue; const a = node(A), b = node(B); if (a !== b) link(a, b, Math.hypot(A[0] - B[0], A[1] - B[1]) * cost); }
at.forEach(([x, y], a) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const b of grid.get(cell(x + i * 0.08, y + j * 0.08)) ?? []) if (b > a) { const d = Math.hypot(at[b][0] - x, at[b][1] - y); if (d < 0.08) link(a, b, d * 2 + 0.05); } });
const from = at.length, doors = (p, n) => at.slice(0, from).map((q, i) => [Math.hypot(q[0] - p[0], q[1] - p[1]), i]).sort((a, b) => a[0] - b[0]).slice(0, n);
at.push([0, 0]); near.push(doors([0, 0], 40).map(([d, i]) => [i, d * 2.2]));
const cost = new Float64Array(at.length).fill(Infinity), back = new Int32Array(at.length).fill(-1), done = new Uint8Array(at.length), heap = [[0, from]];
cost[from] = 0;
while (heap.length) { let m = 0; for (let i = 1; i < heap.length; i++) if (heap[i][0] < heap[m][0]) m = i; const [c, a] = heap[m]; heap[m] = heap.at(-1); heap.pop(); if (done[a]) continue; done[a] = 1; for (const [b, w] of near[a]) if (c + w < cost[b]) { cost[b] = c + w; back[b] = a; heap.push([c + w, b]); } }
const spots = {};
for (const t of towns) {
  const p = xy([t.lng, t.lat]), f = [...cities, ...townships].filter(f => f.attributes.BASENAME === t.name);
  const best = f.find(f => f.geometry.rings.some(r => inside(p, r.map(xy)))) ?? f[0];
  const [, end] = doors(p, 60).map(([d, i]) => [cost[i] + d * 2.2, i]).sort((a, b) => a[0] - b[0])[0], way = [at.push(p) - 1];
  if (t !== home) for (let i = end; i !== -1; i = back[i]) way.push(i);
  spots[t.slug] = { name: t.name, p: round(p), rings: rings(best, 0.05, 0.8).flatMap(r => soft(r, t === home ? 0.3 : 0.5)).map(r => r.map(round)), nodes: t === home ? [] : way.reverse() };
}
// All those ways make one tree. It is cut into legs wherever two ways part, so a trip between any two towns is a list of legs.
const kids = new Map(), legs = [], legAt = new Map();
for (const { nodes } of Object.values(spots)) for (let i = 1; i < nodes.length; i++) { const k = kids.get(nodes[i - 1]) ?? new Set(); k.add(nodes[i]); kids.set(nodes[i - 1], k); }
for (const t of Object.values(spots)) {
  t.way = []; let run = [t.nodes[0]];
  for (const n of t.nodes.slice(1)) { run.push(n); if ((kids.get(n)?.size ?? 0) !== 1) { const key = `${run[0]}-${run[1]}`; if (!legAt.has(key)) { legAt.set(key, legs.length); legs.push(thin(run.map(i => at[i]), 0.05).map(round)); } t.way.push(legAt.get(key)); run = [n]; } }
  delete t.nodes;
}
writeFileSync("assets/map.json", JSON.stringify({ land: land.map(c => ({ ...c, rings: c.rings.map(r => r.map(round)) })), roads, legs, towns: spots }));
for (const c of land) console.log(c.name, c.rings.map(r => `${r.length}pts ${size(r).toFixed(0)}sqmi`).join(", "));
for (const [s, t] of Object.entries(spots)) console.log(s.padEnd(18), t.p.join(","), "| area", t.rings.map(r => size(r).toFixed(1)).join("+"), "| legs", t.way.join(" "), "| road miles", t.way.reduce((s, i) => s + length(legs[i]), 0).toFixed(1));
console.log("roads", Object.entries(roads).map(([k, v]) => `${k} ${v.length}`).join(" "), (JSON.stringify(roads).length / 1024).toFixed(0) + "KB");
