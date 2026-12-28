import { quote, type Quote } from "./reviews";

export type ArtName = "bucket" | "squeegee" | "spray" | "vacuum";
export type Service = {
  slug: string;
  name: string;
  short: string; // one line on cards
  value: string; // what the quote form sends. Old values kept the same.
  art: ArtName;
  title: string;
  description: string;
  h1: string;
  lede: string;
  body: { h: string; p: string[] }[];
  tell: string[]; // what to put in the quote request
  quotes: Quote[];
};

export const services: Service[] = [
  {
    slug: "house-cleaning",
    name: "House cleaning",
    short: "Every week, every other week or once a month.",
    value: "General Cleaning",
    art: "vacuum",
    title: "House Cleaning in Medina County, OH | Polished Maids",
    description: "Weekly, every other week or monthly house cleaning from Jess and the same small team every visit. Based in Seville, Ohio. Free quotes.",
    h1: "Come home to a clean house. Then do it again next week.",
    lede: "We dust, vacuum, mop and sanitize on a schedule that suits you, with the same people every time.",
    body: [
      { h: "You’ll know who’s in your house", p: ["Jess owns the company and she cleans with her team. The person who gave you the quote is the person who knows your place, your dog and the drawer that sticks."] },
      { h: "Pick how often", p: ["Weekly keeps up with kids and pets. Every other week is plenty for a lot of homes. Monthly works if you handle the in-between and want us for the rest.", "Start with a deep clean if it’s been a while. It makes every visit after that easier to keep up."] },
    ],
    tell: ["Bedrooms and bathrooms", "Kids, pets or both", "Which chores you dread most", "The days that suit you"],
    quotes: [quote("cody", "We are on a bi-weekly schedule and we wouldn’t change a thing."), quote("greg", "They show up every time."), quote("alyssa", "Cleaning days are my favorite days!")],
  },
  {
    slug: "deep-cleaning",
    name: "Deep cleaning",
    short: "The spots you’ve been walking past.",
    value: "Deep Cleaning",
    art: "spray",
    title: "Deep Cleaning in Medina County, OH | Polished Maids",
    description: "One thorough clean for a home that needs extra attention: before a party, a holiday or a fresh start. From Jess and her team in Seville, Ohio. Free quotes.",
    h1: "The clean your house has been waiting for.",
    lede: "A one time deep clean for the hard to reach places and everything a normal week skips.",
    body: [
      { h: "Good reasons to book one", p: ["Company’s coming. The holidays are close. You’re getting the house ready to sell. Or it’s simply been too long, and that’s fine. We love a mess."] },
      { h: "You decide what matters", p: ["Tell us the rooms that bother you most and we’ll build the clean around them. Floors, bathrooms and kitchens come up a lot. So does the inside of the oven, so ask."] },
    ],
    tell: ["How long it’s been", "The worst room, honestly", "Pets and what they shed on", "Any date we have to beat"],
    quotes: [quote("aylo", "Our floors have never looked better."), quote("krista", "They did a deep clean of my whole house right before Thanksgiving."), quote("martha", "I didn’t realize my house could look this good.")],
  },
  {
    slug: "move-in-move-out-cleaning",
    name: "Moving in or out",
    short: "Hand over the keys, or start fresh.",
    value: "Move In or Move Out",
    art: "bucket",
    title: "Move In and Move Out Cleaning, Medina OH | Polished Maids",
    description: "Move in and move out cleaning around Medina, Wadsworth and Brunswick, Ohio. We work around your closing. Free quotes from Jess at Polished Maids.",
    h1: "You pack the boxes. We’ll clean behind them.",
    lede: "An empty house shows everything. We clean it before you list, before you leave, or before you unpack.",
    body: [
      { h: "Selling", p: ["We can deep clean before the photos, keep things fresh while it’s on the market, then do the move out clean once it sells. One customer booked all three."] },
      { h: "Buying or renting", p: ["Get us in before the furniture. It’s the easiest that house will ever be to clean. If you like how it feels, keep us on every other week."] },
    ],
    tell: ["Your closing or move date", "Empty or still furnished", "Square feet, if you know it", "Whether appliances stay"],
    quotes: [quote("amy", "She worked around my closing schedule and fit me in."), quote("lt", "I had them do a move in and they did a fabulous deep clean paid attention to every detail."), quote("martha", "She listened to what I wanted and responded with a thorough proposal.")],
  },
  {
    slug: "airbnb-cleaning",
    name: "Airbnb and rentals",
    short: "Ready before the next guest checks in.",
    value: "AIRBNB & Rentals",
    art: "squeegee",
    title: "Airbnb and Vacation Rental Cleaning, NE Ohio | Polished Maids",
    description: "Airbnb and vacation rental turnovers in Northeast Ohio. Quick, reliable cleaning between guests from Jess and her team at Polished Maids. Free quotes.",
    h1: "Guests check out. We check everything.",
    lede: "Quick, careful cleaning between bookings, so the next guest walks into a place that feels brand new.",
    body: [
      { h: "Your reviews live here", p: ["Guests forgive a small kitchen. They don’t forgive a hair in the shower. Having the same team at every turnover means your place gets cleaned by people who already know it."] },
      { h: "Set up a rhythm", p: ["Send Jess your calendar pattern and she’ll tell you what we can cover before you count on it."] },
    ],
    tell: ["Square feet, beds and baths", "Check out and check in times", "How often it turns over", "Where the place is"],
    quotes: [quote("danielle", "shows up when she says she will!"), quote("matt", "Very punctual and communicative.")],
  },
  {
    slug: "new-construction-cleaning",
    name: "New construction",
    short: "Dust, residue and debris, gone.",
    value: "New Construction",
    art: "vacuum",
    title: "New Construction Cleaning, NE Ohio | Polished Maids",
    description: "Post construction cleaning in Northeast Ohio. We clear the dust, residue and debris so your new space is ready to move into. Free quotes from Polished Maids.",
    h1: "The builders are done. The dust isn’t.",
    lede: "We clear the construction residue, dust and debris so your new space is ready to move into.",
    body: [
      { h: "For homeowners", p: ["You’ve waited months for this house. Walk in when it looks the way it did in your head."] },
      { h: "For builders", p: ["Tell us your hand over date and the square feet. Jess will look at the job and send you a detailed quote."] },
    ],
    tell: ["Square feet", "The date trades finish", "The date you need the keys", "New build or remodel"],
    quotes: [quote("danielle", "She gives you a detailed quote")],
  },
  {
    slug: "commercial-cleaning",
    name: "Offices",
    short: "Where Polished Maids started.",
    value: "Commercial Cleaning",
    art: "squeegee",
    title: "Office and Commercial Cleaning, Medina OH | Polished Maids",
    description: "Small office and commercial cleaning around Medina County and Northeast Ohio. Jess started out in medical offices in 2018. Free quotes.",
    h1: "We started in medical offices. We know clean.",
    lede: "Jess opened Polished Maids in 2018 cleaning medical offices and nothing else. We still look after small offices today.",
    body: [
      { h: "Quiet and out of your way", p: ["Your team should notice the clean desk, not the cleaners. We’ll work out a time that doesn’t interrupt your day."] },
      { h: "People you’ll recognize", p: ["The same small team comes each time. You’ll know their names, and they’ll know which door sticks."] },
    ],
    tell: ["Type of office", "Rough size and restrooms", "How often you need us", "Hours we can get in"],
    quotes: [quote("jaclyn", "They do a great job every week."), quote("matt", "Excellent work.")],
  },
  {
    slug: "appliance-cleaning",
    name: "$99 appliance clean",
    short: "Oven, refrigerator and more.",
    value: "Appliance Package ($99)",
    art: "spray",
    title: "$99 Kitchen Appliance Cleaning, NE Ohio | Polished Maids",
    description: "The $99 appliance cleaning package from Polished Maids covers ovens, refrigerators and more. Serving Medina County and Northeast Ohio.",
    h1: "$99 and you never have to look in that oven again.",
    lede: "One package for the kitchen appliances everybody puts off: the oven, the refrigerator and more.",
    body: [
      { h: "Nobody enjoys this job", p: ["Except us, a little. Baked on cheese, mystery drips, whatever happened behind the milk. That’s our kind of mess."] },
      { h: "Add it or book it alone", p: ["Get it on its own, or ask for it with a deep clean and have the whole kitchen done in one go."] },
    ],
    tell: ["Which appliances", "How bad the oven is", "Any other rooms while we’re there", "Days that suit you"],
    quotes: [quote("sylvia", "it looks 10x better than it was"), quote("darin", "My kitchen has never looked better!")],
  },
];

export const extras = [
  { id: "junk-removal", name: "Junk removal", value: "Junk Removal", p: "Point at it and it’s gone. We’ll get rid of the things you don’t want, responsibly, so there’s room to clean." },
  { id: "organizing", name: "Organizing", value: "Organizing Solutions", p: "A place for everything, set up around how you actually live or work. Closets, pantries, that one room." },
];

export const formChoices = [
  ["General Cleaning", "House cleaning"],
  ["Deep Cleaning", "Deep clean"],
  ["Move In or Move Out", "Moving in or out"],
  ["Appliance Package ($99)", "$99 appliance clean"],
  ["AIRBNB & Rentals", "Airbnb or rental"],
  ["New Construction", "New construction"],
  ["Commercial Cleaning", "Office"],
  ["Junk Removal", "Junk removal"],
  ["Organizing Solutions", "Organizing"],
  ["Other", "Something else"],
] as const;
