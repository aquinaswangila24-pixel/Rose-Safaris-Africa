import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/site-nav";

const siteUrl = "https://rosesafarisafrica.com";
export const metadata: Metadata = {
  title: "Kenya Safari Travel Guides | Rose Safaris Africa",
  description: "Practical Kenya safari travel guides covering timing, planning, destinations and how to shape a private journey.",
  alternates: { canonical: "/travel-guides" },
};

const guides = [
  ["Best time to visit Kenya for safari","Understand the seasons and choose timing around the experience you want.","/travel-guides/best-time-to-visit-kenya"],
  ["How much does a Kenya safari cost?","Understand the main factors behind safari pricing and how to compare a journey properly.","/travel-guides/kenya-safari-cost"],
  ["How many days do you need for a Kenya safari?","Work out a realistic length for your route, wildlife time, coast and time to slow down.","/travel-guides/how-many-days-kenya-safari"],
  ["Kenya safari packing list","A practical guide to clothing, luggage, outdoor essentials and what to bring.","/travel-guides/kenya-safari-packing-list"],
  ["Planning your first Kenya safari","Start with the experience you want and turn it into a realistic private journey.","/travel-guides/first-time-kenya-safari"],
  ["The Great Migration in Kenya","Understand migration timing, what river crossings involve and how to plan around a natural event.","/travel-guides/great-migration-kenya"],
  ["Where to see the Big Five in Kenya","Explore the habitats and regions associated with Kenya’s iconic large mammals.","/travel-guides/big-five-kenya"],
  ["Kenya or Tanzania for safari?","Compare the two destinations by landscapes, travel style, seasons and logistics.","/travel-guides/kenya-vs-tanzania-safari"],
  ["Kenya entry requirements","A starting point for checking travel documents and entry authorisation before departure.","/travel-guides/kenya-entry-requirements"],
  ["Kenya safari itineraries","Explore route ideas and how to balance travel time, wildlife areas and the coast.","/travel-guides/kenya-safari-itineraries"],
  ["Kenya beach guide: Diani, Watamu and Malindi","Compare Kenya’s coastal destinations and consider how to pair the beach with a safari.","/travel-guides/kenya-beach-guide-diani-watamu-malindi"],
];

export default function TravelGuidesPage() {
  const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[
    {"@type":"ListItem",position:1,name:"Home",item:siteUrl+"/"},
    {"@type":"ListItem",position:2,name:"Travel Guides",item:siteUrl+"/travel-guides"}
  ]};
  return <main><SiteNav variant="full"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb)}}/>
    <section className="page-hero"><p className="eyebrow dark">KENYA TRAVEL GUIDES</p><h1>Useful answers<br/><em>before you travel.</em></h1><p>Practical guidance for planning a Kenya journey, without reducing the experience to a checklist.</p></section>
    <section className="section"><div className="feature-grid">{guides.map(([title, description, href], i) => <div key={href}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p><Link className="text-link dark-link" href={href}>Read the guide →</Link></div>)}</div></section>
    <section className="section"><div className="section-heading"><p className="eyebrow dark">KEEP EXPLORING</p><h2>Research the place.<br/><em>Then shape the experience.</em></h2></div><div className="feature-grid">
      <div><span>01</span><h3>Kenya safari destinations</h3><p>Compare the character of Maasai Mara, Amboseli, Nairobi and Diani before deciding how to build your route.</p><Link className="text-link dark-link" href="/destinations">Explore destinations →</Link></div>
      <div><span>02</span><h3>Safari travel styles</h3><p>Explore private, wildlife, honeymoon, family, safari-and-beach and nightlife journeys.</p><Link className="text-link dark-link" href="/experiences">Explore experiences →</Link></div>
      <div><span>03</span><h3>Build your own route</h3><p>Once you know your dates and priorities, send the essentials and let the journey take shape around you.</p><Link className="text-link dark-link" href="/journey">Design your journey →</Link></div>
    </div></section>
    <section className="statement"><div><p className="eyebrow">READY TO PLAN?</p><h2>Turn research<br/><em>into a journey.</em></h2><p>Bring us your dates, group and priorities and we can help turn the research into a route.</p><Link className="button button-light" href="/journey">Start your enquiry →</Link></div></section>
  </main>;
}