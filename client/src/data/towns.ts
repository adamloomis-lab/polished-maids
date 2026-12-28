import { quote, type Quote } from "./reviews";

// One page per town named on the site. Miles are straight line from Seville.
export type Town = {
  slug: string;
  name: string;
  lat: number;
  lng: number;
  miles: number;
  h1: string;
  lede: string;
  body: string[];
  services: string[]; // service slugs, most useful first
  near: string[]; // town slugs
  quotes: Quote[];
};

export const towns: Town[] = [
  {
    slug: "seville", name: "Seville", lat: 41.0101, lng: -81.8624, miles: 0,
    h1: "House cleaning in Seville, from your neighbor.",
    lede: "Jess lives here. So when she says she’ll be there, she means down the street.",
    body: ["Polished Maids is based in Seville. Jess loves this town, mostly for the people, and plenty of them know her by first name.", "Being close helps. It’s the easiest place for us to get to for a last minute clean before company, and the easiest place for Jess to stop by and give you a quote."],
    services: ["house-cleaning", "deep-cleaning", "appliance-cleaning"], near: ["medina", "wadsworth", "brunswick"],
    quotes: [quote("shannon", "Jess responded and scheduled very quickly, which was much appreciated for a last minute cleaning!")],
  },
  {
    slug: "medina", name: "Medina", lat: 41.1384, lng: -81.8637, miles: 9,
    h1: "House cleaning in Medina, Ohio.",
    lede: "From the old houses near the square to the new streets on the edge of town.",
    body: ["Two of our regulars found us after they moved to Medina, and both told Google about it.", "Older homes around Public Square come with trim, stairs and corners that hold dust. Newer ones have big open floors that show everything. We’ll ask which kind of trouble you have."],
    services: ["house-cleaning", "deep-cleaning", "move-in-move-out-cleaning"], near: ["seville", "brunswick", "wadsworth"],
    quotes: [quote("cody", "Jess and her team are the best cleaning service my family has used since moving to Medina ."), quote("stephen", "They are always friendly, professional, and efficient, and their pricing is very reasonable.")],
  },
  {
    slug: "wadsworth", name: "Wadsworth", lat: 41.0256, lng: -81.7299, miles: 7,
    h1: "House cleaning in Wadsworth, Ohio.",
    lede: "The town that lights a giant match every June. We’re better with what’s left on the stove.",
    body: ["Wadsworth is one town over from us, so it’s an easy one to fit into the week. Weekly, every other week and monthly spots all work here.", "Hosting for Blue Tip weekend? Book a deep clean before the family shows up, or right after they leave. Both are good choices."],
    services: ["house-cleaning", "deep-cleaning", "appliance-cleaning"], near: ["seville", "medina", "copley"],
    quotes: [quote("sylvia", "My husband and I did a deep clean before we hosted a large party and we were so satisfied with the results!")],
  },
  {
    slug: "brunswick", name: "Brunswick", lat: 41.2381, lng: -81.8418, miles: 16,
    h1: "House cleaning in Brunswick, Ohio.",
    lede: "Busy houses, busy weeks. Let us take one thing off the list.",
    body: ["Brunswick has a lot of families running between school, practice and work. Cleaning is usually the first thing to slide, and that’s a fair trade.", "An every other week visit keeps the bathrooms and floors ahead of the kids. If it’s gotten away from you, start with one deep clean and go from there."],
    services: ["house-cleaning", "deep-cleaning", "move-in-move-out-cleaning"], near: ["medina", "strongsville", "north-royalton"],
    quotes: [quote("erin", "She is super flexible, professional and approachable.")],
  },
  {
    slug: "fairlawn", name: "Fairlawn", lat: 41.1278, lng: -81.6098, miles: 15,
    h1: "Home and office cleaning in Fairlawn, Ohio.",
    lede: "Offices along West Market, quiet streets right behind them. We clean both.",
    body: ["Fairlawn has plenty of offices. Jess started out cleaning medical offices, so a waiting room holds no surprises for us.", "Live here too? We work around people who work from home. A few of our customers do."],
    services: ["commercial-cleaning", "house-cleaning", "deep-cleaning"], near: ["copley", "bath", "akron"],
    quotes: [quote("casandra", "My husband and I both work from home and Jess and Shelby are adaptable and work around our needs.")],
  },
  {
    slug: "copley", name: "Copley", lat: 41.0987, lng: -81.6446, miles: 13,
    h1: "House cleaning in Copley, Ohio.",
    lede: "Big yards are lovely. They also come inside on everybody’s shoes.",
    body: ["Between Copley Circle and the back roads there’s a lot of grass, garden and dog out here, and it all finds the kitchen floor.", "Tell us which floors take the worst of it. We’ll start there."],
    services: ["house-cleaning", "deep-cleaning", "appliance-cleaning"], near: ["fairlawn", "bath", "wadsworth"],
    quotes: [quote("dana", "I couldn’t believe how clean they got my floors.")],
  },
  {
    slug: "bath", name: "Bath", lat: 41.1892, lng: -81.6362, miles: 17,
    h1: "House cleaning in Bath, Ohio.",
    lede: "Big homes, tall trees, plenty of windows. Plenty for us to do.",
    body: ["Bath homes tend to be large, and large homes are where weekends go to disappear. The same small team learns your house and gets quicker and better with it.", "Not sure you need the whole place done each time? Split it up. Kitchen and baths every visit, guest rooms once in a while."],
    services: ["house-cleaning", "deep-cleaning", "new-construction-cleaning"], near: ["fairlawn", "copley", "akron"],
    quotes: [quote("jaclyn", "Detailed and good communication.")],
  },
  {
    slug: "akron", name: "Akron", lat: 41.0814, lng: -81.519, miles: 19,
    h1: "House cleaning in Akron, Ohio.",
    lede: "Old brick, original woodwork and a century of corners.",
    body: ["Akron has some beautiful older homes, from Highland Square out to the west side. Old wood, radiators and built-ins need a patient hand.", "We clean apartments and offices here too, and we’ll do a move out clean if you’re handing back the keys."],
    services: ["deep-cleaning", "house-cleaning", "move-in-move-out-cleaning"], near: ["fairlawn", "copley", "bath"],
    quotes: [quote("elizabeth", "I was completely shocked when I came home and saw the hard work she put into my home!!!!")],
  },
  {
    slug: "cleveland", name: "Cleveland", lat: 41.4993, lng: -81.6944, miles: 35,
    h1: "Home and rental cleaning in Cleveland, Ohio.",
    lede: "Doubles, century homes, condos with a view. All of them collect dust.",
    body: ["Cleveland is our farthest trip north. The bigger jobs suit the drive best: deep cleans, new construction and move outs.", "Tell us about parking and how to get in when you ask for a quote. It saves us both a phone call."],
    services: ["deep-cleaning", "new-construction-cleaning", "airbnb-cleaning"], near: ["strongsville", "broadview-heights", "north-royalton"],
    quotes: [quote("evan", "I couldn’t get my floors as clean as I wanted them.")],
  },
  {
    slug: "brecksville", name: "Brecksville", lat: 41.3198, lng: -81.6268, miles: 25,
    h1: "House cleaning in Brecksville, Ohio.",
    lede: "You live next to a national park. The mud knows the way home.",
    body: ["With Cuyahoga Valley at the back door, Brecksville houses see a lot of trail shoes and wet dogs. We don’t mind either one.", "One job up here came from a post in the local Facebook group. Somebody needed a condo done fast. Jess answered."],
    services: ["deep-cleaning", "house-cleaning", "move-in-move-out-cleaning"], near: ["broadview-heights", "north-royalton", "cleveland"],
    quotes: [quote("sam", "She showed up promptly and even worked extra time making sure everything was spotless.")],
  },
  {
    slug: "broadview-heights", name: "Broadview Heights", lat: 41.3139, lng: -81.6851, miles: 23,
    h1: "House cleaning in Broadview Heights, Ohio.",
    lede: "Condo, colonial or brand new build. Point us at the worst room.",
    body: ["Somebody asked the neighborhood Facebook group for a cleaner on short notice, and Jess showed up.", "There was more to do than one day could hold, so they booked us again."],
    services: ["house-cleaning", "deep-cleaning", "new-construction-cleaning"], near: ["brecksville", "north-royalton", "strongsville"],
    quotes: [quote("sam", "Not only was her work awesome but she once again did more than I expected.")],
  },
  {
    slug: "strongsville", name: "Strongsville", lat: 41.3145, lng: -81.8357, miles: 21,
    h1: "House cleaning in Strongsville, Ohio.",
    lede: "You’ve got better places to be on a Saturday than the upstairs bathroom.",
    body: ["Strongsville is a straight shot north for us. Most people here want the same thing: a dependable crew every other week who does it right without being asked twice.", "If your last cleaner stopped showing up, you’re not alone. That’s how one of our customers found us."],
    services: ["house-cleaning", "deep-cleaning", "appliance-cleaning"], near: ["brunswick", "north-royalton", "broadview-heights"],
    quotes: [quote("greg", "We found Polished Maids and they have been perfect. They show up every time.")],
  },
  {
    slug: "north-royalton", name: "North Royalton", lat: 41.3134, lng: -81.7246, miles: 22,
    h1: "House cleaning in North Royalton, Ohio.",
    lede: "Room to spread out means more rooms to clean. We’ve got it.",
    body: ["North Royalton sits right between Strongsville and Broadview Heights, so it’s an easy one for us to find.", "New baby? Jess is good with a full house. Tell us about nap time and we’ll plan around it."],
    services: ["house-cleaning", "deep-cleaning", "move-in-move-out-cleaning"], near: ["strongsville", "broadview-heights", "brecksville"],
    quotes: [quote("nicole", "I love how detailed she is especially when I have two little babies lol, she is so sweet as well and really listens to your needs.")],
  },
];
export const town = (slug: string) => towns.find(t => t.slug === slug)!;
