import type { ReactNode } from "react";
import icons from "../data/brand-icons.json";
import { email, hours, nav, phone, social } from "../data/site";
import { services } from "../data/services";
import { towns } from "../data/towns";
import { House, Suds, Wordmark } from "./Art";

const Phone = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" /></svg>
);
export const PhoneIcon = Phone;

const Logo = () => (
  <a className="logo" href="/" aria-label="Polished Maids, home"><House /><Wordmark /></a>
);

export const Layout = ({ path, children, bar = true }: { path: string; children: ReactNode; bar?: boolean }) => {
  const here = (href: string) => (path === href ? ("page" as const) : path.startsWith(href) ? ("true" as const) : undefined);
  const links = nav.map(n => (
    <li key={n.href}><a href={n.href} aria-current={here(n.href)}><span>{n.label}</span></a></li>
  ));
  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header className="head">
        <Logo />
        <nav aria-label="Main" className="head-nav"><ul>{links}</ul></nav>
        <a className="head-phone" href={phone.href}><Phone /><span>{phone.text}</span></a>
        <a className="btn dark small head-cta" href="/contact/" aria-current={here("/contact/")}><span>Free quote</span></a>
        <a className="menu-btn" href="#foot-nav" data-toggle aria-expanded="false" aria-controls="drawer" role="button"><i /><i /><span className="sr">Open the menu</span></a>
      </header>
      <div className="drawer" id="drawer" data-drawer hidden>
        <nav aria-label="Phone menu"><ul>{links}<li><a href="/contact/" aria-current={here("/contact/")}><span>Free quote</span></a></li></ul></nav>
        <p><a href={phone.href}>{phone.text}</a><br />{hours.text}</p>
      </div>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot" id="foot">
        <Suds seed={19} className="foot-suds" />
        <div className="foot-top">
          <a className="foot-logo" href="/" aria-label="Polished Maids, home"><House /><Wordmark /></a>
          <p className="foot-big">Got a mess?<br /><a href={phone.href}><span>{phone.text}</span></a></p>
        </div>
        <div className="foot-cols" id="foot-nav">
          <nav aria-label="Pages"><h2>Pages</h2><ul>{nav.map(n => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}<li><a href="/contact/">Free quote</a></li></ul></nav>
          <nav aria-label="Services"><h2>Services</h2><ul>{services.map(s => <li key={s.slug}><a href={`/services/${s.slug}/`}>{s.name}</a></li>)}</ul></nav>
          <nav aria-label="Towns" className="foot-towns"><h2>Towns</h2><ul>{towns.map(t => <li key={t.slug}><a href={`/areas/${t.slug}/`}>{t.name}</a></li>)}</ul></nav>
          <div><h2>Say hello</h2><ul><li>{hours.text}</li><li><a href={`mailto:${email}`}>{email}</a></li><li>Seville, Ohio</li></ul>
            <ul className="social">{social.map(s => (
              <li key={s.name}><a href={s.href} target="_blank" rel="noopener" aria-label={`Polished Maids on ${s.name} (opens a new tab)`}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={(icons as Record<string, string>)[s.name.toLowerCase()]} /></svg></a></li>
            ))}</ul></div>
        </div>
        <div className="foot-end">
          <p>© {new Date().getFullYear()} Polished Maids Cleaning Service</p>
          <ul><li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li><li><a href="/accessibility/">Accessibility</a></li></ul>
          <p>Website by <a href="https://adamloomismarketing.com" target="_blank" rel="noopener">Adam Loomis Marketing</a></p>
        </div>
      </footer>
      {bar && <div className="bar" data-bar><a href={phone.href}><Phone /> Call</a><a className="bar-cta" href="/contact/">Free quote</a></div>}
      <section className="crumbs" data-crumbs hidden aria-label="Cookie notice">
        <p><b>Pardon the crumbs.</b> We count visits, without cookies. <a href="/privacy/">Privacy</a></p>
        <div><button type="button" data-ok>Sounds good</button><button type="button" data-no>No thanks</button></div>
      </section>
    </>
  );
};
