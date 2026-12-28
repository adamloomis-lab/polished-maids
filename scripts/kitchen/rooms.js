// The other rooms behind the hero window, built with the kitchen's own shapes, and the dog on the run.
import * as THREE from "three";
import { DEPTH as D, kit, mess, shell } from "./scene.js";

const letters = { H: "M0 0V80M46 0V80M0 40H46", E: "M44 0H0V80H44M0 40H36", L: "M0 0V80H42", P: "M0 80V0H26C54 0 54 44 26 44H0", Y: "M0 0L24 38L48 0M24 38V80", U: "M0 0V54C0 88 46 88 46 54V0", C: "M46 12C34 -8 0 -4 0 40C0 84 34 88 46 68", K: "M0 0V80M46 0L2 44L46 80" };
/** A word dragged through the dirt with a finger. */
const finger = (g, word, x, y, s, width = 15) => {
  g.save(); g.globalCompositeOperation = "destination-out"; g.lineCap = g.lineJoin = "round"; g.lineWidth = width; g.strokeStyle = "#000";
  [...word].forEach((c, i) => { g.save(); g.translate(x + i * 70 * s, y + (i % 2) * 7); g.rotate((i % 2 ? 1 : -1) * 0.05); g.scale(s, s); g.stroke(new Path2D(letters[c])); g.restore(); });
  g.restore();
};
const window4 = (k, dirty, x, y, w = 1.62) => {
  const { C, box, group } = k, g = group(x, y, -D + 0.05);
  box(w, 1.55, 0.1, C.white, 0, 0, 0, 0.04, undefined, g);
  const sky = new THREE.MeshPhysicalMaterial({ color: dirty ? "#a3a58c" : "#a5daf7", roughness: dirty ? 0.9 : 0.1, emissive: dirty ? "#8c8b68" : "#a5daf7", emissiveIntensity: dirty ? 0.12 : 0.5 });
  const pw = w / 2 - 0.18;
  for (const [a, b] of [[-1, 0.13], [1, 0.13], [-1, 0.82], [1, 0.82]]) box(pw, 0.6, 0.06, sky, (a * w) / 4.5, b, 0.05, 0.02, undefined, g);
  box(w + 0.18, 0.09, 0.32, C.white, 0, -0.08, 0.12, 0.03, undefined, g);
};
const leaves = (k, x, y, z, n, spread, r = 0.13) => { for (let i = 0; i < n; i++) k.ball(r, k.mat(i % 2 ? k.C.leaf : "#6aa75d", { roughness: 0.8 }), x + k.rnd(-spread, spread), y + k.rnd(0, spread), z + k.rnd(-spread * 0.6, spread * 0.6), [1.2, 0.7, 1]); };
/** A dropped piece of clothing: a soft lump with folds. */
const cloth = (k, m, x, y, z, s = 0.3, turn = 0, flat = 0.45) => {
  const g = k.group(x, y, z, [0, turn, 0]);
  k.ball(s, m, 0, s * flat * 0.7, 0, [1.35, flat, 1], undefined, g);
  for (let i = 0; i < 5; i++) { const a = i * 1.3 + turn; k.ball(s * k.rnd(0.35, 0.6), m, Math.cos(a) * s * 0.85, s * flat * k.rnd(0.3, 0.9), Math.sin(a) * s * 0.7, [1.4, 0.55, 0.9], [k.rnd(-0.4, 0.4), a, k.rnd(-0.4, 0.4)], g); }
  return g;
};
const sock = (k, m, x, y, z, turn) => { const g = k.group(x, y, z, [0, turn, 0]); k.add(new THREE.CapsuleGeometry(0.085, 0.34, 6, 14), m, 0, 0.07, 0, [0, 0, Math.PI / 2], g); k.add(new THREE.CapsuleGeometry(0.085, 0.16, 6, 14), m, 0.2, 0.07, 0.1, [Math.PI / 2, 0, 0], g); k.add(new THREE.TorusGeometry(0.085, 0.022, 8, 20), k.mat(k.C.white), -0.2, 0.07, 0, [0, Math.PI / 2, 0], g); };

export function living(dirty, withDog = true) {
  const scene = new THREE.Scene(), k = kit(scene);
  const { C, rnd, mat, add, box, cyl, ball, lathe, tube, group, brass, black, bowl, mug, plate, china, steelM, coralM, blueM, yelM, brown, makeDog } = k;
  shell(k, dirty, "#f3dcae");
  // Floorboards
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) box(0.59, 0.06, 1.6, mat(["#c58a4e", "#b97d43", "#cf965a", "#bd8349"][(i * 3 + j * 2) % 4], { roughness: 0.45 }), -2.4 + i * 0.6, -0.06, -0.3 - j * 1.62 - (i % 2) * 0.5, 0.012);
  add(new THREE.PlaneGeometry(5.4, 4), "#6d4524", 0, -0.05, -2, [-Math.PI / 2, 0, 0]);
  box(5.4, 0.3, 0.07, C.white, 0, 0, -D + 0.04, 0.02);

  // Window and curtains
  window4(k, dirty, -1.62, 3.75);
  const curtain = mat(C.coral, { roughness: 0.9 });
  const rod = group(-1.62, 5.5, -3.72, [0, 0, dirty ? -0.13 : 0]);
  tube([[-1.02, 0, 0], [1.02, 0, 0]], 0.035, mat(C.ink), false, rod); for (const s of [-1, 1]) ball(0.075, brass, s * 1.02, 0, 0, undefined, undefined, rod);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { if (dirty && s > 0 && i > 2) continue; const L = dirty && s > 0 ? 1.1 + i * 0.35 : 1.95; add(new THREE.CapsuleGeometry(0.085, L, 6, 14), curtain, s * (0.93 - i * 0.12), -L / 2 - 0.08, 0.02, [0, 0, dirty ? s * 0.05 : 0], rod); }

  // Sofa
  const sofa = mat(C.slate, { roughness: 0.85 }), seat = mat("#6485b1", { roughness: 0.9 }), sx = -0.95, sz = -3.05;
  box(3.1, 0.62, 1.5, sofa, sx, 0.18, sz, 0.12); box(3.1, 1.55, 0.5, sofa, sx, 0.55, sz - 0.6, 0.2);
  for (const s of [-1, 1]) { box(0.42, 1.2, 1.55, sofa, sx + s * 1.42, 0.18, sz + 0.02, 0.18); for (const z of [-0.55, 0.6]) cyl(0.07, 0.05, 0.2, C.woodDark, sx + s * 1.38, 0, sz + z); }
  const cushion = (x, y, z, m, r = [0, 0, 0], w = 1.2) => box(w, 0.32, 1.08, m, x, y, z, 0.13, r);
  const pillow = (x, y, z, m, r, s = 0.66) => { const n = box(s, s, 0.26, m, x, y, z, 0.12, r); return n; };

  // Television on a low cabinet, a bookshelf above it
  const tx = 1.82;
  box(1.62, 0.85, 1.0, mat(C.white, { roughness: 0.35 }), tx, 0.12, -3.35, 0.05); box(1.5, 0.12, 0.9, C.ink, tx, 0, -3.35);
  for (const s of [-1, 1]) { box(0.74, 0.66, 0.06, mat("#fbfaf6", { roughness: 0.3 }), tx + s * 0.385, 0.22, -2.84, 0.03); ball(0.045, brass, tx + s * 0.1, 0.56, -2.79); }
  box(0.6, 0.06, 0.35, black, tx, 0.97, -3.3, 0.02); box(0.12, 0.2, 0.1, black, tx, 1.0, -3.36, 0.02);
  const tv = group(tx, 1.18, -3.3, [0, -0.12, dirty ? 0.05 : 0]);
  box(1.56, 1.02, 0.12, black, 0, 0, 0, 0.05, undefined, tv);
  box(1.44, 0.9, 0.02, new THREE.MeshPhysicalMaterial(dirty ? { color: "#1b2129", roughness: 0.4 } : { color: "#2f4c73", roughness: 0.08, clearcoat: 1, emissive: "#2f4c73", emissiveIntensity: 0.35 }), 0, 0.06, 0.062, 0.02, undefined, tv);
  for (const y of [3.0, 4.05]) box(1.55, 0.09, 0.5, C.wood, tx, y, -3.72, 0.02);
  const hues = [coralM, blueM, yelM, mat(C.white), mat(C.leaf), mat(C.slate)];
  const books = (x0, y, n, slack = 0) => { let x = x0; for (let i = 0; i < n; i++) { const w = rnd(0.09, 0.15), h = rnd(0.5, 0.74); box(w, h, 0.34, hues[(i * 5 + n) % 6], x + w / 2, y, -3.7, 0.015, [0, 0, slack && i % 3 === 2 ? -0.28 : 0]); x += w + 0.012 + (slack && i % 3 === 2 ? 0.17 : 0); } };

  // Pictures on the wall
  const frame = (x, y, w, h, c, tilt, draw) => { const g = group(x, y, -D + 0.08, [0, 0, dirty ? tilt : 0]); box(w, h, 0.08, C.white, 0, -h / 2, 0, 0.02, undefined, g); box(w - 0.14, h - 0.14, 0.02, mat(c, { roughness: 0.8 }), 0, -h / 2 + 0.07, 0.045, 0.01, undefined, g); draw?.(g); };
  frame(0.12, 4.62, 0.8, 0.95, "#a5daf7", 0.22, g => { ball(0.2, mat("#f2e6d2"), 0, -0.05, 0.06, [1, 0.95, 0.2], undefined, g); for (const s of [-1, 1]) ball(0.08, brown, s * 0.19, 0, 0.08, [0.6, 1.7, 0.2], [0, 0, s * 0.25], g); ball(0.035, black, 0, -0.07, 0.11, [1.2, 0.8, 0.5], undefined, g); for (const s of [-1, 1]) ball(0.022, black, s * 0.075, 0.03, 0.1, undefined, undefined, g); });
  frame(0.2, 3.5, 0.62, 0.62, C.yellow, -0.3, g => { box(0.22, 0.2, 0.03, C.white, 0, -0.17, 0.05, 0.01, undefined, g); add(new THREE.ConeGeometry(0.19, 0.16, 4), C.deep, 0, 0.11, 0.05, [0, Math.PI / 4, 0], g).scale.z = 0.2; });

  // Rug and coffee table
  cyl(1.75, 1.75, 0.035, mat(dirty ? "#d9988a" : "#f4a596", { roughness: 1 }), -0.15, 0, -1.35).scale.z = 0.66;
  { const r = add(new THREE.TorusGeometry(1.5, 0.035, 8, 70), mat(C.white, { roughness: 1 }), -0.15, 0.03, -1.35, [Math.PI / 2, 0, 0]); r.scale.y = 0.64; }
  const cx = 1.32, cz = -1.45;
  cyl(0.72, 0.72, 0.1, mat(C.wood, { roughness: 0.35 }), cx, 0.72, cz); for (let i = 0; i < 3; i++) { const a = i * 2.09 + 0.5; tube([[cx + Math.cos(a) * 0.42, 0.74, cz + Math.sin(a) * 0.42], [cx + Math.cos(a) * 0.56, 0, cz + Math.sin(a) * 0.56]], 0.045, C.woodDark); }

  const dog = makeDog(-0.62, 0.03, -1.05, 0.35, 1.02);
  dog.visible = withDog;

  if (!dirty) {
    for (const s of [-1, 1]) cushion(sx + s * 0.6, 0.76, sz + 0.14, seat);
    pillow(sx - 0.92, 1.06, sz - 0.12, yelM, [-0.22, 0.25, 0.1]); pillow(sx + 0.9, 1.06, sz - 0.12, coralM, [-0.22, -0.25, -0.1]); pillow(sx + 0.42, 1.04, sz - 0.02, mat(C.white, { roughness: 0.9 }), [-0.25, -0.1, 0.05], 0.54);
    books(1.1, 3.09, 9); books(1.1, 4.14, 5); lathe([[0, 0], [0.16, 0], [0.2, 0.3], [0.17, 0.3], [0, 0.24]], yelM, 2.3, 4.14, -3.7); leaves(k, 2.3, 4.48, -3.7, 14, 0.22);
    ball(0.17, brass, 2.38, 3.26, -3.65);
    // Table: a vase and two books
    box(0.55, 0.08, 0.4, C.deep, cx - 0.22, 0.82, cz + 0.12, 0.02, [0, 0.3, 0]); box(0.48, 0.07, 0.36, C.coral, cx - 0.22, 0.9, cz + 0.12, 0.02, [0, 0.05, 0]);
    lathe([[0, 0], [0.12, 0], [0.17, 0.16], [0.08, 0.34], [0.1, 0.4], [0.07, 0.4], [0, 0.3]], china, cx + 0.3, 0.82, cz - 0.12);
    for (let i = 0; i < 6; i++) { const a = i * 1.05, x = cx + 0.3 + Math.cos(a) * 0.2, y = 1.55 + (i % 3) * 0.1, z = cz - 0.12 + Math.sin(a) * 0.16; tube([[cx + 0.3, 1.18, cz - 0.12], [(cx + 0.3 + x) / 2, 1.4, z], [x, y, z]], 0.016, C.leaf); ball(0.095, [yelM, coralM, mat(C.white)][i % 3], x, y, z, [1, 0.75, 1]); ball(0.04, i % 3 ? brass : brown, x, y + 0.05, z + 0.05); }
    // Loft: a suitcase, a globe-shaped plant and the good hatbox
    box(0.95, 0.55, 0.42, C.deep, -2.3, 6.22, -2.5, 0.08); for (const s of [-1, 1]) box(0.07, 0.56, 0.44, brass, -2.3 + s * 0.26, 6.22, -2.5, 0.02); cyl(0.26, 0.26, 0.24, C.coral, -2.25, 6.77, -2.5); 
    lathe([[0, 0], [0.2, 0], [0.27, 0.36], [0.22, 0.36], [0, 0.3]], yelM, 2.3, 6.22, -2.5); leaves(k, 2.3, 6.62, -2.5, 20, 0.3, 0.14);
    // A ball, waiting
    ball(0.2, yelM, 0.55, 0.23, -0.62); add(new THREE.TorusGeometry(0.2, 0.015, 8, 40), C.white, 0.55, 0.23, -0.62, [0.5, 0.4, 0]);
    return scene;
  }

  const { sauce, slime, brownGoo, cream, mustard, blobGeo, puddle, splat, drips, stained, film, smudge, paws, cobweb } = mess(k);
  const fluff = mat("#fffdf6", { roughness: 1 }), juice = k.mat("#a3265a", { roughness: 0.12, clearcoat: 1 }), popcorn = mat("#fff1c4", { roughness: 0.8 });
  const kernel = (x, y, z) => { for (let j = 0; j < 3; j++) ball(rnd(0.035, 0.055), popcorn, x + rnd(-0.035, 0.035), y + rnd(0.02, 0.06), z + rnd(-0.035, 0.035)); };
  // Sofa: one cushion off, one torn open, everybody's laundry
  cushion(sx - 0.62, 0.78, sz + 0.18, seat, [0.05, 0.1, 0.07]);
  cushion(1.02, 0.32, -2.28, seat, [0.95, -0.35, 0.12], 1.15);
  for (let i = 0; i < 26; i++) ball(rnd(0.07, 0.17), fluff, sx - 0.32 + rnd(-0.34, 0.34), 1.1 + rnd(0, 0.2), sz + 0.42 + rnd(-0.2, 0.3), [1.2, 0.8, 1]);
  for (let i = 0; i < 16; i++) ball(rnd(0.05, 0.12), fluff, rnd(-2.3, 1.0), 0.06, rnd(-1.9, -0.25), [1.3, 0.7, 1]);
  pillow(sx - 1.0, 1.1, sz - 0.02, yelM, [-0.3, 0.3, 0.6]);
  const tee = mat(C.leaf, { roughness: 0.95 }), denim = mat("#3d5f91", { roughness: 0.95 }), towelW = mat("#efe6d4", { roughness: 1 });
  cloth(k, coralM, sx + 0.6, 0.8, sz + 0.25, 0.42, 0.4, 0.6); cloth(k, tee, sx + 0.95, 1.02, sz + 0.05, 0.36, 1.3, 0.6); cloth(k, denim, sx + 0.5, 1.12, sz, 0.36, 2.2, 0.55); cloth(k, yelM, sx + 0.78, 1.32, sz + 0.02, 0.28, 0.2, 0.6); cloth(k, towelW, sx + 1.42, 1.38, sz + 0.2, 0.34, 0.9, 0.5);
  add(new THREE.CapsuleGeometry(0.14, 0.75, 6, 16), denim, sx + 1.45, 1.0, sz + 0.82, [0.06, 0, 0.05]); sock(k, coralM, sx + 0.2, 1.42, sz + 0.2, 0.5);
  splat(0.2, juice, sx - 1.0, 0.52, sz + 0.77); drips(juice, sx - 0.98, 0.76, sz + 0.77, 0.75, 6, 0.42); puddle(0.24, juice, -2.0, 0.045, -1.95, 1.4);
  // Television: dusty enough to write in
  film(1.44, 0.9, 0, 0, 0, (g, w, h) => { g.fillStyle = "rgba(168,150,114,.72)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 20, 0.25, ["190,172,134", "140,122,88"]); finger(g, "HELP", w * 0.17, h * 0.26, 0.98, 17); });
  { const f = scene.children.at(-1); tv.add(f); f.position.set(0, 0.51, 0.078); }
  mug(coralM, 1.3, 0.97, -3.0); mug(china, 2.42, 0.97, -2.98, [0, 1, 0]); drips(brownGoo, 1.32, 0.97, -2.8, 0.3, 4, 0.5); stained(0.27, 2.3, 1.0, -3.05, [0, 0, 0.05], blueM);
  drips(mustard, 2.2, 0.9, -2.8, 0.4, 3, 0.4);
  // Shelves: some books made it
  books(1.12, 3.09, 5, 1); books(1.15, 4.14, 4, 1); box(0.55, 0.12, 0.36, coralM, 2.2, 3.09, -3.65, 0.015, [0, 0.4, 0]); box(0.5, 0.1, 0.34, yelM, 2.2, 3.21, -3.65, 0.015, [0, -0.2, 0]);
  { const g = group(2.32, 4.36, -3.6, [0, 0, 1.3]); lathe([[0, 0], [0.16, 0], [0.2, 0.3], [0.17, 0.3], [0, 0.24]], yelM, 0, 0, 0, undefined, g); } drips(brownGoo, 2.0, 4.12, -3.46, 0.4, 5, 0.55); leaves(k, 1.95, 4.2, -3.55, 9, 0.13, 0.1);
  for (const [x, z, r, m, t] of [[2.35, -1.95, 0.5, blueM, 0], [2.1, -1.75, -0.4, yelM, 0.12], [2.45, -0.75, 1.1, coralM, 0]]) box(0.55, 0.12, 0.4, m, x, 0.02 + t, z, 0.02, [0, r, 0]);
  { const g = group(1.75, 0.03, -0.42, [0, 0.4, 0]); for (const s of [-1, 1]) { box(0.4, 0.05, 0.52, C.white, s * 0.2, 0.02, 0, 0.02, [0, 0, s * 0.12], g); box(0.42, 0.03, 0.55, C.deep, s * 0.21, 0, 0, 0.01, [0, 0, s * 0.12], g); } }
  // Table: takeaway, cans, a bowl of popcorn on its side
  { const g = group(cx - 0.18, 0.83, cz, [0, 0.3, 0]); box(0.8, 0.1, 0.72, mat("#d3a972", { roughness: 0.95 }), 0, 0, 0, 0.02, undefined, g); box(0.8, 0.03, 0.7, mat("#c79a63", { roughness: 0.95 }), 0, 0.28, -0.4, 0.01, [-1.15, 0, 0], g); add(blobGeo(0.24, 0.02, 0.3), sauce, 0.02, 0.11, 0.02, [-Math.PI / 2, 0, 0], g); }
  const can = (x, y, z, m, rot = [0, 0, 0]) => { const g = group(x, y, z, rot); cyl(0.095, 0.095, 0.27, m, 0, 0, 0, undefined, g); cyl(0.085, 0.085, 0.285, steelM, 0, -0.007, 0, undefined, g); };
  can(cx + 0.45, 0.82, cz + 0.1, coralM); can(cx + 0.38, 0.92, cz + 0.4, blueM, [0, 0.6, Math.PI / 2]); can(0.62, 0.1, -0.5, coralM, [0, 0.4, Math.PI / 2]); can(-2.35, 0.1, -0.45, blueM, [0, -0.7, Math.PI / 2]);
  drips(sauce, cx - 0.05, 0.8, cz + 0.7, 0.7, 6, 0.45);
  { const g = group(-1.62, 0.28, -0.52, [0, -0.3, -1.15]); bowl(0.38, yelM, 0, -0.15, 0, undefined, g); }
  for (let i = 0; i < 95; i++) { const a = rnd(0, 6.28), d = Math.pow(rnd(), 0.7); kernel(-1.1 + Math.cos(a) * d * 1.35, 0.035, -0.5 + Math.sin(a) * d * 0.45); }
  for (let i = 0; i < 18; i++) kernel(sx + rnd(-1.2, 0.2), 1.08, sz + rnd(0.2, 0.6));
  // Toys and crayons
  for (const [x, y, z, r, m] of [[0.25, 0.03, -0.35, 0.3, blueM], [0.53, 0.03, -0.22, -0.2, yelM], [0.38, 0.29, -0.28, 0.7, coralM], [-2.4, 0.03, -1.05, 0.5, yelM], [2.45, 0.03, -0.28, 0.2, tee]]) box(0.26, 0.26, 0.26, m, x, y, z, 0.04, [0, r, 0]);
  for (let i = 0; i < 9; i++) { const g = group(rnd(0.7, 2.4), 0.05, rnd(-0.95, -0.12), [0, rnd(0, 3), Math.PI / 2]); const m = [coralM, blueM, yelM, tee][i % 4]; cyl(0.035, 0.035, 0.26, m, 0, 0, 0, undefined, g); add(new THREE.ConeGeometry(0.035, 0.07, 16), m, 0, 0.295, 0, undefined, g); }
  sock(k, yelM, -0.05, 0.04, -2.0, 0.8); sock(k, blueM, 0.85, 0.03, -0.75, -0.5); cloth(k, coralM, 0.35, 0.02, -2.05, 0.28, 1, 0.4);
  // Tipped plant
  { const g = group(-2.28, 0.26, -1.6, [0, 0.5, -1.35]); lathe([[0, 0], [0.18, 0], [0.26, 0.42], [0.22, 0.42], [0, 0.35]], coralM, 0, 0, 0, undefined, g); } for (let i = 0; i < 60; i++) ball(rnd(0.03, 0.07), "#4a2f1a", -1.75 + rnd(-0.3, 0.35), 0.04, -1.5 + rnd(-0.25, 0.28), [1, 0.6, 1]); leaves(k, -1.6, 0.12, -1.5, 14, 0.22);
  // The wall got decorated
  film(1.75, 1.5, 0.3, 2.86, -D + 0.075, (g, w, h) => {
    g.lineCap = g.lineJoin = "round"; const pen = (c, d, lw = 9) => { g.strokeStyle = c; g.lineWidth = lw; g.stroke(new Path2D(d)); };
    pen("#e8604c", "M60 330V210L125 140L190 210V330ZM105 330V270H145V330"); pen("#2f4c73", "M250 330C240 280 250 250 300 250C350 250 372 262 376 330M285 250C280 205 340 200 340 245M285 215L262 240M340 215L362 240M376 270C400 262 402 240 398 226", 8); pen("#ffb000", "M330 60A32 32 0 1 0 331 60M330 40V18M368 92H396M292 92H262M357 64L378 44M303 64L282 44", 9); pen("#4f8a4b", "M20 345C70 330 90 352 130 340S210 350 250 338S350 350 430 338", 10); pen("#e8604c", "M30 60C60 20 90 110 120 60S170 20 200 80", 8);
  });
  splat(0.15, mustard, 0.98, 3.42, -3.92); drips(mustard, 0.98, 3.32, -3.93, 0.2, 3, 0.4); splat(0.12, sauce, -0.42, 2.72, -3.92);
  // Loft
  for (const [x, y, w, h, c, r] of [[-2.5, 6.22, 0.9, 0.5, "#c79a63", 0.1], [-2.3, 6.72, 0.6, 0.36, "#b98a53", -0.2], [2.4, 6.22, 0.7, 0.45, "#b98a53", -0.15]]) box(w, h, 0.5, mat(c, { roughness: 0.95 }), x, y, -2.45, 0.02, [0, r, 0]);
  cloth(k, coralM, 2.35, 6.68, -2.45, 0.3, 0.5, 0.6); add(new THREE.CapsuleGeometry(0.1, 0.5, 6, 14), coralM, 2.15, 6.3, -2.15, [0, 0, 0.1]);
  cobweb();
  for (let i = 0; i < 150; i++) box(rnd(0.02, 0.06), 0.025, rnd(0.02, 0.06), ["#7a5230", "#5b3d22", "#caa06a"][i % 3], rnd(-2.6, 2.6), 0.03, rnd(-2.3, -0.05), 0.008, [0, rnd(0, 3), 0]);
  paws([[0.2, -1.55, 0.3, 0.05], [0.55, -1.25, 0.5, 0.05], [-0.1, -0.35, 0, 0.05], [1.25, -0.25, 0.4], [-2.1, -0.25, -0.3], [sx - 0.75, sz + 0.45, 0.3, 1.12], [sx - 0.95, sz + 0.1, 0.1, 1.12]]);
  // The dog helped here too
  const mud = mat("#54371f", { roughness: 0.6 });
  for (const [x, y, z, r] of [[0.16, 0.5, 0.33, 0.06], [0.24, 0.1, 0.5, 0.09], [-0.22, 0.12, 0.5, 0.1]]) ball(r, mud, x, y, z, [1.2, 1, 0.45], undefined, dog);
  for (let i = 0; i < 9; i++) ball(rnd(0.06, 0.1), fluff, rnd(-0.17, 0.17), 1.17 + rnd(-0.07, 0.05), 0.55 + rnd(-0.02, 0.06), [1.2, 0.9, 0.9], undefined, dog);
  for (const [x, y, z] of [[-0.12, 1.75, 0.08], [0.1, 1.76, 0.02]]) ball(0.085, fluff, x, y, z, [1.2, 0.8, 1], undefined, dog); for (let j = 0; j < 4; j++) ball(0.05, popcorn, -0.02 + rnd(-0.04, 0.04), 1.8, 0.1 + rnd(-0.03, 0.03), undefined, undefined, dog);
  film(5.4, 6, 0, 3, -D + 0.07, (g, w, h) => { g.fillStyle = "rgba(122,104,62,.26)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 40, 0.26); });
  film(5.4, 4, 0, 0.012, -2, (g, w, h) => { g.fillStyle = "rgba(90,70,40,.4)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 50, 0.36); }, [-Math.PI / 2, 0, 0]);
  return scene;
}

export function bathroom(dirty, withDog = true) {
  const scene = new THREE.Scene(), k = kit(scene);
  const { C, rnd, mat, add, box, cyl, ball, lathe, tube, group, brass, black, enamel, mug, china, steelM, coralM, blueM, yelM, makeDog } = k;
  shell(k, dirty, "#f2b3a4");
  const chrome = mat(C.steel, { metalness: 0.9, roughness: 0.15 });
  const T = 0.54;
  for (let i = 0; i < 10; i++) for (let j = 0; j < 8; j++) box(T - 0.02, 0.06, T - 0.02, mat((i + j) % 2 ? "#fbfaf6" : "#f7c948", { roughness: 0.2 }), -2.7 + T * (i + 0.5), -0.06, -T * (j + 0.5), 0.01);
  add(new THREE.PlaneGeometry(5.4, 4), "#a89f8c", 0, -0.05, -2, [-Math.PI / 2, 0, 0]);
  // Wall tiles to shoulder height, with a blue border
  for (let r = 0; r < 7; r++) for (let c = 0; c < 12; c++) box(0.43, 0.43, 0.05, mat("#fbfaf6", { roughness: 0.15 }), -2.475 + c * 0.45, 0.05 + r * 0.45, -D + 0.02, 0.02);
  box(5.4, 0.16, 0.09, mat(C.slate, { roughness: 0.2 }), 0, 3.2, -D + 0.03, 0.03);

  // The tub: a long rounded shell on brass feet
  const bx = -1.35, bz = -2.95, L = 1.16, W = 0.66;
  const oval = (rx, rz, y, n = 40) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2, e = 0.62; return [bx + Math.sign(Math.cos(a)) * Math.pow(Math.abs(Math.cos(a)), e) * rx, y, bz + Math.sign(Math.sin(a)) * Math.pow(Math.abs(Math.sin(a)), e) * rz]; });
  const ring = (rx, rz, y) => oval(rx, rz, y, 80);
  { const levels = [[0.78, 0.4, 0.24], [0.94, 0.52, 0.3], [1.04, 0.58, 0.55], [1.1, 0.62, 0.95], [1.16, 0.66, 1.32]], P = [], I = [];
    levels.forEach(([a, b, y]) => ring(a, b, y).forEach(q => P.push(...q)));
    for (let l = 0; l < levels.length - 1; l++) for (let i = 0; i < 80; i++) { const a = l * 80 + i, b = l * 80 + ((i + 1) % 80); I.push(a, a + 80, b, b, a + 80, b + 80); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); add(g, mat("#fbfaf6", { roughness: 0.12, clearcoat: 0.8, side: THREE.DoubleSide })); }
  tube(oval(L, W, 1.34), 0.075, enamel, true);
  for (const [a, b] of [[-0.75, 0.38], [0.75, 0.38], [-0.75, -0.38], [0.75, -0.38]]) { ball(0.12, brass, bx + a, 0.12, bz + b); ball(0.09, brass, bx + a * 0.97, 0.28, bz + b * 0.95); }
  const surface = m => { const s = new THREE.Shape(ring(L - 0.03, W - 0.03, 0).map(q => new THREE.Vector2(q[0], -q[2]))); add(new THREE.ShapeGeometry(s, 20), m, 0, 1.2, 0, [-Math.PI / 2, 0, 0]); };
  // Shower pipe, rail and curtain
  tube([[bx + 0.95, 1.4, -3.8], [bx + 0.95, 5.0, -3.8], [bx + 0.95, 5.35, -3.65], [bx + 0.95, 5.3, -3.25]], 0.045, chrome); lathe([[0, 0.12], [0.06, 0.12], [0.24, 0], [0, 0]], chrome, bx + 0.95, 5.14, -3.2); for (const s of [-1, 1]) ball(0.085, s < 0 ? coralM : blueM, bx + 0.95 + s * 0.2, 1.85, -3.76); tube([[bx + 0.75, 1.85, -3.78], [bx + 1.15, 1.85, -3.78]], 0.04, chrome); tube([[bx + 0.95, 1.85, -3.78], [bx + 0.95, 1.82, -3.5], [bx + 0.95, 1.68, -3.45]], 0.05, chrome);
  const rail = group(bx, 5.62, -2.25, [0, 0, dirty ? 0.14 : 0]); tube([[-1.33, 0, 0], [1.3, 0, 0]], 0.035, chrome, false, rail);
  const fold = (x, len, i, tilt = 0) => { add(new THREE.CapsuleGeometry(0.1, len, 6, 16), i % 3 === 1 ? mat(C.white, { roughness: 0.6 }) : mat(C.yellow, { roughness: 0.6 }), x, -len / 2 - 0.16, (i % 2) * 0.07, [0, 0, tilt], rail); add(new THREE.TorusGeometry(0.06, 0.014, 8, 20), chrome, x, -0.02, 0, [0, Math.PI / 2, 0], rail); };

  // Toilet
  const wx = 0.62;
  box(0.95, 0.8, 0.42, enamel, wx, 1.28, -3.72, 0.1); box(1.03, 0.12, 0.5, enamel, wx, 2.07, -3.7, 0.05); ball(0.06, chrome, wx - 0.3, 1.9, -3.48); 
  { const g = group(wx, 0, -3.02); lathe([[0, 0], [0.32, 0], [0.33, 0.08], [0.22, 0.35], [0.24, 0.55], [0.42, 0.92], [0.44, 1.02], [0.36, 1.02], [0.2, 0.75], [0, 0.7]], enamel, 0, 0, 0, undefined, g).scale.z = 1.22; box(0.5, 0.75, 0.6, enamel, 0, 0.5, -0.42, 0.12, undefined, g);
    const seat = add(new THREE.TorusGeometry(0.37, 0.07, 12, 48), mat(C.white, { roughness: 0.2 }), 0, 1.07, 0, [Math.PI / 2, 0, 0], g); seat.scale.set(1, 1.2, 0.6);
    if (dirty) { const lid = cyl(0.43, 0.43, 0.07, mat(C.white, { roughness: 0.2 }), 0.03, 1.58, -0.42, [Math.PI / 2 - 0.16, 0, 0.1], g); lid.scale.z = 1.15; } else { const lid = cyl(0.44, 0.44, 0.08, mat(C.white, { roughness: 0.2 }), 0, 1.1, 0, undefined, g); lid.scale.z = 1.2; } }
  // Shelf above it
  box(1.25, 0.09, 0.45, C.wood, wx, 3.55, -3.74, 0.02);

  // Vanity, basin, tap, mirror
  const vx = 1.95, front = -2.6, cab = mat(C.slate, { roughness: 0.4 }), face = mat("#6485b1", { roughness: 0.38 });
  box(1.4, 1.75, 1.3, cab, vx, 0.12, -3.28, 0.04); box(1.3, 0.14, 1.2, C.ink, vx, 0, -3.28); box(1.48, 0.15, 1.44, mat(C.white, { roughness: 0.15 }), vx, 1.86, -3.27, 0.05);
  for (const s of [-1, 1]) { const g = group(vx + s * 0.66, 0.24, front - 0.02, [0, dirty && s < 0 ? -1.0 : 0, 0]); box(0.63, 1.45, 0.08, face, -s * 0.32, 0, 0, 0.04, undefined, g); box(0.05, 0.3, 0.08, brass, -s * 0.54, 0.75, 0.07, 0.02, undefined, g); }
  if (dirty) box(0.58, 1.3, 0.02, black, vx - 0.33, 0.3, front - 0.035, 0.01);
  lathe([[0, 0.03], [0.25, 0.05], [0.42, 0.24], [0.47, 0.24], [0.3, 0], [0, 0]], china, vx, 2.0, -3.15); cyl(0.36, 0.3, 0.02, dirty ? mat("#8a8a4c", { roughness: 0.1 }) : mat("#bfe3f5", { roughness: 0.05 }), vx, 2.14, -3.15);
  tube([[vx, 2.0, -3.75], [vx, 2.55, -3.75], [vx, 2.68, -3.58], [vx, 2.5, -3.42]], 0.05, chrome);
  add(new THREE.TorusGeometry(0.72, 0.065, 14, 60), mat(C.wood), vx, 4.0, -3.88); const glass = group(vx, 4.0, -3.92, [0, 0, 0]); add(new THREE.CircleGeometry(0.72, 60), new THREE.MeshPhysicalMaterial({ color: dirty ? "#33444f" : "#cfe6f3", roughness: dirty ? 0.6 : 0.05, metalness: dirty ? 0.1 : 0.35, emissive: "#a5cfe6", emissiveIntensity: dirty ? 0 : 0.18 }), 0, 0, 0.02, undefined, glass);

  const dog = makeDog(-0.42, 0.03, -1.05, 0.35, 1.02);
  dog.visible = withDog;
  const duck = (x, y, z, s, turn = 0, tilt = 0, m = yelM) => { const g = group(x, y, z, [0, turn, tilt], s); ball(0.2, m, 0, 0.14, 0, [1.25, 0.8, 1], undefined, g); ball(0.13, m, 0.14, 0.36, 0, undefined, undefined, g); ball(0.06, coralM, 0.28, 0.35, 0, [1.3, 0.55, 1], undefined, g); ball(0.07, m, -0.26, 0.24, 0, [1.2, 0.9, 0.9], undefined, g); for (const q of [-1, 1]) ball(0.02, black, 0.23, 0.41, q * 0.07, undefined, undefined, g); };
  const mat1 = m => { box(1.9, 0.05, 1.05, m, -0.42, 0, -1.1, 0.03, [0, 0.04, 0]); };
  const roll = (x, y, z, rot = [0, 0, 0]) => { const g = group(x, y, z, rot); lathe([[0.06, 0], [0.17, 0], [0.17, 0.24], [0.06, 0.24], [0.06, 0]], mat("#fffdf8", { roughness: 1, side: THREE.DoubleSide }), 0, 0, 0, undefined, g); };

  if (!dirty) {
    for (let i = 0; i < 6; i++) fold(-1.24 + i * 0.13, 3.3, i);
    surface(mat("#bfe6f7", { roughness: 0.05, clearcoat: 1 }));
    const foam = mat("#ffffff", { roughness: 0.35, emissive: "#ffffff", emissiveIntensity: 0.12 });
    for (let i = 0; i < 70; i++) { const a = rnd(0, 6.28), d = Math.sqrt(rnd()); ball(rnd(0.08, 0.2), foam, bx + Math.cos(a) * d * 0.95, 1.28 + rnd(0, 0.16) * (1 - d * 0.4), bz + Math.sin(a) * d * 0.48); }
    duck(bx + 0.42, 1.48, bz + 0.2, 1.05, -0.4);
    mat1(mat(C.coral, { roughness: 1 })); for (const s of [-1, 1]) box(0.09, 0.055, 1.0, C.white, -0.42 + s * 0.78, 0.002, -1.1 - s * 0.03, 0.02, [0, 0.04, 0]);
    // Shelf: rolled towels and a plant
    for (const [x, y, m] of [[0.25, 3.76, coralM], [0.56, 3.76, mat(C.white, { roughness: 1 })], [0.4, 4.0, yelM]]) add(new THREE.CylinderGeometry(0.14, 0.14, 0.42, 28), mat(m.color.getStyle(), { roughness: 1 }), x, y, -3.7, [Math.PI / 2, 0, 0]);
    lathe([[0, 0], [0.13, 0], [0.17, 0.26], [0.14, 0.26], [0, 0.2]], blueM, 1.0, 3.64, -3.7); leaves(k, 1.0, 3.92, -3.7, 14, 0.19, 0.1);
    roll(wx + 0.18, 2.19, -3.7); roll(wx - 0.18, 2.19, -3.7);
    // Vanity: brushes, soap, one folded towel
    { const g = group(vx - 0.55, 2.01, -3.4); lathe([[0, 0], [0.1, 0], [0.11, 0.25], [0.09, 0.25], [0, 0.04]], coralM, 0, 0, 0, undefined, g); for (const [s, m] of [[-1, yelM], [1, blueM]]) { tube([[0, 0.05, 0], [s * 0.1, 0.5, 0]], 0.018, m, false, g); box(0.05, 0.12, 0.05, C.white, s * 0.11, 0.48, 0, 0.01, undefined, g); } }
    lathe([[0, 0], [0.11, 0], [0.11, 0.26], [0.04, 0.32], [0.04, 0.4], [0, 0.4]], yelM, vx + 0.55, 2.01, -3.35); tube([[vx + 0.55, 2.4, -3.35], [vx + 0.55, 2.48, -3.35], [vx + 0.42, 2.46, -3.3]], 0.02, C.white);
    box(0.5, 0.75, 0.06, mat(C.coral, { roughness: 1 }), vx + 0.33, 1.0, front + 0.1, 0.03); box(0.51, 0.05, 0.07, C.white, vx + 0.33, 1.1, front + 0.1, 0.01);
    // Loft
    for (let i = 0; i < 4; i++) box(0.75, 0.14, 0.45, mat([C.coral, C.white, C.yellow, C.slate][i], { roughness: 1 }), -2.35, 6.22 + i * 0.145, -2.5, 0.06);
    lathe([[0, 0], [0.18, 0], [0.25, 0.38], [0.21, 0.38], [0, 0.3]], coralM, 2.35, 6.22, -2.5); for (let i = 0; i < 9; i++) { const a = i * 0.7; tube([[2.35, 6.55, -2.5], [2.35 + Math.cos(a) * 0.2, 6.9, -2.5 + Math.sin(a) * 0.2], [2.35 + Math.cos(a) * 0.45, 6.78 - (i % 3) * 0.12, -2.5 + Math.sin(a) * 0.4]], 0.032, i % 2 ? C.leaf : "#6aa75d"); }
    return scene;
  }

  const { goo, sauce, slime, brownGoo, cream, mustard, puddle, splat, drips, film, smudge, paws, cobweb } = mess(k);
  const paper = mat("#f7f1e4", { roughness: 1, side: THREE.DoubleSide }), minty = goo("#7fd0c4"), towelC = mat(C.coral, { roughness: 1 }), towelB = mat("#3d5f91", { roughness: 1 }), towelY = mat(C.yellow, { roughness: 1 });
  // A ribbon of paper along a path
  const ribbon = (pts, w = 0.24) => { const c = new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q))), n = pts.length * 12, P = [], I = []; for (let i = 0; i <= n; i++) { const p = c.getPoint(i / n), t = c.getTangent(i / n), s = new THREE.Vector3(t.z, 0, -t.x); if (s.length() < 0.2) s.set(1, 0, 0); s.normalize().multiplyScalar(w / 2); P.push(p.x - s.x, p.y, p.z - s.z, p.x + s.x, p.y, p.z + s.z); if (i < n) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return add(g, paper); };
  // Tub: nobody pulled the plug
  [0, 1, 2].forEach(i => fold(-1.24 + i * 0.13, 3.1 - i * 0.2, i, 0.02)); fold(-0.55, 2.2, 3, -0.12); fold(-0.4, 1.7, 4, -0.2);
  surface(mat("#77793a", { roughness: 0.08, clearcoat: 1 }));
  for (let i = 0; i < 34; i++) { const a = rnd(0, 6.28), d = Math.sqrt(rnd()); ball(rnd(0.05, 0.14), i % 3 ? slime : mat("#c9c39a", { roughness: 0.4 }), bx + Math.cos(a) * d * 0.95, 1.22, bz + Math.sin(a) * d * 0.48, [1.3, 0.5, 1.1]); }
  duck(bx + 0.42, 1.24, bz + 0.2, 1.05, -0.4, 0.5, mat("#b8a13a", { roughness: 0.5 })); sock(k, coralM, bx - 0.35, 1.24, bz + 0.15, 0.6);
  drips(slime, bx - 0.25, 1.38, bz + W + 0.07, 1.5, 11, 0.85); drips(brownGoo, bx + 0.6, 1.36, bz + W + 0.06, 0.7, 5, 0.6); splat(0.15, slime, bx - 0.6, 0.72, bz + 0.62);
  cloth(k, towelB, bx - 0.72, 1.36, bz + 0.5, 0.32, 0.3, 0.5); add(new THREE.CapsuleGeometry(0.15, 0.6, 6, 16), towelB, bx - 0.75, 1.02, bz + W + 0.16, [0.05, 0, 0.06]);
  puddle(0.55, goo("#8b8c47"), -1.75, 0.012, -1.75, 1.6, 0.025); puddle(0.32, minty, 1.1, 0.012, -1.35, 1.4, 0.03);
  // Toilet and the great unrolling
  drips(slime, wx, 1.05, -2.5, 0.6, 6, 0.45); splat(0.13, slime, wx + 0.2, 1.62, -3.48); puddle(0.36, slime, wx + 0.1, 0.012, -2.2, 1.4);
  roll(wx - 0.02, 2.19, -3.68, [0, 0, 0.06]); ribbon([[wx + 0.14, 2.38, -3.55], [wx + 0.16, 2.22, -3.38], [wx + 0.22, 1.5, -3.32], [wx + 0.45, 0.6, -2.9], [wx + 0.6, 0.06, -2.3], [wx + 0.35, 0.05, -1.7], [wx + 0.95, 0.07, -1.2], [wx + 0.3, 0.05, -0.65], [-0.2, 0.08, -0.4], [-1.2, 0.05, -0.45], [-1.9, 0.07, -0.75]]);
  roll(-2.05, 0.18, -0.72, [0, 0.6, Math.PI / 2]);
  { const g = group(wx + 0.72, 0, -2.95, [0, 0, -0.16]); lathe([[0.02, 0.2], [0.1, 0.19], [0.21, 0.02], [0.23, 0]], mat("#b8452f", { side: THREE.DoubleSide, roughness: 0.4 }), 0, 0, 0, undefined, g); cyl(0.035, 0.035, 0.95, C.wood, 0, 0.18, 0, undefined, g); }
  cloth(k, towelC, wx - 0.15, 3.64, -3.68, 0.3, 0.2, 0.6); add(new THREE.CapsuleGeometry(0.11, 0.55, 6, 14), towelC, wx - 0.3, 3.36, -3.44, [0, 0, 0.12]); { const g = group(wx + 0.38, 3.78, -3.66, [0, 0.3, 1.45]); lathe([[0, 0], [0.13, 0], [0.17, 0.26], [0.14, 0.26], [0, 0.2]], blueM, 0, 0, 0, undefined, g); } drips(brownGoo, wx + 0.4, 3.55, -3.5, 0.4, 4, 0.5);
  // Vanity: toothpaste, everywhere
  drips(minty, vx - 0.2, 2.02, front + 0.08, 0.8, 7, 0.7); drips(cream, vx + 0.4, 2.02, front + 0.08, 0.5, 5, 0.95); puddle(0.2, minty, vx - 0.45, 2.02, -2.78, 1.3);
  { const g = group(vx + 0.3, 2.09, -2.75, [0, 0.35, Math.PI / 2 - 0.05]); cyl(0.05, 0.11, 0.5, coralM, 0, -0.25, 0, undefined, g); cyl(0.05, 0.05, 0.08, mat(C.white), 0, 0.25, 0, undefined, g); } tube([[vx + 0.0, 2.08, -2.72], [vx - 0.12, 2.1, -2.62], [vx - 0.22, 2.07, -2.7], [vx - 0.34, 2.09, -2.6]], 0.045, minty);
  mug(yelM, vx - 0.55, 2.01, -3.35, [0, 0.3, 0]); mug(coralM, vx + 0.55, 2.14, -3.3, [0, 0.4, 1.5]); drips(slime, vx, 2.26, -2.68, 0.5, 4, 0.18); ball(0.3, slime, vx, 2.16, -3.1, [1, 0.25, 0.9]);
  box(0.5, 0.4, 0.4, mat("#c79a63", { roughness: 0.95 }), vx - 0.33, 0.35, -2.9, 0.02); cloth(k, towelY, vx - 0.36, 0.22, -2.42, 0.28, 0.4, 0.7);
  film(1.44, 1.44, vx, 4.0, -3.85, (g, w, h) => { g.beginPath(); g.arc(w / 2, h / 2, w / 2 - 6, 0, 7); g.clip(); g.fillStyle = "rgba(168,160,116,.86)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 16, 0.2, ["196,188,150", "150,142,100"]); finger(g, "YUCK", w * 0.13, h * 0.38, 1.02, 21); });
  splat(0.09, minty, vx - 0.38, 3.62, -3.8); splat(0.07, minty, vx + 0.4, 4.42, -3.8); drips(minty, vx - 0.36, 3.55, -3.8, 0.15, 2, 0.35);
  // Floor: wet towels, bottles, a bin that gave up
  mat1(mat("#a85a4c", { roughness: 1 })); cloth(k, towelC, 2.15, 0.02, -1.25, 0.42, 0.4, 0.5); cloth(k, mat("#efe6d4", { roughness: 1 }), 1.75, 0.05, -0.85, 0.34, 1.6, 0.5); cloth(k, towelB, 2.35, 0.25, -0.95, 0.3, 2.4, 0.5); sock(k, yelM, 0.75, 0.02, -0.4, 0.5); sock(k, coralM, -2.35, 0.02, -1.5, -0.7);
  { const g = group(-2.2, 0, -1.02 - 0.1, [0, 0, 0]); lathe([[0, 0], [0.24, 0], [0.32, 0.72], [0.29, 0.72], [0.22, 0.05], [0, 0.05]], blueM, 0, 0, 0, undefined, g); for (let i = 0; i < 15; i++) ball(rnd(0.09, 0.15), paper, rnd(-0.22, 0.22), 0.72 + rnd(0, 0.25), rnd(-0.2, 0.2), [1, 0.85, 1.1], [rnd(0, 3), 0, 0], g); }
  for (const [x, z] of [[-1.75, -1.0], [-1.55, -0.55], [-2.45, -0.4], [0.95, -0.8], [1.35, -0.3]]) ball(0.11, paper, x, 0.1, z, [1.1, 0.8, 1], [x, 0, z]);
  const bottle = (x, z, turn, m, cap) => { const g = group(x, 0.13, z, [0, turn, Math.PI / 2]); cyl(0.13, 0.13, 0.42, m, 0, -0.2, 0, undefined, g); cyl(0.055, 0.055, 0.12, cap, 0, 0.22, 0, undefined, g); }; bottle(1.15, -1.5, 0.5, yelM, coralM); bottle(-1.45, -0.22, -0.3, coralM, mat(C.white)); bottle(2.3, -0.32, 0.9, blueM, yelM);
  // Walls: mould, and splashes with no good explanation
  splat(0.18, slime, -0.12, 2.62, -3.9); drips(slime, -0.12, 2.5, -3.91, 0.25, 4, 0.7); splat(0.12, brownGoo, 1.12, 2.75, -3.9); splat(0.13, minty, 1.1, 4.5, -3.94);
  film(5.4, 3.2, 0, 1.65, -D + 0.08, (g, w, h) => { g.fillStyle = "rgba(112,102,52,.3)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 40, 0.36, ["72,84,40", "90,68,34", "56,66,36"]); g.strokeStyle = "rgba(60,58,30,.5)"; g.lineWidth = 5; for (let i = 1; i < 12; i++) { g.beginPath(); g.moveTo((i * w) / 12, 0); g.lineTo((i * w) / 12, h); g.stroke(); } for (let i = 1; i < 7; i++) { g.beginPath(); g.moveTo(0, (i * h) / 7); g.lineTo(w, (i * h) / 7); g.stroke(); } });
  film(5.4, 2.8, 0, 4.65, -D + 0.07, (g, w, h) => { g.fillStyle = "rgba(122,104,62,.26)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 30, 0.3, ["72,74,44", "90,68,34"]); });
  film(2.2, 1.1, bx, 0.78, bz + W + 0.055, (g, w, h) => { smudge(g, w, h, 16, 0.42, ["98,92,44", "84,66,34"]); });
  film(5.4, 4, 0, 0.012, -2, (g, w, h) => { g.fillStyle = "rgba(104,90,48,.42)"; g.fillRect(0, 0, w, h); smudge(g, w, h, 60, 0.42); }, [-Math.PI / 2, 0, 0]);
  for (const [x, y, w, h, c, r] of [[-2.5, 6.22, 0.85, 0.5, "#c79a63", 0.12], [2.45, 6.22, 0.8, 0.42, "#b98a53", -0.1], [2.4, 6.64, 0.5, 0.32, "#c79a63", 0.25]]) box(w, h, 0.5, mat(c, { roughness: 0.95 }), x, y, -2.45, 0.02, [0, r, 0]);
  cloth(k, towelY, -2.45, 6.72, -2.45, 0.3, 0.4, 0.6);
  cobweb();
  for (let i = 0; i < 90; i++) box(rnd(0.02, 0.06), 0.02, rnd(0.02, 0.05), ["#6d5a38", "#5b3d22", "#8a7a4a"][i % 3], rnd(-2.6, 2.6), 0.01, rnd(-2.3, -0.05), 0.008, [0, rnd(0, 3), 0]);
  paws([[0.65, -1.75, 0.3], [0.45, -1.0, 0.5], [0.15, -0.3, 0], [-1.0, -0.2, -0.3], [1.55, -0.2, 0.4], [2.0, -1.8, 0.8]]);
  // The dog, and most of a roll
  const mud = mat("#54371f", { roughness: 0.6 });
  for (const [x, y, z, r] of [[-0.12, 0.62, 0.36, 0.08], [0.24, 0.1, 0.5, 0.09], [-0.22, 0.12, 0.5, 0.1]]) ball(r, mud, x, y, z, [1.2, 1, 0.45], undefined, dog);
  { const band = (r, y, h, tilt, sz = 1) => { const m = add(new THREE.CylinderGeometry(r, r, h, 48, 1, true), paper, 0, y, 0.02, tilt, dog); m.scale.z = sz; }; band(0.345, 1.585, 0.15, [0.16, 0, 0.12], 0.97); band(0.43, 0.62, 0.18, [0.1, 0, -0.2], 1.05); band(0.45, 0.42, 0.18, [0.05, 0, 0.12], 1.05); const t = add(new THREE.BoxGeometry(0.16, 0.6, 0.012), paper, -0.44, 1.32, 0.2, [0.1, 0.4, 0.2], dog); t.castShadow = true; }
  ball(0.12, minty, 0.05, 1.77, 0.05, [1.3, 0.5, 1], undefined, dog);
  return scene;
}

/** The dog at full tilt, side on. phase goes 0 to 1 through one gallop. */
export function runner(phase) {
  const scene = new THREE.Scene(), k = kit(scene), { C, mat, add, ball, tube, group, brass, brown } = k;
  const fur = mat("#f2e6d2", { roughness: 0.95 }), nose = mat("#22201f", { roughness: 0.2 }), a = phase * Math.PI * 2;
  const g = group(0, 0.16 + 0.13 * (0.5 + 0.5 * Math.sin(a)), -1.25, [0, 0.12, Math.sin(a + 1) * 0.1], 1.02);
  const body = group(0, 0.78, 0, [0, 0, 0], 1, g), stretch = 1 + 0.1 * Math.cos(a);
  ball(0.4, fur, -0.26, 0, 0, [1.25 * stretch, 0.92, 0.88], undefined, body); ball(0.4, fur, 0.24, 0.03, 0, [1.1 * stretch, 0.98, 0.88], undefined, body); ball(0.27, brown, -0.36, 0.17, 0.1, [1.2, 0.8, 0.95], undefined, body);
  const leg = (x, z, ph, front) => { const s = Math.sin(a + ph), hip = group(x * stretch, -0.18, z, [0, 0, s * 0.95], 1, body); add(new THREE.CapsuleGeometry(0.115, 0.22, 8, 16), fur, 0, -0.13, 0, undefined, hip); const knee = group(0, -0.27, 0, [0, 0, front ? -0.35 - 0.6 * Math.max(0, Math.cos(a + ph)) : 0.45 - 0.75 * Math.max(0, Math.cos(a + ph))], 1, hip); add(new THREE.CapsuleGeometry(0.09, 0.2, 8, 16), fur, 0, -0.12, 0, undefined, knee); ball(0.115, fur, 0.05, -0.27, 0, [1.35, 0.7, 1], undefined, knee); };
  leg(0.4, 0.2, 0, true); leg(0.4, -0.2, 0.55, true); leg(-0.46, 0.2, 2.7, false); leg(-0.46, -0.2, 3.25, false);
  const head = group(0.72 * stretch, 0.48, 0, [0, -0.38, 0.1 - Math.sin(a + 1) * 0.12], 1, body);
  ball(0.24, fur, -0.14, -0.2, 0, [1.1, 1.2, 1], undefined, head); ball(0.38, fur, 0.04, 0.1, 0, [0.95, 0.92, 1], undefined, head); ball(0.2, fur, 0.36, -0.02, 0, [1.05, 0.8, 1.05], undefined, head); ball(0.075, nose, 0.55, 0.06, 0, [0.8, 0.85, 1.2], undefined, head);
  for (const s of [-1, 1]) { ball(0.052, nose, 0.355, 0.17, s * 0.15, undefined, undefined, head); const e = group(-0.06, 0.24, s * 0.32, [s * 0.35, 0, 1.15 + 0.4 * Math.sin(a + 2)], 1, head); ball(0.15, brown, 0, 0.2, 0, [0.85, 1.7, 0.5], undefined, e); }
  ball(0.16, brown, 0.24, 0.19, 0.19, [0.8, 1.1, 0.95], undefined, head);
  ball(0.075, mat("#e88585", { roughness: 0.4 }), 0.42, -0.2, 0.06, [0.7, 1.4, 0.7], [0, 0, -0.5], head);
  add(new THREE.TorusGeometry(0.27, 0.045, 10, 32), mat(C.coral), 0.52 * stretch, 0.22, 0, [0, Math.PI / 2, 0.55], body); ball(0.07, brass, 0.72, 0.0, 0.05, [0.6, 1, 1], undefined, body);
  tube([[-0.68, 0.14, 0], [-0.92, 0.34 + 0.08 * Math.sin(a), 0], [-1.05, 0.62 + 0.12 * Math.sin(a + 0.6), 0]], 0.07, fur, false, body);
  return scene;
}
