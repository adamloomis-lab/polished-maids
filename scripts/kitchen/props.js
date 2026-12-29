// One small still life per service, in the kitchen's style. Rendered with a clear background.
import * as THREE from "three";
import { kit } from "./scene.js";

export const props = {
  vacuum({ box, ball, cyl, tube, mat, C, brass, black, add, group }) {
    const g = group(0, 0, 0, [0, -0.55, 0]);
    box(1.7, 0.42, 1.05, mat(C.yellow, { roughness: 0.3 }), 0, 0.08, 0.25, 0.18, undefined, g); box(1.74, 0.12, 0.3, mat(C.deep), 0, 0.04, 0.72, 0.05, undefined, g); box(1.2, 0.1, 0.1, brass, 0, 0.42, 0.6, 0.04, undefined, g);
    for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 28), black, s * 0.84, 0.2, -0.1, [0, 0, Math.PI / 2], g);
    const up = group(0, 0.4, -0.05, [-0.2, 0, 0], 1, g);
    cyl(0.2, 0.26, 0.4, mat(C.deep, { roughness: 0.35 }), 0, 0, 0, undefined, up); ball(0.6, mat("#e8604c", { roughness: 0.8 }), 0, 1.25, 0, [0.86, 1.6, 0.72], undefined, up); box(0.7, 0.2, 0.5, mat(C.deep), 0, 2.08, 0, 0.09, undefined, up);
    ball(0.17, mat("#ffffff"), 0, 1.35, 0.42, [1, 1, 0.2], undefined, up);
    tube([[0, 2.2, 0], [0, 3.0, 0], [0, 3.5, -0.02], [0, 3.72, 0.16], [0, 3.6, 0.42]], 0.075, mat(C.steel, { metalness: 0.8, roughness: 0.2 }), false, up); tube([[0, 3.45, 0], [0, 3.72, 0.16], [0, 3.58, 0.44]], 0.105, black, false, up);
    tube([[0.2, 0.2, -0.2], [0.9, 0.5, -0.5], [0.95, 1.5, -0.4], [0.45, 2.3, -0.15], [0.1, 2.7, -0.08]], 0.075, mat("#8fa9c6", { roughness: 0.5 }), false, up);
  },
  spray({ lathe, box, tube, ball, mat, C, group, add, blueM, coralM }) {
    const g = group(0, 0, 0, [0, -0.35, 0]);
    lathe([[0, 0], [0.62, 0], [0.7, 0.08], [0.7, 1.25], [0.62, 1.55], [0.27, 1.95], [0.25, 2.15], [0, 2.15]], mat("#5f9fe0", { roughness: 0.15, clearcoat: 1 }), 0, 0, 0, undefined, g);
    lathe([[0.712, 0.35], [0.712, 1.12]], mat(C.white, { side: THREE.DoubleSide }), 0, 0, 0, undefined, g); ball(0.24, mat(C.yellow), 0, 0.74, 0.62, [1, 1, 0.45], undefined, g);
    lathe([[0, 2.1], [0.31, 2.1], [0.31, 2.38], [0, 2.38]], mat(C.white), 0, 0, 0, undefined, g);
    const h = group(0, 2.38, 0, [0, 0, 0], 1, g); box(0.42, 0.36, 0.42, coralM, 0, 0, 0, 0.1, undefined, h); box(1.15, 0.42, 0.4, coralM, -0.22, 0.28, 0, 0.14, undefined, h); box(0.2, 0.24, 0.24, mat(C.white), -0.86, 0.36, 0, 0.05, undefined, h);
    tube([[-0.42, 0.3, 0], [-0.6, 0.05, 0], [-0.55, -0.3, 0], [-0.72, -0.5, 0]], 0.085, coralM, false, h);
    const s = group(1.25, 0, 0.55, [0, 0.5, 0]); box(1.15, 0.36, 0.72, mat(C.yellow, { roughness: 1 }), 0, 0, 0, 0.1, undefined, s); box(1.15, 0.13, 0.72, mat("#4f8a4b", { roughness: 1 }), 0, 0.33, 0, 0.05, undefined, s);
    const foam = mat("#ffffff", { roughness: 0.3 }); [[0.7, 0.1, 1.05, 0.2], [0.95, 0.08, 1.15, 0.14], [1.85, 0.12, 0.7, 0.2], [1.2, 0.56, 0.5, 0.17], [1.42, 0.52, 0.62, 0.11], [0.42, 0.08, 1.0, 0.12]].forEach(([x, y, z, r]) => ball(r, foam, x, y, z));
  },
  boxes({ box, tube, ball, cyl, mat, C, group, rnd, add, coralM }) {
    const card = mat("#d2a066", { roughness: 0.95 }), tape = mat("#ecd9b4", { roughness: 0.5 });
    const a = group(0, 0, 0, [0, -0.45, 0]); box(2.2, 1.35, 1.7, card, 0, 0, 0, 0.03, undefined, a); box(0.32, 1.37, 1.72, tape, 0, 0, 0, 0.02, undefined, a); box(0.6, 0.34, 0.02, mat(C.slate), 0.7, 0.75, 0.855, 0.01, undefined, a);
    const b = group(0.12, 1.36, -0.05, [0, -0.1, 0]); box(1.5, 0.95, 1.25, card, 0, 0, 0, 0.03, undefined, b);
    for (const [x, z, rx, rz, w, d] of [[-0.95, 0, 0, 0.6, 0.5, 1.2], [0.95, 0, 0, -0.6, 0.5, 1.2], [0, 0.78, 0.7, 0, 1.45, 0.42]]) box(w, 0.04, d, mat("#c08d54", { roughness: 0.95 }), x, 0.85, z, 0.01, [rx, 0, rz], b);
    box(1.4, 0.05, 1.15, mat("#6b4a26"), 0, 0.93, 0, 0.01, undefined, b);
    for (let i = 0; i < 16; i++) { const t = i * 0.8, r = 0.35 + (i % 4) * 0.09; tube([[-0.3, 0.9, 0], [-0.3 + Math.cos(t) * r * 0.5, 1.6, Math.sin(t) * r * 0.5], [-0.3 + Math.cos(t) * r * 1.5, 1.75 - (i % 3) * 0.12, Math.sin(t) * r * 1.2]], 0.06, mat(i % 2 ? "#4f8a4b" : "#6aa75d", { roughness: 0.8 }), false, b); }
    cyl(0.05, 0.05, 0.9, mat(C.deep), 0.42, 0.9, 0.05, undefined, b); add(new THREE.CylinderGeometry(0.2, 0.42, 0.5, 36, 1, true), mat(C.yellow, { side: THREE.DoubleSide }), 0.42, 1.95, 0.05, [0, 0, -0.08], b);
    const k = group(1.35, 0.05, 1.15, [Math.PI / 2, 0, 0.7], 1); add(new THREE.TorusGeometry(0.2, 0.06, 12, 32), mat(C.yellow, { metalness: 0.7, roughness: 0.25 }), 0, 0, 0, undefined, k); box(0.09, 0.62, 0.09, mat(C.yellow, { metalness: 0.7, roughness: 0.25 }), 0, -0.8, 0, 0.02, undefined, k); for (const y of [-0.72, -0.55]) box(0.2, 0.09, 0.09, mat(C.yellow, { metalness: 0.7, roughness: 0.25 }), 0.1, y, 0, 0.02, undefined, k);
  },
  towels({ box, cyl, ball, tube, mat, C, group, add, coralM, china }) {
    const g = group(0, 0, 0, [0, -0.4, 0]); let y = 0;
    [["#f6f4ee", 2.3], [C.yellow, 2.2], ["#7fa3d0", 2.24], ["#f6f4ee", 2.12]].forEach(([c, w], i) => { const m = mat(c, { roughness: 1 }); for (let k = 0; k < 3; k++) box(w, 0.155, 1.5, m, 0, y + k * 0.14, (k % 2) * 0.03, 0.075, undefined, g); add(new THREE.CapsuleGeometry(0.21, w - 0.42, 8, 20), m, 0, y + 0.215, 0.62, [0, 0, Math.PI / 2], g); y += 0.44; });
    box(0.36, 0.1, 0.02, mat(C.slate), 0.6, 0.62, 0.84, 0.01, undefined, g);
    box(0.62, 0.24, 0.42, mat("#f4a7a0", { roughness: 0.35 }), -0.35, y, 0.1, 0.11, [0, 0.4, 0], g); ball(0.13, mat("#ffffff", { roughness: 0.2 }), -0.1, y + 0.28, 0.2, undefined, undefined, g); ball(0.09, mat("#ffffff", { roughness: 0.2 }), -0.3, y + 0.3, 0.26, undefined, undefined, g);
    cyl(0.24, 0.2, 0.42, coralM, 0.6, y, -0.15, undefined, g); for (let i = 0; i < 9; i++) { const t = i * 0.7; tube([[0.6, y + 0.4, -0.15], [0.6 + Math.cos(t) * 0.12, y + 0.8, -0.15 + Math.sin(t) * 0.12], [0.6 + Math.cos(t) * 0.38, y + 0.88 - (i % 3) * 0.08, -0.15 + Math.sin(t) * 0.3]], 0.045, mat(i % 2 ? "#4f8a4b" : "#6aa75d", { roughness: 0.8 }), false, g); }
  },
  paint({ lathe, box, ball, tube, cyl, mat, C, group, add, steelM }) {
    const g = group(-0.35, 0, 0); lathe([[0, 0], [0.82, 0], [0.86, 0.05], [0.86, 1.6], [0.92, 1.66], [0.86, 1.72], [0.78, 1.72], [0.78, 1.55], [0, 1.55]], steelM, 0, 0, 0, undefined, g); lathe([[0.875, 0.3], [0.875, 1.35]], mat(C.white, { side: THREE.DoubleSide }), 0, 0, 0, undefined, g);
    const blue = mat("#5f9fe0", { roughness: 0.12, clearcoat: 1 }); cyl(0.78, 0.78, 0.04, blue, 0, 1.56, 0, undefined, g);
    for (const [a, L] of [[0.1, 0.8], [0.35, 0.45], [-0.25, 0.6], [0.6, 0.95], [-0.55, 0.3]]) { add(new THREE.CapsuleGeometry(0.09, L, 6, 14), blue, Math.sin(a) * 0.89, 1.68 - L / 2, Math.cos(a) * 0.89, undefined, g); ball(0.115, blue, Math.sin(a) * 0.89, 1.68 - L, Math.cos(a) * 0.9, [1, 1.2, 0.8], undefined, g); }
    tube([[-0.88, 1.5, 0], [-0.75, 2.35, 0.1], [0, 2.7, 0.15], [0.75, 2.35, 0.1], [0.88, 1.5, 0]], 0.03, steelM, false, g);
    const h = group(1.25, 0, 0.75, [0, -0.5, 0]), y = mat(C.yellow, { roughness: 0.25, clearcoat: 0.6 }); add(new THREE.SphereGeometry(0.78, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), y, 0, 0.12, 0, undefined, h).scale.set(1, 0.95, 1.12); cyl(0.86, 0.9, 0.09, y, 0, 0.06, 0.05, undefined, h); ball(0.62, y, 0, 0.12, 0.55, [1, 0.12, 0.95], undefined, h); for (const x of [-0.25, 0, 0.25]) add(new THREE.TorusGeometry(0.8, 0.06, 8, 40, Math.PI), y, x, 0.1, 0, [0, Math.PI / 2, 0], h);
    const r = group(-1.35, 0.23, 0.95, [0, 0.5, 0]); add(new THREE.CapsuleGeometry(0.22, 0.9, 8, 24), mat(C.coral, { roughness: 1 }), 0, 0, 0, [0, 0, Math.PI / 2], r); tube([[0.7, 0, 0], [0.86, 0, 0.1], [0.86, 0, 0.5], [0, 0, 0.55], [0, 0, 0.9]], 0.035, steelM, false, r); add(new THREE.CapsuleGeometry(0.1, 0.5, 6, 16), mat(C.wood), 0, 0, 1.15, [Math.PI / 2, 0, 0], r);
  },
  desk({ box, cyl, tube, ball, lathe, mug, mat, C, group, add, black, yelM }) {
    const g = group(0, 0, 0, [0, -0.42, 0]); box(3.3, 0.14, 1.6, mat(C.wood), 0, 1.45, 0, 0.04, undefined, g); for (const [x, z] of [[-1.5, 0.65], [-1.5, -0.65]]) cyl(0.06, 0.05, 1.46, mat(C.white), x, 0, z, undefined, g);
    box(0.95, 1.42, 1.4, mat(C.slate, { roughness: 0.4 }), 1.1, 0.03, 0, 0.05, undefined, g); for (let i = 0; i < 3; i++) { box(0.82, 0.38, 0.06, mat("#6f92c0"), 1.1, 0.12 + i * 0.43, 0.71, 0.04, undefined, g); box(0.3, 0.05, 0.06, mat(C.yellow), 1.1, 0.33 + i * 0.43, 0.76, 0.02, undefined, g); }
    box(1.75, 1.1, 0.1, black, -0.3, 1.95, -0.3, 0.06, undefined, g); box(1.6, 0.94, 0.03, new THREE.MeshPhysicalMaterial({ color: "#9fd4f5", emissive: "#6fb4e6", emissiveIntensity: 0.5, roughness: 0.2 }), -0.3, 2.03, -0.245, 0.03, undefined, g); cyl(0.07, 0.07, 0.4, black, -0.3, 1.6, -0.35, undefined, g); cyl(0.35, 0.38, 0.05, black, -0.3, 1.59, -0.3, undefined, g);
    box(1.05, 0.06, 0.36, mat(C.white), -0.35, 1.6, 0.35, 0.03, undefined, g); const m = mug(yelM, 0, 0, 0, undefined, 1.25); g.add(m); m.position.set(0.5, 1.59, 0.35);
    const x = 1.2; cyl(0.24, 0.19, 0.4, mat(C.coral), x, 1.59, -0.2, undefined, g); for (let i = 0; i < 11; i++) { const t = i * 0.62; tube([[x, 1.95, -0.2], [x + Math.cos(t) * 0.15, 2.5, -0.2 + Math.sin(t) * 0.15], [x + Math.cos(t) * 0.48, 2.55 - (i % 3) * 0.12, -0.2 + Math.sin(t) * 0.4]], 0.05, mat(i % 2 ? "#4f8a4b" : "#6aa75d", { roughness: 0.8 }), false, g); }
  },
  oven({ box, tube, lathe, ball, cyl, mat, C, group, add, enamel, black, brass, steelM, blueM, pot }) {
    const g = group(0, 0, 0, [0, -0.42, 0]);
    box(2.0, 2.35, 1.7, enamel, 0, 0.12, 0, 0.1, undefined, g); box(1.8, 0.14, 1.5, black, 0, 0, 0, 0.03, undefined, g); box(2.0, 0.11, 1.68, black, 0, 2.46, 0, 0.05, undefined, g); box(2.0, 0.6, 0.18, enamel, 0, 2.52, -0.76, 0.06, undefined, g);
    box(1.76, 1.4, 0.12, enamel, 0, 0.36, 0.86, 0.08, undefined, g); box(1.28, 0.76, 0.05, black, 0, 0.6, 0.915, 0.07, undefined, g); box(1.14, 0.62, 0.02, new THREE.MeshPhysicalMaterial({ color: "#ffb340", emissive: "#ff9a1f", emissiveIntensity: 0.55, roughness: 0.3 }), 0, 0.67, 0.935, 0.05, undefined, g);
    tube([[-0.68, 1.58, 0.9], [-0.68, 1.58, 1.08], [0.68, 1.58, 1.08], [0.68, 1.58, 0.9]], 0.045, steelM, false, g); for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 30), i === 1 ? brass : mat(C.deep), -0.66 + i * 0.44, 2.1, 0.9, [Math.PI / 2, 0, 0], g);
    box(0.52, 0.85, 0.06, mat(C.coral, { roughness: 1 }), 0.28, 0.8, 1.12, 0.02, undefined, g); for (const y of [0.92, 1.04]) box(0.53, 0.05, 0.07, mat(C.white), 0.28, y, 1.12, 0.01, undefined, g);
    const k = group(0.42, 2.58, 0.15, [0, 0, 0], 1.25, g); lathe([[0, 0], [0.27, 0], [0.3, 0.08], [0.24, 0.34], [0.1, 0.43], [0, 0.44]], blueM, 0, 0, 0, undefined, k); ball(0.05, brass, 0, 0.47, 0, undefined, undefined, k); tube([[-0.2, 0.32, 0], [-0.17, 0.62, 0], [0.17, 0.62, 0], [0.2, 0.32, 0]], 0.03, mat(C.wood), false, k); tube([[0.22, 0.14, 0], [0.36, 0.24, 0], [0.42, 0.36, 0]], 0.045, blueM, false, k);
    pot(0.36, 0.38, steelM, -0.45, 2.58, -0.1, [0, 0, 0], g);
  },
  houses({ box, cyl, ball, mat, C, group, add }) {
    const house = (x, z, turn, s, wall, roof, door) => {
      const g = group(x, 0, z, [0, turn, 0], s), sh = new THREE.Shape([[-0.8, 0], [0.8, 0], [0.8, 1.35], [0, 2.1], [-0.8, 1.35]].map(p => new THREE.Vector2(...p)));
      add(new THREE.ExtrudeGeometry(sh, { depth: 1.5, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }), mat(wall, { roughness: 0.8 }), 0, 0, -0.75, undefined, g);
      for (const s of [-1, 1]) box(1.3, 0.13, 1.85, mat(roof, { roughness: 0.7 }), s * 0.49, 1.76, 0, 0.04, [0, 0, -s * 0.753], g);
      box(0.3, 0.7, 0.3, mat("#c9674f"), 0.42, 1.75, -0.35, 0.02, undefined, g); box(0.42, 0.78, 0.06, mat(door), -0.32, 0, 0.8, 0.04, undefined, g); ball(0.035, mat(C.yellow), -0.18, 0.38, 0.86, undefined, undefined, g);
      const pane = new THREE.MeshPhysicalMaterial({ color: "#ffe08a", emissive: "#ffc94d", emissiveIntensity: 0.55 }); box(0.5, 0.5, 0.05, mat(C.white), 0.32, 0.5, 0.79, 0.02, undefined, g); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) box(0.19, 0.19, 0.04, pane, 0.21 + a * 0.22, 0.54 + b * 0.22, 0.815, 0.01, undefined, g);
      add(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 28), pane, 0, 1.5, 0.79, [Math.PI / 2, 0, 0], g);
      for (const x of [-0.72, 0.72]) ball(0.17, mat("#5b9a55", { roughness: 0.9 }), x, 0.12, 0.92, undefined, undefined, g);
    };
    house(-1.55, -0.7, 0.3, 1.05, "#7fa3d0", C.deep, C.coral); house(1.45, -0.55, -0.35, 1, "#f2b8ac", "#a8503f", C.deep); house(-0.05, 0.75, -0.05, 1.2, "#fbfaf6", C.slate, C.yellow);
    for (const [x, z, s] of [[-2.7, 0.1, 1], [2.55, 0.2, 1.15], [1.3, 1.25, 0.62]]) { cyl(0.07 * s, 0.09 * s, 0.6 * s, mat("#8c5a31"), x, 0, z); ball(0.48 * s, mat("#5b9a55", { roughness: 0.9 }), x, 1.05 * s, z, [1, 1.25, 1]); }
  },
  dog({ makeDog, cyl, add, mat, C, group, ball }, frame) {
    makeDog(-0.1, 0.03, 0, -0.25, 1.7, frame && bark(+frame));
    const s = new THREE.Shape(), n = 10; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.62 : 1.25; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
    const star = (x, y, z, k, r) => add(new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.16, bevelThickness: 0.14, bevelSegments: 8 }), mat("#ffffff", { roughness: 0.25, clearcoat: 0.6, emissive: "#ffffff", emissiveIntensity: 0.38 }), x, y, z, [0, -0.25, r]).scale.setScalar(k);
    star(1.75, 1.15, -0.7, 0.92, -0.12); star(-1.75, 2.6, -0.8, 0.5, 0.25); star(1.3, 3.0, -0.8, 0.34, 0.2);
  },
  bucket({ lathe, tube, ball, box, mat, C, group, blueM, rnd, steelM, add }) {
    lathe([[0, 0], [0.92, 0], [0.98, 0.06], [1.22, 1.75], [1.32, 1.78], [1.32, 1.9], [1.14, 1.9], [0.9, 0.1], [0, 0.1]], mat("#5f9fe0", { side: THREE.DoubleSide, roughness: 0.25, clearcoat: 0.5 }), 0, 0, 0);
    const foam = mat("#ffffff", { roughness: 0.25 }); ball(1.08, foam, 0, 1.72, 0, [1, 0.42, 1]); for (let i = 0; i < 40; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd()) * 1.02; ball(rnd(0.14, 0.38), foam, Math.cos(a) * r, 1.95 + rnd(0, 0.42) * (1.1 - r), Math.sin(a) * r); } for (const [x, y, z, r] of [[-1.02, 1.62, 0.72, 0.2], [-0.92, 1.35, 0.78, 0.15], [0.5, 1.72, 1.12, 0.24], [0.62, 1.42, 1.06, 0.15]]) ball(r, foam, x, y, z);
    tube([[-1.27, 1.8, 0], [-1.05, 0.95, 0.95], [0, 0.55, 1.35], [1.05, 0.95, 0.95], [1.27, 1.8, 0]], 0.04, steelM); add(new THREE.CapsuleGeometry(0.09, 0.5, 6, 16), mat(C.wood), 0, 0.56, 1.36, [0, 0, Math.PI / 2]);
    const q = group(0.55, 1.9, -0.25, [0, -0.35, -0.42]); add(new THREE.CapsuleGeometry(0.13, 1.4, 8, 20), mat(C.yellow, { roughness: 0.3 }), 0, 0.75, 0, undefined, q); box(1.9, 0.3, 0.22, mat(C.yellow, { roughness: 0.3 }), 0, 1.6, 0, 0.1, undefined, q); box(2.05, 0.16, 0.08, mat(C.ink), 0, 1.86, 0, 0.03, undefined, q);
    const s = group(1.6, 0, 0.75, [0, 0.4, 0]); box(1.0, 0.34, 0.66, mat(C.yellow, { roughness: 1 }), 0, 0, 0, 0.1, undefined, s); box(1.0, 0.13, 0.66, mat("#4f8a4b", { roughness: 1 }), 0, 0.32, 0, 0.05, undefined, s); ball(0.16, foam, 0.1, 0.52, 0.1, undefined, undefined, s); ball(0.11, foam, -0.15, 0.5, 0.16, undefined, undefined, s);
  },
};
// The hero's squeegee, seen flat on: rubber along the top, handle hanging down.
props.wiper = ({ box, add, mat, C, group, brass, ball }) => {
  const blue = mat("#4f93dc", { roughness: 0.18, clearcoat: 1 }), dark = mat(C.ink, { roughness: 0.5 });
  box(3.9, 0.3, 0.1, dark, 0, 4.72, 0.06, 0.04); box(3.7, 0.36, 0.34, blue, 0, 4.42, 0, 0.13);
  box(1.5, 0.34, 0.4, blue, 0, 4.2, 0, 0.15); box(0.62, 0.62, 0.42, blue, 0, 3.72, 0, 0.18);
  add(new THREE.CapsuleGeometry(0.27, 2.7, 12, 32), mat(C.yellow, { roughness: 0.3, clearcoat: 0.6 }), 0, 2.2, 0);
  for (let i = 0; i < 4; i++) add(new THREE.TorusGeometry(0.272, 0.035, 10, 40), blue, 0, 1.3 + i * 0.2, 0, [Math.PI / 2, 0, 0]);
  add(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 36), blue, 0, 3.52, 0);
};
export const still = (name, frame) => { const scene = new THREE.Scene(); props[name](kit(scene), frame); return scene; };

/** The dog's frames. 0 to 11 is one bark: he dips, throws his head back, and lands. 12 to 19 goes round and round: pleased with himself, tail going. */
export const BARK = 12, HAPPY = 8;
const ease = t => t * t * (3 - 2 * t), key = (t, ...keys) => { const i = keys.findIndex(k => k[0] >= t); if (i < 1) return keys[i ? keys.length - 1 : 0][1]; const [a, x] = keys[i - 1], [b, y] = keys[i]; return x + (y - x) * ease((t - a) / (b - a)); };
export const bark = f => {
  if (f >= BARK) { const a = ((f - BARK) / HAPPY) * Math.PI * 2; return { mouth: 0.42 + 0.1 * Math.sin(a * 2), nod: -0.07 + 0.025 * Math.sin(a * 2), tip: 0.05 * Math.sin(a), ears: 0.07 + 0.05 * Math.sin(a * 2), tail: 0.42 * Math.sin(a), hop: 0.008 * (1 + Math.sin(a * 2)) }; }
  const t = f / BARK;
  return {
    mouth: key(t, [0, 0], [0.17, 0.08], [0.34, 1], [0.5, 0.95], [0.75, 0.1], [1, 0]),
    nod: key(t, [0, 0], [0.17, 0.16], [0.36, -0.27], [0.5, -0.23], [0.78, 0.07], [1, 0]),
    lean: key(t, [0, 0], [0.17, 0.05], [0.36, -0.13], [0.52, -0.1], [0.8, 0.02], [1, 0]),
    hop: key(t, [0, 0], [0.17, -0.02], [0.4, 0.075], [0.7, 0], [1, 0]),
    push: key(t, [0, 0], [0.17, -0.03], [0.36, 0.07], [0.7, 0], [1, 0]),
    ears: key(t, [0, 0], [0.2, -0.05], [0.42, 0.62], [0.62, 0.3], [0.82, -0.06], [1, 0]),
    tail: 0.4 * Math.sin(t * Math.PI * 2),
  };
};
