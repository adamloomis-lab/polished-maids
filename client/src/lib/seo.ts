// Per-route meta + JSON-LD for the build-time prerender (scripts/prerender.mjs).
// Every string here ships in the STATIC HTML, so Google + AI search surfaces see
// real markup at first byte instead of an empty React div.

import { REVIEWS, RATING_SUMMARY } from "./reviews";

export const SITE_URL = "https://polished-maids.netlify.app";

const OG_IMAGE = "/manus-storage/owner-jess_9c8b77f2.jpg";

export const abs = (p: string) => `${SITE_URL}${p.startsWith("/") ? p : `/${p}`}`;

// Netlify serves prerendered folders with a trailing slash; keep canonicals aligned.
export const pageUrl = (path: string) =>
  abs(path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`);

export const ALL_ROUTES = [
  "/",
  "/about",
  "/services",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
];

const SERVICE_AREAS = [
  "Medina",
  "Fairlawn",
  "Wooster",
  "Akron",
  "Canton",
  "Cleveland",
  "Brecksville",
  "Broadview Heights",
  "Brunswick",
  "Wadsworth",
  "Strongsville",
  "North Royalton",
  "Copley",
  "Bath",
  "Seville",
];

const SERVICES_OFFERED = [
  "General Cleaning",
  "Deep Cleaning",
  "AIRBNB & Rentals",
  "New Construction",
  "Commercial Cleaning",
  "Junk Removal",
  "Organizing Solutions",
];

const BUSINESS_ID = `${SITE_URL}/#business`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": BUSINESS_ID,
    name: "Polished Maids Cleaning Service",
    alternateName: "Polished Maids",
    url: SITE_URL,
    image: abs(OG_IMAGE),
    logo: abs("/manus-storage/logo_7fd8cea4.png"),
    telephone: "+1-330-242-7203",
    email: "polishedmaidsohio@gmail.com",
    priceRange: "$$",
    foundingDate: "2018",
    slogan: "We Love a Mess.",
    description:
      "Residential and commercial cleaning across Northeast Ohio since 2018. Consistent, detail-oriented service from the same team every visit, always led by the owner.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Seville",
      addressRegion: "OH",
      postalCode: "44273",
      addressCountry: "US",
    },
    areaServed: SERVICE_AREAS.map((city) => ({
      "@type": "City",
      name: `${city}, OH`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning Services",
      itemListElement: SERVICES_OFFERED.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s },
      })),
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING_SUMMARY.value,
      reviewCount: RATING_SUMMARY.count,
      bestRating: 5,
      worstRating: 1,
    },
    review: REVIEWS.map((r) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.stars,
        bestRating: 5,
        worstRating: 1,
      },
      author: { "@type": "Person", name: r.name },
      reviewBody: r.text,
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Polished Maids Cleaning Service",
    publisher: { "@id": BUSINESS_ID },
  };
}

function breadcrumbSchema(path: string, label: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: label, item: pageUrl(path) },
    ],
  };
}

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  jsonLd: object[];
}

export function getPageMeta(path: string): PageMeta {
  const base = { canonical: pageUrl(path), ogImage: abs(OG_IMAGE) };
  switch (path) {
    case "/about":
      return {
        ...base,
        title: "About Polished Maids | Meet Jess, Owner & Founder | NE Ohio Cleaning",
        description:
          "Meet Jess, the owner of Polished Maids Cleaning Service. Serving Northeast Ohio since 2018 with consistent, detail-oriented residential and commercial cleaning. Same team every visit, always led by the owner.",
        jsonLd: [breadcrumbSchema("/about", "About")],
      };
    case "/services":
      return {
        ...base,
        title:
          "Cleaning Services | Residential, Commercial & AIRBNB | Polished Maids NE Ohio",
        description:
          "Explore our full range of cleaning services: residential, commercial, new construction, AIRBNB turnovers, deep cleaning, and more. Serving Medina, Akron, Cleveland, Canton, and all of Northeast Ohio.",
        jsonLd: [breadcrumbSchema("/services", "Services")],
      };
    case "/contact":
      return {
        ...base,
        title: "Contact Polished Maids | Free Cleaning Quote | Northeast Ohio",
        description:
          "Request your free cleaning quote from Polished Maids. Call (330) 242-7203 or fill out our contact form. Serving Medina, Akron, Cleveland, Canton, and all of Northeast Ohio.",
        jsonLd: [breadcrumbSchema("/contact", "Contact")],
      };
    case "/privacy":
      return {
        ...base,
        title: "Privacy Policy | Polished Maids Cleaning Service",
        description:
          "How Polished Maids Cleaning Service collects, uses, and protects your personal information.",
        jsonLd: [breadcrumbSchema("/privacy", "Privacy Policy")],
      };
    case "/terms":
      return {
        ...base,
        title: "Terms of Service | Polished Maids Cleaning Service",
        description:
          "The terms that govern your use of the Polished Maids Cleaning Service website.",
        jsonLd: [breadcrumbSchema("/terms", "Terms of Service")],
      };
    case "/accessibility":
      return {
        ...base,
        title: "Accessibility Statement | Polished Maids Cleaning Service",
        description:
          "Polished Maids is committed to making its website accessible to everyone, built to WCAG 2.1 AA standards.",
        jsonLd: [breadcrumbSchema("/accessibility", "Accessibility")],
      };
    default:
      return {
        ...base,
        title:
          "Polished Maids Cleaning Service | Northeast Ohio Residential & Commercial Cleaning",
        description:
          "Professional residential and commercial cleaning services in Northeast Ohio. Polished Maids serves Medina, Akron, Cleveland, Canton, and surrounding areas. Insured, detail-oriented, and trusted since 2018. Get your free quote today.",
        jsonLd: [businessSchema(), websiteSchema()],
      };
  }
}
