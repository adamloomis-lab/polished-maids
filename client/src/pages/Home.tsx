import { Bubbles, House, Prop, Spark, Suds } from "../components/Art";
import { Ask, Btn, Call, Faq, nice, Rating, Said } from "../components/blocks";
import { TownCard, TownMap } from "../components/TownMap";
import { Window } from "../components/Window";
import { messes, quote, slogan } from "../data/reviews";
import { extras, services } from "../data/services";

export const Home = () => (
  <>
    <div className="hero-pin" data-pin>
    <section className="hero">
      <Bubbles n={14} />
      <div className="hero-text">
        <h1>We love <br />a mess.</h1>
        <p className="lede">House cleaning from Jess and her small team in Seville, Ohio. The same people every time.</p>
        <p className="acts"><Btn href="#quote">Get a free quote</Btn><Call /></p>
        <p className="proof"><Rating /><span>Insured</span><span>Since 2018</span></p>
      </div>
      <div className="hero-window">
        <Window />
        <p className="hint"><button type="button" className="btn small" data-wipe-btn hidden>Clean the kitchen</button><span data-wipe-note role="status" /></p>
      </div>
      <div className="hero-suds"><Suds seed={5} className="back" /><Suds seed={11} className="front" /></div>
    </section>
    </div>

    <section className="messes">
      <Bubbles n={9} seed={101} />
      <h2 data-wipe-text="">Name a mess. <br />We’ve met it.</h2>
      <ol>
        {messes.map(m => (
          <li key={m.mess} data-in>
            <a href={`/contact/?for=${encodeURIComponent(m.service)}`}>
              <b>{m.mess}</b>
              <span className="mess-q">“{m.quote.text}” <cite>{nice(m.quote.id)}</cite></span>
              <span className="mess-go">Got one too?</span>
            </a>
          </li>
        ))}
      </ol>
      <Said q={slogan} big />
    </section>

    <section className="work">
      <Bubbles n={10} seed={118} />
      <div className="work-house" data-house><House /><Spark className="s1" /><Spark className="s2" /></div>
      <div className="work-list">
        <h2 data-wipe-text="">What we clean</h2>
        <ul>
          {services.filter(s => s.slug !== "appliance-cleaning").map(s => (
            <li key={s.slug}><a href={`/services/${s.slug}/`} data-lights={s.art}><b><span>{s.name}</span></b><span>{s.short}</span></a></li>
          ))}
        </ul>
        <p>Also: {extras.map((e, i) => <span key={e.id}>{i > 0 && " and "}<a href={`/services/#${e.id}`}>{e.name.toLowerCase()}</a></span>)}.</p>
      </div>
    </section>

    <section className="offer">
      <Bubbles n={9} seed={135} />
      <Prop name="oven" className="offer-art" sizes="(max-width: 860px) 60vw, 26vw" />
      <p className="offer-price" data-in>$99</p>
      <div>
        <h2>and you never have to look in that oven again.</h2>
        <p>Our kitchen appliance package covers the oven, the refrigerator and more.</p>
        <Btn href="/services/appliance-cleaning/" kind="yellow">See the $99 clean</Btn>
      </div>
    </section>

    <section className="steps">
      <Bubbles n={9} seed={152} />
      <h2 data-wipe-text="">Easy from here</h2>
      <ol>
        <li data-in><h3>Tell us about the mess</h3><p>Fill in the short form or call. Be honest. We’ve seen worse and enjoyed it.</p></li>
        <li data-in><h3>Jess gives you a price</h3><p>You’ll hear back within 24 hours. Jess often comes out to see the place first, so the quote fits your house and not somebody else’s.</p></li>
        <li data-in><h3>The same team shows up</h3><p>Once for a deep clean, or every week, every other week or once a month.</p></li>
      </ol>
      <Said q={quote("krista", "She actually came to my house to provide a quote, which no one else did")} />
    </section>

    <section className="jess">
      <Bubbles n={10} seed={169} />
      <Spark className="s1" /><Spark className="s2" />
      <h2 data-wipe-text="">I’m Jess. I own the place, and I clean right next to my team.</h2>
      <Said q={quote("nick", "Her team is very respectful and even paid attention to my dogs")} />
      <div data-in>
        <p>I started in 2018 cleaning medical offices. After Covid the phone rang with families instead, and I found out I like houses better. You get to know people.</p>
        <p><Btn href="/about/" kind="line">Meet Jess</Btn></p>
      </div>
    </section>

    <section className="towns">
      <Bubbles n={12} seed={186} />
      <div className="towns-say">
        <h2 data-wipe-text="">Are we in your town? Probably.</h2>
        <p>Seville is home. From there we go north to Cleveland and east to Akron.</p>
        <p>Don’t see yours? Ask anyway. We likely cover it.</p>
      </div>
      <TownMap />
      <TownCard />
    </section>

    <Ask />
    <Faq />
  </>
);
