import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/site-nav";

const siteUrl = "https://rosesafarisafrica.com";

export const metadata: Metadata = {
  title: "7-Day Kenya Safari | Maasai Mara, Nakuru, Naivasha & Amboseli",
  description: "Explore a private seven-day, six-night Kenya safari from the Maasai Mara to Lake Nakuru, Lake Naivasha and Amboseli, with private transport and a professional driver-guide.",
  alternates: { canonical: "/experiences/7-day-kenya-safari" },
  openGraph: {
    title: "7-Day Kenya Safari | Rose Safaris Africa",
    description: "A private seven-day route through the Maasai Mara, Lake Nakuru, Lake Naivasha and Amboseli.",
    url: siteUrl + "/experiences/7-day-kenya-safari",
    type: "website",
  },
};

const days = [
  { day: "DAY 01", place: "Maasai Mara", title: "Journey into the Mara", copy: "Travel into the Maasai Mara, settle into your selected stay and head out for your first wildlife encounter. The open plains and changing light make this an exciting introduction to Kenya’s best-known safari landscape." },
  { day: "DAY 02", place: "Maasai Mara", title: "A full day on the plains", copy: "Spend a full day exploring the reserve with your driver-guide. Follow the wildlife activity, pause to observe animal behaviour and take time to experience the scale of this remarkable ecosystem. The exact game-drive plan is shaped by conditions and park regulations." },
  { day: "DAY 03", place: "Lake Nakuru", title: "Rhinos and the Rift Valley", copy: "Leave the Mara and travel towards Lake Nakuru, passing through the changing landscapes of the Rift Valley. The park is known for black and white rhinos, Rothschild’s giraffes and rich birdlife. The road transfer is a substantial travel leg, so the final timing is confirmed when the itinerary is prepared." },
  { day: "DAY 04", place: "Lake Naivasha", title: "A different side of the Rift Valley", copy: "Continue to Lake Naivasha for a change of pace beside fresh water and green escarpments. Depending on your interests and conditions, the day can include a boat ride, a visit to Hell’s Gate or time to enjoy the lakeside setting. Activities are selected and priced in the confirmed itinerary." },
  { day: "DAY 05", place: "Amboseli", title: "South to elephant country", copy: "Travel south towards Amboseli, a landscape of open plains, swamps and wide views towards Mount Kilimanjaro when the weather is clear. Arrive and settle into your selected accommodation. This is another long road-transfer day, with timing planned around the route and your preferred stops." },
  { day: "DAY 06", place: "Amboseli", title: "A full day in Amboseli", copy: "Explore Amboseli on a full day of game viewing. The park is celebrated for its elephant herds and striking mountain backdrop. Your guide adapts the route to wildlife activity, light and park conditions." },
  { day: "DAY 07", place: "Amboseli → Nairobi", title: "One last game drive, then Nairobi", copy: "Enjoy one final game drive before beginning the return journey to Nairobi. The departure time and arrival estimate are agreed in advance, taking road conditions and any onward flight arrangements into account." },
];

export default function SevenDayKenyaSafari() {
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Experiences", item: siteUrl + "/experiences" },
    { "@type": "ListItem", position: 3, name: "7-Day Kenya Safari", item: siteUrl + "/experiences/7-day-kenya-safari" },
  ] };
  return <main>
    <SiteNav variant="full" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <section className="page-hero">
      <p className="eyebrow dark">PRIVATE · 7 DAYS / 6 NIGHTS</p>
      <h1>Four landscapes.<br /><em>One Kenyan journey.</em></h1>
      <p>From the wildlife-rich plains of the Maasai Mara to the rhino country of Lake Nakuru, the waterside calm of Lake Naivasha and the elephant country of Amboseli, this seven-day route brings together four distinct experiences of Kenya.</p>
      <p><strong>Starting from US$3,000</strong></p>
      <Link className="button button-dark" href="/journey">Plan this private safari →</Link>
    </section>
    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">THE ROUTE</p><h2>Seven days,<br /><em>day by day.</em></h2></div><p className="lead">Private transport and a professional driver-guide connect each chapter. Curated stays are selected around your dates, preferred comfort level and availability.</p></div>
      <div className="feature-grid">
        {days.map((item) => <article key={item.day}>
          <span>{item.day} · {item.place.toUpperCase()}</span>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
        </article>)}
      </div>
    </section>
    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">WHAT DEFINES THE JOURNEY</p><h2>Private, considered<br /><em>and locally coordinated.</em></h2></div></div>
      <div className="feature-grid">
        <div><span>01 · TRANSPORT</span><h3>Your own private journey</h3><p>Travel by private vehicle with a professional driver-guide. The road route allows you to experience the changing scenery between regions, with transfer times and stops agreed during itinerary planning.</p></div>
        <div><span>02 · STAYS</span><h3>Curated accommodation</h3><p>We propose stays to match your preferred level of comfort, location and budget. Specific properties, meal plans and room arrangements are confirmed in your written quotation rather than assumed from the starting price.</p></div>
        <div><span>03 · EXPERIENCES</span><h3>Authentic Kenyan experiences</h3><p>Wildlife viewing, Rift Valley scenery and time beside Lake Naivasha shape the route. Optional activities can be discussed and itemised so you can decide what belongs in your trip.</p></div>
      </div>
    </section>
    <section className="dark-section section">
      <p className="eyebrow">A NOTE ON ROUTING</p><h2>Built around the real<br /><em>distances between places.</em></h2>
      <div className="lead"><p>This is an ambitious road itinerary. The Mara–Nakuru and Naivasha–Amboseli legs involve significant time on the road. We confirm realistic departure times, accommodation locations and the sequence before taking a booking. If you prefer to reduce road travel, ask about the bush-flight option, starting from US$5,500, with flight sectors and routing confirmed separately.</p><Link className="button button-light" href="/journey">Request your detailed itinerary →</Link></div>
    </section>
    <section className="section">
      <div className="lead"><h2>Before you confirm</h2><p>The published amount is a starting price, not a final quotation. The written itinerary will identify the selected accommodation, meals, park and conservancy fees, activities, transfers and any exclusions. Availability and final cost depend on travel dates, party size and the choices made during planning.</p><p>Looking for a different pace? Explore our <Link className="dark-link" href="/experiences/private-kenya-safaris">private safari approach</Link> or <Link className="dark-link" href="/experiences/safari-and-beach">combine safari with the coast</Link>.</p></div>
    </section>
  </main>;
}
