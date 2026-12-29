import data from "../data/dog.json";
import { Prop } from "./Art";

const [w, h] = data.size, [x, y, cw] = data.part, pc = (n: number, of: number) => `${((n / of) * 100).toFixed(1)}%`;

/** The dog at the top of the reviews page. Point at him and he barks. The barking lives in client/dog.ts. */
export const Dog = () => (
  <div className="top-art dog barker" data-dog>
    <Prop name="dog" sizes="(max-width: 860px) 60vw, 34vw" eager />
    <canvas width={w} height={h + data.pad} aria-hidden="true" />
    <button type="button" aria-label="Make the dog bark" style={{ left: pc(x + cw * 0.08, w), top: pc(y + 30, h), width: pc(cw * 0.84, w), height: pc(h - y - 30, h) }} hidden />
    <span className="sr" role="status" />
  </div>
);
