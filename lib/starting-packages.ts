// Shared-trip starting packages. The home page shows them, and the journey
// planner uses the same data to pre-fill an enquiry from /journey?trip=<slug>.
export type StartingPackage = {
  slug: string;
  title: string;
  destination: string; // must match a destination option in the journey planner
  length: string;
  summary: string;
  price: string;
  guideHref: string;
};

export const maraPackages: StartingPackage[] = [
  {
    slug: "maasai-mara-day",
    title: "Maasai Mara day trip",
    destination: "Maasai Mara",
    length: "One day",
    summary: "A shared day in the Maasai Mara. Contact us for current departure details.",
    price: "US$250",
    guideHref: "/destinations/maasai-mara",
  },
  {
    slug: "maasai-mara",
    title: "Maasai Mara group safari",
    destination: "Maasai Mara",
    length: "3 days / 2 nights",
    summary: "A three-day, two-night shared Maasai Mara journey with Land Cruiser transport to and from the Mara, two nights’ full-board accommodation, two game drives and 1 litre of drinking water.",
    price: "US$500",
    guideHref: "/destinations/maasai-mara",
  },
];

export const parkPackages: StartingPackage[] = [
  {
    slug: "amboseli",
    title: "Amboseli group safari",
    destination: "Amboseli",
    length: "3 days / 2 nights",
    summary: "Elephants and open plains below Mount Kilimanjaro. Includes Land Cruiser transport to and from Amboseli, two nights’ full-board accommodation, two game drives and 1 litre of drinking water.",
    price: "US$480",
    guideHref: "/destinations/amboseli",
  },
  {
    slug: "lake-naivasha",
    title: "Lake Naivasha group getaway",
    destination: "Lake Naivasha",
    length: "2 days / 1 night",
    summary: "A short Rift Valley escape beside the lake. Includes Land Cruiser transport to and from Naivasha, one night’s full-board accommodation, a boat ride on the lake and 1 litre of drinking water.",
    price: "US$300",
    guideHref: "/destinations/lake-naivasha",
  },
  {
    slug: "lake-nakuru",
    title: "Lake Nakuru group safari",
    destination: "Lake Nakuru",
    length: "2 days / 1 night",
    summary: "Rhino habitat and Rift Valley scenery in one short trip. Includes Land Cruiser transport to and from Nakuru, one night’s full-board accommodation, a game drive and 1 litre of drinking water.",
    price: "US$320",
    guideHref: "/destinations/lake-nakuru",
  },
  {
    slug: "samburu",
    title: "Samburu group safari",
    destination: "Samburu",
    length: "3 days / 2 nights",
    summary: "Rugged northern landscapes and distinctive wildlife. Includes Land Cruiser transport to and from Samburu, two nights’ full-board accommodation, two game drives and 1 litre of drinking water.",
    price: "US$580",
    guideHref: "/destinations/samburu",
  },
  {
    slug: "laikipia",
    title: "Laikipia group safari",
    destination: "Laikipia",
    length: "3 days / 2 nights",
    summary: "Conservancy country with a quieter feel. Includes Land Cruiser transport to and from Laikipia, two nights’ full-board accommodation, two game drives and 1 litre of drinking water.",
    price: "US$650",
    guideHref: "/destinations/laikipia",
  },
  {
    slug: "tsavo",
    title: "Tsavo group safari",
    destination: "Tsavo",
    length: "3 days / 2 nights",
    summary: "Vast wilderness and red-earth country. Includes Land Cruiser transport to and from Tsavo, two nights’ full-board accommodation, two game drives and 1 litre of drinking water.",
    price: "US$500",
    guideHref: "/destinations/tsavo",
  },
];

export const startingPackages = [...maraPackages, ...parkPackages];

// Nightlife packages are priced per day rather than per trip. Inclusions must
// stay in line with the full terms on /experiences/nightlife-and-party.
export type NightlifePackage = {
  slug: string;
  title: string;
  price: string;
  summary: string;
  includes: string[];
  note: string;
};

export const nightlifePackages: NightlifePackage[] = [
  {
    slug: "nightlife-essential",
    title: "Essential night out",
    price: "From US$200 per day",
    summary: "The key arrangements for a night out, organised for you without booking a dedicated vehicle and driver.",
    includes: [
      "Uber to your selected club",
      "Uber back at the end of the night",
      "Food and drinks, as agreed for your package",
      "Pickup point, venue and return ride planned with you beforehand",
    ],
    note: "Best if you have one main venue in mind and are comfortable travelling by Uber.",
  },
  {
    slug: "nightlife-private",
    title: "Private car & driver",
    price: "From US$500 per day",
    summary: "A more personal evening, with transport that stays arranged around you instead of separate rides between stops.",
    includes: [
      "Private car for the agreed hours",
      "Personal driver",
      "Food and drinks, as agreed for your package",
      "Collection, route, venue order and return planned with you beforehand",
    ],
    note: "Best for groups, or for visiting more than one venue in a night.",
  },
  {
    slug: "nightlife-custom",
    title: "Customized & VIP",
    price: "Priced to your plan",
    summary: "An evening built from scratch for birthdays, celebrations, corporate hosting, larger groups or extra privacy.",
    includes: [
      "Your own itinerary, with several venues if you like",
      "Private dining on request",
      "Extra transport coordination for groups",
      "Personal security on request, quoted separately",
    ],
    note: "Tell us the occasion, group size and budget, and we will send a written quote.",
  },
];

// What the journey planner pre-fills for /journey?trip=<slug>.
export function findTripEnquiry(slug: string | null) {
  const trip = startingPackages.find((item) => item.slug === slug);
  if (trip) {
    return { destination: trip.destination, message: `I’m interested in the ${trip.title} (${trip.length.toLowerCase()}, from ${trip.price}).` };
  }
  const night = nightlifePackages.find((item) => item.slug === slug);
  if (night) {
    return { destination: "Nightlife & Party", message: `I’m interested in the ${night.title} nightlife package (${night.price.replace(/^[A-Z]/, (c) => c.toLowerCase())}).` };
  }
  return null;
}
