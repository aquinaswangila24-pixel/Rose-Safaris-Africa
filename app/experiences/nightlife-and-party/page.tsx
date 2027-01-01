import type { Metadata } from "next";
import PageGuide from "@/components/page-guide";
import Link from "next/link";
import SiteNav from "@/components/site-nav";

const siteUrl = "https://rosesafarisafrica.com";

export const metadata: Metadata = {
  title: "Private Nightlife Packages in Kenya | Nairobi & Coast",
  description: "Plan Nairobi and Kenyan coast nightlife with arranged Uber transfers, food and drinks, private car and driver options, and tailored personal security on request.",
  alternates: { canonical: "/experiences/nightlife-and-party" },
  openGraph: {
    title: "Kenya Nightlife & Private Party Experiences | Rose Safaris Africa",
    description: "Nairobi nights, coastal evenings and private nightlife coordination with transport, dining and optional security arrangements.",
    url: siteUrl + "/experiences/nightlife-and-party",
    type: "website",
  },
};

export default function NightlifeParty() {
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Experiences", item: siteUrl + "/experiences" },
    { "@type": "ListItem", position: 3, name: "Nightlife & Party", item: siteUrl + "/experiences/nightlife-and-party" },
  ] };

  return <main>
    <SiteNav variant="full" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    <section className="page-hero">
      <p className="eyebrow dark">PRIVATE NIGHTLIFE · NAIROBI & THE COAST</p>
      <h1>Kenya after dark.<br /><em>Arranged around you.</em></h1>
      <p>From a dinner reservation and a lively Nairobi club to a coastal evening with music by the Indian Ocean, Rose Safaris Africa coordinates the details around your group: getting there, getting home, dining, drinks and the atmosphere you want.</p>
      <div className="actions">
        <Link className="button button-dark" href="/journey">Plan your night out →</Link>
        <Link className="button button-outline-dark" href="#nightlife-packages">Explore packages</Link>
      </div>
    </section>

    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">THE EXPERIENCE</p><h2>A night that feels<br /><em>like your kind of Kenya.</em></h2></div><p className="lead">A good night out is more than choosing a venue. It is the whole experience: the right setting, a plan that suits your group, reliable transport between stops and a clear arrangement for the return journey.</p></div>
      <div className="feature-grid">
        <div><span>NAIROBI</span><h3>City energy</h3><p>Build an evening around restaurants, rooftop settings, lounges, live music and clubs. Westlands and Kilimani are among the areas visitors often explore, while other neighbourhoods offer quieter dining and private celebrations. We discuss the atmosphere you prefer before suggesting a route.</p></div>
        <div><span>DIANI & MOMBASA</span><h3>Coastal evenings</h3><p>Bring the same planning to the coast, where dinner, beach bars, music and a relaxed Indian Ocean setting can shape the night. Diani and Mombasa have different rhythms, so we match the plan to where you are staying and how far you want to travel.</p></div>
        <div><span>WATAMU & MALINDI</span><h3>North-coast nights</h3><p>For guests staying further north, we can discuss dining, social venues and private transport around Watamu and Malindi. Venue choice and opening schedules vary, so the final plan is confirmed for your travel dates rather than relying on a static list.</p></div>
      </div>
    </section>

    <section className="section" id="nightlife-packages">
      <div className="section-head"><div><p className="eyebrow dark">PUBLISHED STARTING POINTS</p><h2>Choose your level<br /><em>of private coordination.</em></h2></div><p className="lead">The following are starting package rates. The final arrangement is confirmed with you in writing, including the group size, date, transport plan, food and drinks arrangement, venue choices and any special requests.</p></div>
      <div className="feature-grid">
        <article>
          <span>ESSENTIAL NIGHT OUT</span>
          <h3>Uber, food & drinks</h3>
          <p className="lead"><strong>From US$200 per day</strong></p>
          <p>A coordinated night out with Uber transport to the selected club and a return Uber journey, together with food and drinks as agreed for the package. This option is suited to guests who want the key arrangements organised without booking a dedicated private vehicle and personal driver.</p>
          <p>We confirm the pickup point, venue or route, return arrangements and the food and drinks scope before the booking is finalised. Ride availability, traffic, surge pricing and venue operating hours can change, so the exact plan is checked for your date.</p>
        </article>
        <article>
          <span>PRIVATE NIGHTLIFE</span>
          <h3>Private car & personal driver</h3>
          <p className="lead"><strong>From US$500 per day</strong></p>
          <p>For guests who prefer a more personal arrangement, this option starts with a private car and personal driver, alongside food and drinks as agreed. Your transport remains arranged around your evening rather than depending on separate ride requests between each stop.</p>
          <p>We discuss the route, collection and return times, venue sequence and any additional stops in advance. Vehicle type, service hours, group capacity and the agreed food and drinks allowance are set out in the written confirmation.</p>
        </article>
        <article>
          <span>TAILORED & VIP</span>
          <h3>Made-to-measure evenings</h3>
          <p>For celebrations, corporate hosting, groups or guests with specific privacy and support requirements, we can build a more customised arrangement. This may include multiple venues, private dining, a dedicated itinerary, additional transport coordination and optional personal security arrangements.</p>
          <p>Personal bodyguards or other security support are not automatically included in the published starting packages. They are discussed separately, assessed against the request and quoted according to provider availability and the agreed scope of service.</p>
        </article>
      </div>
      <p className="fine">Package prices are starting rates, not a promise that every venue, drink, meal, ride or special request is unlimited. The final inclusions, limits, duration and any additional charges are confirmed before you commit.</p>
      <Link className="button button-dark" href="/journey">Request a tailored nightlife quote →</Link>
    </section>

    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">HOW WE CAN SHAPE THE NIGHT</p><h2>From first reservation<br /><em>to the ride home.</em></h2></div></div>
      <div className="feature-grid">
        <div><span>01 · BEFORE YOU GO</span><h3>Plan the atmosphere</h3><p>Tell us whether you prefer a relaxed dinner, a live-music evening, a rooftop setting, a high-energy club, a birthday celebration or a sequence of different venues. We use those preferences to shape the evening rather than sending every group to the same places.</p></div>
        <div><span>02 · WHILE YOU ARE OUT</span><h3>Coordinate the details</h3><p>We can help coordinate reservations and the agreed transport plan, including collection points and the order of stops. If you are travelling as a group, we confirm the practical details that keep everyone on the same plan.</p></div>
        <div><span>03 · AT THE END</span><h3>Know how you are getting back</h3><p>The return journey is part of the plan, not an afterthought. We agree the collection or ride arrangement in advance and share the relevant contact and pickup details. Any changes during the evening should be communicated to the designated coordinator.</p></div>
      </div>
    </section>

    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">MORE THAN CLUBS</p><h2>Make the night part<br /><em>of a wider trip.</em></h2></div></div>
      <div className="lead">
        <p>A nightlife itinerary can stand on its own, or become one chapter in a longer Kenyan holiday. Spend the afternoon exploring Nairobi's food, art and cultural spaces before heading out in the evening. Add a wildlife experience or a day trip where timing allows. On the coast, balance beach time and marine experiences with dinner and music after sunset.</p>
        <p>Travellers combining Nairobi and the coast should allow for the transfer or flight between them rather than planning a same-evening connection. If your visit also includes a safari, we can help sequence the nights out around early game-drive starts and long road transfers.</p>
        <p>Explore <Link className="dark-link" href="/destinations/nairobi">Nairobi</Link>, <Link className="dark-link" href="/destinations/diani">Diani</Link>, <Link className="dark-link" href="/destinations/watamu">Watamu</Link> and <Link className="dark-link" href="/destinations/malindi">Malindi</Link>, or combine the experience with a <Link className="dark-link" href="/experiences/safari-and-beach">safari and beach journey</Link>.</p>
      </div>
    </section>

    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">PERSONAL SECURITY & PEACE OF MIND</p><h2>Additional support,<br /><em>when it is appropriate.</em></h2></div></div>
      <div className="lead">
        <p>Some guests ask for an additional level of personal support, particularly for private events, high-profile visits or complex group arrangements. On request, we can discuss coordinating specialist personal security or bodyguard services through appropriate providers. These arrangements require advance notice and a separate discussion of the locations, schedule, group needs and service scope.</p>
        <p>Security personnel are not included by default in either published nightlife package, and availability cannot be assumed until confirmed. We will identify what is and is not covered in the written proposal. We do not present security as a substitute for sensible precautions, venue rules or local guidance.</p>
      </div>
    </section>

    <section className="section">
      <div className="section-head"><div><p className="eyebrow dark">RESPONSIBLE NIGHTLIFE</p><h2>Enjoy the evening.<br /><em>Keep the plan sensible.</em></h2></div></div>
      <div className="feature-grid">
        <div><h3>Transport and meeting points</h3><p>Use the transport arrangement agreed for your booking, keep the driver's or coordinator's contact details accessible and confirm any change of venue or return location before separating from your group.</p></div>
        <div><h3>Personal belongings</h3><p>Carry only what you need for the evening, keep valuables secure and avoid displaying large amounts of cash or important travel documents. Keep your phone charged so you can access the agreed pickup details.</p></div>
        <div><h3>Food, drinks and venue rules</h3><p>Drink responsibly, keep your drink in sight and follow venue staff instructions. Alcohol is only for guests of legal drinking age, and entry to individual venues is subject to their own identification and admission requirements.</p></div>
      </div>
    </section>

    <section className="dark-section section">
      <p className="eyebrow">YOUR NIGHT, YOUR TERMS</p>
      <h2>Tell us the atmosphere.<br /><em>We will plan the details.</em></h2>
      <div className="lead"><p>Share your dates, city or coast location, group size, preferred style and whether you want the essential Uber package, a private car and driver or a tailored arrangement. We will come back with a clear proposal showing the transport, food and drinks scope and any optional services.</p><Link className="button button-light" href="/journey">Plan your nightlife experience →</Link></div>
    </section>
    <PageGuide id="experiences/nightlife-and-party" />
  </main>;
}
