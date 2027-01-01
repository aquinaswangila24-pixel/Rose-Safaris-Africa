import type { FaqItem } from "@/components/faq";

export type DestinationContent = {
  slug: string;
  name: string;
  tagline: string;
  facts: [string, string][];
  why: string[];
  doList: string[];
  bestTime: string;
  gettingThere: string;
  combineWith: { label: string; href: string }[];
  faqs: FaqItem[];
};

export const destinationContent: Record<string, DestinationContent> = {
  "maasai-mara": {
    slug: "maasai-mara",
    name: "Maasai Mara",
    tagline: "Kenya's best-known game reserve",
    facts: [
      ["Known for", "Big cats, Big Five, Great Migration river crossings"],
      ["From Nairobi", "About 5–6 hours by road, or a short scheduled flight to a Mara airstrip"],
      ["Best months", "July to October for the migration; January–February and June for good game viewing and fewer vehicles"],
      ["Suggested stay", "3–4 nights"],
    ],
    why: [
      "The Maasai Mara National Reserve and the private conservancies around it form the northern end of the Serengeti–Mara ecosystem, and they hold one of the densest populations of lion, leopard and cheetah in Africa. Elephant, buffalo, giraffe, hippo, crocodile and black rhino are also present, so a well-planned stay can cover the Big Five.",
      "From roughly July to October, huge herds of wildebeest and zebra move into the Mara from Tanzania's Serengeti and cross the Mara River, one of the most dramatic wildlife events in the world. Outside those months the resident wildlife is still excellent, and the reserve is often quieter.",
      "The Mara is not one single experience. Staying inside the national reserve, in a private conservancy, or in a combination of both changes how many vehicles you share a sighting with, whether night drives and walking safaris are allowed, and how the days feel. We help you choose based on your priorities, group and budget.",
    ],
    doList: [
      "Morning and afternoon game drives in a private 4×4 with a professional driver-guide",
      "Mara River crossings during the migration season (sightings cannot be guaranteed)",
      "Dawn hot-air balloon flights over the plains, usually followed by a bush breakfast",
      "Visits to a Maasai community, arranged respectfully and with local benefit in mind",
      "Photography-focused days with flexible timing for light and animal behaviour",
      "Conservancy extras where permitted, such as walking safaris and night drives",
    ],
    bestTime:
      "The Mara can be visited all year. July to October is the main migration window and the busiest and most expensive period, so book early. January and February are typically dry with good predator viewing. The long rains from about March to May bring lush scenery, fewer visitors and some camp closures, and the shorter rains in November can bring showers without spoiling a trip. Rainfall and animal movements vary from year to year, so treat all timings as guidance and confirm closer to your dates.",
    gettingThere:
      "Most travellers fly from Nairobi's Wilson Airport to an airstrip close to their camp, which takes under an hour. Driving from Nairobi usually takes five to six hours with the final stretch on rougher roads, and a private vehicle lets you add stops at the Rift Valley viewpoint or Lake Naivasha on the way.",
    combineWith: [
      { label: "Amboseli", href: "/destinations/amboseli" },
      { label: "Lake Nakuru", href: "/destinations/lake-nakuru" },
      { label: "Diani Coast", href: "/destinations/diani" },
      { label: "Nairobi", href: "/destinations/nairobi" },
    ],
    faqs: [
      { q: "When is the best time to visit the Maasai Mara?", a: "July to October is best known for the Great Migration, when wildebeest and zebra cross the Mara River. The Mara has wildlife all year, and January–February and June are often excellent with fewer crowds. The long rains in roughly March to May are the quietest period." },
      { q: "How many days do you need in the Maasai Mara?", a: "Three nights is a good minimum for a first visit and four gives more flexibility for weather, river crossings and a slower pace. Two nights is possible if you are short on time, but much of a short stay can be taken up by travel." },
      { q: "Is the Maasai Mara worth the cost?", a: "For many travellers it is Kenya's top safari destination because of the density of predators and the scale of the migration. Costs vary widely by camp, season and whether you stay in the reserve or a conservancy, and we can show options at different levels." },
      { q: "Should I fly or drive to the Mara?", a: "Flying saves most of a day and is more comfortable, while driving costs less and lets you see more of the countryside. Both work with a private vehicle, and we can combine them, for example driving in and flying out." },
      { q: "Can I see the Big Five in the Maasai Mara?", a: "Lion, leopard, elephant and buffalo are regularly seen, and black rhino is present but harder to find. Wildlife sightings can never be guaranteed, but a guide-led private safari gives you the best chance." },
    ],
  },

  amboseli: {
    slug: "amboseli",
    name: "Amboseli",
    tagline: "Elephants beneath Mount Kilimanjaro",
    facts: [
      ["Known for", "Large elephant herds and views of Mount Kilimanjaro"],
      ["From Nairobi", "About 4–5 hours by road, or a short flight to Amboseli airstrip"],
      ["Best months", "June to October and January–February for clearer mountain views"],
      ["Suggested stay", "2–3 nights"],
    ],
    why: [
      "Amboseli National Park is a compact park of open plains, seasonal swamps and acacia woodland, set at the foot of Africa's highest mountain. Kilimanjaro itself is across the border in Tanzania, but it dominates the horizon and makes Amboseli one of the most photographed safari landscapes on the continent.",
      "The park is famous for its elephants. Long-term research here has followed individual families for decades, and the open terrain makes it easy to watch large herds at close range. Swamps fed by water from Kilimanjaro's slopes attract buffalo, hippo, wildebeest, zebra and a wide range of birds, while lion, cheetah and hyena are also seen.",
      "Amboseli works well as a first or last stop on a southern Kenya circuit. Because it is smaller than the Mara, game drives are shorter, and it combines naturally with Tsavo, the coast or the Mara.",
    ],
    doList: [
      "Game drives on open plains with elephants and Kilimanjaro in the same frame",
      "Early-morning photography when the mountain is most often clear of cloud",
      "Birdwatching around the swamps, with large numbers of water birds",
      "Observation Hill viewpoint for a wide view over the park",
      "Cultural visit to a nearby Maasai community, arranged with local benefit in mind",
    ],
    bestTime:
      "Kilimanjaro is most often visible in the early morning and late afternoon, and clear views are more reliable in the drier months of June to October and January to February. The park is dustier in the dry season and greener after the rains, and wildlife is easy to see in both. Cloud can hide the summit at any time, so treat the view as a bonus, not a promise.",
    gettingThere:
      "The drive from Nairobi takes roughly four to five hours with a private vehicle and driver, including a stretch of rougher road near the park. A scheduled flight from Wilson Airport takes about 45 minutes. Amboseli is also an easy road link with Tsavo West and Tsavo East.",
    combineWith: [
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Tsavo", href: "/destinations/tsavo" },
      { label: "Diani Coast", href: "/destinations/diani" },
      { label: "Nairobi", href: "/destinations/nairobi" },
    ],
    faqs: [
      { q: "Can you see Mount Kilimanjaro from Amboseli?", a: "Yes, on clear days. The summit is most often visible at sunrise and in the late afternoon, and it is clearer in the drier months. Cloud builds during the day, so plan early starts for the best views." },
      { q: "How many days do you need in Amboseli?", a: "Two nights gives you three game-drive sessions and one full day, which is enough for most travellers. Three nights is better for photographers and for travellers who want a slower pace." },
      { q: "Is Amboseli good for elephants?", a: "It is one of the best places in Africa to watch elephants. Herds are often large and the open landscape gives clear views, which is why many photographers choose it." },
      { q: "Is Amboseli better than the Maasai Mara?", a: "They are different. The Mara is better for big cats and the migration, while Amboseli is better for elephants, scenery and a shorter trip. Many travellers combine both." },
    ],
  },

  samburu: {
    slug: "samburu",
    name: "Samburu",
    tagline: "Northern Kenya's dry-country safari",
    facts: [
      ["Known for", "The “Samburu Special Five” and the Ewaso Ng'iro river"],
      ["From Nairobi", "About 5–6 hours by road, or a flight to a Samburu airstrip"],
      ["Best months", "June to October and December to March, though the area is good all year"],
      ["Suggested stay", "2–3 nights"],
    ],
    why: [
      "Samburu National Reserve, with neighbouring Buffalo Springs and Shaba, lies north of Mount Kenya on the banks of the Ewaso Ng'iro river. The semi-arid scenery of red earth, doum palms and rocky hills feels very different from the grasslands of the south, and the river draws wildlife through the dry months.",
      "Samburu is best known for a group of species that are easier to see here than in most of Kenya: the Grevy's zebra, reticulated giraffe, Somali ostrich, Beisa oryx and gerenuk, often called the Samburu Special Five. Elephants gather along the river in good numbers, and lion, leopard and cheetah are all regularly seen.",
      "Because the reserves see fewer visitors than the Mara, game drives often feel quieter. Samburu pairs well with Laikipia and Lewa, and with a southern safari for contrast.",
    ],
    doList: [
      "Search for the Special Five on game drives along the river",
      "Watch elephants and crocodiles at the Ewaso Ng'iro",
      "Visit a Samburu community, arranged with respect and benefit to the village",
      "Birdwatching in riverine forest and dry bush, where northern species appear",
      "Combine with a Laikipia conservancy for walking, horse riding or camel trips where offered",
    ],
    bestTime:
      "Samburu is hot and dry for most of the year, and the river keeps wildlife concentrated nearby. The drier months of June to October and December to March are popular, while the rains of April–May and November bring greener scenery and fewer visitors. Daytime temperatures are high, so early starts and a midday rest are usual.",
    gettingThere:
      "A private vehicle from Nairobi takes five to six hours, passing Mount Kenya on the way. Flying from Wilson Airport to Samburu is quicker and is often combined with a road transfer onward to Laikipia or back to Nairobi.",
    combineWith: [
      { label: "Laikipia", href: "/destinations/laikipia" },
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Nairobi", href: "/destinations/nairobi" },
      { label: "Lake Nakuru", href: "/destinations/lake-nakuru" },
    ],
    faqs: [
      { q: "What is the Samburu Special Five?", a: "It is a group of five species more common in northern Kenya than in the south: Grevy's zebra, reticulated giraffe, Somali ostrich, Beisa oryx and gerenuk." },
      { q: "Is Samburu worth visiting?", a: "Yes, particularly for travellers who have done a classic safari already or want less crowded game viewing and a different landscape. Combining Samburu with the Mara gives a good contrast." },
      { q: "How many days do you need in Samburu?", a: "Two nights is the usual minimum, and three nights makes it easier to explore Buffalo Springs and Shaba as well as the main reserve." },
      { q: "Is Samburu hot?", a: "Yes, daytime temperatures are high through most of the year, and nights are cooler. Game drives take place early and late in the day." },
    ],
  },

  tsavo: {
    slug: "tsavo",
    name: "Tsavo",
    tagline: "Kenya's vast red-earth wilderness",
    facts: [
      ["Known for", "Red-dust elephants, wide landscapes, fewer crowds"],
      ["From Nairobi / Mombasa", "About 4–5 hours by road from either city"],
      ["Best months", "June to October and January–February"],
      ["Suggested stay", "2–3 nights, often combined with Amboseli or the coast"],
    ],
    why: [
      "Tsavo East and Tsavo West together make up one of the largest protected areas in the world, covering more than 20,000 square kilometres between Nairobi and Mombasa. The scale is the main attraction: long horizons, volcanic hills, red soils and a sense of space that few other parks can match.",
      "Tsavo is known for its elephants, which coat themselves in the red earth and appear almost rust-coloured. The parks also hold buffalo, lion, giraffe, hippo and a wide range of antelope and birds. Tsavo West adds Mzima Springs, lava flows and the Ngulia rhino sanctuary, while Tsavo East is more open, with the Galana River and Lugard Falls.",
      "Tsavo sits on the road between Nairobi and the coast, which makes it a natural stop on a safari-and-beach itinerary. It also tends to be quieter than the Mara, so travellers who dislike crowds often enjoy it.",
    ],
    doList: [
      "Game drives through red-earth plains and open bush",
      "Mzima Springs in Tsavo West, where crystal-clear water flows from volcanic hills",
      "Lugard Falls and the Galana River in Tsavo East",
      "Ngulia Rhino Sanctuary in Tsavo West",
      "Birdwatching across a wide range of habitats",
    ],
    bestTime:
      "Tsavo is a hot, dry park and wildlife is easiest to see in the drier months of June to October and January to February, when animals gather around water. The rains of April–May and November turn the landscape green and can make some tracks hard to use. Because the parks are so large, a driver who knows the area makes a big difference.",
    gettingThere:
      "The main road between Nairobi and Mombasa runs beside both parks, so a private vehicle works well and can include a safari stop on the way to or from the coast. Light-aircraft flights to airstrips in the parks are also available.",
    combineWith: [
      { label: "Amboseli", href: "/destinations/amboseli" },
      { label: "Diani Coast", href: "/destinations/diani" },
      { label: "Watamu", href: "/destinations/watamu" },
      { label: "Nairobi", href: "/destinations/nairobi" },
    ],
    faqs: [
      { q: "What is the difference between Tsavo East and Tsavo West?", a: "Tsavo East is flatter and more open, with the Galana River and large elephant herds. Tsavo West is more varied, with hills, lava flows, Mzima Springs and a rhino sanctuary. Both are worth visiting if you have time." },
      { q: "Why are the elephants in Tsavo red?", a: "They dust themselves with the red soil, which dries on their skin and gives them a red colour. The shade differs depending on the soil in each area." },
      { q: "Is Tsavo good for first-time safari visitors?", a: "Yes, particularly as part of a wider route. It has fewer vehicles than the busiest parks, though wildlife is more spread out, so having an experienced guide helps." },
      { q: "Can Tsavo be combined with the beach?", a: "Yes. It is one of the easiest ways to combine safari with the coast because it lies on the route between Nairobi and Mombasa." },
    ],
  },

  "lake-naivasha": {
    slug: "lake-naivasha",
    name: "Lake Naivasha",
    tagline: "Rift Valley lake, hippos and Hell's Gate",
    facts: [
      ["Known for", "Boat trips, birdlife, Hell's Gate and Crescent Island"],
      ["From Nairobi", "About 1.5–2 hours by road"],
      ["Best months", "Year-round; dry months are easiest for walking and cycling"],
      ["Suggested stay", "1–2 nights"],
    ],
    why: [
      "Lake Naivasha is a freshwater lake high in the Rift Valley, about 90 kilometres from Nairobi. It is an easy first or last stop for a safari, and the shoreline is home to hippos, buffalo, giraffe and over 400 recorded bird species including fish eagles, pelicans and kingfishers.",
      "Boat trips on the lake bring you close to hippos and birdlife. Crescent Island, a private sanctuary on the lake, allows walking safaris among giraffe, zebra and antelope with no large predators on the island. Nearby Hell's Gate National Park is one of the few Kenyan parks where you can cycle or walk among wildlife, with dramatic cliffs, gorges and geothermal features.",
      "Naivasha is a good place to adjust after a flight, with lakeside lodges and country-house style stays that suit couples and families. It also breaks up the drive to Lake Nakuru and the Mara.",
    ],
    doList: [
      "Boat trip on the lake for hippos and birds",
      "Walking safari on Crescent Island",
      "Cycling or walking in Hell's Gate National Park and the Hell's Gate gorge",
      "Visit to Elsamere, the former home of conservationist Joy Adamson",
      "Relaxed lakeside lodge time between longer safari days",
    ],
    bestTime:
      "Naivasha is pleasant year-round, with mild days thanks to its altitude of roughly 1,900 metres. The drier months make walking and cycling easier. Lake levels and bird numbers change over time, so the experience varies a little from year to year.",
    gettingThere:
      "A private vehicle from Nairobi takes under two hours, passing the Rift Valley viewpoint. It sits on the route to the Mara and Lake Nakuru, so it works as a stop on the way.",
    combineWith: [
      { label: "Lake Nakuru", href: "/destinations/lake-nakuru" },
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Nairobi", href: "/destinations/nairobi" },
      { label: "Laikipia", href: "/destinations/laikipia" },
    ],
    faqs: [
      { q: "Is Lake Naivasha worth visiting?", a: "Yes, particularly as a gentle first or last stop. Boat trips, Hell's Gate and the lakeside lodges make it a good contrast to a longer game-drive safari." },
      { q: "Can you cycle in Hell's Gate?", a: "Yes. Hell's Gate is one of the few Kenyan parks where cycling is allowed, and bicycles can be hired at the gate. Wildlife includes zebra, giraffe, buffalo and antelope." },
      { q: "How long should I stay at Lake Naivasha?", a: "One night is enough for a boat trip and a visit to Hell's Gate. Two nights allows a slower pace and Crescent Island." },
    ],
  },

  "lake-nakuru": {
    slug: "lake-nakuru",
    name: "Lake Nakuru",
    tagline: "Rhinos, flamingos and Rift Valley views",
    facts: [
      ["Known for", "Black and white rhino, Rothschild's giraffe, birdlife"],
      ["From Nairobi", "About 3–4 hours by road"],
      ["Best months", "Year-round; June to October and January–February are driest"],
      ["Suggested stay", "1–2 nights"],
    ],
    why: [
      "Lake Nakuru National Park is a small, fenced park around a shallow soda lake in the Rift Valley, and it is one of the most reliable places in Kenya to see both black and white rhino. Rothschild's giraffe, buffalo, waterbuck, leopard and lion are also seen, and the compact size means you cover a lot of habitat in a short time.",
      "The lake has long been famous for its flamingos, though numbers move with water levels and food supply and can vary a lot from year to year. Even when flamingos are fewer, the lake draws pelicans and many other water birds, and over 400 bird species have been recorded in the park.",
      "Scenic viewpoints such as Baboon Cliff give wide views over the lake and the Rift Valley floor. Nakuru is often paired with Naivasha as part of a route to the Mara or onward to Laikipia and Samburu.",
    ],
    doList: [
      "Search for black and white rhino on a game drive",
      "Spot Rothschild's giraffe, buffalo and leopard",
      "Birdwatching along the lake shore",
      "Viewpoint stops at Baboon Cliff and Out of Africa",
      "Combine with Lake Naivasha for a two-lake Rift Valley route",
    ],
    bestTime:
      "The park can be visited all year, and the compact size means game drives work in most seasons. The drier months make roads easier. Flamingo numbers are unpredictable, so we do not promise a particular sighting.",
    gettingThere:
      "A private vehicle takes about three to four hours from Nairobi, often with a stop at Lake Naivasha. The park lies on the route between Nairobi and the Mara.",
    combineWith: [
      { label: "Lake Naivasha", href: "/destinations/lake-naivasha" },
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Laikipia", href: "/destinations/laikipia" },
      { label: "Samburu", href: "/destinations/samburu" },
    ],
    faqs: [
      { q: "Are there flamingos at Lake Nakuru?", a: "Sometimes. Flamingo numbers change with water levels and food supply, and in some years the flocks have moved to other lakes. The park remains excellent for rhino and birdlife in any case." },
      { q: "Is Lake Nakuru good for rhino?", a: "Yes. It is one of the best places in Kenya for both black and white rhino because the park is compact and protected." },
      { q: "How long do you need at Lake Nakuru?", a: "A full day or one night is enough for most travellers, with two nights if you want to combine it with other activities in the Rift Valley." },
    ],
  },

  laikipia: {
    slug: "laikipia",
    name: "Laikipia",
    tagline: "Conservancy country with walking, riding and conservation",
    facts: [
      ["Known for", "Private conservancies, walking safaris, rhino, wild dog"],
      ["From Nairobi", "About 4–5 hours by road, or a short flight to a conservancy airstrip"],
      ["Best months", "June to October and December to March"],
      ["Suggested stay", "3 nights"],
    ],
    why: [
      "Laikipia is a high plateau north-west of Mount Kenya, made up of large private ranches and community conservancies such as Lewa, Ol Pejeta, Loisaba, Borana and Ol Jogi. Because these lands are privately managed, activities can go beyond the standard game drive: walking safaris, horse riding, camel trips, night drives and visits to conservation projects are all possible depending on the property.",
      "Laikipia is home to more than half of Kenya's black rhino population and is also known for African wild dog, Grevy's zebra and elephant. Ol Pejeta Conservancy cares for the world's last two northern white rhinos, and it has a chimpanzee sanctuary that rescues animals from other countries.",
      "Conservation and community benefit are central to the region, and part of your stay fees support anti-poaching teams, wildlife monitoring and local schools and clinics. Laikipia pairs well with Samburu and with the Mara.",
    ],
    doList: [
      "Walking safaris with an armed ranger and guide",
      "Horse-riding or camel safaris at selected properties",
      "Rhino tracking and visits to conservation projects",
      "Night drives, which are not allowed in national parks",
      "Stargazing from camps with very little light pollution",
    ],
    bestTime:
      "Laikipia is a year-round destination. The drier months of June to October and December to March make wildlife easy to find. Highland nights can be cool, so bring layers.",
    gettingThere:
      "The drive from Nairobi takes around four to five hours, or you can fly into a conservancy airstrip in under an hour. Laikipia is an easy link between Mount Kenya, Samburu and the Mara.",
    combineWith: [
      { label: "Samburu", href: "/destinations/samburu" },
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Lake Nakuru", href: "/destinations/lake-nakuru" },
      { label: "Nairobi", href: "/destinations/nairobi" },
    ],
    faqs: [
      { q: "What makes Laikipia different from a national park?", a: "Private conservancies allow activities such as walking, riding and night drives that are not allowed in national parks, and they usually have fewer vehicles." },
      { q: "Is Laikipia good for families?", a: "Many properties welcome children and offer age-appropriate activities, though walking and riding may have minimum ages. We can check the policy of each camp for your group." },
      { q: "Can you see rhino in Laikipia?", a: "Yes. Laikipia holds a large share of Kenya's black rhino and has white rhino as well, with tracking offered at selected conservancies." },
    ],
  },

  nairobi: {
    slug: "nairobi",
    name: "Nairobi",
    tagline: "Wildlife, culture and food in Kenya's capital",
    facts: [
      ["Known for", "Nairobi National Park, giraffe and elephant projects, food and culture"],
      ["Airports", "Jomo Kenyatta International (JKIA) and Wilson Airport for domestic flights"],
      ["Best months", "Year-round; June to October and January–February are driest"],
      ["Suggested stay", "1–3 nights at the start or end of a safari"],
    ],
    why: [
      "Nairobi is the starting point for almost every Kenya safari, and it deserves more than a transit night. Nairobi National Park lies only a few kilometres from the city centre, with skyscrapers visible beyond lions, giraffe, buffalo, zebra and black rhino, so you can fit a game drive into a layover day.",
      "Wildlife-focused visits are easy to arrange: the Giraffe Centre lets you feed Rothschild's giraffe, and the David Sheldrick Wildlife Trust runs an elephant orphanage with public viewing at set times. In the Karen area, you can visit the Karen Blixen Museum and local craft markets.",
      "The city is also Kenya's cultural and culinary centre, with museums, galleries, nightlife, coffee culture and restaurants serving everything from nyama choma to modern African cooking. A guided private day in Nairobi is a good way to adjust to local time and rest before a long safari.",
    ],
    doList: [
      "Morning or afternoon game drive in Nairobi National Park",
      "Feed giraffe at the Giraffe Centre",
      "Visit the elephant orphanage run by the David Sheldrick Wildlife Trust (booking and set viewing times apply)",
      "Nairobi National Museum and Karen Blixen Museum",
      "Food, art and live music in the city, with transport arranged",
    ],
    bestTime:
      "Nairobi sits at an altitude of about 1,700 metres, so the climate is mild year-round. The long rains of March to May bring the heaviest showers. Evenings can be cool, so pack a light layer.",
    gettingThere:
      "Most international visitors arrive at Jomo Kenyatta International Airport, and domestic safari flights leave from Wilson Airport. Traffic can be heavy, so we plan transfers with buffer time.",
    combineWith: [
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Amboseli", href: "/destinations/amboseli" },
      { label: "Lake Naivasha", href: "/destinations/lake-naivasha" },
      { label: "Diani Coast", href: "/destinations/diani" },
    ],
    faqs: [
      { q: "Is Nairobi worth visiting before or after a safari?", a: "Yes. A day or two gives you time to rest, see Nairobi National Park and the wildlife projects, and enjoy the food and culture of the city." },
      { q: "Is Nairobi safe for tourists?", a: "Most visitors have trouble-free trips, particularly with private transport and a guide who knows the city. As in any large city, normal precautions apply, and we share current local advice before you travel." },
      { q: "How far is Nairobi National Park from the city?", a: "The park is only a short drive from the centre, usually less than 30 minutes depending on traffic, which makes it easy to fit in around flights." },
    ],
  },

  diani: {
    slug: "diani",
    name: "Diani Coast",
    tagline: "White-sand beaches south of Mombasa",
    facts: [
      ["Known for", "Long white-sand beach, snorkelling, kitesurfing, colobus monkeys"],
      ["From Mombasa", "About 1–1.5 hours by road, or a short flight to Ukunda airstrip"],
      ["Best months", "December to March and July to October"],
      ["Suggested stay", "4–7 nights after a safari"],
    ],
    why: [
      "Diani Beach is a long stretch of white sand on Kenya's south coast, lined with palms and coral-fringed shallows. It is one of Kenya's most popular beach destinations and a classic way to end a safari, with resorts, boutique hotels and villas to suit different budgets.",
      "Beyond the beach, the area offers marine and wildlife experiences. Boat trips from Shimoni visit Kisite-Mpunguti Marine Park for snorkelling and the chance to see dolphins, Colobus Conservation protects the endangered Angolan colobus monkey, and Shimba Hills National Reserve is a short drive inland and is known for sable antelope.",
      "Water sports such as kitesurfing, diving and paddleboarding are popular, and the combination of safari followed by beach is easy to arrange from Nairobi or from Tsavo and Amboseli.",
    ],
    doList: [
      "Dolphin and snorkelling trip to Kisite-Mpunguti Marine Park",
      "Visit Colobus Conservation and see monkeys in coastal forest",
      "Kitesurfing, diving or paddleboarding",
      "Day trip to Shimba Hills National Reserve or Wasini Island",
      "Relaxed beach days, spa time and seafood dinners",
    ],
    bestTime:
      "December to March is hot and dry, and July to October is drier and cooler with a sea breeze. April and May bring the heaviest rain, and some hotels close or reduce services. Water and wind conditions vary, so kitesurfers should check the season for their sport.",
    gettingThere:
      "Fly from Nairobi to Ukunda airstrip, or to Mombasa and transfer by road. Driving from Mombasa can include the Likoni ferry or the Dongo Kundu bypass, and we plan the best route for your timing. A beach stay can also follow a road journey through Tsavo.",
    combineWith: [
      { label: "Tsavo", href: "/destinations/tsavo" },
      { label: "Amboseli", href: "/destinations/amboseli" },
      { label: "Maasai Mara", href: "/destinations/maasai-mara" },
      { label: "Watamu", href: "/destinations/watamu" },
    ],
    faqs: [
      { q: "When is the best time to visit Diani?", a: "December to March and July to October are the most popular periods. April to May is the wettest and quietest part of the year." },
      { q: "Can you combine a safari with Diani Beach?", a: "Yes, it is one of the most common Kenya itineraries. A typical route is four to five nights on safari followed by four to five nights at the coast." },
      { q: "Is Diani better than Watamu?", a: "Diani is longer, more developed and good for water sports, while Watamu is quieter and known for marine conservation and snorkelling. Our coast comparison guide explains the differences." },
      { q: "How do you get from Nairobi to Diani?", a: "Most visitors fly from Nairobi to Ukunda or Mombasa, which takes about an hour. A road journey takes much longer but can include Tsavo on the way." },
    ],
  },

  watamu: {
    slug: "watamu",
    name: "Watamu",
    tagline: "Marine park, turtles and Swahili history",
    facts: [
      ["Known for", "Watamu Marine National Park, turtle conservation, Gedi Ruins"],
      ["From Malindi", "About 25 minutes by road; Malindi airport is the closest"],
      ["Best months", "October to March and July to September"],
      ["Suggested stay", "3–6 nights"],
    ],
    why: [
      "Watamu is a small coastal town on Kenya's north coast, known for sheltered bays, coral gardens and a relaxed pace. Watamu Marine National Park and Reserve protects reefs where you can snorkel, dive and spot colourful fish, and the area is a well-known site for sea turtle conservation.",
      "Inland and nearby, the ruins at Gedi are the remains of a Swahili town dating from around the 13th century, set in coastal forest. Arabuko-Sokoke Forest, one of the largest remaining patches of coastal forest in East Africa, is a good place for birdwatching and for rare species such as the golden-rumped elephant shrew, while Mida Creek offers boardwalks and mangrove boat trips.",
      "Watamu suits couples, families and anyone who wants a quieter alternative to larger beach resorts, with boutique hotels, villas and small lodges.",
    ],
    doList: [
      "Snorkelling or diving in Watamu Marine National Park",
      "Visit a local sea turtle conservation project",
      "Explore the Gedi Ruins and Arabuko-Sokoke Forest",
      "Mangrove and birdwatching trips at Mida Creek",
      "Deep-sea fishing or dhow trips in season",
    ],
    bestTime:
      "October to March is hot and generally calm, and July to September is cooler and breezier. April to June is the main rainy season and sea conditions can be rough, so some businesses close. Marine visibility changes with weather and tides.",
    gettingThere:
      "Fly from Nairobi to Malindi and transfer by road, which takes about 25 minutes, or fly to Mombasa and drive roughly two hours. Watamu works as a quieter alternative or addition to Diani.",
    combineWith: [
      { label: "Malindi", href: "/destinations/malindi" },
      { label: "Diani Coast", href: "/destinations/diani" },
      { label: "Tsavo", href: "/destinations/tsavo" },
      { label: "Nairobi", href: "/destinations/nairobi" },
    ],
    faqs: [
      { q: "What is Watamu known for?", a: "It is known for its marine park, turtle conservation, coral reefs and quiet beaches, as well as the nearby Gedi Ruins and Arabuko-Sokoke Forest." },
      { q: "Is Watamu a good place for snorkelling?", a: "Yes, the marine park has shallow reefs that suit snorkelers, and boat trips take you to the best spots depending on tides." },
      { q: "How is Watamu different from Diani?", a: "Watamu is smaller, quieter and focused on marine life and nature, while Diani has a longer beach and more water sports and resorts." },
    ],
  },

  malindi: {
    slug: "malindi",
    name: "Malindi",
    tagline: "Historic Swahili coast town with beaches",
    facts: [
      ["Known for", "Beaches, history, marine park, Italian-influenced food"],
      ["From Nairobi", "About 1.5 hours by air; Malindi has its own airport"],
      ["Best months", "October to March and July to September"],
      ["Suggested stay", "3–5 nights"],
    ],
    why: [
      "Malindi is one of the oldest towns on the Kenyan coast, with a history of trade across the Indian Ocean. The Vasco da Gama Pillar, a stone cross dating from 1499, is a landmark on the seafront, and the old town has Swahili architecture and local markets.",
      "The town has a long tradition of Italian visitors, so many restaurants serve pizza, pasta and gelato alongside fresh seafood. Beaches and the marine park offer snorkelling, and Marafa Depression, known locally as Hell's Kitchen, is a striking sandstone gorge a short drive inland.",
      "Malindi is a good choice for travellers who want coastal history and food as well as beach time, and it pairs easily with Watamu to the south.",
    ],
    doList: [
      "Walk the old town and see the Vasco da Gama Pillar",
      "Snorkel at Malindi Marine National Park",
      "Day trip to Marafa Depression (Hell's Kitchen)",
      "Visit the Gedi Ruins near Watamu",
      "Enjoy seafood and Italian-influenced dining",
    ],
    bestTime:
      "October to March is hot and dry, and July to September is cooler with a sea breeze. Rain falls mainly from April to June. Seaweed can reach some beaches in certain months, so we recommend choosing your beach stay with that in mind.",
    gettingThere:
      "Malindi has an airport with scheduled flights from Nairobi, and the journey is about one and a half hours. Watamu is around 25 minutes south by road.",
    combineWith: [
      { label: "Watamu", href: "/destinations/watamu" },
      { label: "Diani Coast", href: "/destinations/diani" },
      { label: "Tsavo", href: "/destinations/tsavo" },
      { label: "Nairobi", href: "/destinations/nairobi" },
    ],
    faqs: [
      { q: "What is Malindi known for?", a: "It is known for its beaches, historic old town, the Vasco da Gama Pillar, nearby marine park and Italian-influenced food." },
      { q: "Is Malindi or Watamu better?", a: "Malindi has more history, restaurants and nightlife, while Watamu is smaller and quieter with better snorkelling. Many travellers combine the two." },
      { q: "How do you get to Malindi?", a: "Most travellers fly from Nairobi to Malindi, which takes about 90 minutes, or fly to Mombasa and drive." },
    ],
  },
};