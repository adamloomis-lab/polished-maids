import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { Layout } from "./components/Layout";
import { faq, google, hours, phone, email, social, SITE_URL } from "./data/site";
import { extras, services } from "./data/services";
import { towns } from "./data/towns";
import { Home } from "./pages/Home";
import * as P from "./pages/Inside";
export { SITE_URL };

type Page = { title: string; description: string; el: ReactNode; noindex?: boolean; ld?: object[]; bar?: boolean };
const BIZ = `${SITE_URL}/#business`;
const crumbs = (...items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + p })),
});
const faqLd = { "@type": "FAQPage", mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

const pages: Record<string, Page> = {
  "/": { title: "House Cleaning in Medina County, OH | Polished Maids", description: "We love a mess. House cleaning, deep cleans and move outs from Jess and the same small team every time. Seville, Medina, Wadsworth and beyond.", el: <Home />, ld: [faqLd] },
  "/services/": { title: "Cleaning Services in Northeast Ohio | Polished Maids", description: "House cleaning, deep cleaning, move outs, Airbnb turnovers, new construction, offices and a $99 appliance package. Free quotes from Polished Maids.", el: <P.Services />, ld: [crumbs(["Services", "/services/"])] },
  "/areas/": { title: "Towns We Clean in Northeast Ohio | Polished Maids", description: "Based in Seville, cleaning in Medina, Wadsworth, Brunswick, Akron, Cleveland and more. Find your town and get a free quote.", el: <P.Areas />, ld: [crumbs(["Towns", "/areas/"])] },
  "/reviews/": { title: "Customer Reviews | Polished Maids, Seville OH", description: "Read what customers around Medina County say about Jess and her team at Polished Maids. Real Google reviews, word for word.", el: <P.Reviews />, ld: [crumbs(["Reviews", "/reviews/"])] },
  "/about/": { title: "Meet Jess, Owner of Polished Maids | Seville, OH", description: "Jess started Polished Maids in 2018 and still cleans with her team. Meet the owner, hear how it began and get a free quote.", el: <P.About />, ld: [crumbs(["Meet Jess", "/about/"])] },
  "/contact/": { title: "Get a Free Cleaning Quote | Polished Maids", description: "Tell us about the mess and hear back within 24 hours. Or call (330) 242-7203. Free cleaning quotes across Northeast Ohio.", el: <P.Contact />, bar: false, ld: [crumbs(["Free quote", "/contact/"]), faqLd] },
  "/privacy/": { title: "Privacy | Polished Maids", description: "What Polished Maids collects when you ask for a cleaning quote, what we do with it and how to have it deleted.", el: <P.Privacy /> },
  "/terms/": { title: "Terms | Polished Maids", description: "The plain terms for using the Polished Maids website and asking for a cleaning quote.", el: <P.Terms /> },
  "/accessibility/": { title: "Accessibility | Polished Maids", description: "How we make the Polished Maids website work for everyone, and who to tell if something gets in your way.", el: <P.Accessibility /> },
  "/thanks/": { title: "Thank you | Polished Maids", description: "Your quote request is on its way to Jess.", el: <P.Thanks />, noindex: true, bar: false },
};
for (const s of services)
  pages[`/services/${s.slug}/`] = {
    title: s.title, description: s.description, el: <P.ServicePage s={s} />,
    ld: [crumbs(["Services", "/services/"], [s.name, `/services/${s.slug}/`]), { "@type": "Service", name: s.name, description: s.lede, serviceType: s.value, provider: { "@id": BIZ }, areaServed: "Northeast Ohio", ...(s.slug === "appliance-cleaning" ? { offers: { "@type": "Offer", price: "99", priceCurrency: "USD" } } : {}) }],
  };
for (const t of towns)
  pages[`/areas/${t.slug}/`] = {
    title: `House Cleaning in ${t.name}, OH | Polished Maids`,
    description: `House cleaning in ${t.name}, Ohio from Jess and the same small team every visit. ${services.find(s => s.slug === t.services[1])!.name} and more. Free quotes.`,
    el: <P.TownPage t={t} />,
    ld: [crumbs(["Towns", "/areas/"], [t.name, `/areas/${t.slug}/`]), { "@type": "Service", name: `House cleaning in ${t.name}, Ohio`, serviceType: "House cleaning", provider: { "@id": BIZ }, areaServed: { "@type": "City", name: `${t.name}, Ohio` } }],
  };
const lost: Page = { title: "Page not found | Polished Maids", description: "There’s nothing at this address.", el: <P.NotFound />, noindex: true };

export const routes = Object.keys(pages);
export const metaFor = (path: string) => pages[path] ?? lost;
export const render = (path: string) => renderToStaticMarkup(<Layout path={path} bar={metaFor(path).bar ?? true}>{metaFor(path).el}</Layout>);

export const jsonLd = (path: string) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": BIZ,
      name: "Polished Maids Cleaning Service",
      alternateName: "Polished Maids",
      slogan: "We love a mess.",
      description: "House, rental and office cleaning in Northeast Ohio from Jess and the same small team every visit. Based in Seville, Ohio since 2018.",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og.jpg`,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      telephone: "+1-330-242-7203",
      email,
      foundingDate: "2018",
      founder: { "@type": "Person", name: "Jess" },
      address: { "@type": "PostalAddress", addressLocality: "Seville", addressRegion: "OH", postalCode: "44273", addressCountry: "US" },
      areaServed: towns.map(t => ({ "@type": "City", name: `${t.name}, Ohio` })),
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: hours.opens, closes: hours.closes },
      sameAs: social.map(s => s.href),
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Cleaning services", itemListElement: [...services, ...extras].map(s => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name } })) },
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Polished Maids", publisher: { "@id": BIZ } },
    ...(metaFor(path).ld ?? []),
  ],
});
export const llms = () => `# Polished Maids Cleaning Service

> House, rental and office cleaning in Northeast Ohio from Jess and the same small team every visit. Based in Seville, Ohio since 2018.

## Facts
- Phone: ${phone.text}
- Email: ${email}
- Hours: ${hours.text}
- Owner: Jess, who cleans with her team
- Insured. Free quotes, answered within 24 hours.
- Google rating on December 28, 2026: ${google.rating} from ${google.count} reviews
- Towns: ${towns.map(t => t.name).join(", ")}

## Services
${services.map(s => `- [${s.name}](${SITE_URL}/services/${s.slug}/): ${s.short}`).join("\n")}
${extras.map(e => `- [${e.name}](${SITE_URL}/services/#${e.id}): ${e.p}`).join("\n")}

## Common questions
${faq.map(f => `- ${f.q} ${f.a}`).join("\n")}

## Pages
${routes.filter(r => !pages[r].noindex).map(r => `- [${pages[r].title}](${SITE_URL}${r})`).join("\n")}
`;
