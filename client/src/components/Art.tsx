import shapes from "../data/props.json";
import type React from "react";
import type { ArtName } from "../data/services";
import wordmark from "../data/wordmark.json";

// The logo's four windows, redrawn as clean shapes on a 700 x 626 board.
// `pane` is the glass, the rest is the white cut-out sitting on it.
const star = (x: number, y: number, r: number) => {
  const k = r * 0.16;
  return `M${x} ${y - r}Q${x + k} ${y - k} ${x + r * 0.92} ${y}Q${x + k} ${y + k} ${x} ${y + r}Q${x - k} ${y + k} ${x - r * 0.92} ${y}Q${x - k} ${y - k} ${x} ${y - r}Z`;
};
export const panes: Record<ArtName, { pane: string; box: string }> = {
  bucket: { pane: "M330 12V321H91V275H24V216Z", box: "24 12 306 309" },
  squeegee: { pane: "M364 12V321H604V275H670V216Z", box: "364 12 306 309" },
  spray: { pane: "M91 358H330V614H91Z", box: "91 358 239 256" },
  vacuum: { pane: "M364 358H602V614H364Z", box: "364 358 238 256" },
};
const Cut = ({ name }: { name: ArtName }) => {
  switch (name) {
    case "bucket":
      return (
        <>
          <path d="M128 202Q170 192 214 200L302 206L286 321H131Z" />
          <path d="M146 192C130 164 142 146 166 152C190 158 214 178 230 196" fill="none" stroke="currentColor" strokeWidth="11" />
          <path className="art-pane" d="M172 197Q208 193 224 200Q236 216 256 220Q276 218 286 208Q284 224 258 225H226Q218 250 206 250Q192 250 192 232V222Z" />
          <circle cx="207" cy="234" r="8" />
          <g className="art-bub"><circle cx="255" cy="189" r="31" /><circle cx="232" cy="134" r="17" /><circle cx="278" cy="98" r="15" /></g>
        </>
      );
    case "squeegee":
      return (
        <>
          <path d="M377 249L604 161L612 175L383 263Z" />
          <path d="M385 268L618 178L626 190Q606 194 592 206L538 256Q532 262 540 270Q546 276 542 286Q540 290 552 321H527L518 297L508 295Q506 276 500 274Q440 264 390 277Z" />
          <g className="art-spark"><path d={star(414, 112, 23)} /><path d={star(486, 155, 33)} /></g>
        </>
      );
    case "spray":
      return (
        <>
          <path d="M91 452C102 430 128 420 160 416L221 408L225 434L209 438C214 462 228 480 246 491L240 496C206 488 190 470 181 446C176 458 176 480 172 497L131 501L121 481L91 484Z" />
          <path d="M119 540C121 512 134 503 156 503H178C194 506 197 522 197 540L190 545C210 562 224 590 230 614H111C112 588 118 568 128 552Z" />
          <g className="art-mist"><path d="M268 401L322 358H330V374Z" /><path d="M271 411L330 388V406Z" /><path d="M271 419L330 416V438Z" /></g>
        </>
      );
    case "vacuum":
      return (
        <>
          <path d="M392 592Q404 520 424 402L432 390Q446 358 458 358H474Q448 368 444 394L436 414Q412 520 406 592Z" />
          <path d="M544 358Q568 378 573 446H560Q556 384 520 358Z" />
          <path d="M556 446H579L574 560Q592 570 592 594L590 614H456L450 602Q464 600 467 598C470 540 486 500 540 466Q544 450 556 446Z" />
          <circle className="art-pane" cx="555" cy="596" r="18" />
        </>
      );
  }
};

/** A drawn object from the hero kitchen's world. Decorative, so no alt text. */
export type PropName = keyof typeof shapes;
export const Prop = ({ name, className = "", sizes, eager = false }: { name: PropName; className?: string; sizes: string; eager?: boolean }) => {
  const [w, h] = shapes[name];
  const set = (ext: string) => `/img/${name}-400.${ext} ${Math.round(w / 2)}w, /img/${name}-800.${ext} ${w}w`;
  return (
    <picture className={`prop ${name} ${className}`} aria-hidden="true">
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/img/${name}-800.webp`} srcSet={set("webp")} sizes={sizes} width={w} height={h} alt="" loading={eager ? undefined : "lazy"} decoding="async" />
    </picture>
  );
};
export const House = ({ className = "" }: { className?: string }) => (
  <svg className={`house ${className}`} viewBox="24 12 646 602" aria-hidden="true">
    {(Object.keys(panes) as ArtName[]).map(n => (
      <g key={n} data-pane={n}>
        <path className="art-dust" d={panes[n].pane} />
        <g className="art-clean">
          <path className="art-pane" d={panes[n].pane} />
          <g fill="currentColor"><Cut name={n} /></g>
        </g>
      </g>
    ))}
  </svg>
);
export const Wordmark = () => (
  <svg className="wordmark" viewBox={wordmark.viewBox} aria-hidden="true">
    <path d={wordmark.d} fill="currentColor" fillRule="evenodd" />
  </svg>
);
export const Spark = ({ className = "" }: { className?: string }) => (
  <svg className={`spark ${className}`} viewBox="0 0 40 40" aria-hidden="true"><path d={star(20, 20, 19)} fill="currentColor" /></svg>
);

// Soap suds along an edge. Same circles every build.
const rnd = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
export const Suds = ({ seed = 7, className = "" }: { seed?: number; className?: string }) => {
  const r = rnd(seed);
  const dots = Array.from({ length: 46 }, (_, i) => {
    const size = 26 + r() * 44;
    return { x: Math.round(i * 40 + (r() - 0.5) * 34), y: Math.round(118 - r() * 34 - size * 0.25), r: Math.round(size) };
  });
  return (
    <svg className={`suds ${className}`} viewBox="0 0 1800 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect y="92" width="1800" height="60" />
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} />)}
    </svg>
  );
};
// Bubbles drifting up behind the words. Mostly small, a few big ones, never in step.
export const Bubbles = ({ n = 12, seed = 41 }: { n?: number; seed?: number }) => {
  const r = rnd(seed);
  return (
    <span className="bubbles" data-rest aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const size = 16 + Math.pow(r(), 2.4) * 116, time = 13 + r() * 9 - size / 24;
        const style = { left: `${((i + r()) * (100 / n)).toFixed(1)}%`, "--s": `${Math.round(size)}px`, "--t": `${time.toFixed(1)}s`, "--d": `${(-((i * 0.382) % 1) * time).toFixed(1)}s`, "--y": `${Math.round(8 + ((i * 0.618) % 1) * 78)}%` };
        return <i key={i} style={style as React.CSSProperties} />;
      })}
    </span>
  );
};
