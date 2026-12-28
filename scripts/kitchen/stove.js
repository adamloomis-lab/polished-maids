// The $99 stove, with a door that opens on a spotless inside. open: 0 shut, 1 all the way down.
import * as THREE from "three";
import { kit } from "./scene.js";

const HOLE = { w: 1.6, y0: 0.46, y1: 1.7 }, TURN = -0.42;
export function stove(open = 0) {
  const scene = new THREE.Scene(), { C, mat, add, box, ball, tube, lathe, group, enamel, black, brass, steelM, blueM, pot } = kit(scene), g = group(0, 0, 0, [0, TURN, 0]);
  const round = (s, x0, y0, x1, y1, r) => { s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };

  /* The body, with a real hole in it */
  const body = round(new THREE.Shape(), -0.95, 0.17, 0.95, 2.42, 0.06); body.holes.push(round(new THREE.Path(), -HOLE.w / 2, HOLE.y0, HOLE.w / 2, HOLE.y1, 0.12));
  add(new THREE.ExtrudeGeometry(body, { depth: 1.6, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelOffset: 0, bevelSegments: 5, curveSegments: 10 }), enamel, 0, 0, -0.8, undefined, g);
  box(1.9, 2.2, 0.08, enamel, 0, 0.2, -0.8, 0.02, undefined, g); box(1.8, 0.14, 1.5, black, 0, 0, 0, 0.03, undefined, g); box(2.0, 0.11, 1.68, black, 0, 2.46, 0, 0.05, undefined, g); box(2.0, 0.6, 0.18, enamel, 0, 2.52, -0.76, 0.06, undefined, g);

  /* Inside: so clean it shines */
  const lining = new THREE.MeshPhysicalMaterial({ color: "#4a6687", roughness: 0.16, metalness: 0.35, clearcoat: 1, side: THREE.DoubleSide }), hw = HOLE.w / 2 - 0.07, y0 = HOLE.y0 + 0.07, y1 = HOLE.y1 - 0.07, d = 1.5;
  const wall = (w, h, x, y, z, r) => add(new THREE.PlaneGeometry(w, h), lining, x, y, z, r, g);
  wall(hw * 2, y1 - y0, 0, (y0 + y1) / 2, -0.72); wall(hw * 2, d, 0, y0, 0.03, [-Math.PI / 2, 0, 0]); wall(hw * 2, d, 0, y1, 0.03, [Math.PI / 2, 0, 0]); wall(d, y1 - y0, -hw, (y0 + y1) / 2, 0.03, [0, Math.PI / 2, 0]); wall(d, y1 - y0, hw, (y0 + y1) / 2, 0.03, [0, -Math.PI / 2, 0]);
  const chrome = mat("#f1f5fa", { metalness: 0.85, roughness: 0.12 });
  for (const y of [0.84, 1.2]) { for (let i = 0; i < 9; i++) tube([[-0.66 + i * 0.165, y, -0.66], [-0.66 + i * 0.165, y, 0], [-0.66 + i * 0.165, y, 0.62]], 0.014, chrome, false, g); for (const z of [-0.64, 0.62]) tube([[-hw + 0.01, y, z], [0, y, z], [hw - 0.01, y, z]], 0.022, chrome, false, g); for (const s of [-1, 1]) tube([[s * (hw - 0.02), y - 0.02, -0.66], [s * (hw - 0.02), y - 0.02, 0], [s * (hw - 0.02), y - 0.02, 0.62]], 0.02, chrome, false, g); }
  const glow = new THREE.MeshPhysicalMaterial({ color: "#fff3cf", emissive: "#ffd98a", emissiveIntensity: 2.4 }); add(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 28), glow, 0.36, 1.42, -0.69, [Math.PI / 2, 0, 0], g);
  const lamp = new THREE.PointLight("#ffdc9c", 5, 2.6, 1.5); lamp.position.set(0.1, 1.4, -0.1); g.add(lamp);

  /* The door, on its hinge */
  const door = group(0, 0.38, 0.86, [open * 1.5, 0, 0], 1, g), D = -0.38, Z = -0.86;
  box(1.76, 1.4, 0.12, enamel, 0, 0.36 + D, 0.86 + Z + 0.02, 0.06, undefined, door);
  box(1.28, 0.76, 0.05, black, 0, 0.6 + D, 0.935 + Z, 0.03, undefined, door); box(1.14, 0.62, 0.02, new THREE.MeshPhysicalMaterial({ color: "#ffb340", emissive: "#ff9a1f", emissiveIntensity: 0.55 * (1 - open * 0.8), roughness: 0.3 }), 0, 0.67 + D, 0.957 + Z, 0.05, undefined, door);
  box(1.5, 1.16, 0.05, lining, 0, 0.48 + D, 0.815 + Z, 0.03, undefined, door); box(1.1, 0.6, 0.03, mat("#33475f", { roughness: 0.04, clearcoat: 1 }), 0, 0.68 + D, 0.795 + Z, 0.03, undefined, door);
  tube([[-0.68, 1.58 + D, 0.92 + Z], [-0.68, 1.58 + D, 1.1 + Z], [0.68, 1.58 + D, 1.1 + Z], [0.68, 1.58 + D, 0.92 + Z]], 0.045, steelM, false, door);
  box(0.52, 0.85, 0.06, mat(C.coral, { roughness: 1 }), 0.28, 0.8 + D, 1.14 + Z, 0.02, undefined, door); for (const y of [0.92, 1.04]) box(0.53, 0.05, 0.07, mat(C.white), 0.28, y + D, 1.14 + Z, 0.01, undefined, door);

  /* On top */
  for (let i = 0; i < 4; i++) add(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 30), i === 1 ? brass : mat(C.deep), -0.66 + i * 0.44, 2.1, 0.9, [Math.PI / 2, 0, 0], g);
  const k = group(0.42, 2.58, 0.15, [0, 0, 0], 1.25, g); lathe([[0, 0], [0.27, 0], [0.3, 0.08], [0.24, 0.34], [0.1, 0.43], [0, 0.44]], blueM, 0, 0, 0, undefined, k); ball(0.05, brass, 0, 0.47, 0, undefined, undefined, k); tube([[-0.2, 0.32, 0], [-0.17, 0.62, 0], [0.17, 0.62, 0], [0.2, 0.32, 0]], 0.03, mat(C.wood), false, k); tube([[0.22, 0.14, 0], [0.36, 0.24, 0], [0.42, 0.36, 0]], 0.045, blueM, false, k);
  pot(0.36, 0.38, steelM, -0.45, 2.58, -0.1, [0, 0, 0], g);
  return scene;
}
/** Room for the open door, so every pose is seen from the same chair. */
export const reach = () => new THREE.Box3().setFromObject(stove(0)).union(new THREE.Box3().setFromObject(stove(1)));
/** The opening's corners, for laying a gleam over it. */
export const mouth = () => [[-1, HOLE.y1], [1, HOLE.y1], [1, HOLE.y0], [-1, HOLE.y0]].map(([s, y]) => new THREE.Vector3((s * HOLE.w) / 2, y, 0.85).applyAxisAngle(new THREE.Vector3(0, 1, 0), TURN));
