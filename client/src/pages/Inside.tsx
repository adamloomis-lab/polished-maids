import type { ReactNode } from "react";
import { Bubbles, Prop, Spark, Suds, type PropName } from "../components/Art";
import { Dog } from "../components/Dog";
import { Ask, Btn, Call, Faq, nice, Rating, Said } from "../components/blocks";
import { TownCard, TownMap } from "../components/TownMap";
import { reviews, quote, slogan, type ReviewId } from "../data/reviews";
import { extras, services, type Service } from "../data/services";
import { email, hours, phone } from "../data/site";
import { town, type Town } from "../data/towns";

const looks: Record<string, PropName> = { "house-cleaning": "vacuum", "deep-cleaning": "spray", "move-in-move-out-cleaning": "boxes", "airbnb-cleaning": "towels", "new-construction-cleaning": "paint", "commercial-cleaning": "desk", "appliance-cleaning": "oven" };

const Head = ({ art, title, crumb, children }: { art: PropName; title: ReactNode; crumb?: [string, string][]; children?: ReactNode }) => (
  <section className="top">
    <Bubbles n={12} seed={61} />
    {art === "dog" ? <Dog /> : <Prop name={art} className="top-art" sizes="(max-width: 860px) 60vw, 34vw" eager />}
    <div className="top-text">{crumb && <Crumb items={crumb} />}<h1>{title}</h1>{children}</div>
    <Suds seed={art.length * 3} className="front" />
  </section>
);
const Crumb = ({ items }: { items: [string, string][] }) => (
  <nav className="crumb" aria-label="Breadcrumb"><ol>{items.map(([href, t], i) => <li key={href}><a href={href} aria-current={i === items.length - 1 ? "page" : undefined}>{t}</a></li>)}</ol></nav>
);

export const Services = () => (
  <>
    <Head art="bucket" title="Whatever it is, we’ve cleaned it.">
      <p className="lede">Homes, rentals, offices and brand new builds, all over Northeast Ohio. Pick the one that sounds like you.</p>
      <p className="acts"><Btn href="/contact/">Get a free quote</Btn><Call /></p>
    </Head>
    <section className="panes">
      <h2 className="sr">All services</h2>
      <ul>
        {services.map(s => (
          <li key={s.slug} data-in><a href={`/services/${s.slug}/`}><Prop name={looks[s.slug]} sizes="(max-width: 860px) 50vw, 24vw" /><h3><span>{s.name}</span></h3><p>{s.short}</p></a></li>
        ))}
      </ul>
    </section>
    <section className="extras"><Bubbles n={7} seed={307} />
      {extras.map(e => (
        <div key={e.id} id={e.id} data-in><h2>{e.name}</h2><p>{e.p}</p><Btn href={`/contact/?for=${encodeURIComponent(e.value)}`} kind="line">Ask about it</Btn></div>
      ))}
    </section>
    <section className="solo"><Bubbles n={9} seed={320} /><Said q={slogan} big /></section>
    <Ask />
    <Faq />
  </>
);

export const ServicePage = ({ s }: { s: Service }) => (
  <>
    <Head art={looks[s.slug]} title={s.h1} crumb={[["/services/", "Services"], [`/services/${s.slug}/`, s.name]]}>
      <p className="lede">{s.lede}</p>
      <p className="acts"><Btn href="#quote">Get a free quote</Btn><Call /></p>
    </Head>
    <section className="story"><Bubbles n={9} seed={333} />
      <div className="story-main">
        {s.body.map(b => <div key={b.h} data-in><h2>{b.h}</h2>{b.p.map(p => <p key={p}>{p}</p>)}</div>)}
      </div>
      <aside className="note" data-in>
        <h2>For a quick, accurate quote, tell us</h2>
        <ul>{s.tell.map(t => <li key={t}>{t}</li>)}</ul>
        <Btn href="#quote">Start here</Btn>
      </aside>
    </section>
    <section className={`voices n${s.quotes.length}`}><Bubbles n={9} seed={401} /><h2 className="sr">What customers say</h2>{s.quotes.map((q, i) => <Said key={q.text} q={q} big={i === 0} />)}</section>
    <Ask service={s.value} />
    <More skip={s.slug} />
  </>
);
const More = ({ skip, only, title = "We do this too" }: { skip?: string; only?: string[]; title?: string }) => (
  <section className="more"><Bubbles n={8} seed={409} />
    <h2 data-wipe-text="">{title}</h2>
    <ul>{(only ? only.map(o => services.find(s => s.slug === o)!) : services.filter(s => s.slug !== skip)).map(s => (
      <li key={s.slug}><a href={`/services/${s.slug}/`}><b><span>{s.name}</span></b><span>{s.short}</span></a></li>
    ))}</ul>
  </section>
);

export const Areas = () => (
  <>
    <Head art="houses" title="Thirteen towns. One small team.">
      <p className="lede">We’re based in Seville and clean all over Northeast Ohio. Tap your town.</p>
    </Head>
    <section className="towns page"><Bubbles n={12} seed={346} />
      <div className="towns-say">
        <h2>Not on the map?</h2>
        <p>Ask anyway. If we can get there and back in a sensible day, we’ll probably say yes.</p>
        <p className="acts"><Btn href="/contact/" kind="yellow">Ask about your town</Btn></p>
      </div>
      <TownMap />
      <TownCard quote="/contact/" />
    </section>
    <Ask />
  </>
);
export const TownPage = ({ t }: { t: Town }) => (
  <>
    <Head art="houses" title={t.h1} crumb={[["/areas/", "Towns"], [`/areas/${t.slug}/`, t.name]]}>
      <p className="lede">{t.lede}</p>
      <p className="acts"><Btn href="#quote">Get a free quote</Btn><Call /></p>
    </Head>
    <section className="story"><Bubbles n={9} seed={333} />
      <div className="story-main" data-in><h2>{t.miles ? `About ${t.miles} miles from our front door` : "This is our front door"}</h2>{t.body.map(p => <p key={p}>{p}</p>)}
        <p>Nearby: {t.near.map((n, i) => <span key={n}>{i > 0 && (i === t.near.length - 1 ? " and " : ", ")}<a href={`/areas/${n}/`}>{town(n).name}</a></span>)}.</p></div>
      <div className="story-side">{t.quotes.map((q, i) => <Said key={q.text} q={q} big={i === 0} />)}</div>
    </section>
    <More only={t.services} title={`Popular in ${t.name}`} />
    <Ask town={t.name} title={`What’s the mess in ${t.name}?`} />
  </>
);

export const About = () => (
  <>
    <section className="meet">
      <Bubbles n={12} seed={61} />
      <div className="meet-pic"><picture><source type="image/avif" srcSet="/img/jess-400.avif 400w, /img/jess-612.avif 612w" sizes="(max-width: 860px) 80vw, 38vw" /><img src="/img/jess-612.webp" width="612" height="930" alt="Jess, the owner of Polished Maids, smiling outdoors in a coral top" fetchPriority="high" /></picture></div>
      <div className="meet-text">
        <h1>Hey there! <br />I’m Jess.</h1>
        <p className="lede">I own Polished Maids, and I’m also one of the people who’ll be cleaning your bathroom.</p>
        <p className="acts"><Btn href="/contact/">Get a free quote</Btn><Call /></p>
      </div>
      <Suds seed={5} className="front" />
    </section>
    <section className="letter"><Bubbles n={9} seed={359} />
      <div data-in>
        <p>I live in Seville. I love our community, but mostly the people.</p>
        <p>I started this business in 2018 and cleaned medical offices, nothing else. I liked the work but felt I needed a change. After Covid, families started calling. I got to know them, and decided homes were a better fit. It’s rewarding, and it still is.</p>
        <p>I have a small team that’s been with me since the beginning. When you hire us you get the same team every time, and I’m on it.</p>
        <p>If you want one deep clean, or somebody every other week, we can do that. Put together your own package and hand us the chores you dread.</p>
        <p className="sign">Jess</p>
      </div>
      <aside><Said q={quote("denise", "They are not afraid of hard work and do a phenomenal job")} big /><Said q={quote("nicole", "she is so sweet as well and really listens to your needs")} /></aside>
    </section>
    <section className="facts"><Bubbles n={8} seed={372} />
      <h2 className="sr">The short version</h2>
      <dl>
        <div data-in><dt>2018</dt><dd>The year Jess started</dd></div>
        <div data-in><dt>1 team</dt><dd>The same people, every visit</dd></div>
        <div data-in><dt>13 towns</dt><dd>And a few more if you ask</dd></div>
      </dl>
    </section>
    <Ask />
    <Faq />
  </>
);

const wall: ReviewId[] = ["cole", "krista", "erinCory", "lucy", "martha", "danielle", "erin", "stephen", "nick", "aylo", "greg", "casandra", "sam", "nicole", "sylvia", "rebbecca", "lt", "bradford", "cody", "steve", "dana", "ryan"];
export const Reviews = () => (
  <>
    <Head art="dog" title="Don’t take our word for it.">
      <p className="lede">Every word below was posted on Google by a customer. We left the typos in.</p>
      <p className="proof"><Rating /></p>
    </Head>
    <section className="wall">
      <h2 className="sr">Google reviews</h2>
      <div data-wall>{wall.map(id => (
        <figure key={id} data-in><blockquote><p>{reviews[id].text}</p></blockquote><figcaption>{nice(id)}</figcaption></figure>
      ))}</div>
      <p className="acts"><button type="button" className="btn" data-more hidden><span>Show me more</span></button><Btn href="https://www.google.com/maps?cid=6405717511690284997" kind="line">Read all of them on Google</Btn></p>
    </section>
    <Ask />
  </>
);

export const Contact = () => (
  <>
    <Ask h={1} />
    <Faq />
  </>
);
export const Thanks = () => (
  <section className="lone">
    <Bubbles n={14} seed={67} /><Spark className="s1" /><Spark className="s2" />
    <h1>Got it. Mess received.</h1>
    <p className="lede">We’ll be in touch within 24 hours. If you need us sooner, call <a href={phone.href}>{phone.text}</a>.</p>
    <p className="acts"><Btn href="/">Back to the home page</Btn></p>
  </section>
);
export const NotFound = () => (
  <section className="lone">
    <Bubbles n={14} seed={67} /><Prop name="bucket" className="top-art" sizes="(max-width: 860px) 60vw, 34vw" eager />
    <h1>We cleaned a little too well.</h1>
    <p className="lede">There’s nothing left at this address. Let’s get you somewhere useful.</p>
    <p className="acts"><Btn href="/">Home page</Btn><Btn href="/services/" kind="line">Services</Btn><Btn href="/contact/" kind="line">Free quote</Btn></p>
  </section>
);

const Policy = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="policy"><h1>{title}</h1><p>Last updated December 28, 2026</p>{children}</section>
);
const Reach = () => <p>Email <a href={`mailto:${email}`}>{email}</a> or call <a href={phone.href}>{phone.text}</a>, {hours.text}.</p>;
export const Privacy = () => (
  <Policy title="Privacy">
    <p>The short version: we use what you send us to clean your house. We don’t sell it, rent it or trade it.</p>
    <h2>What you give us</h2>
    <p>When you ask for a quote we get your name, phone number, town, the kind of cleaning you want and anything you type in the message box.</p>
    <h2>What we do with it</h2>
    <p>We use it to answer you, give you a price, set up your cleaning and stay in touch about it.</p>
    <h2>Who else sees it</h2>
    <p>Our website host, Netlify, receives the form and passes it to us by email. Google handles that email. We’ll share information if the law requires it. Nobody else gets it from us.</p>
    <h2>Visit counts and cookies</h2>
    <p>We use a counter called Umami to see how many people visit and which pages they read. It doesn’t use cookies and doesn’t identify you. If you choose “No thanks” on our notice, the counter ignores you.</p>
    <p>This site sets no cookies. Your browser stores one small note so we remember your answer to the notice. Like any website, our host keeps basic technical logs for security.</p>
    <h2>Links that leave this site</h2>
    <p>Our Facebook, Google and Yelp links go to those companies, and their own privacy rules apply there.</p>
    <h2>How long we keep it</h2>
    <p>As long as we need it to answer you and look after your home, or as long as the law asks. After that we delete it.</p>
    <h2>Your choices</h2>
    <p>Ask us what we have about you, and we’ll show you, fix it or delete it. This site is meant for adults, and we don’t knowingly collect anything from children under 13.</p>
    <Reach />
  </Policy>
);
export const Terms = () => (
  <Policy title="Terms">
    <p>These terms cover this website, which is run by Polished Maids Cleaning Service. Using the site means you’re fine with them.</p>
    <h2>Quotes and bookings</h2>
    <p>Sending the form asks for a quote. It isn’t a booking and nobody owes anybody anything yet. A quote is an estimate based on what you tell us, so the final price can change if the size, condition or scope of the place turns out to be different. Nothing is binding until both of us confirm it.</p>
    <h2>Offers</h2>
    <p>Offers on this site, including the $99 appliance package, can change or end. Ask us what’s included for your kitchen when you book.</p>
    <h2>What’s on the site</h2>
    <p>We try to keep everything here right, but we can’t promise there’s never a mistake. The words, logo and pictures belong to Polished Maids or are used with permission, so please don’t reuse them without asking. Reviews belong to the people who wrote them.</p>
    <h2>Fair use</h2>
    <p>Please don’t try to break the site, scrape it or send junk through the form.</p>
    <h2>Limits</h2>
    <p>The site is provided as is and as available, with no warranties. As far as the law allows, we aren’t responsible for losses that come from using the website or from other sites we link to. This doesn’t change any rights you have about the cleaning itself. Ohio law applies.</p>
    <h2>Questions</h2>
    <Reach />
  </Policy>
);
export const Accessibility = () => (
  <Policy title="Accessibility">
    <p>We want everyone to be able to use this site, whatever they use to browse it.</p>
    <h2>What we’ve done</h2>
    <p>We build to the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. You can use every page with a keyboard, a screen reader or large text. If your device is set to reduce motion, the moving parts stay still and everything is visible.</p>
    <h2>If something gets in your way</h2>
    <p>Tell us which page and what happened. We’ll help you directly and fix the page.</p>
    <Reach />
  </Policy>
);
