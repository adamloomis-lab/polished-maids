// The town map as a model on a table: three counties, thirteen towns, real roads, and a lake full of suds.
// Shapes come from assets/map.json (scripts/geo.mjs). One mile is M units. ?dirty is the same map before we get there.
import * as THREE from "three";
import { kit } from "./scene.js";
import { props } from "./props.js";

const M = 0.25, MID = [4.7, -18.2], TILE = 0.17, THICK = 0.75;
const X = x => (x - MID[0]) * M, Z = z => (z - MID[1]) * M;
const inside = ([x, y], r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > y !== r[j][1] > y && x < ((r[j][0] - r[i][0]) * (y - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const gap = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const edge = (p, r) => Math.min(...r.map((q, i) => gap(p, q, r[(i + 1) % r.length])));
export let height = () => 0;

export async function townMap(dirty) {
  const map = await (await fetch("/assets/map.json")).json();
  const face = new FontFace("Gabarito", "url(/client/public/fonts/gabarito.woff2)", { weight: "400 900" }); await face.load(); document.fonts.add(face);
  const scene = new THREE.Scene(), k = kit(scene), { C, rnd, add, box, cyl, ball, group, tube, lathe } = k;
  // Before the visit everything has the same grey brown film on it.
  const film = new THREE.Color("#85744f"), tint = (c, n = 0.52) => (dirty ? "#" + new THREE.Color(c).lerp(film, n).getHexString() : c);
  const mat = (c, o = {}, n) => k.mat(tint(c, n), dirty ? { ...o, roughness: 0.95, clearcoat: 0 } : o);
  const slab = (r, m, y0, h, inset, bevel = 0.03) => { const s = new THREE.Shape(r.map(([x, z]) => new THREE.Vector2(X(x), -Z(z)))); const g = new THREE.ExtrudeGeometry(s, { depth: h - bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel - inset, bevelSegments: 4 }); return add(g, m, 0, y0, 0, [-Math.PI / 2, 0, 0]); };

  /* Three counties, like three pieces of one puzzle */
  const tone = { Medina: "#5f86b8", Cuyahoga: "#456793", Summit: "#7398c6" };
  for (const c of map.land) for (const r of c.rings) slab(r, mat(tone[c.name], { roughness: 0.6 }), -THICK, THICK, 0.018, 0.05);

  /* Thirteen towns, raised */
  const towns = Object.entries(map.towns), tiles = towns.flatMap(([slug, t]) => t.rings.map(r => ({ slug, r })));
  for (const { slug, r } of tiles) slab(r, mat(slug === "seville" ? C.yellow : "#fbfaf6", { roughness: 0.35, clearcoat: 0.4 }), -0.01, TILE + 0.01, 0.012, 0.035);
  height = p => (tiles.some(t => inside(p, t.r)) ? TILE : 0);

  /* Roads, laid flat and stepping up over the towns */
  const lines = Object.entries(map.roads).flatMap(([size, list]) => list.map(path => ({ size, path })));
  const ribbon = (path, w, m, lift) => {
    const pts = [path[0]]; for (let i = 1; i < path.length; i++) { const [a, b] = [path[i - 1], path[i]], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.12); for (let j = 1; j <= n; j++) pts.push([a[0] + ((b[0] - a[0]) * j) / n, a[1] + ((b[1] - a[1]) * j) / n]); }
    const P = [], I = [];
    pts.forEach((p, i) => { const a = pts[Math.max(0, i - 2)], b = pts[Math.min(pts.length - 1, i + 2)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (-(b[1] - a[1]) / d) * w * 0.5, nz = ((b[0] - a[0]) / d) * w * 0.5, y = height(p) + lift; P.push(X(p[0] + nx), y, Z(p[1] + nz), X(p[0] - nx), y, Z(p[1] - nz)); if (i) { const q = i * 2; I.push(q - 2, q, q - 1, q - 1, q, q + 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); add(g, m);
  };
  const road = new THREE.MeshPhysicalMaterial({ color: tint("#c2d3e8"), roughness: 0.8, side: THREE.DoubleSide });
  for (const { size, path } of lines) ribbon(path, { big: 0.46, mid: 0.34, small: 0.2 }[size], road, { big: 0.012, mid: 0.009, small: 0.006 }[size]);
  const clear = p => Math.min(...lines.map(({ size, path }) => { let d = 9; for (let i = 1; i < path.length; i++) d = Math.min(d, gap(p, path[i - 1], path[i])); return d - { big: 0.23, mid: 0.17, small: 0.1 }[size]; }));

  /* County lines, dashed, where two counties meet */
  const line = new THREE.MeshPhysicalMaterial({ color: tint("#ffffff"), roughness: 0.7, side: THREE.DoubleSide });
  map.land.forEach((c, n) => c.rings[0].forEach((a, i, r) => { const b = r[(i + 1) % r.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let d = 0; d < len; d += 0.95) { const at = t => [a[0] + ((b[0] - a[0]) * t) / len, a[1] + ((b[1] - a[1]) * t) / len], p = at(Math.min(len, d + 0.27)); if (height(p) || !map.land.some((o, m) => m > n && edge(p, o.rings[0]) < 0.35)) continue; ribbon([at(d), at(Math.min(len, d + 0.55))], 0.2, line, 0.02); } }));

  /* Names pressed into the counties, and one on the water */
  const word = (text, x, z, h, color, halo, y = 0.02) => { const c = document.createElement("canvas"), g = c.getContext("2d"), f = "800 160px Gabarito"; g.font = f; c.width = g.measureText(text).width + 48; c.height = 200; g.font = f; g.textBaseline = "middle"; g.lineJoin = "round"; if (halo) { g.strokeStyle = tint(halo); g.lineWidth = 34; g.strokeText(text, 24, 104); } g.fillStyle = tint(color, 0.35); g.fillText(text, 24, 104); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; add(new THREE.PlaneGeometry((h * M * c.width) / 200, h * M), new THREE.MeshPhysicalMaterial({ map: t, transparent: true, roughness: 0.8 }), X(x), y, Z(z), [-Math.PI / 2, 0, 0]); };
  const names = [["Medina", -11.2, -6.2, "Medina"], ["County", -11.2, -4.1, "Medina"], ["Cuyahoga", 20.2, -31.6, "Cuyahoga"], ["County", 20.2, -29.5, "Cuyahoga"], ["Summit", 19.2, 1.6, "Summit"], ["County", 19.2, 3.7, "Summit"]];
  for (const [t, x, z, c] of names) word(t, x, z, 2.1, "#eef5fd", tone[c]);
  const taken = names.map(([t, x, z]) => [x - t.length * 0.55, x + t.length * 0.55, z - 1.3, z + 1.3]);
  const named = ([x, z]) => taken.some(([a, b, c, d]) => x > a && x < b && z > c && z < d);

  /* Houses */
  const roofs = [C.coral, C.deep, C.yellow, "#5f86b8"], wall = mat("#fffdf7", { roughness: 0.6 });
  const gable = (w, h, d) => { const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const house = (x, z, s, roof, turn = 0, walls = wall) => { const g = group(X(x), height([x, z]), Z(z), [0, turn, 0], s); box(0.2, 0.15, 0.17, walls, 0, 0, 0, 0.012, undefined, g); add(gable(0.25, 0.13, 0.21), roof, 0, 0.15, 0, undefined, g); box(0.045, 0.085, 0.01, mat(C.ink), 0, 0, 0.087, 0.004, undefined, g); for (const q of [-1, 1]) box(0.035, 0.04, 0.01, mat("#8fc8ea"), q * 0.062, 0.06, 0.087, 0.004, undefined, g); return g; };
  const tree = (x, z, s) => { const g = group(X(x), height([x, z]), Z(z), [0, 0, 0], s); cyl(0.012, 0.016, 0.06, mat(C.woodDark), 0, 0, 0, undefined, g); const m = mat(rnd() > 0.5 ? C.leaf : "#6aa75d", { roughness: 0.85 }); ball(0.075, m, 0, 0.11, 0, [1, 1.1, 1], undefined, g); ball(0.05, m, 0.045, 0.09, 0.02, undefined, undefined, g); };
  const set = towns.map(([, t]) => ({ p: t.p, r: 0.85 }));
  const free = (p, r) => set.every(o => Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) > o.r + r) && clear(p) > r * 0.55;
  for (const [slug, t] of towns) for (const r of t.rings) {
    const xs = r.map(p => p[0]), zs = r.map(p => p[1]), area = Math.abs(r.reduce((s, [x, y], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * y; }, 0) / 2);
    let want = Math.min(22, Math.round(area / 2.1)) || 1;
    for (let tries = 0; want && tries < 900; tries++) { const p = [rnd(Math.min(...xs), Math.max(...xs)), rnd(Math.min(...zs), Math.max(...zs))]; if (!inside(p, r) || edge(p, r) < 0.42 || !free(p, 0.5)) continue; if ((slug === "bath" || slug === "brecksville") && want % 2) { tree(p[0], p[1], rnd(1, 1.35)); set.push({ p, r: 0.35 }); } else { house(p[0], p[1], rnd(0.95, 1.2), mat(roofs[want % 4], { roughness: 0.5 }), rnd(-0.35, 0.35)); set.push({ p, r: 0.55 }); } want--; }
  }
  for (let n = 0, tries = 0; n < 210 && tries < 9000; tries++) { const p = [rnd(-16, 25), rnd(-42, 7.4)]; const c = map.land.find(c => c.rings.some(r => inside(p, r) && edge(p, r) > 0.5)); if (!c || height(p) || named(p) || !free(p, 0.32)) continue; if (Math.sin(p[0] * 0.75 + 1) + Math.cos(p[1] * 0.62) < rnd(-0.6, 0.9)) continue; tree(p[0], p[1], rnd(0.85, 1.4)); set.push({ p, r: 0.24 }); n++; }

  /* What each place is known for */
  const at = (slug, dx, dz) => { const [x, z] = map.towns[slug].p; return [x + dx, z + dz]; };
  { const [x, z] = at("seville", 0.2, 0.55); house(x, z, 1.3, mat(C.coral, { roughness: 0.4 }), 0.1, mat("#ffffff", { roughness: 0.4 })); }
  { // A giant match for Wadsworth
    const [x, z] = at("wadsworth", -1.15, 0.35); cyl(0.028, 0.028, 0.62, mat("#e2b877", { roughness: 0.7 }), X(x), TILE, Z(z)); ball(0.058, mat("#2f6fd0", { roughness: 0.4 }), X(x), TILE + 0.66, Z(z), [1, 1.35, 1]); }
  { // The gazebo on Medina's square
    const [x, z] = at("medina", 1.15, 0.4), g = group(X(x), TILE, Z(z), [0, 0, 0], 1.15); cyl(0.15, 0.16, 0.035, wall, 0, 0, 0, undefined, g); for (let i = 0; i < 6; i++) cyl(0.01, 0.01, 0.16, wall, Math.cos(i * 1.047) * 0.12, 0.03, Math.sin(i * 1.047) * 0.12, undefined, g); add(new THREE.ConeGeometry(0.18, 0.12, 6), mat(C.coral, { flatShading: true }), 0, 0.25, 0, undefined, g); ball(0.02, mat(C.yellow), 0, 0.32, 0, undefined, undefined, g); }
  const tower = (x, z, w, h, c) => { box(w, h, w, mat(c, { roughness: 0.35 }), X(x), height([x, z]), Z(z), 0.012); for (let y = 0.07; y < h - 0.05; y += 0.075) box(w * 0.72, 0.028, 0.01, mat("#8fc8ea"), X(x), height([x, z]) + y, Z(z) + w / 2, 0.004); };
  { const [x, z] = at("cleveland", 0, 0); // downtown: one stepped tower and its neighbors
    tower(x + 0.95, z + 0.75, 0.24, 0.62, "#efe3c8"); const y = height([x, z]) + 0.62; box(0.17, 0.2, 0.17, mat("#efe3c8"), X(x + 0.95), y, Z(z + 0.75), 0.01); box(0.11, 0.12, 0.11, mat("#efe3c8"), X(x + 0.95), y + 0.2, Z(z + 0.75), 0.01); add(new THREE.ConeGeometry(0.055, 0.24, 4), mat(C.leaf), X(x + 0.95), y + 0.43, Z(z + 0.75), [0, Math.PI / 4, 0]);
    tower(x + 2.05, z - 0.1, 0.2, 0.78, "#7398c6"); tower(x - 1.15, z + 0.95, 0.19, 0.46, "#5f86b8"); tower(x + 2.15, z + 1.25, 0.18, 0.4, "#e8604c"); }
  { const [x, z] = at("akron", 0, 0); tower(x + 1.2, z - 0.4, 0.19, 0.5, "#efe3c8"); tower(x + 1.95, z + 0.5, 0.17, 0.34, "#5f86b8"); tower(x - 1.2, z + 0.7, 0.16, 0.28, "#e8604c"); }

  /* Lake Erie, run as a bath */
  const lake = [[-5.55, -33.5], [-5.55, -44.6], [-4.4, -46.2], [17.8, -46.2], [19.05, -44.8], [19.05, -36], [6, -30]];
  slab(lake, dirty ? k.mat("#6f7340", { roughness: 0.25, clearcoat: 0.6 }) : k.mat("#6cc3ee", { roughness: 0.08, clearcoat: 1 }), -THICK, THICK - 0.17, 0.01, 0.07);
  word("Lake Erie", -0.1, -42.6, 2.4, "#ffffff", null, -0.16);
  const shore = map.land.find(c => c.name === "Cuyahoga").rings[0], foam = k.mat(dirty ? "#a39a74" : "#ffffff", dirty ? { roughness: 0.9 } : { roughness: 0.35, emissive: "#ffffff", emissiveIntensity: 0.16 });
  const wet = p => p[1] < -33.2 && p[0] > -5.4 && p[0] < 18.9;
  shore.forEach((a, i) => { const b = shore[(i + 1) % shore.length]; if (!wet(a) || !wet(b)) return; const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.42); for (let j = 0; j < n; j++) for (let q = 0; q < 2; q++) { const p = [a[0] + ((b[0] - a[0]) * (j + rnd())) / n, a[1] + ((b[1] - a[1]) * j) / n - rnd(0.05, 0.85)]; ball(rnd(0.05, 0.12), foam, X(p[0]), -0.15, Z(p[1])); } });
  for (const [cx, cz, n] of [[14.6, -44.8, 26], [-4.2, -44.9, 20], [17.3, -45.2, 16], [6.4, -45.5, 12]]) for (let i = 0; i < n; i++) ball(rnd(0.06, 0.17), foam, X(cx + rnd(-1.4, 1.4)), -0.16 + rnd(0, 0.07), Z(cz + rnd(-0.6, 0.6)));
  { const g = group(X(9.4), -0.21, Z(-41.6), [0, -0.5, dirty ? 0.35 : 0.04], 1.35), m = k.mat(dirty ? "#a08c3c" : C.yellow, { roughness: 0.3 }), beak = k.mat(C.coral, { roughness: 0.4 }), eye = k.mat("#20262e", { roughness: 0.25 }); ball(0.2, m, 0, 0.14, 0, [1.25, 0.8, 1], undefined, g); ball(0.13, m, 0.14, 0.36, 0, undefined, undefined, g); ball(0.06, beak, 0.28, 0.35, 0, [1.3, 0.55, 1], undefined, g); ball(0.07, m, -0.26, 0.24, 0, [1.2, 0.9, 0.9], undefined, g); for (const q of [-1, 1]) ball(0.022, eye, 0.23, 0.41, q * 0.075, undefined, undefined, g); }

  for (const [cx, cz, n] of [[-14.6, 1.4, 22], [-3.6, 2, 16], [10.8, 7.6, 20], [24.2, 7.4, 26], [25.4, -20, 14], [-5.6, -17.6, 12]]) for (let i = 0; i < n; i++) ball(rnd(0.07, 0.2), foam, X(cx + rnd(-1.6, 1.6)), -THICK + rnd(0, 0.12), Z(cz + rnd(-0.2, 0.9)));

  if (dirty) { // dust bunnies, crumbs, spills and somebody's paws
    const fluff = k.mat("#a79c85", { roughness: 1 }), onLand = p => map.land.some(c => c.rings.some(r => inside(p, r) && edge(p, r) > 0.4));
    for (let n = 0, t = 0; n < 34 && t < 900; t++) { const p = [rnd(-16, 25), rnd(-41, 7)]; if (!onLand(p)) continue; n++; const s = rnd(0.7, 1.7), y = height(p); for (let i = 0; i < 9; i++) ball(rnd(0.04, 0.1) * s, fluff, X(p[0]) + rnd(-0.12, 0.12) * s, y + rnd(0.02, 0.1) * s, Z(p[1]) + rnd(-0.09, 0.09) * s, [1.2, 0.8, 1]); for (let i = 0; i < 7; i++) { const a = rnd(0, 6.28); tube([[X(p[0]), y + 0.07 * s, Z(p[1])], [X(p[0]) + Math.cos(a) * 0.14 * s, y + 0.12 * s, Z(p[1]) + Math.sin(a) * 0.12 * s], [X(p[0]) + Math.cos(a + 0.4) * 0.26 * s, y + 0.03, Z(p[1]) + Math.sin(a + 0.4) * 0.22 * s]], 0.005, fluff); } }
    for (let n = 0, t = 0; n < 420 && t < 4000; t++) { const p = [rnd(-16, 25), rnd(-41, 7.3)]; if (!onLand(p)) continue; n++; const w = rnd(0.015, 0.055); box(w, 0.025, w * rnd(0.6, 1.3), k.mat(["#5b3d22", "#caa06a", "#6f5a36"][n % 3], { roughness: 0.9 }), X(p[0]), height(p), Z(p[1]), 0.006, [0, rnd(0, 3), 0]); }
    const spill = (x, z, r, c) => { const s = new THREE.Shape(), a = rnd(0, 6), P = Array.from({ length: 30 }, (_, i) => { const q = (i / 30) * 6.283, d = r * M * (1 + 0.17 * Math.sin(3 * q + a) + 0.1 * Math.sin(5 * q)); return new THREE.Vector2(Math.cos(q) * d * 1.2, Math.sin(q) * d); }); s.setFromPoints(new THREE.SplineCurve([...P, P[0]]).getPoints(120)); add(new THREE.ExtrudeGeometry(s, { depth: 0.008, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.02, bevelSegments: 4 }), k.mat(c, { roughness: 0.12, clearcoat: 1 }), X(x), 0.006, Z(z), [-Math.PI / 2, 0, 0]); };
    spill(-12.6, -0.7, 1.5, "#d8541a"); spill(22, -18, 1.6, "#6a4420"); spill(-2.5, -11.8, 1.1, "#7d8f2c"); spill(23.4, -26.6, 1.1, "#d79a12");
    const mud = k.mat("#4b3119", { roughness: 0.6 }); for (let i = 0; i < 13; i++) { const x = -14.6 + i * 1.75, z = -1.7 - i * 0.62 + (i % 2) * 1.1, y = height([x, z]) + 0.008, g = group(X(x), y, Z(z), [0, -1.25, 0], 0.95); ball(0.085, mud, 0, 0, 0, [1.1, 0.12, 0.9], undefined, g); for (const [a, b] of [[-0.1, -0.075], [-0.035, -0.125], [0.035, -0.125], [0.1, -0.075]]) ball(0.034, mud, a, 0, b, [0.9, 0.25, 1.2], undefined, g); }
  }
  return { scene, map, at: (p, lift = 0) => new THREE.Vector3(X(p[0]), height(p) + lift, Z(p[1])) };
}

/** The vacuum that drives the roads, seen from the same chair. turn 0 comes at you, a quarter goes right. */
export function rover(turn) {
  const scene = new THREE.Scene(), k = kit(scene), g = k.group(0, 0, 0, [0, turn * Math.PI * 2, 0], 0.26), add = (geo, m, x, y, z, r, p) => k.add(geo, m, x, y, z, r, p ?? g);
  props.vacuum({ ...k, add, group: (x, y, z, r, s, p) => k.group(x, y, z, p ? r : [0, 0, 0], s, p ?? g) });
  return scene;
}
