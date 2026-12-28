import type { CSSProperties } from "react";
import data from "../data/stove.json";
import { Spark } from "./Art";

const [w, h] = data.size, [x, y, dw, dh] = data.door, [a, b, c, d] = data.mouth;
/** A spot inside the oven's opening. u goes across, v goes down. */
const inside = (u: number, v: number) => [0, 1].map(i => (a[i] * (1 - u) + b[i] * u) * (1 - v) + (d[i] * (1 - u) + c[i] * u) * v);
const stars = [[...inside(0.3, 0.3), 1], [...inside(0.82, 0.62), 0.62], [...inside(0.12, 0.82), 0.5], [...inside(0.66, 0.12), 0.42], [28, 86.5, 0.55]];
const set = (ext: string) => `/img/stove-480.${ext} ${w / 2}w, /img/stove-960.${ext} ${w}w`, sizes = "(max-width: 860px) 70vw, 24vw";

/** The $99 oven. Open it: it's lit, it's empty, and it goes ding. The door lives in client/stove.ts. */
export const Stove = () => (
  <div className="offer-art stove" data-stove data-rest>
    <div className="stove-pic" data-stove-pic>
      <picture aria-hidden="true">
        <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
        <img src="/img/stove-960.webp" srcSet={set("webp")} sizes={sizes} width={w} height={h} alt="" loading="lazy" decoding="async" />
      </picture>
      <canvas width={data.cell[0]} height={data.cell[1]} style={{ left: `${x}%`, top: `${y}%`, width: `${dw}%`, height: `${dh}%` }} aria-hidden="true" />
      <span className="gleam" style={{ clipPath: `polygon(${data.mouth.map(p => `${p[0]}% ${p[1]}%`).join(", ")})` }} aria-hidden="true"><i /></span>
      <span className="stars" aria-hidden="true">{stars.map(([sx, sy, s], i) => <i key={i} style={{ left: `${sx.toFixed(1)}%`, top: `${sy.toFixed(1)}%`, "--s": s, "--n": i } as CSSProperties}><Spark /></i>)}</span>
      <b className="ding" aria-hidden="true">ding!</b>
    </div>
    <p className="stove-ask"><button type="button" className="btn small" data-stove-btn hidden><span>Go on, open it</span></button><span role="status" data-stove-say /></p>
  </div>
);
