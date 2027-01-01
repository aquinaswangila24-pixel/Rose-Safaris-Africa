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
        p: [
          "Safari prices vary with season, accommodation, park and conservancy fees, transport, group size and the activities included. Rather than relying on generic accommodation price bands, request an itemised quotation for your dates and party.",
          "Compare the named camps, number of nights, vehicle arrangements, meals, park fees, domestic flights and optional activities. Confirm what is included, what is excluded and the cancellation terms before paying a deposit.",
        ],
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
        after: ["Avoid bright colours and very dark blue or black, which can attract tsetse flies in some areas. Camouflage clothing is not permitted for civilians in Kenya."],
      },
      {
        h2: "Footwear",
        p: ["Comfortable closed shoes or light boots for game drives and walking. Add sandals for camp and beach, and proper walking shoes if hiking is part of the plan."],
      },
      {
        h2: "Sun and outdoor essentials",
        ul: [
          "Wide-brimmed hat and sunglasses",
          "High-factor sunscreen and lip balm",
          "Insect repellent",
          "Reusable water bottle",
          "Binoculars, which make a big difference to wildlife viewing",
          "Small torch or headlamp",
        ],
      },
      {
        h2: "Health items",
        p: ["Bring any personal prescription medication in original packaging, along with a basic first-aid kit. Speak to a travel clinic well before departure about vaccinations and malaria prevention, as recommendations depend on your health and route."],
      },
      {
        h2: "Photography",
        p: ["A camera with a zoom lens of at least 200mm is useful for wildlife, and a beanbag helps stabilise it in a vehicle. Bring spare batteries, memory cards and a charger. Many camps have charging points, though power can be limited in some tented camps. Check the rules for drones, which require permission in Kenya and are not allowed in national parks."],
      },
      {
        h2: "Luggage and aircraft limits",
        p: ["Small aircraft on domestic flights usually limit luggage to around 15 kg per person in a soft-sided bag, with a small amount of camera or hand luggage allowed. Check the exact limit for your flights, and ask us about leaving extra luggage in Nairobi."],
      },
      {
        h2: "Things to leave at home",
        ul: [
          "Single-use plastic bags, which are banned in Kenya",
          "Hard-shell suitcases, which are hard to load on small planes",
          "Camouflage or military-style clothing",
          "Anything you would be upset to lose to dust",
        ],
      },
    ],
    faqs: [
      { q: "What colours should I wear on safari?", a: "Neutral colours such as khaki, beige and olive are best. Avoid bright colours, and avoid black and dark blue in tsetse fly areas." },
      { q: "How much luggage can I take on safari flights?", a: "Domestic safari flights often limit luggage to about 15 kg per person in soft bags, though limits vary by airline. We confirm this for your itinerary." },
      { q: "Do I need binoculars?", a: "They are not essential, but they improve wildlife viewing and birdwatching a lot. Some camps and guides can lend a pair." },
    ],
    related: [
      { label: "Kenya entry requirements", href: "/travel-guides/kenya-entry-requirements" },
      { label: "Travel information", href: "/travel-information" },
      { label: "First-time safari guide", href: "/travel-guides/first-time-kenya-safari" },
    ],
  },

  {
    slug: "first-time-kenya-safari",
    title: "Planning your first Kenya safari",
    metaTitle: "First Kenya Safari Guide | How to Plan Your First Safari",
    description:
      "How to plan your first Kenya safari: choosing a route, time of year, accommodation, a driver-guide and a realistic pace, with common mistakes to avoid.",
    listing: "Routes, timing, accommodation and the mistakes first-timers make.",
    lead:
      "A first safari is easier to plan than it looks. Choose a few priorities, keep the route realistic and let an experienced local planner handle the logistics.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Step 1: Decide what you want from the trip",
        p: ["Wildlife, photography, landscapes, culture, beach time and relaxation lead to different itineraries. Knowing your top two or three priorities makes every other decision easier."],
      },
      {
        h2: "Step 2: Choose your regions",
        p: ["For a first trip, the Maasai Mara is the classic choice for big cats and the migration, and Amboseli adds elephants and mountain scenery. Lake Nakuru and Lake Naivasha are good additions if you want a Rift Valley stop. Samburu and Laikipia suit a second trip or travellers wanting something less familiar."],
      },
      {
        h2: "Step 3: Pick the time of year",
        p: ["July to October is best for the migration and is the busiest period, while January to February and June are good for game viewing with fewer vehicles. Use our best-time guide to match dates with regions."],
      },
      {
        h2: "Step 4: Choose the type of stay",
        p: ["Tented camps give a close-to-nature feel, while lodges offer more space and facilities, and private conservancies add activities such as walking and night drives. We match the stay to your group, budget and the style of trip."],
      },
      {
        h2: "Step 5: Keep the pace realistic",
        p: ["Kenya is large and road transfers can take several hours. Aim for at least two nights in each place and use domestic flights for the longest legs."],
      },
      {
        h2: "Step 6: Prepare for travel",
        p: ["Check your entry requirements, vaccinations and travel insurance before you book flights. Our entry requirements and packing guides explain what to arrange and when."],
      },
      {
        h2: "Common first-time mistakes",
        ul: [
          "Trying to fit too many parks into too few days",
          "Booking only one night in a location, so most of the time is spent in transit",
          "Ignoring the season when choosing the destination",
          "Comparing safari quotes without checking what is included",
          "Packing hard suitcases for small aircraft",
        ],
      },
    ],
    faqs: [
      { q: "Is Kenya good for a first safari?", a: "Yes. It has excellent wildlife, well-developed safari infrastructure and a good range of accommodation, and it combines easily with the beach." },
      { q: "Do I need a guide?", a: "Yes. In most parks you must be accompanied by a driver-guide, who also makes a big difference to what you see and understand." },
      { q: "Is safari suitable for children?", a: "Many camps welcome children, though some have age restrictions for walking or activities. We check this when planning a family trip." },
      { q: "How far ahead should I plan?", a: "Six to twelve months ahead for peak season, and a few months for shoulder periods." },
    ],
    related: [
      { label: "Best time to visit Kenya", href: "/travel-guides/best-time-to-visit-kenya" },
      { label: "How many days do you need", href: "/travel-guides/how-many-days-kenya-safari" },
      { label: "Kenya vs Tanzania safari", href: "/travel-guides/kenya-vs-tanzania-safari" },
    ],
  },

  {
    slug: "great-migration-kenya",
    title: "The Great Migration in Kenya: when and where to see it",
    metaTitle: "Great Migration in Kenya | When to See the Mara River Crossings",
    description:
      "When and where to see the Great Migration in Kenya's Maasai Mara: typical timing, Mara River crossings, how to plan, and what to expect.",
    listing: "When the herds arrive in the Mara, crossing points and how to plan.",
    lead:
      "Each year, more than a million wildebeest, along with hundreds of thousands of zebra and gazelle, move in a loop between Tanzania's Serengeti and Kenya's Maasai Mara. The Kenyan part of the journey runs from roughly July to October.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "What is the Great Migration?",
        p: ["The Great Migration is the continuous movement of wildebeest, zebra and other grazers following rainfall and fresh grass across the Serengeti–Mara ecosystem. The herds do not follow a fixed timetable, so dates are guidance rather than guarantees."],
      },
      {
        h2: "When do the herds reach Kenya?",
        p: ["The first herds usually arrive in the Mara between July and August, and most remain until about October, before heading back south to Tanzania. The peak for river crossings is often August and September, but the exact timing changes each year with rainfall."],
      },
      {
        h2: "The Mara River crossings",
        p: ["The Mara River is the dramatic centre of the migration. Herds gather on the bank, sometimes for hours or days, before crossing in a rush past waiting crocodiles. A crossing cannot be predicted and sometimes takes patience, so allow several days in the area and make a flexible plan with your guide."],
      },
      {
        h2: "Reserve or conservancy?",
        p: ["The Maasai Mara National Reserve has the main crossing points, but also the most vehicles at busy sightings. Conservancies bordering the reserve have fewer vehicles and allow extras such as night drives, and many are within a short drive of the river. Choosing the base is a balance of access, privacy and cost."],
      },
      {
        h2: "How many nights do you need?",
        p: ["We recommend at least four nights in the Mara during migration season, which gives time to wait for a crossing and enjoy the rest of the wildlife, including big cats."],
      },
      {
        h2: "Is the migration worth the extra cost?",
        p: ["Peak season is the most expensive period and the busiest, so it is worth it if the migration is your priority. If you are flexible, January to February and June offer excellent wildlife with fewer visitors."],
      },
    ],
    faqs: [
      { q: "When is the Great Migration in Kenya?", a: "Typically July to October, with the best river crossings often in August and September." },
      { q: "Can you guarantee seeing a river crossing?", a: "No. Crossings depend on the herds and the weather. We improve your chances by planning enough nights and working with experienced guides." },
      { q: "Do the herds stay in the Mara all year?", a: "No. The herds move between Tanzania and Kenya, though plenty of resident wildlife remains in the Mara throughout the year." },
    ],
    related: [
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Best time to visit Kenya", href: "/travel-guides/best-time-to-visit-kenya" },
      { label: "Kenya vs Tanzania safari", href: "/travel-guides/kenya-vs-tanzania-safari" },
    ],
  },

  {
    slug: "big-five-kenya",
    title: "Where to see the Big Five in Kenya",
    metaTitle: "Big Five in Kenya | Where to See Lion, Elephant, Rhino, Leopard & Buffalo",
    description:
      "Where to see Kenya's Big Five (lion, leopard, elephant, buffalo and rhino), which parks are best for each, and tips for improving your chances.",
    listing: "Best parks for lion, leopard, elephant, buffalo and rhino.",
    lead:
      "Kenya is one of the few countries where all of the Big Five can be seen. Lion, elephant and buffalo are widespread, leopard needs patience and rhino is best seen in protected sanctuaries and conservancies.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Where to find each of the Big Five",
        table: {
          head: ["Animal", "Best places in Kenya", "Notes"],
          rows: [
            ["Lion", "Maasai Mara, Amboseli, Samburu, Tsavo", "Often seen resting in the day and active at dawn and dusk"],
            ["Leopard", "Maasai Mara, Samburu, Laikipia", "Elusive; riverine trees and guides who know the area help"],
            ["Elephant", "Amboseli, Tsavo, Samburu, Mara", "Amboseli is known for large herds against Kilimanjaro"],
            ["Buffalo", "Mara, Lake Nakuru, Amboseli", "Common and usually easy to find"],
            ["Rhino", "Lake Nakuru, Ol Pejeta, Lewa, Nairobi National Park, Mara (black rhino)", "Protected and monitored; seen most reliably in sanctuaries and conservancies"],
          ],
        },
      },
      {
        h2: "Seeing all five in one trip",
        p: ["Combining the Maasai Mara with Lake Nakuru, or with a Laikipia conservancy, gives a good chance of seeing all five over about six to eight days. Rhino is the one to plan around, so include a place where it is regularly seen."],
      },
      {
        h2: "Tips to improve your chances",
        ul: [
          "Stay enough nights in each place, because sightings are about time in the field",
          "Choose a private vehicle with a guide who is flexible about timing",
          "Go out early and late, when predators are most active",
          "Consider conservancies, where there are fewer vehicles and more freedom to follow animals",
          "Be patient and treat each sighting as a bonus, not a checklist",
        ],
      },
      {
        h2: "More than the Big Five",
        p: ["The term originally comes from hunting, and many of Kenya's best moments involve other animals: cheetah, giraffe, hippo, wild dog, Grevy's zebra and a huge variety of birds. A good itinerary leaves time for these as well."],
      },
    ],
    faqs: [
      { q: "Can you see the Big Five in Kenya?", a: "Yes, though wildlife sightings can never be guaranteed. Combining the Mara with Lake Nakuru or Laikipia gives the best chance." },
      { q: "Where is the best place to see rhino in Kenya?", a: "Lake Nakuru National Park, Lewa, Ol Pejeta and Nairobi National Park are among the most reliable places." },
      { q: "Is leopard hard to see?", a: "Leopards are shy and mostly nocturnal, so sightings usually take patience and a skilled guide." },
    ],
    related: [
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Laikipia", href: "/destinations/laikipia" },
      { label: "Lake Nakuru", href: "/destinations/lake-nakuru" },
    ],
  },

  {
    slug: "kenya-vs-tanzania-safari",
    title: "Kenya vs Tanzania safari: which should you choose?",
    metaTitle: "Kenya vs Tanzania Safari | Which Is Better for You?",
    description:
      "Compare Kenya and Tanzania for safari: wildlife, the Great Migration, landscapes, costs, crowds, beaches and how to choose.",
    listing: "How the two countries compare on wildlife, migration, beaches and cost.",
    lead:
      "Both countries offer world-class safaris and share the Serengeti–Mara ecosystem. Kenya tends to be easier to combine with beach time and offers varied private conservancies, while Tanzania has larger parks and more remote areas.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Quick comparison",
        table: {
          head: ["", "Kenya", "Tanzania"],
          rows: [
            ["Signature experience", "Maasai Mara, river crossings, Amboseli elephants", "Serengeti, Ngorongoro Crater"],
            ["Migration", "July to October in the Mara", "Year-round in the Serengeti, with calving in the south around February"],
            ["Private conservancies", "Wide choice, with walking and night drives", "Available in some areas, less widespread"],
            ["Beach", "Diani, Watamu, Malindi", "Zanzibar and the coast"],
            ["Scale", "Smaller parks and shorter transfers", "Very large parks, longer distances"],
          ],
        },
      },
      {
        h2: "Wildlife and the migration",
        p: ["Both countries have excellent wildlife, including the Big Five. The migration spends roughly July to October in Kenya's Mara, and in Tanzania's Serengeti for the rest of the year, so the best choice depends on your dates."],
      },
      {
        h2: "Landscapes",
        p: ["Kenya's variety includes Amboseli with Kilimanjaro views, the northern landscapes of Samburu and the Rift Valley lakes. Tanzania has the Serengeti plains and the Ngorongoro Crater, along with Tarangire and others."],
      },
      {
        h2: "Cost and crowds",
        p: ["Costs are broadly comparable and depend more on the camp and season than the country. Both countries have busy areas in peak season, and conservancies in Kenya are a good way to reduce crowds."],
      },
      {
        h2: "Combining safari with a beach",
        p: ["Kenya's coast is a short flight from the parks and is well suited to safari and beach itineraries. Zanzibar is the equivalent in Tanzania."],
      },
      {
        h2: "Which should you choose?",
        p: ["Choose Kenya if you want a flexible private safari, the migration between July and October, conservancy activities or an easy beach combination. Choose Tanzania if you want larger, more remote parks and the Ngorongoro Crater. Many travellers do both on separate trips."],
      },
    ],
    faqs: [
      { q: "Is Kenya or Tanzania better for a first safari?", a: "Both are excellent. Kenya is often easier for shorter trips and for combining with a beach, while Tanzania suits longer journeys across larger parks." },
      { q: "Can you visit both on one trip?", a: "Yes, but border crossings and flights add time and cost, so it works best on trips of ten days or more." },
      { q: "Which is cheaper?", a: "They are similar. The camp level and the season affect the price more than the country." },
    ],
    related: [
      { label: "Great Migration", href: "/travel-guides/great-migration-kenya" },
      { label: "Kenya safari cost", href: "/travel-guides/kenya-safari-cost" },
      { label: "Safari and beach", href: "/experiences/safari-and-beach" },
    ],
  },

  {
    slug: "kenya-entry-requirements",
    title: "Kenya entry requirements: eTA, passport and health",
    metaTitle: "Kenya Entry Requirements | eTA, Passport & Vaccination Guide",
    description:
      "Kenya entry guidance covering eTA eligibility, passport validity, mandatory inbound travel health insurance, yellow fever requirements and official sources to check before departure.",
    listing: "eTA, passport validity, vaccinations and what to check before flying.",
    lead:
      "Entry requirements depend on nationality and travel circumstances. Eligible non-Kenyan visitors staying in Kenya for less than 12 months must also arrange the prescribed inbound travel health insurance, unless exempt. Check the official eTA and eCitizen portals before departure.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Electronic Travel Authorisation (eTA)",
        p: ["Kenya uses an Electronic Travel Authorisation (eTA) process for many visitors, but exemptions depend on nationality and travel circumstances. Check the official government portal for the rules, fees and processing guidance that apply to your passport and itinerary. Use the official portal rather than an intermediary website."],
      },
      {
        h2: "Passport requirements",
        p: ["Your passport should generally be valid for at least six months from your arrival date and have enough blank pages. Check the exact rules for your nationality before you travel."],
      },
      {
        h2: "Health and mandatory inbound travel insurance",
        p: ["From 5 October 2026, eligible non-Kenyan travellers entering Kenya for a stay of less than 12 months must hold the prescribed Kenyan inbound travel health insurance, unless they fall within a stated exemption. Each eligible traveller, including each child, needs individual cover. The published exemptions include Kenyan citizens, holders of valid Kenyan residence status, citizens of East African Community Partner States, asylum seekers, holders of diplomatic, official or service passports, qualifying crew members and transit passengers who do not clear immigration. Confirm the current rules for your circumstances before departure."],
        ul: [
          "Obtain the prescribed inbound policy through the official eTA or eCitizen insurance portal; existing foreign travel insurance does not replace this statutory cover",
          "Consider separate comprehensive travel insurance for cancellation, baggage and any additional medical or evacuation needs",
          "A yellow fever certificate is required if you arrive from a country with yellow fever transmission",
          "Malaria is present in many parts of Kenya, and travellers should speak to a travel clinic about prevention",
          "Routine vaccinations should be up to date",
        ],
        after: ["We are not medical professionals, so please get personal advice from a doctor or travel clinic well before departure. Check the official portals for current insurance eligibility, exemptions and policy details."],
      },
      {
        h2: "Other things to know",
        ul: [
          "Single-use plastic bags are banned in Kenya",
          "Drones need a permit and are not allowed in national parks",
          "Carry a copy of your passport and keep the original in a safe place",
          "Check your government's current travel advice",
        ],
      },
      {
        h2: "What we help with",
        p: ["We share the steps to take before you travel and can help you understand what to check. Final responsibility for travel documents rests with each traveller."],
      },
    ],
    faqs: [
      { q: "Do I need a visa for Kenya?", a: "Entry authorisation depends on your nationality and circumstances. Check the official Kenyan eTA portal for the current requirements that apply to your passport and itinerary." },
      { q: "Is inbound travel health insurance mandatory for Kenya?", a: "From 5 October 2026, eligible non-Kenyan travellers entering Kenya for less than 12 months must obtain the prescribed Kenyan inbound travel health insurance unless exempt. Each eligible traveller, including children, needs individual cover. Existing foreign travel insurance does not replace this requirement. Confirm exemptions and arrange cover through the official eTA or eCitizen insurance portal before departure." },
      { q: "Do I need a yellow fever vaccination?", a: "It may be required if you are arriving from, or have recently been in, a country where yellow fever occurs. Check current requirements with your doctor and the official sources." },
      { q: "When should I apply for the eTA?", a: "Apply well ahead of travel, rather than at the last minute, to allow for any processing delay." },
    ],
    related: [
      { label: "Official Kenya eTA portal", href: "https://etakenya.go.ke" },
      { label: "Official inbound insurance portal", href: "https://insurance.ecitizen.go.ke/dashboard/travel" },
      { label: "Travel information", href: "/travel-information" },
      { label: "Packing list", href: "/travel-guides/kenya-safari-packing-list" },
      { label: "First-time safari guide", href: "/travel-guides/first-time-kenya-safari" },
    ],
  },

  {
    slug: "kenya-safari-itineraries",
    title: "Kenya safari itineraries: 5, 7, 10 and 14 day ideas",
    metaTitle: "Kenya Safari Itineraries | 5, 7, 10 & 14-Day Sample Routes",
    description:
      "Sample Kenya safari itineraries for 5, 7, 10 and 14 days, including Maasai Mara, Amboseli and safari-and-beach routes, with tips for adapting them.",
    listing: "Sample 5, 7, 10 and 14-day routes you can adapt to your dates.",
    lead:
      "These sample routes show how regions can be combined realistically. Every private journey is adjusted to your dates, group, budget and interests.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "5-day Maasai Mara safari",
        ul: [
          "Day 1: Arrive in Nairobi and transfer to your hotel",
          "Day 2: Fly to the Maasai Mara and take an afternoon game drive",
          "Days 3–4: Full days of game drives, with an optional balloon flight or Maasai village visit",
          "Day 5: Morning drive, then fly back to Nairobi and depart",
        ],
        after: ["Best for: a short first safari focused on big cats and open plains."],
      },
      {
        h2: "7-day Amboseli and Maasai Mara",
        ul: [
          "Day 1: Arrive in Nairobi",
          "Day 2: Road transfer or flight to Amboseli",
          "Day 3: Full day in Amboseli with elephants and mountain views",
          "Day 4: Travel via Nairobi to the Maasai Mara",
          "Days 5–6: Game drives in the Mara",
          "Day 7: Return to Nairobi for your departure",
        ],
        after: ["Best for: a first-time visitor wanting two different landscapes."],
      },
      {
        h2: "10-day safari and beach",
        ul: [
          "Days 1–2: Nairobi and Amboseli",
          "Days 3–5: Maasai Mara",
          "Day 6: Fly to the coast",
          "Days 7–10: Diani, Watamu or Malindi, then depart from Mombasa or Malindi",
        ],
        after: ["Best for: couples, honeymooners and anyone wanting rest after safari."],
      },
      {
        h2: "14-day Kenya circuit",
        ul: [
          "Days 1–2: Nairobi and Lake Naivasha",
          "Days 3–4: Lake Nakuru",
          "Days 5–7: Maasai Mara",
          "Days 8–9: Amboseli",
          "Days 10–11: Samburu or Laikipia (with flights)",
          "Days 12–14: Coast, and departure from Mombasa or Malindi",
        ],
        after: ["Best for: a fuller picture of Kenya, with time for variety and slower days."],
      },
      {
        h2: "How we adapt itineraries",
        p: ["We adjust routes for the season, your group, how much driving you want to do and your budget. Use these routes as a starting point and tell us what you would like to change."],
      },
    ],
    faqs: [
      { q: "What is the best 7-day Kenya safari itinerary?", a: "A popular choice is Amboseli followed by the Maasai Mara, which combines elephants and mountain views with big cats." },
      { q: "Can I add a beach stay?", a: "Yes. Most itineraries can end at Diani, Watamu or Malindi with a short flight from the parks." },
      { q: "Are these itineraries fixed?", a: "No. Every journey is built around your dates and preferences, and the routes above are samples only." },
    ],
    related: [
      { label: "How many days do you need", href: "/travel-guides/how-many-days-kenya-safari" },
      { label: "Safari and beach", href: "/experiences/safari-and-beach" },
      { label: "Plan your journey", href: "/journey" },
    ],
  },

  {
    slug: "kenya-beach-guide-diani-watamu-malindi",
    title: "Diani vs Watamu vs Malindi: choosing a Kenya beach",
    metaTitle: "Diani vs Watamu vs Malindi | Best Kenya Beach for You",
    description:
      "Compare Kenya's main beach destinations: Diani, Watamu and Malindi, covering beaches, water sports, marine life, atmosphere, and how to pair them with a safari.",
    listing: "How Diani, Watamu and Malindi differ and which suits your trip.",
    lead:
      "Kenya's coast has three main beach areas for safari travellers. Diani is longest and most developed, Watamu is quiet with marine conservation, and Malindi is historic with strong food culture.",
    published: "2026-01-15",
    modified: "2026-12-17",
    sections: [
      {
        h2: "Quick comparison",
        table: {
          head: ["", "Diani", "Watamu", "Malindi"],
          rows: [
            ["Atmosphere", "Long, lively beach with resorts and boutique stays", "Small, relaxed, nature-focused", "Historic town, restaurants, local culture"],
            ["Water sports", "Kitesurfing, diving, paddleboarding", "Snorkelling, diving, fishing", "Snorkelling and fishing"],
            ["Wildlife and nature", "Colobus monkeys, Kisite-Mpunguti dolphin trips", "Turtle conservation, Arabuko-Sokoke Forest, Mida Creek", "Marine park, Marafa Depression"],
            ["Getting there", "Flight to Ukunda or Mombasa", "Flight to Malindi, about 25 minutes by road", "Flight to Malindi"],
            ["Best with", "Tsavo and Amboseli", "Malindi", "Watamu"],
          ],
        },
      },
      {
        h2: "Diani: the all-rounder",
        p: ["Diani offers the widest choice of hotels and water sports and is well suited to families and active couples. The long beach means it rarely feels crowded."],
      },
      {
        h2: "Watamu: quiet and nature-focused",
        p: ["Watamu suits snorkellers, nature lovers and travellers wanting a slower pace. Nearby Gedi Ruins and Arabuko-Sokoke Forest add history and wildlife."],
      },
      {
        h2: "Malindi: history, food and culture",
        p: ["Malindi has a historic old town, Italian-influenced food and day trips to Marafa Depression. It pairs naturally with Watamu."],
      },
      {
        h2: "Seasons",
        p: ["All three are best from December to March and July to October, with the heaviest rain in April and May. Seaweed can affect some beaches in certain months, particularly at Malindi."],
      },
      {
        h2: "Which should you choose?",
        p: ["Choose Diani for variety and water sports, Watamu for quiet and marine life, and Malindi for history and dining. If you are short on time, choose one base rather than splitting a short stay."],
      },
    ],
    faqs: [
      { q: "Which Kenya beach is best for families?", a: "Diani is usually the easiest choice because of its range of family-friendly resorts and activities." },
      { q: "Which is best for snorkelling?", a: "Watamu's marine park and the Kisite-Mpunguti trip from Diani are both popular." },
      { q: "Can I visit more than one beach?", a: "Yes, Watamu and Malindi are close enough to combine easily, while Diani is a separate region to the south." },
    ],
    related: [
      { label: "Diani", href: "/destinations/diani" },
      { label: "Watamu", href: "/destinations/watamu" },
      { label: "Malindi", href: "/destinations/malindi" },
    ],
  },
];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
