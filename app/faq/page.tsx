import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/site-nav";
import { faqSchema } from "@/components/faq";
import { siteFaqGroups } from "@/lib/page-content";

const siteUrl = "https://rosesafarisafrica.com";

export const metadata: Metadata = {
  title: "Kenya Safari FAQ | Costs, Best Time, Visas, Packing & More",
  description: "Answers to the questions travellers ask most about a Kenya safari: cost, best time to go, eTA and health, packing, luggage limits, families and the Big Five.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const all = siteFaqGroups.flatMap((g) => g.items);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "FAQ", item: `${siteUrl}/faq` },
    ],
  };
  return (
    <main>
      <SiteNav variant="full" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(all)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="page-hero">
        <p className="eyebrow dark">KENYA SAFARI FAQ</p>
        <h1>Your Kenya safari<br /><em>questions, answered.</em></h1>
        <p>Practical answers on planning, timing, costs, entry requirements and life on safari.</p>
      </section>
      <section className="section seo-block">
        {siteFaqGroups.map((g) => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            <div className="faq">
              {g.items.map((i) => (
                <details key={i.q}>
                  <summary>{i.q}</summary>
                  <p>{i.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <div className="related-links">
          <Link className="text-link dark-link" href="/travel-guides">Read our Kenya travel guides →</Link>
          <Link className="text-link dark-link" href="/kenya-safaris">Private Kenya safaris →</Link>
          <Link className="text-link dark-link" href="/journey">Plan your journey →</Link>
        </div>
      </section>
    </main>
  );
}