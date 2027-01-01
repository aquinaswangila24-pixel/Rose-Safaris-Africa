import type { FaqItem } from "@/components/faq";
import type { GuideSection } from "@/lib/guides";

export type PageContent = {
  eyebrow: string;
  heading: string;
  sections: GuideSection[];
  faqs: FaqItem[];
  links: { label: string; href: string }[];
};

const trip = { label: "Plan your journey", href: "/journey" };

export const pageContent: Record<string, PageContent> = {
  "kenya-safaris": {
    eyebrow: "PRIVATE KENYA SAFARI GUIDE",
    heading: "Everything to know before you book a private Kenya safari",
    sections: [
      {
        h2: "What a private Kenya safari usually includes",
        ul: [
          "Your own 4×4 safari vehicle and a professional driver-guide for the whole trip",
          "Accommodation in lodges, tented camps or private villas chosen for your style and budget",
          "Meals, and usually drinking water, during the safari portion",
          "Game drives, park or conservancy fees and airport transfers, which are listed in the quote",
          "Domestic flights between regions, where the route needs them",
          "Optional extras such as a hot-air balloon flight, walking safaris, cultural visits and beach days",
        ],
        after: ["Exactly what is included varies by journey, so we show each item in a written quote. International flights, insurance, eTA fees, tips and personal spending are normally separate."],
      },
      {
        h2: "Private safari vs group tour",
        table: {
          head: ["", "Private safari", "Group departure"],
          rows: [
            ["Vehicle", "Only your party", "Shared with other travellers"],
            ["Itinerary", "Built around your dates and interests", "Fixed route and dates"],
            ["Pace", "You decide when to start, stop and rest", "Set by the group timetable"],
            ["Cost per person", "Higher, but shared by your party", "Usually lower"],
            ["Best for", "Couples, families, photographers, special occasions", "Budget-focused solo travellers"],
          ],
        },
      },
      {
        h2: "What a typical safari day looks like",
        ul: [
          "Around dawn: tea or coffee and an early game drive, when animals are most active",
          "Mid-morning: breakfast in camp, or a bush breakfast in the field",
          "Midday: rest, swim or have lunch while the heat peaks",
          "Mid-afternoon: second game drive, often through to sunset",
          "Evening: sundowners where permitted, dinner and stargazing at camp",
        ],
        after: ["Some days include a full-day game drive with a packed lunch, and balloon-safari mornings start well before sunrise."],
      },
      {
        h2: "How to choose the right Kenya safari",
        ul: [
          "Pick your priorities: big cats, elephants, the migration, photography, family time or the beach",
          "Check the season for each region, using our best-time guide",
          "Set a realistic length. Two nights per place is a sensible minimum",
          "Choose a style of stay, from tented camps to private conservancies",
          "Decide whether to fly or drive between regions, because flights save time and drives show more countryside",
        ],
      },
      {
        h2: "Popular private Kenya safari routes",
        ul: [
          "Maasai Mara for 3–4 nights: the classic first safari",
          "Amboseli and the Maasai Mara: elephants plus big cats in 6–7 days",
          "Maasai Mara, Amboseli and the coast: safari and beach in 9–10 days",
          "Laikipia and Samburu: private conservancies and northern species",
          "Nairobi, Lake Nakuru and the Maasai Mara: Rift Valley and the plains",
        ],
        after: ["See our sample 5, 7, 10 and 14-day itineraries for day-by-day outlines."],
      },
      {
        h2: "Travelling responsibly",
        p: ["Good safari operators keep a respectful distance from wildlife, never feed animals, follow park rules and support local communities and conservation through the places they use. When you compare options, ask how a camp supports conservation and local employment."],
      },
    ],
    faqs: [
      { q: "How far ahead should I book a Kenya safari?", a: "For July to October and the festive period, six to twelve months ahead gives the best choice of camps. For quieter months, a few months is usually enough." },
      { q: "Is Kenya safe for safari travellers?", a: "Safari tourism is well established and most visitors have trouble-free trips. We recommend checking your government's travel advice and arranging transport through trusted providers." },
      { q: "What kind of vehicle will we use?", a: "Safari vehicles are typically 4×4 vehicles such as Land Cruisers or safari vans with pop-up roofs for game viewing. In a private safari, your party usually has the vehicle to itself." },
      { q: "Can I customise a private safari?", a: "Yes. Dates, regions, accommodation style, pace and activities can all be adjusted, and that flexibility is the main advantage of travelling privately." },
      { q: "What should I tell you when I enquire?", a: "Your dates, how many people are travelling and their ages, the places or animals you most want to see, your approximate budget and the type of stay you prefer." },
    ],
    links: [
      { label: "Kenya safari cost guide", href: "/travel-guides/kenya-safari-cost" },
      { label: "Best time to visit Kenya", href: "/travel-guides/best-time-to-visit-kenya" },
      { label: "Sample itineraries", href: "/travel-guides/kenya-safari-itineraries" },
      trip,
    ],
  },

  experiences: {
    eyebrow: "CHOOSE YOUR KIND OF JOURNEY",
    heading: "Kenya experiences, and how to choose between them",
    sections: [
      {
        h2: "Six ways to experience Kenya",
        p: ["Most journeys start from one of these themes and are then built around you. You can also combine them."],
        ul: [
          "Private Kenya safaris: a flexible route with your own vehicle and guide",
          "Wildlife safaris: more time in the field, with a focus on animals and photography",
          "Honeymoon safaris: romantic stays, quiet time and a beach chapter",
          "Family safaris: a flexible pace that works for different ages",
          "Safari and beach: wildlife first, then the Indian Ocean coast",
          "Nightlife and party trips: Nairobi and coastal nights, with optional daytime culture",
        ],
      },
      {
        h2: "Which experience is right for you?",
        table: {
          head: ["If you want…", "Start with"],
          rows: [
            ["A flexible first safari", "Private Kenya safaris"],
            ["Maximum wildlife time and photography", "Wildlife safaris"],
            ["Romance and relaxation", "Honeymoon safaris"],
            ["A trip that suits children and adults", "Family safaris"],
            ["Wildlife followed by a beach", "Safari and beach"],
            ["City energy plus the coast", "Nightlife and party"],
          ],
        },
      },
      {
        h2: "How long should you plan for?",
        p: ["Five to seven days works for a first safari, and eight to ten days allows a beach stay or a third region. Our guide on how many days you need explains the trade-offs between travel time and time in the field."],
      },
    ],
    faqs: [
      { q: "Can I combine different experiences?", a: "Yes. Many journeys combine a wildlife safari with a beach stay, and honeymoon or family trips often include both." },
      { q: "Do you offer group departures?", a: "Yes. Shared trips to the Maasai Mara and other parks have starting prices on our home page. Most of our other journeys are private, planned around the size of your group." },
      { q: "Which experience is best for a first visit to Kenya?", a: "Most first-time visitors choose a private safari in the Maasai Mara, often with Amboseli or the coast." },
    ],
    links: [
      { label: "First-time safari guide", href: "/travel-guides/first-time-kenya-safari" },
      { label: "How many days you need", href: "/travel-guides/how-many-days-kenya-safari" },
      trip,
    ],
  },

  "experiences/private-kenya-safaris": {
    eyebrow: "PRIVATE SAFARI DETAILS",
    heading: "What private travel means in practice",
    sections: [
      {
        h2: "What “private” means",
        p: ["A private Kenya safari means you travel as your own party. You have your own vehicle and driver-guide, and you set the daily rhythm: when to start, how long to stay at a sighting, and when to stop for rest or photographs. Accommodation can be selected to suit your group, from intimate tented camps to larger villas."],
      },
      {
        h2: "Who private safaris suit",
        ul: [
          "Couples who want a slower, more personal trip",
          "Families who need flexibility around children’s energy and interests",
          "Photographers who want to wait for light and animal behaviour",
          "Friends travelling together who want one shared vehicle and group dining",
          "Anyone marking a special occasion, such as an anniversary or milestone birthday",
        ],
      },
      {
        h2: "How we plan a private journey",
        ul: [
          "Share your dates, party size, interests and budget through the journey planner",
          "We suggest a route and accommodation style, with realistic travel times",
          "You review the itinerary and quote, and we adjust it with you",
          "Once you confirm, we coordinate transfers, flights, stays and activities",
          "You receive travel details and practical guidance before departure",
        ],
      },
      {
        h2: "Questions to ask any safari operator",
        ul: [
          "Is the vehicle private, and does every guest have a window seat?",
          "What are the guide’s qualifications and experience in the area?",
          "What exactly is included in the price, and what is extra?",
          "How are park fees and conservancy fees handled?",
          "What is the cancellation policy, and what support is available during the trip?",
        ],
      },
    ],
    faqs: [
      { q: "How many people can travel in one safari vehicle?", a: "Standard safari vehicles often seat six or fewer guests, so that every guest has a window seat. Larger groups can use more than one vehicle." },
      { q: "Can I choose my own accommodation?", a: "Yes, you can tell us your preferred style and budget, and we recommend options that fit the route and dates." },
      { q: "Is a private safari suitable for solo travellers?", a: "Yes. It costs more per person than sharing, but it gives a bespoke itinerary. Some travellers keep costs down by travelling in the shoulder season." },
    ],
    links: [
      { label: "Kenya safari cost guide", href: "/travel-guides/kenya-safari-cost" },
      { label: "Kenya Safaris overview", href: "/kenya-safaris" },
      trip,
    ],
  },

  "experiences/wildlife-safaris": {
    eyebrow: "WILDLIFE VIEWING GUIDE",
    heading: "Kenya wildlife: where to go and what to see",
    sections: [
      {
        h2: "Wildlife by region",
        table: {
          head: ["Region", "Known for"],
          rows: [
            ["Maasai Mara", "Lion, leopard, cheetah, elephant, buffalo and the Great Migration (July–October)"],
            ["Amboseli", "Large elephant herds and Kilimanjaro views"],
            ["Samburu", "Grevy’s zebra, reticulated giraffe, Somali ostrich, Beisa oryx and gerenuk"],
            ["Laikipia", "Rhino, wild dog and walking safaris on private conservancies"],
            ["Lake Nakuru", "Black and white rhino, Rothschild’s giraffe, birdlife"],
            ["Tsavo", "Red-dust elephants and vast open landscapes"],
          ],
        },
      },
      {
        h2: "Game drive times",
        p: ["Most animals are more active in the cooler hours, so the best game drives start around sunrise and run again in the late afternoon. Midday is better for rest or for areas with water. A private vehicle lets you adjust these times to suit weather and animal behaviour."],
      },
      {
        h2: "Wildlife photography tips",
        ul: [
          "Bring a zoom lens of 200mm or longer, and a beanbag to steady it on the vehicle",
          "Shoot in the soft light of early morning and late afternoon",
          "Be patient. The best images come from waiting for behaviour, not chasing animals",
          "Pack spare batteries and memory cards, and protect gear from dust",
          "Ask your guide to position the vehicle for light and background",
        ],
      },
      {
        h2: "Responsible wildlife viewing",
        ul: [
          "Keep a respectful distance and never encourage animals to approach",
          "Stay inside the vehicle in national parks unless your guide says otherwise",
          "Keep voices low and never feed or touch wildlife",
          "Follow park rules and off-road restrictions",
          "Choose operators and camps that support conservation and local people",
        ],
      },
    ],
    faqs: [
      { q: "Where is the best place to see big cats in Kenya?", a: "The Maasai Mara is the best-known area for lion, leopard and cheetah, with Amboseli, Samburu and Laikipia also offering good sightings." },
      { q: "Can wildlife sightings be guaranteed?", a: "No. Wildlife is wild. Spending enough nights in each area, travelling with an experienced guide and going out at the best times improve your chances." },
      { q: "When is the best time for wildlife in Kenya?", a: "The dry months from June to October and January to February concentrate animals near water, and July to October brings the migration to the Mara." },
    ],
    links: [
      { label: "Where to see the Big Five", href: "/travel-guides/big-five-kenya" },
      { label: "Great Migration guide", href: "/travel-guides/great-migration-kenya" },
      trip,
    ],
  },

  "experiences/honeymoon-safaris": {
    eyebrow: "HONEYMOON PLANNING GUIDE",
    heading: "Planning a Kenya honeymoon: what to know",
    sections: [
      {
        h2: "Romantic experiences in Kenya",
        ul: [
          "Sunrise hot-air balloon flights over the Maasai Mara, usually followed by a bush breakfast",
          "Private sundowners and candle-lit dinners at camp, where the property offers them",
          "Boutique tented camps and lodges with private decks and wide views",
          "Beachfront villas and boutique hotels on the Diani, Watamu and Malindi coast",
          "Dhow trips, snorkelling and spa time on the coast",
        ],
      },
      {
        h2: "The classic honeymoon shape: safari first, beach second",
        p: ["Most couples start with four to six nights on safari and finish with four to six nights on the coast. The early starts and long days of safari come first, and the beach gives you time to rest and enjoy being newly married."],
      },
      {
        h2: "Best time for a Kenya honeymoon",
        p: ["The coast is best from December to March and from July to October, and those months suit safari too. If you marry in April or May, you can still travel, with fewer visitors and some rain, and a boutique beach stay works well."],
      },
      {
        h2: "Practical tips",
        ul: [
          "Tell us the dates and that it is a honeymoon, because some camps offer special touches",
          "Keep transfers short and avoid changing camps every night",
          "Check the passport names against your flight tickets after the wedding",
          "Ask about private vehicles and secluded accommodation",
          "Check the entry requirements and any health advice well ahead",
        ],
      },
    ],
    faqs: [
      { q: "How many days do you need for a Kenya honeymoon?", a: "Eight to ten days works well for a safari and beach combination, and ten to twelve days allows a slower pace." },
      { q: "Is safari romantic?", a: "Yes, particularly in small camps with private decks, sunrise game drives and quiet evenings. A beach stay adds a relaxed second chapter." },
      { q: "Should we do the safari or the beach first?", a: "Most couples do safari first and finish on the beach, so the trip ends on rest." },
    ],
    links: [
      { label: "Safari and beach", href: "/experiences/safari-and-beach" },
      { label: "Diani vs Watamu vs Malindi", href: "/travel-guides/kenya-beach-guide-diani-watamu-malindi" },
      trip,
    ],
  },

  "experiences/family-safaris": {
    eyebrow: "FAMILY SAFARI GUIDE",
    heading: "Planning a Kenya family safari: ages, pace and practicalities",
    sections: [
      {
        h2: "Is Kenya good for family safaris?",
        p: ["Yes. Kenya has many camps and lodges that welcome children, short game drives suit young children, and the coast offers easy beach time to balance the safari. A private vehicle lets you adjust the day when children are tired or excited."],
      },
      {
        h2: "Age considerations",
        p: ["Policies vary by property. Many camps welcome young children, though some set a minimum age for game drives, walking safaris or conservancy activities, and some do not take very young children at all. We check each camp’s policy for your family before suggesting it."],
      },
      {
        h2: "Family-friendly destinations",
        ul: [
          "Amboseli: open views and large elephant herds, easy for children to see",
          "Lake Nakuru: compact park with rhino, giraffe and birdlife",
          "Lake Naivasha: boat trips, cycling at Hell’s Gate and relaxed lakeside lodges",
          "Maasai Mara: big cats and, in season, the migration",
          "Diani Coast: beach time, snorkelling and family-friendly resorts",
        ],
      },
      {
        h2: "Keeping children engaged",
        ul: [
          "Give children binoculars and a wildlife checklist to tick off",
          "Plan shorter game drives with breaks, and avoid long days of travel",
          "Choose camps with a pool and space to play",
          "Mix wildlife with cultural activities and beach days",
          "Bring snacks, hats, sunscreen and entertainment for transfers",
        ],
      },
      {
        h2: "Health and safety",
        p: ["Speak to a doctor or travel clinic well before you travel about malaria prevention and vaccinations for every member of the family, including children. Follow guides’ instructions around wildlife, and keep children close in camps that are unfenced."],
      },
    ],
    faqs: [
      { q: "What is the best age for a first safari?", a: "There is no single answer. Many families travel with children from around primary-school age, when they can enjoy longer drives, though younger children can go to camps that welcome them." },
      { q: "How many days is right for a family safari?", a: "Seven to ten days, with two or three regions and a few days at the coast, works for most families." },
      { q: "Are there family-friendly camps with pools?", a: "Yes. Many lodges and camps in the Mara, Amboseli and Rift Valley have pools, and we can recommend options to match your children’s ages." },
    ],
    links: [
      { label: "How many days you need", href: "/travel-guides/how-many-days-kenya-safari" },
      { label: "Packing list", href: "/travel-guides/kenya-safari-packing-list" },
      trip,
    ],
  },

  "experiences/safari-and-beach": {
    eyebrow: "SAFARI AND BEACH PLANNING",
    heading: "How to combine a Kenya safari with a beach holiday",
    sections: [
      {
        h2: "How to split your nights",
        table: {
          head: ["Total trip", "Safari", "Beach"],
          rows: [
            ["7 days", "3–4 nights", "2–3 nights"],
            ["10 days", "5–6 nights", "3–4 nights"],
            ["14 days", "7–8 nights", "5–6 nights"],
          ],
        },
        after: ["If time is short, shorten the safari rather than the beach so that each part feels worthwhile."],
      },
      {
        h2: "Getting from the safari to the coast",
        ul: [
          "Fly from the Maasai Mara or Amboseli to Nairobi, then take a flight to Mombasa, Ukunda (Diani) or Malindi",
          "Drive from Amboseli through Tsavo to the coast if you want a road journey with a safari stop on the way",
          "Allow a buffer for connections, and avoid scheduling an international flight on the same day as a safari flight",
        ],
      },
      {
        h2: "Choosing your beach",
        ul: [
          "Diani: long beach, water sports and the widest choice of hotels",
          "Watamu: quiet, with a marine park and turtle conservation",
          "Malindi: historic town, restaurants and day trips",
        ],
      },
      {
        h2: "Best season for the combination",
        p: ["December to March and July to October suit both safari and beach. April to May is the wettest period at the coast."],
      },
    ],
    faqs: [
      { q: "How long should the beach part be?", a: "Three to five nights lets you relax properly after safari, and longer if you want diving or kitesurfing." },
      { q: "Can I fly directly from the Mara to the coast?", a: "Most routes connect through Nairobi, though some scheduled and charter options exist. We plan the best connection for your dates." },
      { q: "Is it better to do the beach first or last?", a: "Most travellers do the beach last, so the trip ends in rest and the early flight home is easier." },
    ],
    links: [
      { label: "Beach guide: Diani vs Watamu vs Malindi", href: "/travel-guides/kenya-beach-guide-diani-watamu-malindi" },
      { label: "Sample itineraries", href: "/travel-guides/kenya-safari-itineraries" },
      trip,
    ],
  },

  "experiences/nightlife-and-party": {
    eyebrow: "PRIVATE NIGHTLIFE & CITY EXPERIENCE",
    heading: "A considered guide to nightlife in Nairobi and Kenya’s coast",
    sections: [
      {
        h2: "A night out should be planned around your group",
        p: [
          "Kenya’s nightlife is not one single scene. Nairobi offers a broad mix of restaurants, rooftop venues, lounges, live music and clubs, while the coast brings a more relaxed blend of beach settings, dining and music. The right plan depends on where you are staying, the atmosphere you enjoy, the size of your group and how late you want to be out.",
          "Rose Safaris Africa coordinates the practical parts of the experience around those preferences. We can help plan the evening sequence, arrange the agreed transport, discuss food and drinks and coordinate a return journey. We do not assume every guest wants the same venues or pace, and we confirm venue suitability and availability for the actual travel date."
        ],
      },
      {
        h2: "Published nightlife package starting points",
        table: {
          head: ["Package", "Starting rate", "Starting arrangement"],
          rows: [
            ["Essential night out", "From US$200 per day", "Uber to the selected club and return Uber journey, with food and drinks as agreed"],
            ["Private nightlife", "From US$500 per day", "Private car, personal driver, food and drinks as agreed"],
            ["Tailored / VIP", "Quotation on request", "Custom venue plan, additional coordination and optional personal security arrangements"]
          ],
        },
        after: [
          "The published amounts are starting rates. Before confirmation, we agree the date, group size, pickup and return locations, service duration, venue plan, food and drinks scope and any additional requirements. The package does not mean unlimited rides, meals or drinks. Any agreed limits, substitutions or additional charges are set out in the written proposal.",
          "The US$200 option is designed for guests who are comfortable using Uber for the planned journey. Ride availability, traffic, surge pricing and pickup conditions can change. The US$500 option provides a private car and personal driver for the agreed service period; vehicle type, passenger capacity, route and hours are confirmed in advance."
        ],
      },
      {
        h2: "Nairobi: restaurants, rooftops, live music and clubs",
        p: [
          "Nairobi is the most varied nightlife base in the country. An evening can begin with dinner, move to a rooftop or lounge for conversation and continue to a club or live-music venue if that suits the group. Westlands and Kilimani are commonly explored by visitors looking for restaurants and nightlife, while Karen and other neighbourhoods can suit a quieter dinner or private occasion.",
          "Rather than publish a fixed list that may become outdated, we discuss the music, atmosphere, dress expectations, location and type of venue you prefer. We then shape a practical route and confirm opening schedules and reservations as part of the booking process."
        ],
      },
      {
        h2: "Diani, Mombasa, Watamu and Malindi",
        p: [
          "The coast has a different rhythm. Diani and Mombasa can suit guests looking for a combination of dinner, beach bars, music and busier social venues. Watamu and Malindi can offer a more relaxed coastal evening, often paired with a seafood dinner or a low-key night out. The best plan depends on the exact area of your accommodation and the distance between venues.",
          "For coastal stays, we plan transport around your hotel or villa and the venues you choose. If your group wants a private driver, we confirm the agreed collection time, return arrangement and any waiting-time requirements. A journey between separate coastal towns should be planned as a transfer, not assumed to be a short local ride."
        ],
      },
      {
        h2: "Private car, driver and group arrangements",
        p: [
          "A private car and personal driver can make an evening easier for groups who want to visit more than one venue or prefer to keep transport coordinated. We agree passenger numbers, luggage or event requirements, vehicle type, route and service hours before confirming. If the group size changes, the transport plan may need to change too.",
          "For birthdays, anniversaries, corporate hosting and other private celebrations, the evening can be designed around a dinner reservation, a chosen venue, multiple stops or a more relaxed schedule. Tell us what matters most and we will build the proposal around it rather than add activities simply to fill the itinerary."
        ],
      },
      {
        h2: "Personal bodyguards and additional security",
        p: [
          "Guests who need additional personal support can ask about bodyguard or security arrangements. These are not automatically included in the US$200 or US$500 starting packages. They require advance notice, a separate assessment of the locations and schedule, and confirmation of the provider, service scope, availability and price.",
          "Where appropriate, Rose Safaris Africa can discuss coordinating specialist personal security providers. The written proposal will state what has actually been arranged. Security support does not replace venue admission rules, responsible behaviour or ordinary precautions when travelling in a large city."
        ],
      },
      {
        h2: "Responsible planning and practical safety",
        ul: [
          "Use the transport and pickup arrangements confirmed for your booking, and communicate before changing the destination or return point.",
          "Keep your phone charged and the coordinator or driver's contact details accessible.",
          "Carry only the valuables you need for the evening and keep passports and spare cash secured at your accommodation.",
          "Stay with your group, keep your drink in sight and drink responsibly.",
          "Follow venue staff instructions and respect admission, dress and identification requirements.",
          "Alcohol is only available to guests of legal drinking age; individual venues may apply their own entry requirements."
        ],
        after: ["We can share practical local guidance for your itinerary, but no transport or security arrangement can remove every risk. Follow current official travel advice and use sound judgement throughout the evening."],
      },
      {
        h2: "What to include in your enquiry",
        p: ["Tell us the date, city or coastal area, number of guests, preferred atmosphere, approximate start and finish time, and whether you want the Uber-based package, a private car and driver or a tailored arrangement. Mention any food preferences, celebration plans, venue ideas or request for additional personal security. We will confirm what can be arranged and provide a written scope before you commit."],
      }
    ],
    faqs: [
      { q: "What is included in the US$200 nightlife package?", a: "The starting package is from US$200 per day and includes Uber transport to the selected club and a return Uber journey, together with food and drinks as agreed. The route, service duration and food and drinks scope are confirmed before booking." },
      { q: "What is included in the US$500 private nightlife package?", a: "The starting package is from US$500 per day and includes a private car, personal driver, food and drinks as agreed. Vehicle type, passenger capacity, route and service hours are confirmed in writing." },
      { q: "Are personal bodyguards included?", a: "No. Personal bodyguards and additional security are optional arrangements that require advance discussion, provider availability, a defined service scope and a separate quotation." },
      { q: "Can you arrange nightlife outside Nairobi?", a: "Yes. We can discuss arrangements in Diani, Mombasa, Watamu and Malindi, subject to local venue and transport availability." },
      { q: "Can you plan a birthday or private group evening?", a: "Yes. Share the group size, date, preferred atmosphere and any special requirements. We can discuss dining, venues, transport and optional additional support." },
      { q: "Are drinks unlimited in the published packages?", a: "No unlimited allowance is implied. The food and drinks arrangement and any limits are agreed and recorded in the written proposal before confirmation." },
      { q: "Can I combine nightlife with a safari or beach holiday?", a: "Yes. We can sequence a city evening or coastal night around safari drives, transfers and beach time, allowing for realistic travel distances and early starts." }
    ],
    links: [
      { label: "Nairobi destination guide", href: "/destinations/nairobi" },
      { label: "Diani Coast guide", href: "/destinations/diani" },
      { label: "Watamu guide", href: "/destinations/watamu" },
      { label: "Malindi guide", href: "/destinations/malindi" },
      { label: "Safari and beach journeys", href: "/experiences/safari-and-beach" },
      trip,
    ],
  },

  destinations: {
    eyebrow: "CHOOSING A DESTINATION",
    heading: "Which Kenya destinations should you visit?",
    sections: [
      {
        h2: "Kenya destinations at a glance",
        table: {
          head: ["Destination", "Best for", "Suggested stay"],
          rows: [
            ["Maasai Mara", "Big cats and the migration", "3–4 nights"],
            ["Amboseli", "Elephants and Kilimanjaro views", "2–3 nights"],
            ["Samburu", "Northern species and fewer visitors", "2–3 nights"],
            ["Laikipia", "Private conservancies and walking", "3 nights"],
            ["Tsavo", "Open landscapes and red elephants", "2–3 nights"],
            ["Lake Nakuru", "Rhino and birdlife", "1–2 nights"],
            ["Lake Naivasha", "Boat trips and Hell’s Gate", "1–2 nights"],
            ["Nairobi", "Culture, food and Nairobi National Park", "1–3 nights"],
            ["Diani", "Beach and water sports", "4–7 nights"],
            ["Watamu", "Marine park and quiet beaches", "3–6 nights"],
            ["Malindi", "History and dining", "3–5 nights"],
          ],
        },
      },
      {
        h2: "How to combine destinations",
        ul: [
          "Classic first safari: Maasai Mara plus Amboseli",
          "Rift Valley route: Nairobi, Lake Naivasha, Lake Nakuru and the Maasai Mara",
          "Northern route: Laikipia and Samburu",
          "Safari and beach: Amboseli or Tsavo followed by Diani or Watamu",
        ],
      },
      {
        h2: "How far apart are they?",
        p: ["Distances in Kenya are larger than they look on a map and some roads are slow. We suggest flights for the longest legs and a minimum of two nights per place so that you spend your time on safari rather than in a vehicle."],
      },
    ],
    faqs: [
      { q: "Which Kenya destination is best for a first trip?", a: "The Maasai Mara is the classic choice, often paired with Amboseli or the coast." },
      { q: "How many destinations should I visit?", a: "Two or three regions in a week to ten days is comfortable. More than that tends to mean too much travel." },
      { q: "Can I see everything in one trip?", a: "Kenya is large and varied, and most travellers return to see other regions on a second trip." },
    ],
    links: [
      { label: "Sample itineraries", href: "/travel-guides/kenya-safari-itineraries" },
      { label: "Best time to visit Kenya", href: "/travel-guides/best-time-to-visit-kenya" },
      trip,
    ],
  },

  "luxury-lodges": {
    eyebrow: "CHOOSING WHERE TO STAY",
    heading: "Kenya safari accommodation explained",
    sections: [
      {
        h2: "Types of safari accommodation",
        table: {
          head: ["Type", "What it is", "Best for"],
          rows: [
            ["Tented camp", "Canvas tents with real beds and private bathrooms, close to the landscape", "Atmosphere and a sense of being in the wild"],
            ["Safari lodge", "Permanent buildings with more space and facilities", "Families and travellers wanting comfort and services"],
            ["Conservancy camp", "Small camps on private land with extra activities such as walking and night drives", "Privacy and flexible activities"],
            ["Private villa", "Self-contained house, often with staff", "Large families and groups"],
            ["Beach hotel or villa", "Coastal stays from boutique to resort", "Relaxing after safari"],
          ],
        },
      },
      {
        h2: "What to look for in a safari camp",
        ul: [
          "Location: inside a park, on a conservancy, or on the edge of a reserve",
          "Number of tents or rooms, because smaller camps are quieter",
          "Policy on vehicles at sightings, and whether your party has a private vehicle",
          "Activities offered, such as walking safaris or night drives",
          "Conservation and community practices",
          "Child policy, if you are travelling with children",
        ],
      },
      {
        h2: "What “luxury” means on safari",
        p: ["In Kenya, luxury usually means exceptional location, privacy and guiding, along with comfort and food. The most expensive camps often have only a few tents, private guides and exclusive access to conservancy land."],
      },
      {
        h2: "Understanding what you pay for",
        p: ["Most safari camps charge per person per night and include meals, drinks and game drives, with park and conservancy fees either included or added. Ask what is included so you can compare properly."],
      },
    ],
    faqs: [
      { q: "What is the difference between a lodge and a tented camp?", a: "A lodge is a permanent building with more facilities, while a tented camp uses canvas tents with proper beds and bathrooms and a closer feeling of being in nature." },
      { q: "Are safari camps fenced?", a: "Many are unfenced, so wildlife can pass through. Staff escort guests to and from their tents after dark." },
      { q: "Do camps have electricity and Wi-Fi?", a: "Most have solar or generator power with charging points. Wi-Fi is often limited to public areas and can be slow." },
      { q: "Can you arrange a stay for a large group?", a: "Yes, private villas and exclusive-use camps suit larger families and friends travelling together." },
    ],
    links: [
      { label: "Kenya safari cost guide", href: "/travel-guides/kenya-safari-cost" },
      { label: "All destinations", href: "/destinations" },
      trip,
    ],
  },

  about: {
    eyebrow: "HOW WE WORK",
    heading: "How we plan a private Kenya journey",
    sections: [
      {
        h2: "From first message to departure",
        ul: [
          "Enquire: tell us your dates, travellers and what you want from Kenya",
          "Design: we suggest a route, stays and pace, with honest advice on seasons and travel times",
          "Refine: you review the itinerary and quote and we adjust it together",
          "Book: confirm your journey and we coordinate transfers, flights, stays and activities",
          "Travel: you receive practical information before you go and local support while you are in Kenya",
        ],
      },
      {
        h2: "Who we plan for",
        p: ["Our journeys suit travellers who want a safari shaped around them: couples, families, groups of friends and first-time and returning visitors. We can combine wildlife, the coast, culture, food and photography in one route."],
      },
      {
        h2: "What we need from you",
        ul: [
          "Your approximate dates and how flexible they are",
          "The number of travellers and their ages",
          "Interests and must-sees",
          "A rough budget and the style of stay you prefer",
          "Any mobility, dietary or medical needs that affect the plan",
        ],
      },
      {
        h2: "Responsible travel in Kenya",
        p: ["We encourage respectful wildlife viewing, support for local communities and conservation, and avoiding single-use plastics, which are restricted in Kenya. Ask us how particular camps contribute locally."],
      },
    ],
    faqs: [
      { q: "How do I start planning a safari with Rose Safaris Africa?", a: "Use the journey planner or contact us with your dates, party size and interests, and we will prepare a tailored itinerary." },
      { q: "Do you only plan Kenya safaris?", a: "Kenya is our focus, and we also plan journeys that include other parts of Africa. Ask us about your idea." },
      { q: "Can I change my itinerary after I receive it?", a: "Yes. Itineraries are shaped together, and we revise them until they suit your plans." },
    ],
    links: [
      { label: "Kenya Safaris overview", href: "/kenya-safaris" },
      { label: "Contact us", href: "/contact" },
      trip,
    ],
  },

  "travel-information": {
    eyebrow: "KENYA TRAVEL ESSENTIALS",
    heading: "Practical Kenya travel information",
    sections: [
      {
        h2: "Quick facts",
        table: {
          head: ["Topic", "Information"],
          rows: [
            ["Currency", "Kenyan shilling (KES). US dollars and cards are widely accepted in tourist areas, and some cash helps for tips and small purchases"],
            ["Language", "English and Swahili are the official languages"],
            ["Time zone", "East Africa Time (UTC+3), with no daylight saving"],
            ["Electricity", "240V, 50Hz, with UK-style three-pin (Type G) sockets"],
            ["Connectivity", "Good mobile coverage in towns, patchier in parks and remote camps"],
            ["Entry", "eTA requirements depend on nationality and circumstances. Eligible non-Kenyan visitors also need prescribed inbound travel health insurance unless exempt. See our entry requirements guide."],
          ],
        },
      },
      {
        h2: "Useful Swahili",
        ul: [
          "Jambo or Habari: hello",
          "Asante (sana): thank you (very much)",
          "Karibu: welcome",
          "Pole pole: slowly, slowly",
          "Tafadhali: please",
        ],
      },
      {
        h2: "Money and tipping",
        p: ["Tipping is customary for driver-guides and camp staff, and we give guidance before you travel. Carry some small notes in US dollars or Kenyan shillings, and check whether your card works at your destinations."],
      },
      {
        h2: "Health and safety basics",
        ul: [
          "Speak to a travel clinic about vaccinations and malaria prevention well before you travel",
          "Use insect repellent and cover up in the evenings",
          "Drink bottled or filtered water",
          "Follow your guide’s instructions around wildlife",
          "Arrange the mandatory Kenyan inbound travel health insurance if it applies to you, and consider separate comprehensive cover for medical evacuation, cancellation and baggage",
        ],
      },
      {
        h2: "Altitude and weather",
        p: ["Nairobi, the highlands and many camps sit between about 1,500 and 2,000 metres, so mornings and evenings can be cool even near the equator. Bring layers, and expect hotter, more humid conditions on the coast."],
      },
    ],
    faqs: [
      { q: "Can I use my phone in Kenya?", a: "Yes. Coverage is good in towns and often limited in parks. Check roaming costs or buy a local SIM on arrival." },
      { q: "What plug do I need in Kenya?", a: "Kenya uses UK-style Type G sockets at 240V. Bring an adapter if your devices use a different plug." },
      { q: "Is the tap water safe to drink?", a: "Visitors are generally advised to drink bottled or filtered water. Camps provide drinking water." },
    ],
    links: [
      { label: "Kenya entry requirements", href: "/travel-guides/kenya-entry-requirements" },
      { label: "Packing list", href: "/travel-guides/kenya-safari-packing-list" },
      { label: "FAQ", href: "/faq" },
    ],
  },

  journey: {
    eyebrow: "BEFORE YOU START",
    heading: "How the Kenya journey planner works",
    sections: [
      {
        h2: "What to expect",
        ul: [
          "Share your dates, travellers, interests and the places you are considering",
          "We prepare a tailored itinerary and quote around your answers",
          "You review it, ask for changes and we refine it together",
          "Once you are happy, we coordinate your bookings and travel details",
        ],
      },
      {
        h2: "Not sure where to start?",
        p: ["Choose the “help me choose” option and tell us what you enjoy. First-time visitors often start with the Maasai Mara, add Amboseli for elephants and Kilimanjaro views, and finish on the coast. Our sample itineraries and destination guides show how regions fit together."],
      },
      {
        h2: "Helpful details",
        ul: [
          "Approximate dates and how flexible they are",
          "Number of adults and children, and the children’s ages",
          "A rough budget range and preferred style of stay",
          "Anything that affects planning, such as mobility, dietary or medical needs",
        ],
      },
    ],
    faqs: [
      { q: "Is the journey planner a booking?", a: "No. It is a way to share your ideas so we can prepare an itinerary and quote. A booking is made once you confirm a proposal." },
      { q: "Can I plan if I do not know my exact dates?", a: "Yes. Give us a month or season and we can suggest what is best at that time." },
      { q: "How much is the deposit?", a: "The standard deposit is 30% of the total, with the balance due 60 days before departure. Bookings made within 60 days of travel normally need full payment." },
      { q: "Are park entrance fees included?", a: "They are not included in the shared-trip starting prices on our home page. For tailored journeys, your quote lists what is included." },
      { q: "How do I choose between regions?", a: "Start with the experience you want, then check the season for each region. Our destination and best-time guides explain the trade-offs." },
    ],
    links: [
      { label: "Sample itineraries", href: "/travel-guides/kenya-safari-itineraries" },
      { label: "All destinations", href: "/destinations" },
      { label: "FAQ", href: "/faq" },
    ],
  },

  contact: {
    eyebrow: "BEFORE YOU ENQUIRE",
    heading: "What to include in your Kenya safari enquiry",
    sections: [
      {
        h2: "Helpful details to share",
        ul: [
          "Your preferred dates, and whether they are flexible",
          "How many adults and children are travelling, and the children’s ages",
          "Places or experiences you most want, such as the migration, big cats, elephants or the beach",
          "Your approximate budget and your preferred style of accommodation",
          "Whether you want to fly between regions or travel by road",
          "Special occasions, dietary needs or mobility considerations",
        ],
      },
      {
        h2: "What happens after you enquire",
        ul: [
          "We review your ideas and prepare a suggested route and quote",
          "We discuss options and refine the plan with you",
          "When you confirm, we coordinate your bookings and give you travel guidance",
        ],
      },
      {
        h2: "Already travelling with us?",
        p: ["Sign in to your portal to review quotes, bookings, payments and itinerary details, or contact the team about your existing journey."],
      },
    ],
    faqs: [
      { q: "Do I need to know exactly where I want to go?", a: "No. Tell us your interests and time of year, and we will suggest routes." },
      { q: "Do I pay anything to make an enquiry?", a: "No. We confirm your itinerary and price with you before any payment." },
      { q: "How long is a quote valid?", a: "Seven days, unless the quote says otherwise." },
      { q: "How do I cancel a booking?", a: "Email bookings@rosesafarisafrica.com with your booking reference. Our cancellation policy explains the charges for each notice period." },
    ],
    links: [
      { label: "Kenya Safaris overview", href: "/kenya-safaris" },
      { label: "FAQ", href: "/faq" },
      trip,
    ],
  },
};

export const siteFaqGroups: { title: string; items: FaqItem[] }[] = [
  {
    title: "Planning and booking",
    items: [
      { q: "How far in advance should I book a Kenya safari?", a: "Six to twelve months ahead for July to October and the festive season, and a few months for other periods. Earlier booking gives the best choice of camps." },
      { q: "How long should a Kenya safari be?", a: "Five to seven days suits a first safari covering one or two regions, and eight to ten days lets you add a third region or a beach stay." },
      { q: "What is included in the price of a private safari?", a: "Typically accommodation, meals, game drives, driver-guide, park fees and transfers, with international flights, insurance, tips and personal spending separate. Your quote itemises what is included." },
      { q: "Can I customise my itinerary?", a: "Yes. A private safari is built around your dates, interests, pace and budget." },
      { q: "Do you offer honeymoon and family journeys?", a: "Yes. We plan honeymoon, family, friends’ group and photography-focused journeys." },
    ],
  },
  {
    title: "When to go",
    items: [
      { q: "What is the best time to visit Kenya?", a: "Kenya can be visited all year. July to October is best for the Great Migration, and January–February and June are good for game viewing with fewer vehicles." },
      { q: "When is the Great Migration in Kenya?", a: "Typically July to October in the Maasai Mara, with river crossings often at their best in August and September." },
      { q: "Is it worth travelling in the rainy season?", a: "Yes, if you are flexible. The scenery is green and the parks quieter, though some roads are muddy and some camps close." },
      { q: "When is the best time for the beach?", a: "December to March and July to October. April and May are the wettest months at the coast." },
    ],
  },
  {
    title: "Costs and money",
    items: [
      { q: "How much does a Kenya safari cost?", a: "It depends on accommodation level, season, route, group size and length. Our cost guide explains the main factors and gives indicative ranges." },
      { q: "Do I need to tip?", a: "Tipping is customary for driver-guides and camp staff, and we give guidance before you travel." },
      { q: "What currency should I carry?", a: "Kenyan shillings are the local currency, and US dollars and cards are widely accepted in tourist areas. Carry some small notes for tips." },
    ],
  },
  {
    title: "Entry, health and safety",
    items: [
      { q: "Do I need a visa for Kenya?", a: "Entry authorisation depends on your nationality and circumstances. Check the official Kenyan eTA portal for the current requirements that apply to your passport and itinerary." },
      { q: "Is inbound travel health insurance mandatory for Kenya?", a: "From 5 October 2026, eligible non-Kenyan travellers entering Kenya for less than 12 months must obtain the prescribed Kenyan inbound travel health insurance unless exempt. Each eligible traveller, including children, needs individual cover. Existing foreign travel insurance does not replace this requirement. Confirm exemptions and arrange cover through the official eTA or eCitizen insurance portal before departure." },
      { q: "Do I need vaccinations?", a: "Requirements depend on where you travel from and your health. A yellow fever certificate may be required if you arrive from an affected country, and a doctor or travel clinic can advise on malaria prevention and routine vaccinations." },
      { q: "Is Kenya safe?", a: "Safari tourism is well established and most visitors have trouble-free trips. Check your government’s travel advice and use trusted transport." },
      { q: "Should I also buy comprehensive travel insurance?", a: "Yes. In addition to any mandatory Kenyan inbound travel health insurance that applies to you, we recommend comprehensive cover for cancellation, baggage, medical treatment and evacuation." },
    ],
  },
  {
    title: "On safari",
    items: [
      { q: "What should I pack?", a: "Layers in neutral colours, a warm jacket for early mornings, a hat, sunscreen, repellent, comfortable shoes and binoculars. See our packing list." },
      { q: "What is the luggage limit on safari flights?", a: "Often around 15 kg per person in a soft bag, though limits vary by airline. We confirm the limit for your flights." },
      { q: "Can I see the Big Five in Kenya?", a: "Yes, though sightings are never guaranteed. Combining the Maasai Mara with Lake Nakuru or Laikipia gives a good chance." },
      { q: "Can children go on safari?", a: "Many camps welcome children, and some have minimum ages for activities. We check policies for your family." },
      { q: "Are drones allowed?", a: "Drones need a permit in Kenya and are not allowed in national parks." },
    ],
  },
];
