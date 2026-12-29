// The hero kitchen, modelled from simple shapes. One model, two states: ?dirty and clean.
// Units: 1 = 100 px of the 660 x 930 house window. The front of the room is z = 0.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const C = { yellow: "#ffc01c", slate: "#54759f", deep: "#2f4c73", ink: "#1f3654", wall: "#bdd3ea", white: "#f6f4ee", steel: "#b9c2cc", wood: "#c98f52", woodDark: "#8c5a31", leaf: "#4f8a4b", coral: "#e8604c" };

/** The shared toolbox: every shape in the kitchen and in the props is built from these. */
export function kit(scene) {
  let seed = 7;
  const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + ((seed - 1) / 2147483646) * (b - a); };
  const mats = new Map();
  const mat = (color, o = {}) => {
    const k = color + JSON.stringify(o);
    if (!mats.has(k)) mats.set(k, new THREE.MeshPhysicalMaterial({ color, roughness: 0.55, ...o }));
    return mats.get(k);
  };
  const add = (geo, m, x = 0, y = 0, z = 0, r = [0, 0, 0], parent = scene) => {
    const n = new THREE.Mesh(geo, typeof m === "string" ? mat(m) : m);
    n.position.set(x, y, z); n.rotation.set(...r); parent.add(n); return n;
  };
  // x and z are centres, y is the underside.
  const box = (w, h, d, m, x, y, z, r = 0.05, rot, p) => add(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y + h / 2, z, rot, p);
  const cyl = (r1, r2, h, m, x, y, z, rot, p) => add(new THREE.CylinderGeometry(r1, r2, h, 40), m, x, y + h / 2, z, rot, p);
  const ball = (r, m, x, y, z, s = [1, 1, 1], rot, p) => { const n = add(new THREE.SphereGeometry(r, 36, 24), m, x, y, z, rot, p); n.scale.set(...s); return n; };
  const lathe = (pts, m, x, y, z, rot, p) => add(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), 48), typeof m === "string" ? mat(m, { side: THREE.DoubleSide }) : m, x, y, z, rot, p);
  const tube = (pts, r, m, closed = false, p) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q)), closed), Math.max(24, pts.length * 10), r, 10, closed), m, 0, 0, 0, [0, 0, 0], p);
  const group = (x, y, z, rot = [0, 0, 0], s = 1, p = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(...rot); g.scale.setScalar(s); p.add(g); return g; };

  const brass = mat(C.yellow, { roughness: 0.25 }), black = mat("#20262e", { roughness: 0.25 }), enamel = mat("#fbfaf6", { roughness: 0.2, clearcoat: 0.6 });
  /* Reusable things */
  const plate = (r, m, x, y, z, rot, p) => lathe([[0, 0], [r * 0.55, 0], [r * 0.7, 0.03], [r, 0.075], [r, 0.095], [r * 0.68, 0.05], [0, 0.03]], m, x, y, z, rot, p);
  const bowl = (r, m, x, y, z, rot, p) => lathe([[0, 0], [r * 0.45, 0], [r * 0.8, r * 0.3], [r, r * 0.72], [r * 0.94, r * 0.72], [r * 0.74, r * 0.34], [r * 0.4, 0.05], [0, 0.05]], m, x, y, z, rot, p);
  const pot = (r, h, m, x, y, z, rot = [0, 0, 0], p = scene) => {
    const g = group(x, y, z, rot, 1, p);
    lathe([[0, 0], [r * 0.95, 0], [r, 0.05], [r, h], [r + 0.03, h], [r + 0.03, h + 0.03], [r - 0.04, h + 0.03], [r - 0.04, 0.05], [0, 0.05]], m, 0, 0, 0, undefined, g);
    for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.09, 0.025, 8, 20), m, s * (r + 0.05), h * 0.75, 0, [Math.PI / 2, 0, 0], g);
    return g;
  };
  const mug = (m, x, y, z, rot = [0, 0, 0], s = 1) => { const g = group(x, y, z, rot, s); lathe([[0, 0], [0.13, 0], [0.14, 0.3], [0.115, 0.3], [0.11, 0.04], [0, 0.04]], m, 0, 0, 0, undefined, g); add(new THREE.TorusGeometry(0.08, 0.022, 8, 20), m, 0.16, 0.16, 0, undefined, g); return g; };
  const china = mat("#fbfaf6", { roughness: 0.15, clearcoat: 0.8, side: THREE.DoubleSide });
  const steelM = mat("#c9d0d8", { roughness: 0.16, metalness: 0.85, side: THREE.DoubleSide });
  const coralM = mat(C.coral, { roughness: 0.25, side: THREE.DoubleSide }), blueM = mat(C.deep, { roughness: 0.25, side: THREE.DoubleSide }), yelM = mat(C.yellow, { roughness: 0.25, side: THREE.DoubleSide });

  const brown = mat("#9a6238", { roughness: 0.95 });
  /** The dog. `pose` moves his parts, and with none he sits still: hop, lean, nod, tip, push, mouth, ears, tail. */
  const makeDog = (x, y, z, turn, size, pose) => {
  const dog = group(x, y, z, [0, turn, 0], size), at = { hop: 0, lean: 0, nod: 0, tip: 0, push: 0, mouth: 0, ears: 0, tail: 0, ...pose };
  const fur = mat("#f2e6d2", { roughness: 0.95 }), nose = mat("#22201f", { roughness: 0.2 });
  // A part that turns about its joint while its shapes keep the dog's own measurements.
  const joint = (px, py, pz, rot, p) => group(-px, -py, -pz, [0, 0, 0], 1, group(px, py, pz, rot, 1, p));
  const body = joint(0, 0.05, -0.1, [at.lean, 0, 0], dog), head = joint(0, 1.02, -0.02, [at.nod, 0, at.tip], body);
  dog.position.y += at.hop * size; head.parent.position.z += at.push;
  ball(0.42, fur, 0, 0.5, -0.12, [0.92, 1.15, 0.95], undefined, body); ball(0.3, fur, 0, 0.72, 0.08, [1, 1.1, 0.9], undefined, body);
  for (const s of [-1, 1]) {
    ball(0.12, fur, s * 0.19, 0.28, 0.27, [0.9, 2.1, 0.9], undefined, body); ball(0.14, fur, s * 0.2, 0.09, 0.36, [1, 0.65, 1.35], undefined, body);
    ball(0.2, brown, s * 0.36, 0.2, 0, [0.8, 1, 1.3], undefined, dog); ball(0.13, fur, s * 0.42, 0.08, 0.22, [1, 0.6, 1.5], undefined, dog);
    ball(0.15, brown, s * 0.4, 1.33, 0.02, [0.55, 1.7, 0.9], [0, 0, s * 0.28], joint(s * 0.34, 1.55, 0.02, [0, 0, s * at.ears], head));
    ball(0.052, nose, s * 0.14, 1.42, 0.385, undefined, undefined, head);
  }
  ball(0.4, fur, 0, 1.36, 0.04, [1, 0.92, 0.95], undefined, head); ball(0.2, fur, 0, 1.23, 0.37, [1.1, 0.8, 1], undefined, head); ball(0.075, nose, 0, 1.31, 0.56, [1.25, 0.85, 0.8], undefined, head);
  ball(0.17, brown, 0.17, 1.46, 0.24, [1, 1.15, 0.85], undefined, head);
  const jaw = joint(0, 1.2, 0.2, [at.mouth * 0.62, 0, 0], head);
  // Shut, his tongue sticks out under his nose. Open, it lies in his mouth and hangs over his lip.
  const pink = mat("#e88585", { roughness: 0.4 }), out = Math.min(1, at.mouth * 4);
  ball(0.07, pink, 0, 1.07 + out * 0.03, 0.47 + out * 0.055, [0.9 + out * 0.1, 1.3 - out * 0.25, 0.45], [0.35 - out * 0.45, 0, 0], jaw);
  if (at.mouth) {
    ball(0.17, fur, 0, 1.1, 0.36, [1, 0.42, 1], undefined, jaw); ball(0.09, pink, 0, 1.15, 0.41, [1.05, 0.45, 1.25], undefined, jaw);
    ball(0.155, mat("#5e2024", { roughness: 0.7 }), 0, 1.13, 0.34, [1, 0.3 + at.mouth * 0.62, 1.02], [at.mouth * 0.3, 0, 0], head);
  }
  add(new THREE.TorusGeometry(0.29, 0.045, 10, 32), mat(C.coral), 0, 1.0, 0.04, [Math.PI / 2 - 0.12, 0, 0], body); ball(0.07, brass, 0, 0.93, 0.34, [1, 1, 0.5], undefined, body);
  tube([[0.1, 0.35, -0.42], [0.42, 0.45, -0.6], [0.62, 0.75, -0.6]], 0.07, fur, false, joint(0.1, 0.35, -0.42, [0, 0, at.tail], dog));
  return dog;
  };
  return { C, rnd, mat, add, box, cyl, ball, lathe, tube, group, brass, black, enamel, plate, bowl, pot, mug, china, steelM, coralM, blueM, yelM, brown, makeDog };
}

/** The empty house every room is built in: walls, roof beams, the rail and the lamp. */
export const DEPTH = 4;
export function shell(k, dirty, wall = C.wall) {
  const { mat, add, box, lathe, tube, group } = k, D = DEPTH;
  /* The shell: the logo's house outline pushed back into a room */
  const out = [[-2.7, 0], [2.7, 0], [2.7, 6], [3.3, 6], [3.3, 6.8], [0, 9.3], [-3.3, 6.8], [-3.3, 6], [-2.7, 6]];
  const wallM = mat(wall, { roughness: 0.9 });
  add(new THREE.ShapeGeometry(new THREE.Shape(out.map(q => new THREE.Vector2(...q)))), wallM, 0, 0, -D);
  for (let i = 1; i < out.length; i++) {
    const [a, b] = [out[i], out[(i + 1) % out.length]], g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([a[0], a[1], 0, b[0], b[1], 0, b[0], b[1], -D, a[0], a[1], -D], 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    const roof = i === 4 || i === 5;
    add(g, roof ? mat(C.white, { side: THREE.DoubleSide, roughness: 0.9 }) : mat(wall, { side: THREE.DoubleSide, roughness: 0.9 }));
  }
  // Roof beams and a rail for hanging pans
  for (const s of [-1, 1]) for (const z of [-0.9, -2.6]) { const L = Math.hypot(3.3, 2.5); box(L, 0.16, 0.2, C.wood, s * 1.62, 7.86, z, 0.03, [0, 0, -s * Math.atan2(2.5, 3.3)]); }
  box(6.5, 0.2, 0.24, C.wood, 0, 6.02, -2.6, 0.04);
  // Lamp
  const cord = [[-0.0, 9.1, -1.5], [0, 8.0, -1.5], [0, 7.35, -1.5]]; tube(cord, 0.018, C.ink);
  const lamp = group(0, 6.75, -1.5, [0, 0, dirty ? 0.16 : 0]);
  lathe([[0.06, 0.62], [0.14, 0.56], [0.2, 0.42], [0.52, 0.1], [0.56, 0]], mat(C.deep, { side: THREE.DoubleSide, roughness: 0.35 }), 0, 0, 0, undefined, lamp);
  add(new THREE.SphereGeometry(0.15, 24, 18), new THREE.MeshPhysicalMaterial({ color: "#fff3c9", emissive: "#ffdf8a", emissiveIntensity: dirty ? 1.2 : 6 }), 0, 0.08, 0, undefined, lamp);
}

/** Ways to make a mess. */
export function mess(k) {
  const { rnd, mat, add, ball, tube, group, plate, china, coralM, blueM, yelM } = k;
  const goo = c => mat(c, { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.1 });
  const sauce = goo("#d8541a"), slime = goo("#7d8f2c"), brownGoo = goo("#6a4420"), cream = goo("#efe2bd"), mustard = goo("#d79a12");
  const blobGeo = (r, h, wob = 0.28, sx = 1) => {
    const n = 26, p = []; const a1 = rnd(0, 6), a2 = rnd(0, 6), a3 = rnd(0, 6);
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, q = r * (1 + wob * (0.5 * Math.sin(3 * a + a1) + 0.35 * Math.sin(5 * a + a2) + 0.3 * Math.sin(8 * a + a3))); p.push(new THREE.Vector2(Math.cos(a) * q * sx, Math.sin(a) * q)); }
    const s = new THREE.Shape(); s.setFromPoints(new THREE.SplineCurve([...p, p[0]]).getPoints(120));
    const g = new THREE.ExtrudeGeometry(s, { depth: h * 0.3, bevelEnabled: true, bevelThickness: h * 0.7, bevelSize: h * 0.9, bevelSegments: 5 }); return g;
  };
  const puddle = (r, m, x, y, z, sx = 1.2, h = 0.035) => add(blobGeo(r, h, 0.3, sx), m, x, y, z, [-Math.PI / 2, 0, rnd(0, 0)]);
  const splat = (r, m, x, y, z, sx = 1, ry = 0) => { add(blobGeo(r, 0.03, 0.5, sx), m, x, y, z, [0, ry, 0]); for (let i = 0; i < 7; i++) { const a = rnd(0, 6.28), d = r * rnd(1.3, 2.3); ball(r * rnd(0.08, 0.2), m, x + Math.cos(a) * d, y + Math.sin(a) * d, z + 0.02, [1, 1, 0.4]); } };
  const drips = (m, x, y, z, w, n, max = 0.8) => { for (let i = 0; i < n; i++) { const L = rnd(0.2, 1) * max, r = rnd(0.028, 0.06), px = x - w / 2 + (w * (i + 0.5)) / n + rnd(-0.03, 0.03); add(new THREE.CapsuleGeometry(r, L, 6, 14), m, px, y - L / 2, z, undefined).scale.z = 0.6; ball(r * 1.35, m, px, y - L, z + 0.01, [1, 1.25, 0.7]); } };
  const noodles = (x, y, z, r, n, m = mat("#eccb77", { roughness: 0.35 })) => { for (let i = 0; i < n; i++) { const p = []; const a0 = rnd(0, 6); for (let k = 0; k < 7; k++) p.push([x + Math.cos(a0 + k * 0.9) * r * rnd(0.3, 1), y + rnd(0, 0.16) * (1 - k / 9), z + Math.sin(a0 + k * 0.9) * r * rnd(0.3, 0.9)]); tube(p, 0.024, m); } };
  const stained = (r, x, y, z, rot, m = [china, coralM, blueM, yelM][Math.floor(rnd(0, 4))]) => { const g = group(x, y, z, rot); plate(r, m, 0, 0, 0, undefined, g); add(blobGeo(r * 0.45, 0.02, 0.4), [sauce, mustard, brownGoo, slime][Math.floor(rnd(0, 4))], rnd(-0.05, 0.05), 0.055, rnd(-0.05, 0.05), [-Math.PI / 2, 0, 0], g); };
  const paws = list => { const mud = mat("#54371f", { roughness: 0.6 }); list.forEach(([x, z, r, y = 0.012]) => { const g = group(x, y, z, [0, r, 0]); ball(0.12, mud, 0, 0, 0, [1.1, 0.1, 0.9], undefined, g); [[-0.14, -0.1], [-0.05, -0.17], [0.05, -0.17], [0.14, -0.1]].forEach(([a, b]) => ball(0.048, mud, a, 0, b, [0.9, 0.2, 1.2], undefined, g)); }); };
  const cobweb = () => {
  const web = mat("#e9e6dc", { roughness: 1 });
  for (const s of [-1, 1]) { const o = [s * 0.12, 9.0, -0.5]; const arms = [[s * 2.6, 7.3], [s * 2.0, 6.95], [s * 1.2, 6.9], [s * 0.55, 7.0]].map(([x, y]) => [x, y, -0.5]); arms.forEach(a => tube([o, [(o[0] + a[0]) / 2, (o[1] + a[1]) / 2 - 0.02, -0.5], a], 0.008, web)); for (let k = 1; k < 6; k++) { const f = k / 6; const at = a => [o[0] + (a[0] - o[0]) * f, o[1] + (a[1] - o[1]) * f, -0.5]; for (let i = 0; i < 3; i++) { const p = at(arms[i]), q = at(arms[i + 1]); tube([p, [(p[0] + q[0]) / 2 , (p[1] + q[1]) / 2 + 0.09 * f, -0.5], q], 0.006, web); } } if (s > 0) break; }
  ball(0.075, mat("#2a2523"), 0.9, 7.35, -0.48); for (let i = 0; i < 8; i++) { const s = i < 4 ? -1 : 1, k = i % 4; tube([[0.9, 7.35, -0.48], [0.9 + s * 0.12, 7.44 - k * 0.04, -0.46], [0.9 + s * (0.17 + (k % 2) * 0.03), 7.32 - k * 0.05, -0.46]], 0.009, mat("#2a2523")); }
  };
  const film = (w, h, x, y, z, draw, rot = [0, 0, 0]) => { const c = document.createElement("canvas"); c.width = w * 260; c.height = h * 260; draw(c.getContext("2d"), c.width, c.height); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; add(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ map: t, transparent: true, roughness: 0.75, side: THREE.DoubleSide }), x, y, z, rot); };
  const smudge = (g, w, h, n, a, cols = ["90,68,34", "70,58,30", "110,88,48"]) => { for (let i = 0; i < n; i++) { const r = rnd(0.08, 0.34) * Math.min(w, h), x = rnd(0, w), y = rnd(0, h), q = g.createRadialGradient(x, y, 0, x, y, r); const c = cols[i % cols.length]; q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } };
  return { goo, sauce, slime, brownGoo, cream, mustard, blobGeo, puddle, splat, drips, noodles, stained, film, smudge, paws, cobweb };
}

export function kitchen(dirty, withDog = true) {
  const scene = new THREE.Scene(), k = kit(scene), D = DEPTH;
  shell(k, dirty);
  const { C, rnd, mat, add, box, cyl, ball, lathe, tube, group, brass, black, enamel, plate, bowl, pot, mug, china, steelM, coralM, blueM, yelM, brown, makeDog } = k;

  // Checkered floor
  const T = 0.675;
  for (let i = 0; i < 8; i++) for (let k = 0; k < 6; k++) box(T - 0.02, 0.06, T - 0.02, mat((i + k) % 2 ? C.white : "#6f8fb6", { roughness: 0.25 }), -2.7 + T * (i + 0.5), -0.06, -T * (k + 0.5), 0.01);
  add(new THREE.PlaneGeometry(5.4, 4), "#8b97a6", 0, -0.05, -2, [-Math.PI / 2, 0, 0]);

  /* Splashback tiles */
  for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
    const w = 0.44, x = -2.62 + c * 0.47 + (r % 2 ? 0.2 : 0);
    if (x > 1.05) continue;
    box(w, 0.25, 0.05, mat(C.white, { roughness: 0.18 }), x + w / 2 - 0.05, 2.2 + r * 0.275, -D + 0.02, 0.02);
  }

  /* Counters */
  const cz = -3.2, front = -2.4;
  const cab = mat(C.slate, { roughness: 0.4 }), face = mat("#6485b1", { roughness: 0.38 });
  box(2.0, 1.9, 1.5, cab, -1.7, 0.12, cz, 0.03); box(1.9, 0.14, 1.35, C.ink, -1.7, 0, cz);
  box(2.1, 0.17, 1.66, mat(C.white, { roughness: 0.2 }), -1.7, 2.02, cz + 0.02, 0.05);
  // Doors and a drawer
  const open = dirty ? 0.95 : 0;
  { const g = group(-2.66, 0.2, front - 0.03, [0, -open * 0.0, 0]); box(0.93, 1.25, 0.09, face, 0.48, 0, 0, 0.04, undefined, g); box(0.05, 0.3, 0.09, brass, 0.83, 0.8, 0.08, 0.02, undefined, g); }
  { const g = group(-0.74, 0.2, front - 0.03, [0, open, 0]); box(0.93, 1.25, 0.09, face, -0.48, 0, 0, 0.04, undefined, g); box(0.05, 0.3, 0.09, brass, -0.83, 0.8, 0.08, 0.02, undefined, g); }
  box(1.9, 0.42, 0.09, face, -1.7, 1.52, front - 0.03, 0.04); box(0.5, 0.06, 0.09, brass, -1.7, 1.71, front + 0.05, 0.02);
  // Sink, tap and window
  box(1.15, 0.05, 0.8, mat("#8d99a7", { roughness: 0.25, metalness: 0.6 }), -1.75, 2.17, cz + 0.05, 0.02);
  box(1.0, 0.03, 0.66, mat("#5d6977", { roughness: 0.3, metalness: 0.5 }), -1.75, 2.21, cz + 0.05, 0.01);
  tube([[-1.75, 2.2, -3.72], [-1.75, 2.75, -3.72], [-1.75, 2.95, -3.5], [-1.75, 2.75, -3.33]], 0.045, mat(C.steel, { metalness: 0.9, roughness: 0.15 }));
  const win = group(-1.7, 3.75, -D + 0.05);
  box(1.62, 1.55, 0.1, C.white, 0, 0, 0, 0.04, undefined, win);
  const sky = new THREE.MeshPhysicalMaterial({ color: dirty ? "#a3a58c" : "#a5daf7", roughness: dirty ? 0.9 : 0.1, emissive: dirty ? "#8c8b68" : "#a5daf7", emissiveIntensity: dirty ? 0.12 : 0.5 });
  for (const [x, y] of [[-0.36, 0.13], [0.36, 0.13], [-0.36, 0.82], [0.36, 0.82]]) box(0.63, 0.6, 0.06, sky, x, y, 0.05, 0.02, undefined, win);
  box(1.8, 0.09, 0.32, C.white, 0, -0.08, 0.12, 0.03, undefined, win);

  /* Stove and hood */
  
  const S = 0.2;
  box(1.66, 2.05, 1.55, enamel, S, 0.1, cz + 0.02, 0.07); box(1.5, 0.12, 1.4, black, S, 0, cz);
  box(1.66, 0.09, 1.5, black, S, 2.15, cz + 0.02, 0.04);
  box(1.66, 0.5, 0.14, enamel, S, 2.2, -3.86, 0.05);
  const door = group(S, 0.32, front + 0.03, [dirty ? 0.42 : 0, 0, 0]);
  box(1.46, 1.15, 0.1, enamel, 0, 0, 0, 0.06, undefined, door); box(1.05, 0.62, 0.04, black, 0, 0.2, 0.055, 0.05, undefined, door);
  tube([[-0.55, 1.0, 0.05], [-0.55, 1.0, 0.18], [0.55, 1.0, 0.18], [0.55, 1.0, 0.05]], 0.035, mat(C.steel, { metalness: 0.9, roughness: 0.2 }), false, door);
  box(1.3, 0.95, 0.03, black, S, 0.42, front - 0.04, 0.03);
  for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.095, 0.095, 0.1, 28), i === 1 ? brass : mat(C.deep), S - 0.54 + i * 0.36, 1.83, front + 0.08, [Math.PI / 2, 0, 0]);
  for (const [x, z] of [[-0.4, -3.45], [0.42, -3.45], [-0.4, -2.85], [0.42, -2.85]]) add(new THREE.TorusGeometry(0.22, 0.03, 10, 36), mat("#4b535d", { metalness: 0.6, roughness: 0.4 }), S + x, 2.26, z, [Math.PI / 2, 0, 0]);
  { const g = new THREE.CylinderGeometry(0.42, 1.18, 0.75, 4, 1); g.rotateY(Math.PI / 4); g.scale(1, 1, 0.75); add(g, mat(C.yellow, { roughness: 0.3, flatShading: true }), S, 4.62, -3.42); }
  box(1.72, 0.16, 1.28, mat(C.yellow, { roughness: 0.3 }), S, 4.13, -3.42, 0.04); box(0.55, 1.3, 0.55, mat(C.yellow, { roughness: 0.3 }), S, 4.85, -3.6, 0.04);

  /* Fridge */
  const F = 1.9, fr = mat(C.yellow, { roughness: 0.22, clearcoat: 0.7, clearcoatRoughness: 0.2 });
  box(1.5, 4.45, 1.5, fr, F, 0.1, cz + 0.05, 0.16); box(1.3, 0.14, 1.3, C.ink, F, 0, cz);
  const fz = cz + 0.84;
  box(1.46, 2.72, 0.16, fr, F, 0.24, fz, 0.1); box(1.46, 1.42, 0.16, fr, F, 3.04, fz, 0.1);
  for (const [y, h] of [[2.0, 0.75], [3.22, 0.5]]) box(0.08, h, 0.12, mat(C.steel, { metalness: 0.9, roughness: 0.15 }), F - 0.58, y, fz + 0.14, 0.03);

  /* Open shelf in the loft and on the wall */
  box(1.75, 0.09, 0.5, C.wood, -1.7, 5.5, -3.7, 0.02);

  /* The dog lives here either way. */
  const dog = makeDog(dirty ? -0.55 : -0.62, 0, -1.25, 0.35, 1.02);
  dog.visible = withDog;

  if (!dirty) {
    /* Clean: put away, wiped down, a little proud of itself */
    for (let i = 0; i < 5; i++) plate(0.3, china, -2.15, 5.59 + i * 0.05, -3.7);
    mug(coralM, -1.55, 5.59, -3.66); mug(yelM, -1.2, 5.59, -3.66);
    // Herbs on the sill
    for (const x of [-2.15, -1.7, -1.25]) { cyl(0.13, 0.1, 0.22, C.coral, x, 3.76, -3.78); for (let i = 0; i < 12; i++) ball(0.09, mat(i % 2 ? C.leaf : "#6aa75d", { roughness: 0.8 }), x + rnd(-0.13, 0.13), 4.03 + rnd(0, 0.2), -3.78 + rnd(-0.08, 0.1), [1, 0.7, 1]); }
    bowl(0.34, china, -0.98, 2.19, -2.85); for (const [x, y, z] of [[-1.1, 2.36, -2.85], [-0.88, 2.36, -2.8], [-0.98, 2.38, -2.98], [-0.99, 2.52, -2.86]]) ball(0.125, mat("#ffd23f", { roughness: 0.5 }), x, y, z, [1.18, 0.95, 0.95], [0, rnd(0, 3), 0.2]);
    lathe([[0, 0], [0.1, 0], [0.11, 0.3], [0.04, 0.4], [0.04, 0.5], [0, 0.5]], coralM, -2.48, 2.19, -2.8);
    // Kettle
    { const g = group(S + 0.42, 2.27, -2.85); lathe([[0, 0], [0.27, 0], [0.3, 0.08], [0.24, 0.34], [0.1, 0.43], [0, 0.44]], blueM, 0, 0, 0, undefined, g); ball(0.05, brass, 0, 0.47, 0, undefined, undefined, g); tube([[-0.2, 0.32, 0], [-0.17, 0.62, 0], [0.17, 0.62, 0], [0.2, 0.32, 0]], 0.03, mat(C.wood), false, g); tube([[0.22, 0.14, 0], [0.36, 0.24, 0], [0.42, 0.36, 0]], 0.045, blueM, false, g); }
    pot(0.27, 0.3, steelM, S - 0.4, 2.27, -3.3);
    // Towel on the oven, magnets on the fridge, a hanging row of pans
    box(0.42, 0.7, 0.05, C.coral, S + 0.2, 0.68, front + 0.27, 0.02); for (const y of [0.78, 0.88]) box(0.43, 0.04, 0.06, C.white, S + 0.2, y, front + 0.27, 0.01);
    [[coralM, 1.7, 3.9], [blueM, 2.2, 4.02], [mat(C.white), 2.05, 3.68]].forEach(([m, x, y]) => box(0.2, 0.2, 0.04, m, x, y, fz + 0.1, 0.03));
    [-0.55, 0.05, 0.62].forEach((x, i) => { const r = [0.26, 0.32, 0.22][i]; tube([[x, 6.02, -2.45], [x, 5.62, -2.45]], 0.028, C.ink); const g = group(x, 5.62 - r, -2.45, [Math.PI / 2, 0, 0]); lathe([[0, 0], [r * 0.9, 0], [r, 0.1], [r - 0.03, 0.1], [r * 0.86, 0.03], [0, 0.03]], [steelM, coralM, steelM][i], 0, 0, 0, undefined, g); });
    // Basket on the fridge, plants in the loft
    bowl(0.42, mat(C.wood, { side: THREE.DoubleSide, roughness: 0.9 }), F, 4.56, -3.2); for (let i = 0; i < 16; i++) ball(0.13, mat(i % 2 ? C.leaf : "#6aa75d", { roughness: 0.8 }), F + rnd(-0.34, 0.34), 4.93 + rnd(0, 0.3), -3.2 + rnd(-0.2, 0.25), [1.2, 0.7, 1]);
    for (const x of [-2.4, 2.4]) { lathe([[0, 0], [0.18, 0], [0.25, 0.38], [0.21, 0.38], [0, 0.3]], x < 0 ? yelM : coralM, x, 6.22, -2.5); for (let i = 0; i < 9; i++) { const a = i * 0.7; tube([[x, 6.55, -2.5], [x + Math.cos(a) * 0.2, 6.9, -2.5 + Math.sin(a) * 0.2], [x + Math.cos(a) * 0.45, 6.78 - (i % 3) * 0.12, -2.5 + Math.sin(a) * 0.4]], 0.032, i % 2 ? C.leaf : "#6aa75d"); } }
    // Dog bowl and a round rug
    bowl(0.26, coralM, 0.42, 0.01, -0.8); ball(0.19, brown, 0.42, 0.12, -0.8, [1, 0.45, 1]);
    cyl(1.05, 1.05, 0.035, mat(C.yellow, { roughness: 1 }), -0.62, 0, -1.2); add(new THREE.TorusGeometry(0.86, 0.03, 8, 60), mat(C.white, { roughness: 1 }), -0.62, 0.03, -1.2, [Math.PI / 2, 0, 0]);
    return scene;
  }

  /* Dirty. All of it. */
  const { sauce, slime, brownGoo, cream, mustard, blobGeo, puddle, splat, drips, noodles, stained, film, smudge, cobweb } = mess(k);
  // Sink: a leaning tower of plates
  { let y = 2.22; for (let i = 0; i < 9; i++) { stained(0.36 - (i % 3) * 0.03, -1.95 + Math.sin(i * 1.3) * 0.05 + i * 0.012, y, -3.2, [rnd(-0.1, 0.1), rnd(0, 3), rnd(-0.11, 0.09)]); y += 0.1; } bowl(0.27, coralM, -1.84, y + 0.02, -3.2, [0.1, 0, -0.18]); mug(china, -1.78, y + 0.22, -3.18, [0.1, 0.6, 0.35]); }
  { let y = 2.22; for (let i = 0; i < 4; i++) { bowl(0.29 - i * 0.012, [yelM, china, blueM, china][i], -1.3 + i * 0.015, y, -3.25, [0.05, 0, 0.1 - i * 0.07]); y += 0.15; } }
  pot(0.33, 0.36, steelM, -2.42, 2.2, -2.75, [0, 0, 0.1]); ball(0.3, slime, -2.42, 2.55, -2.75, [1, 0.3, 1]); drips(slime, -2.42, 2.6, -2.42, 0.42, 4, 0.36);
  mug(yelM, -1.5, 2.19, -2.62, [0, 0.5, 1.5]); puddle(0.24, brownGoo, -1.3, 2.2, -2.58, 1.4); drips(brownGoo, -1.35, 2.18, -2.32, 0.6, 5, 0.75);
  puddle(0.18, sauce, -2.0, 2.2, -2.56, 1.6); drips(sauce, -2.05, 2.16, -2.32, 0.4, 3, 0.95);
  stained(0.3, -0.98, 2.22, -2.8, [0.05, 0, 0.08], china); noodles(-0.98, 2.34, -2.8, 0.24, 9); ball(0.13, sauce, -0.96, 2.46, -2.78, [1.2, 0.6, 1]);
  tube([[-0.78, 2.38, -2.7], [-0.7, 2.3, -2.45], [-0.72, 2.0, -2.28], [-0.7, 1.75, -2.26]], 0.024, mat("#eccb77")); tube([[-0.9, 2.38, -2.6], [-0.86, 2.28, -2.4], [-0.88, 2.05, -2.29], [-0.92, 1.9, -2.27]], 0.024, mat("#eccb77"));

  // Stove: it boiled over
  { const g = pot(0.4, 0.5, steelM, S - 0.36, 2.27, -2.95); ball(0.38, sauce, 0, 0.5, 0, [1, 0.38, 1], undefined, g); for (let i = 0; i < 7; i++) ball(rnd(0.05, 0.1), sauce, rnd(-0.22, 0.22), 0.62, rnd(-0.2, 0.25), undefined, undefined, g); }
  drips(sauce, S - 0.36, 2.82, -2.53, 0.62, 7, 0.52); puddle(0.42, sauce, S - 0.3, 2.25, -2.72, 1.3); drips(sauce, S - 0.28, 2.2, front + 0.13, 0.95, 8, 0.95);
  { const g = group(S + 0.48, 2.3, -2.95, [0, -0.5, 0.06]); lathe([[0, 0], [0.32, 0], [0.37, 0.12], [0.34, 0.12], [0.3, 0.03], [0, 0.03]], black, 0, 0, 0, undefined, g); tube([[0.34, 0.1, 0.05], [0.6, 0.14, 0.16], [0.95, 0.16, 0.3]], 0.04, black, false, g); for (const [x, z] of [[-0.1, 0.05], [0.12, -0.05]]) { add(blobGeo(0.14, 0.025, 0.3), mat("#fff8e8", { roughness: 0.3 }), x, 0.05, z, [-Math.PI / 2, 0, 0], g); ball(0.06, mat("#f2a81d", { roughness: 0.2 }), x, 0.09, z, [1, 0.6, 1], undefined, g); } }
  splat(0.21, sauce, S - 0.45, 3.35, -3.92, 1.1); splat(0.15, mustard, S + 0.42, 3.15, -3.92); splat(0.13, sauce, S + 0.1, 3.72, -3.92); drips(sauce, S - 0.45, 3.2, -3.93, 0.4, 5, 0.7);
  splat(0.17, slime, -1.02, 3.12, -3.92); drips(slime, -1.02, 3.02, -3.93, 0.2, 3, 0.45);
  splat(0.12, sauce, S + 0.4, 0.95, front + 0.42); drips(mustard, S + 0.3, 4.14, -2.78, 0.9, 4, 0.2);

  // Fridge: handprints, drips and a takeaway tower on top
  { let y = 4.56; for (const [w, r] of [[1.0, 0.15], [0.96, -0.2], [1.0, 0.05]]) { box(w, 0.13, 0.95, mat("#c79a63", { roughness: 0.95 }), F - 0.05, y, -3.05, 0.02, [0, r, 0]); y += 0.14; } box(0.95, 0.03, 0.9, mat("#b98a53", { roughness: 0.95 }), F - 0.05, y + 0.2, -3.42, 0.01, [-0.8, 0.05, 0]); drips(cream, F + 0.2, 4.86, -2.55, 0.3, 3, 0.42); }
  drips(mustard, F + 0.36, 4.5, fz + 0.09, 0.42, 4, 0.8);

  // Floor
  puddle(0.62, cream, 1.35, 0.01, -1.25, 1.35, 0.03); { const g = group(1.95, 0.24, -1.55, [0, 0.5, Math.PI / 2 - 0.08]); box(0.42, 0.72, 0.42, C.white, 0, -0.36, 0, 0.02, undefined, g); box(0.43, 0.26, 0.43, C.deep, 0, -0.2, 0, 0.02, undefined, g); }
  { const g = group(-2.05, 0, -1.05, [0, 0.25, 0]); lathe([[0, 0], [0.36, 0], [0.46, 1.1], [0.5, 1.1], [0.5, 1.15], [0.42, 1.15], [0.34, 0.05], [0, 0.05]], mat("#7b8794", { side: THREE.DoubleSide, roughness: 0.35, metalness: 0.5 }), 0, 0, 0, undefined, g); ball(0.45, mat("#2b2f36", { roughness: 0.25 }), 0, 1.12, 0, [1, 0.62, 1], undefined, g); for (let i = 0; i < 6; i++) ball(0.17, mat("#2b2f36", { roughness: 0.25 }), Math.cos(i) * 0.32, 1.2, Math.sin(i) * 0.32, [1, 1.2, 1], undefined, g);
    stained(0.26, -1.86, 1.5, -0.86, [0.75, 0, -0.5], china); cyl(0.13, 0.13, 0.34, C.coral, -0.2, 1.38, 0.12, [0.3, 0, 0.5], g); }
  drips(slime, -1.98, 1.14, -0.55, 0.5, 5, 0.65);
  // Pizza box, slices, peel, tins, cereal
  { const g = group(-1.1, 0.02, -0.42, [0, 0.35, 0]); box(1.0, 0.1, 0.8, mat("#d3a972", { roughness: 0.95 }), 0, 0, 0, 0.02, undefined, g); }
  const slice = (x, y, z, ry) => { const g = group(x, y, z, [0, ry, 0]); const s = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.2, 0.52), new THREE.Vector2(-0.2, 0.52)]); add(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.015 }), mat("#f0b63a", { roughness: 0.4 }), 0, 0.03, 0, [-Math.PI / 2, 0, 0], g); add(new THREE.CapsuleGeometry(0.055, 0.42, 6, 12), mat("#c17f3b", { roughness: 0.8 }), 0, 0.05, -0.54, [0, 0, Math.PI / 2], g); for (const [a, b] of [[0.03, -0.4], [-0.07, -0.26], [0.05, -0.18]]) cyl(0.062, 0.062, 0.02, sauce, a, 0.07, b, undefined, g); };
  slice(-1.2, 0.12, -0.18, 0.5); slice(-0.85, 0.12, -0.25, -0.7); slice(0.35, 0.0, -0.35, 1.1);
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4; tube([[0.55, 0.26, -1.7], [0.55 + Math.cos(a) * 0.16, 0.2, -1.7 + Math.sin(a) * 0.16], [0.55 + Math.cos(a) * 0.34, 0.03, -1.7 + Math.sin(a) * 0.34]], 0.05, mat("#f3c62c", { roughness: 0.6 })); }
  { const g = group(0.95, 0.16, -0.5, [0, 0.8, Math.PI / 2]); cyl(0.15, 0.15, 0.4, steelM, 0, -0.2, 0, undefined, g); cyl(0.153, 0.153, 0.28, C.coral, 0, -0.14, 0, undefined, g); }
  puddle(0.34, sauce, 0.55, 0.01, -0.75, 1.5, 0.025); puddle(0.22, brownGoo, -1.65, 0.01, -2.0, 1.4, 0.03); puddle(0.2, slime, 2.35, 0.01, -0.45, 1.2, 0.03);
  { const g = group(2.25, 0.3, -0.85, [0, -0.6, 1.35]); box(0.6, 0.85, 0.24, C.coral, 0, -0.3, 0, 0.02, undefined, g); ball(0.17, mat(C.yellow), 0, 0.12, 0.12, [1, 1, 0.12], undefined, g); }
  for (let i = 0; i < 70; i++) add(new THREE.TorusGeometry(0.045, 0.02, 6, 12), mat(["#e8b04b", "#e8604c", "#d99a3a"][i % 3], { roughness: 0.8 }), 1.75 + rnd(-0.75, 0.35), 0.025 + (i % 5 === 0 ? 0.04 : 0), -0.62 + rnd(-0.35, 0.42), [Math.PI / 2 + rnd(-0.4, 0.4), rnd(0, 1), 0]);
  for (let i = 0; i < 150; i++) box(rnd(0.02, 0.06), 0.025, rnd(0.02, 0.06), ["#8a6239", "#5b3d22", "#caa06a"][i % 3], rnd(-2.6, 2.6), 0.005, rnd(-2.3, -0.05), 0.008, [0, rnd(0, 3), 0]);
  // Muddy paws, coming this way
  const mud = mat("#54371f", { roughness: 0.6 });
  [[-0.1, -2.05, 0.2], [0.35, -1.95, 0.35], [0.2, -1.35, 0.1], [-0.2, -0.75, 0.3], [0.1, -0.35, 0], [-1.75, -0.3, 0.5], [-0.35, -0.2, -0.2], [1.35, -0.25, 0.4]].forEach(([x, z, r]) => { const g = group(x, 0.012, z, [0, r, 0]); ball(0.12, mud, 0, 0, 0, [1.1, 0.1, 0.9], undefined, g); [[-0.14, -0.1], [-0.05, -0.17], [0.05, -0.17], [0.14, -0.1]].forEach(([a, b]) => ball(0.048, mud, a, 0, b, [0.9, 0.2, 1.2], undefined, g)); });
  // The dog helped
  for (const [x, y, z, r] of [[-0.12, 0.62, 0.36, 0.08], [0.16, 0.5, 0.33, 0.06], [-0.22, 1.62, 0.24, 0.075], [0.24, 0.1, 0.5, 0.09], [-0.22, 0.12, 0.5, 0.1]]) ball(r, mud, x, y, z, [1.2, 1, 0.45], undefined, dog);
  ball(0.09, sauce, -0.06, 1.17, 0.54, [1.6, 0.6, 0.4], undefined, dog); tube([[-0.02, 1.13, 0.55], [-0.08, 0.95, 0.6], [0.02, 0.8, 0.58]], 0.022, mat("#eccb77"), false, dog);
  // Loft and wall: crooked shelf, webs, a paint-tin pile
  stained(0.3, -2.1, 5.62, -3.68, [0.1, 0, 0.12]); stained(0.28, -2.06, 5.72, -3.68, [0, 0, -0.12]); mug(coralM, -1.5, 5.75, -3.6, [0, 0, 1.45]); drips(brownGoo, -1.55, 5.5, -3.44, 0.35, 3, 0.45);
  for (const [x, y, z, w, h, c, r] of [[-2.55, 6.22, -2.45, 0.85, 0.55, "#c79a63", 0.1], [-2.35, 6.77, -2.5, 0.6, 0.35, "#b98a53", -0.2], [2.35, 6.22, -2.45, 0.75, 0.42, "#b98a53", -0.1], [2.5, 6.64, -2.5, 0.5, 0.3, "#c79a63", 0.25]]) box(w, h, 0.5, mat(c, { roughness: 0.95 }), x, y, z, 0.02, [0, r, 0]);
  cobweb();

  // Grease film with a message in it
  film(1.4, 2.62, F, 0.24 + 1.36, fz + 0.086, (g, w, h) => {
    g.fillStyle = "rgba(116,94,56,.62)"; g.beginPath(); g.roundRect(0, 0, w, h, 24); g.fill(); g.save(); g.clip(); smudge(g, w, h, 26, 0.3); g.restore();
    g.globalCompositeOperation = "destination-out"; g.lineCap = g.lineJoin = "round"; g.lineWidth = 21; g.strokeStyle = "#000";
    const go = (d, x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 21 / s; g.stroke(new Path2D(d)); g.restore(); };
    go("M0 2C4 30 8 58 13 82C19 62 24 44 30 30C35 48 40 66 46 82C52 56 57 28 60 0M76 84C84 54 90 28 97 2C105 28 113 56 121 84M84 57C95 54 106 54 114 55M172 12C160 -4 136 0 137 21C138 42 174 40 173 63C172 86 145 88 134 72M191 1C190 28 191 56 193 85M229 -2C228 28 229 54 231 83M192 43C204 40 217 40 229 41", w * 0.2, h * 0.36, 1.13);
    go("M2 92C4 60 7 30 11 2C22 24 32 44 42 60C52 42 62 22 74 0C78 30 81 60 83 90M160 4C142 2 124 3 110 5C110 32 111 62 113 90C130 90 147 88 164 85M111 47C125 45 138 44 151 45", w * 0.26, h * 0.56, 1.2);
  });
  film(1.4, 1.34, F, 3.75, fz + 0.086, (g, w, h) => { g.fillStyle = "rgba(116,94,56,.42)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 16, 0.3); });
  film(5.4, 6, 0, 3, -D + 0.07, (g, w, h) => { g.fillStyle = "rgba(122,104,62,.34)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 46, 0.34); g.fillStyle = "rgba(80,60,30,.35)"; for (let i = 0; i < 40; i++) g.fillRect(rnd(0, w), rnd(0, h * 0.5), rnd(3, 9), rnd(80, 420)); });
  film(1.95, 1.9, -1.7, 1.1, front + 0.03, (g, w, h) => { g.fillStyle = "rgba(96,78,46,.36)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 22, 0.34); });
  film(5.4, 4, 0, 0.012, -2, (g, w, h) => { g.fillStyle = "rgba(110,88,50,.4)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 60, 0.42); }, [-Math.PI / 2, 0, 0]);
  return scene;
}
