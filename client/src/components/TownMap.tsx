import type { CSSProperties } from "react";
import data from "../data/map.json";
import { towns } from "../data/towns";

/* Where each name stands: how tall its pole is, and which way the flag flies. Neighbors take turns. */
const flags: Record<string, [side: "l" | "r", pole: number, up?: number]> = {
  seville: ["l", 30], medina: ["l", 34], wadsworth: ["r", 26], brunswick: ["l", 22], fairlawn: ["r", 26], copley: ["l", 16], bath: ["r", 22],
  akron: ["r", 22], cleveland: ["l", 34], brecksville: ["r", 15], "broadview-heights": ["r", 24, 1], strongsville: ["l", 24], "north-royalton": ["l", 24, 1],
};
const spots = data.towns as Record<string, { p: number[]; d: string }>;
const pc = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`;
const far = (slug: string, miles: number) => (slug === "seville" ? "This is our front door." : `About ${miles} miles from our front door.`);

/** Three real counties and thirteen real towns (scripts/geo.mjs). The vacuum lives in client/map.ts. */
export const TownMap = () => (
  <div className="map" data-map data-rest>
    <picture>
      <source type="image/avif" srcSet="/img/map-clean-832.avif 832w, /img/map-clean-1664.avif 1664w" sizes="(max-width: 860px) 148vw, 56vw" />
      <img src="/img/map-clean-1664.webp" srcSet="/img/map-clean-832.webp 832w, /img/map-clean-1664.webp 1664w" sizes="(max-width: 860px) 148vw, 56vw" width={data.W} height={data.H} loading="lazy" alt="Illustrated map of Medina, Summit and Cuyahoga counties, with little houses in the thirteen towns we clean and Lake Erie as a bubble bath" />
    </picture>
    <canvas width="1200" height={Math.round((1200 * data.H) / data.W)} aria-hidden="true" />
    <svg viewBox={`0 0 ${data.W} ${data.H}`} aria-hidden="true">{towns.map(t => <path key={t.slug} data-tile={t.slug} d={spots[t.slug].d} />)}</svg>
    <span className="car" data-car style={{ "--cw": pc(data.car.w, data.W), "--ar": `${data.car.w} / ${data.car.h}`, "--ox": `${-data.car.x * 100}%`, "--oy": `${-data.car.y * 100}%` } as CSSProperties} aria-hidden="true"><i /></span>
    <ul aria-label="Towns we clean in">
      {towns.map(t => {
        const [side, pole, up = 0] = flags[t.slug], [x, y] = spots[t.slug].p;
        return (
          <li key={t.slug} className={side} style={{ left: pc(x, data.W), top: pc(y, data.H), "--pole": pole, "--up": up } as CSSProperties}>
            <a href={`/areas/${t.slug}/`} data-town={t.slug} data-far={far(t.slug, t.miles)} className={t.slug === "seville" ? "home" : undefined}>{t.name}</a>
          </li>
        );
      })}
    </ul>
  </div>
);
/** The town you picked, one tap from a quote that already knows where you live. */
export const TownCard = ({ quote = "#quote" }: { quote?: string }) => (
  <div className="stop" data-stop>
    <p className="stop-name" data-stop-name>Pick your town</p>
    <p data-stop-far>We’ll head right over.</p>
    <p className="acts"><a className="btn yellow" href={quote} data-stop-go><span>Get a free quote</span></a><a className="stop-more" href="/areas/" data-stop-more hidden>What we do there</a></p>
    <p className="sr" role="status" data-stop-say />
    <button type="button" className="stop-tour" data-tour hidden>Pause the vacuum</button>
  </div>
);
