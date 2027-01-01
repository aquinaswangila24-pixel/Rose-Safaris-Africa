import Link from "next/link";
import Faq from "@/components/faq";
import { destinationContent } from "@/lib/destination-content";

const siteUrl = (process.env.BETTER_AUTH_URL || process.env.URL || "https://rosesafarisafrica.com").replace(/\/$/, "");

export default function DestinationGuide({ slug }: { slug: string }) {
  const d = destinationContent[slug];
  if (!d) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: d.name,
    description: d.why[0],
    url: `${siteUrl}/destinations/${d.slug}`,
    touristType: "Safari and nature travellers",
  };
  return (
    <section className="section seo-block" aria-labelledby={`guide-${d.slug}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <p className="eyebrow dark">{d.name.toUpperCase()} TRAVEL GUIDE</p>
      <h2 id={`guide-${d.slug}`}>{d.name} at a glance: {d.tagline}</h2>
      <dl className="facts">
        {d.facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <h2>Why visit {d.name}</h2>
      {d.why.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      <h2>What to do in {d.name}</h2>
      <ul>{d.doList.map((i) => <li key={i}>{i}</li>)}</ul>
      <h2>Best time to visit {d.name}</h2>
      <p>{d.bestTime}</p>
      <h2>How to get to {d.name}</h2>
      <p>{d.gettingThere}</p>
      <Faq items={d.faqs} heading={`${d.name} travel questions`} />
      <div className="related-links">
        <span className="eyebrow dark">COMBINE WITH</span>
        {d.combineWith.map((c) => <Link key={c.href} className="text-link dark-link" href={c.href}>{c.label} →</Link>)}
        <Link className="text-link dark-link" href="/travel-guides/best-time-to-visit-kenya">Best time to visit Kenya →</Link>
        <Link className="text-link dark-link" href="/travel-guides/kenya-safari-itineraries">Sample itineraries →</Link>
      </div>
    </section>
  );
}