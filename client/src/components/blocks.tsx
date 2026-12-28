import type { ReactNode } from "react";
import { faq, google, hours, phone } from "../data/site";
import { reviews, type Quote } from "../data/reviews";
import type { Town } from "../data/towns";
import { towns } from "../data/towns";
import { PhoneIcon } from "./Layout";
import { QuoteForm } from "./QuoteForm";
import { Bubbles } from "./Art";

export const Btn = ({ href, children, kind = "dark" }: { href: string; children: ReactNode; kind?: string }) => (
  <a className={`btn ${kind}`} href={href}><span>{children}</span></a>
);
export const Call = ({ kind = "line" }: { kind?: string }) => (
  <a className={`btn ${kind}`} href={phone.href}><span><PhoneIcon /> {phone.text}</span></a>
);
export const Said = ({ q, big = false }: { q: Quote; big?: boolean }) => (
  <figure className={big ? "said big" : "said"} data-in>
    <blockquote><p>“{q.text.replace(/\s+/g, " ").replace(/ ([.!])/g, "$1")}”</p></blockquote>
    <figcaption>{nice(q.id)}, on Google</figcaption>
  </figure>
);
// Some reviewers typed their names in all caps or all lower case.
export const nice = (id: Quote["id"]) => {
  const n = reviews[id].name;
  if (n === n.toUpperCase() && n.length > 4) return n.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
  if (n === n.toLowerCase()) return n.replace(/\b\w/g, c => c.toUpperCase());
  return n;
};
export const Rating = () => (
  <a className="rating" href={google.url} target="_blank" rel="noopener">
    <b data-rating>{google.rating}</b> on Google, <span data-count>{google.count}</span> reviews<span className="sr"> (opens a new tab)</span>
  </a>
);

export const Ask = ({ service, town, title = "Tell us about the mess.", h = 2 }: { service?: string; town?: string; title?: string; h?: 1 | 2 }) => {
  const H = h === 1 ? "h1" : "h2";
  return (
    <section className="ask" id="quote">
      <Bubbles n={12} seed={211} />
      <div className="ask-side">
        <H data-wipe-text={h === 2 ? "" : undefined}>{title}</H>
        <p>Two minutes here, or call and talk it through with a real person.</p>
        <p className="ask-call"><a href={phone.href}>{phone.text}</a><br />{hours.text}</p>
        <Rating />
      </div>
      <QuoteForm service={service} town={town} />
    </section>
  );
};

export const Faq = () => (
  <section className="faq">
    <Bubbles n={9} seed={229} />
    <h2 data-wipe-text="">Fair questions</h2>
    <div>
      {faq.map(f => (
        <details key={f.q}><summary><span>{f.q}</span><i aria-hidden="true" /></summary><p>{f.a}</p></details>
      ))}
    </div>
  </section>
);

/* The towns as soap bubbles, sitting roughly where they are on the map. */
const layout = (() => {
  // Units: the map is 1 wide. Spread overlapping bubbles without losing the geography.
  const R = 0.121, H = 1.62;
  const lngs = towns.map(t => t.lng), lats = towns.map(t => t.lat);
  const [x0, x1, y0, y1] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  const home = towns.map(t => ({ x: R + ((t.lng - x0) / (x1 - x0)) * (1 - 2 * R), y: R + ((y1 - t.lat) / (y1 - y0)) * (H - 2 * R) }));
  const p = home.map(o => ({ ...o }));
  for (let k = 0; k < 900; k++) {
    p.forEach((a, i) => {
      a.x += (home[i].x - a.x) * 0.012;
      a.y += (home[i].y - a.y) * 0.012;
      p.forEach((b, j) => {
        if (i === j) return;
        const dx = a.x - b.x || 1e-4, dy = a.y - b.y || 1e-4, d = Math.hypot(dx, dy), gap = 2 * R * 1.03 - d;
        if (gap > 0) { a.x += (dx / d) * gap * 0.5; a.y += (dy / d) * gap * 0.5; }
      });
      a.x = Math.min(1 - R, Math.max(R, a.x));
      a.y = Math.min(H - R, Math.max(R, a.y));
    });
  }
  return p.map(o => ({ left: `${((o.x - R) * 100).toFixed(2)}%`, top: `${(((o.y - R) / H) * 100).toFixed(2)}%` }));
})();
export const TownMap = ({ here }: { here?: string }) => (
  <ul className="map" data-rest aria-label="Towns we clean in">
    {towns.map((t: Town, i) => (
      <li key={t.slug} style={{ ...layout[i], ["--d" as string]: `${-((i * 1.7) % 7)}s` }}>
        <a href={`/areas/${t.slug}/`} className={t.slug === "seville" ? "home" : undefined} aria-current={here === t.slug ? "page" : undefined}><span>{t.name}</span></a>
      </li>
    ))}
  </ul>
);
