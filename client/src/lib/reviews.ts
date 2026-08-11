// Shared reviews data — single source of truth for Home carousel + JSON-LD.
// A Netlify function may replace this at runtime with live Google Places reviews.

export interface Review {
  name: string;
  text: string;
  stars: number;
}

export const REVIEWS: Review[] = [
  {
    name: "Adam Loomis",
    text: "I've had the pleasure of having Polished Maids clean my home, and I couldn't be happier with their service! From start to finish, they were professional, thorough, and incredibly detail-oriented. My house has never looked better.",
    stars: 5,
  },
  {
    name: "Sean & Sylvia Bradford",
    text: "Jess has been cleaning our home for almost 2.5 years and we are very happy with the services. She is flexible and often works around my work schedule since I work from home. The price is reasonable as well.",
    stars: 5,
  },
  {
    name: "Stephen Schmidt",
    text: "Jess and her team have been cleaning our home since we moved to Medina a little over a year and a half ago. They are always friendly, professional, and efficient, and their pricing is very reasonable.",
    stars: 5,
  },
  {
    name: "Casandra Morgan",
    text: "I reached out to Polished Maids when I moved into my new house. Jess was quick to respond and come by the house to share what her team can do, while understanding what we wanted done. From the first clean to every one after, outstanding.",
    stars: 5,
  },
  {
    name: "Rachel Kilgore",
    text: "We switched to Polished Maids about 3 months ago and we could not be happier! Their attention to detail and thoroughness is top notch. They are professional, friendly and great at communicating. Cleaning day is one of our favorite days!",
    stars: 5,
  },
  {
    name: "Denise Krivach",
    text: "Jess and Shelby are absolute gems! Very personal and professional. They are not afraid of hard work and do a phenomenal job keeping our house looking polished. We highly recommend Polished Maids!",
    stars: 5,
  },
  {
    name: "Cody Grimm",
    text: "Jess and her team are the best cleaning service my family has used since moving to Medina. We are on a bi-weekly schedule and we wouldn't change a thing. The team is meticulous and accommodating.",
    stars: 5,
  },
  {
    name: "nick herman",
    text: "Jess and her team provided an amazing experience. She is on time and starts working immediately. Her team is very respectful. She left the house smelling amazing and spotless. I highly recommend.",
    stars: 5,
  },
  {
    name: "Rebbecca Oxley",
    text: "We had Polished Maids out to deep clean our house before our wedding and we were so happy with how detailed they were. Prompt to show up and super professional. Everything was fantastic.",
    stars: 5,
  },
  {
    name: "Amanda Woltz",
    text: "Jess and her team have been working with us for 6 months and we could not be happier with their quality of work. They are thorough and have excellent attention to detail.",
    stars: 5,
  },
  {
    name: "Darin Ellinger",
    text: "Wish I could give her 10 stars. So impressed. Jess did such an amazing job. My kitchen has never looked better! Highly recommend.",
    stars: 5,
  },
  {
    name: "Greg Palya",
    text: "We found Polished Maids and they have been perfect. They show up every time. The owner is very responsive with any questions we have. They are affordable and do a great job.",
    stars: 5,
  },
];

export const RATING_SUMMARY = { value: 5.0, count: REVIEWS.length };
