export const SITE_URL = "https://polishedmaids.com";
export const phone = { text: "(330) 242-7203", href: "tel:+13302427203" };
export const email = "polishedmaidsohio@gmail.com";

// Google (Dec 28, 2026) says Monday to Friday. The old site also said Saturday.
// Only the days both agree on are shown until Jess confirms.
export const hours = { text: "Monday to Friday, 8 to 6", opens: "08:00", closes: "18:00" };

// Read from the Google listing on Dec 28, 2026. The page asks the
// google-reviews function for newer numbers and keeps these if it has none.
export const google = {
  rating: "4.7",
  count: 44,
  url: "https://www.google.com/maps?cid=6405717511690284997",
};
export const social = [
  { name: "Facebook", href: "https://www.facebook.com/people/Polished-Maids/100087960516229/" },
  { name: "Google", href: google.url },
  { name: "Yelp", href: "https://www.yelp.com/biz/polished-maids-seville" },
] as const;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/areas/", label: "Towns" },
  { href: "/reviews/", label: "Reviews" },
  { href: "/about/", label: "Meet Jess" },
];

export const faq: { q: string; a: string; link?: [string, string] }[] = [
  {
    q: "What does it cost?",
    a: "It depends on the size of your place and the shape it’s in, so Jess prices each one. The quote is free and there’s no obligation.",
  },
  {
    q: "Will it be the same people every time?",
    a: "Yes. It’s a small team, they’ve been together since the beginning, and Jess is one of them.",
  },
  {
    q: "Can I book just one clean?",
    a: "Yes. Book one deep clean, or have us back every week, every other week or once a month.",
  },
  { q: "Are you insured?", a: "Yes, Polished Maids is insured." },
  {
    q: "We have pets. Is that okay?",
    a: "Very. One customer’s two cats had left fur in the rugs, the upholstery and the curtains. We got it out.",
  },
  {
    q: "How soon will I hear back?",
    a: "Within 24 hours. If you need us sooner, call.",
  },
];
