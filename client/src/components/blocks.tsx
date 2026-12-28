import type { ReactNode } from "react";
import { faq, google, hours, phone } from "../data/site";
import { reviews, type Quote } from "../data/reviews";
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

