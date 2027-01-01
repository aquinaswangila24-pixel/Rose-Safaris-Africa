import type { FaqItem } from "@/components/faq";

export type GuideSection = {
  h2: string;
  p?: string[];
  ul?: string[];
  table?: { head: string[]; rows: string[][] };
  after?: string[];
};

export type Guide = {
  slug: string;
  title: string; // H1
  metaTitle: string;
  description: string;
  listing: string; // short blurb for index
  lead: string;
  published: string;
  modified: string;
  sections: GuideSection[];
  faqs: FaqItem[];
  related: { label: string; href: string }[];
};

export const guides: Guide[] = [
  {
    slug: "best-time-to-visit-kenya",
    title: "When is the best time to visit Kenya for a safari?",
    metaTitle: "Best Time to Visit Kenya for Safari | Month-by-Month Guide",
    description:
      "Month-by-month guide to the best time for a Kenya safari: Great Migration timing, dry and rainy seasons, the coast, and how to choose dates for your trip.",
    listing: "Seasons, migration timing and a month-by-month view of when to go.",
    lead:
      "Kenya can be visited all year, but conditions change by region and month. The right time depends on what you want to see, how much you want to avoid crowds and whether you are adding beach time.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Kenya's seasons in brief",
        p: [
          "Kenya sits on the equator, so there are no summer and winter seasons. Instead the year is divided into two dry seasons and two rainy seasons. Altitude matters too: Nairobi and the highlands are mild, while Samburu and Tsavo are hot and the coast is hot and humid.",
        ],
        ul: [
          "Long dry season: about June to October",
          "Short rains: about November to December",
          "Short dry season: about January to February",
          "Long rains: about March to May",
        ],
        after: ["Rain patterns shift from year to year, so these are typical, not guaranteed."],
      },
      {
        h2: "Month-by-month overview",
        table: {
          head: ["Months", "Safari conditions", "Notes"],
          rows: [
            ["January–February", "Dry and warm, good wildlife viewing", "Good value after the festive season; Mara is quieter than in migration season"],
            ["March–May", "Long rains, lush scenery, some muddy roads", "Quietest and often lowest prices; some camps close; flexibility helps"],
            ["June", "Drying out, excellent game viewing", "Early migration herds may begin arriving in the Mara late June or July"],
            ["July–October", "Dry season and peak migration in the Mara", "Busiest and most expensive; book well ahead"],
            ["November–December", "Short rains, green landscape", "Showers are often brief; festive period is busy and prices rise"],
          ],
        },
      },
      {
        h2: "Best time for the Great Migration",
        p: [
          "Wildebeest and zebra enter the Maasai Mara from Tanzania's Serengeti from around July, and the herds remain until about October, with river crossings often at their most active in August and September. Timing depends on rainfall and grass growth, so crossings cannot be guaranteed on any given day. Our guide to the Great Migration explains how to plan around it.",
        ],
      },
      {
        h2: "Best time for the Kenyan coast",
        p: [
          "The coast is generally hottest and calmest from December to March, and cooler and breezier from July to October. April to June brings the heaviest rains, and some hotels close or reduce services. A beach stay is easy to schedule after safari in whichever season you choose.",
        ],
      },
      {
        h2: "Best time to avoid crowds",
        p: [
          "The quietest periods are April to May and November. You can have a rewarding trip in these months, particularly in conservancies where vehicle numbers are limited, though you should expect some rain and pack accordingly.",
        ],
      },
      {
        h2: "Best time for photography and birdwatching",
        p: [
          "The dry season gives clearer light and animals concentrated near water, which helps photographers. For birdwatching, the wetter months are often better because migratory species are present and many resident birds are in breeding plumage.",
        ],
      },
      {
        h2: "How to choose your dates",
        p: [
          "Start with the experience you want, then check the season for each region on your route. If your dates are fixed, we can recommend areas where conditions are strongest at that time. Share your dates and priorities and we will build the route from there.",
        ],
      },
    ],
    faqs: [
      { q: "What is the best month to go on safari in Kenya?", a: "August and September are best for the Great Migration, while January, February and June are good for game viewing with fewer vehicles. There is no single best month for every traveller." },
      { q: "Is the rainy season a bad time for safari?", a: "Not necessarily. Rain often comes in short showers, the scenery is green, and there are fewer visitors and lower prices. Some roads can be muddy and a few camps close, so a flexible itinerary helps." },
      { q: "When is the coast best?", a: "December to March and July to October are the most popular times for beach stays, while April to May is the wettest." },
      { q: "When should I book a Kenya safari?", a: "For July to October and the festive season, booking six to twelve months ahead gives the best choice of camps. Shoulder months are easier to arrange at shorter notice." },
    ],
    related: [
      { label: "Great Migration in Kenya", href: "/travel-guides/great-migration-kenya" },
      { label: "How many days do you need", href: "/travel-guides/how-many-days-kenya-safari" },
      { label: "Kenya safari cost", href: "/travel-guides/kenya-safari-cost" },
    ],
  },

  {
    slug: "kenya-safari-cost",
    title: "How much does a Kenya safari cost?",
    metaTitle: "How Much Does a Kenya Safari Cost? | Budget, Mid-Range & Luxury",
    description:
      "What affects the cost of a Kenya safari: accommodation levels, park fees, transport, season and group size, with indicative budget ranges and how to compare quotes.",
    listing: "Accommodation tiers, fees, season and how to compare quotes properly.",
    lead:
      "A Kenya safari can cost anywhere from a modest budget to a very high-end investment. The total depends on where you stay, how you travel, when you go and how many people share the costs.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "The main cost factors",
        ul: [
          "Accommodation level and location, usually the biggest single cost",
          "Season: peak migration months and the festive period cost more",
          "Transport: private 4×4 with driver-guide, shared vehicle or domestic flights",
          "Park and conservancy fees, charged per person per day and changed periodically",
          "Length of the trip and number of regions visited",
          "Group size, because vehicle and guide costs are shared",
          "Activities such as balloon flights, walking safaris and cultural visits",
        ],
      },
      {
        h2: "How to compare safari costs",
        p: ["Compare the accommodation by name and category, the number of nights, transport type, park and conservancy fees, meals, activities and exclusions. We provide an itemised quotation for your dates rather than relying on generic price bands."],
      },
            {
        h2: "What private travel adds",
        p: [
          "A private safari means your own vehicle and driver-guide, plus flexibility over timing and route. This usually costs more per person than a shared group departure, but the difference narrows when you travel with family or friends because the vehicle cost is shared.",
        ],
      },
      {
        h2: "What is usually included and excluded",
        p: [
          "A good quote lists what is covered. Check these items:",
        ],
        ul: [
          "Included: accommodation, meals, game drives, driver-guide, park fees, transfers and airport pickup",
          "Often excluded: international flights, visas or eTA, travel insurance, tips, alcohol and personal spending",
          "Sometimes extra: domestic flights, balloon safaris, cultural visits and specialist activities",
        ],
      },
      {
        h2: "How to compare safari quotes",
        p: [
          "Two quotes with different totals are often not comparing the same trip. Compare the accommodation by name, the number of nights in each place, the vehicle type and whether it is private or shared, the park fees, meals and what happens if plans change. A detailed, itemised quote makes this much easier.",
        ],
      },
      {
        h2: "Ways to manage the budget",
        ul: [
          "Travel in the shoulder months, such as January–February or November, when rates are lower",
          "Spend fewer nights in expensive conservancies and combine them with national parks",
          "Choose road transfers over some domestic flights",
          "Travel in a group so that vehicle costs are shared",
          "Combine a shorter safari with time on the coast rather than a longer safari at a higher level",
        ],
      },
    ],
    faqs: [
      { q: "How much should I budget for a 7-day Kenya safari?", a: "It depends mainly on accommodation level and season. A comfortable mid-range private safari costs far less than a luxury conservancy trip, and we recommend sharing your dates and preferences so we can price a specific route." },
      { q: "Are park fees included in safari prices?", a: "Usually yes in a good quote, but check, as fees are charged per person per day and can change. We itemise them in our quotes." },
      { q: "Is a private safari more expensive than a group tour?", a: "Often yes per person, but private travel gives you control over pace, timing and route, and the price gap narrows for families and groups of friends." },
      { q: "Do I need to tip on safari?", a: "Tipping is customary for driver-guides and camp staff. We give guidance on typical amounts before you travel." },
    ],
    related: [
      { label: "Best time to visit Kenya", href: "/travel-guides/best-time-to-visit-kenya" },
      { label: "Sample itineraries", href: "/travel-guides/kenya-safari-itineraries" },
      { label: "Pricing policy", href: "/pricing-policy" },
    ],
  },

  {
    slug: "how-many-days-kenya-safari",
    title: "How many days do you need for a Kenya safari?",
    metaTitle: "How Many Days Do You Need for a Kenya Safari? | Trip Length Guide",
    description:
      "How long should a Kenya safari be? Recommended trip lengths for one, two or several regions, plus how to balance game drives, travel time and beach days.",
    listing: "Realistic trip lengths for one region, a circuit or safari plus beach.",
    lead:
      "Most first-time visitors choose between five and ten days. The right length depends on how many regions you want to see and how much time you want to spend travelling between them.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Quick guide by trip length",
        table: {
          head: ["Trip length", "What works well"],
          rows: [
            ["3–4 days", "One region, such as the Maasai Mara by air, or Amboseli plus Nairobi"],
            ["5–7 days", "Two regions, such as Mara and Amboseli, or Mara and Lake Nakuru/Naivasha"],
            ["8–10 days", "Three regions, or a safari followed by a short beach stay"],
            ["10–14 days", "A full circuit with northern or Laikipia options and a longer coast stay"],
          ],
        },
      },
      {
        h2: "A short safari (3–4 days)",
        p: [
          "A short trip works if you want a concentrated wildlife experience and are comfortable flying between Nairobi and your camp. Choose a single region to avoid spending most of your time in transit.",
        ],
      },
      {
        h2: "A first-time safari (5–7 days)",
        p: [
          "This is the most common length. It gives you two or three nights in each of two regions, enough to settle in and see a good variety of wildlife without feeling rushed.",
        ],
      },
      {
        h2: "A multi-region journey (8–10 days)",
        p: [
          "With more days you can add a third region such as Samburu or Laikipia, or finish with a few days on the coast. Allow at least two nights in each place so that transfers do not dominate the trip.",
        ],
      },
      {
        h2: "Adding the beach",
        p: [
          "Many travellers end a safari with four or five nights at Diani, Watamu or Malindi. If your total time is limited, shorten the safari rather than the beach so that both parts feel worthwhile.",
        ],
      },
      {
        h2: "Plan from your dates backwards",
        p: [
          "Take your arrival and departure days, subtract travel time and then decide how many regions fit. We recommend at least two nights per location and building in a rest day on longer trips.",
        ],
      },
    ],
    faqs: [
      { q: "Is 3 days enough for a Kenya safari?", a: "Yes for a single destination, particularly if you fly. It will be a concentrated experience rather than a full circuit." },
      { q: "How many nights should I stay in the Maasai Mara?", a: "Three nights is a good minimum, and four gives more time for weather and migration sightings." },
      { q: "What is the ideal length for safari plus beach?", a: "Seven to ten days works well: around four or five on safari and three to five at the coast." },
    ],
    related: [
      { label: "Sample Kenya safari itineraries", href: "/travel-guides/kenya-safari-itineraries" },
      { label: "Best time to visit Kenya", href: "/travel-guides/best-time-to-visit-kenya" },
      { label: "Safari and beach", href: "/experiences/safari-and-beach" },
    ],
  },

  {
    slug: "kenya-safari-packing-list",
    title: "What should you pack for a Kenya safari?",
    metaTitle: "Kenya Safari Packing List | What to Pack for Safari",
    description:
      "A practical Kenya safari packing list: clothing, footwear, sun protection, camera gear, luggage limits for light aircraft and items to leave at home.",
    listing: "Clothing, luggage limits, camera gear and items to leave at home.",
    lead:
      "Pack light, in layers and in soft bags. Mornings on game drives can be cold, middays are warm, and small aircraft have strict luggage limits.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Clothing",
        ul: [
          "Lightweight long-sleeved shirts and trousers in neutral colours such as khaki, beige and olive",
          "T-shirts and shorts for warmer hours",
          "A warm fleece or jacket for early-morning and evening drives",
          "A light waterproof jacket in the rainy months",
          "Smart-casual clothes for Nairobi and evenings",
          "Swimwear if your lodge has a pool, or you are going to the coast",
        ],