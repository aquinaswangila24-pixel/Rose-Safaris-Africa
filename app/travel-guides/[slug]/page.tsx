import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "@/components/site-nav";
import Faq from "@/components/faq";
import { guides, guideBySlug } from "@/lib/guides";

const siteUrl = "https://rosesafarisafrica.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guideBySlug[slug];
  if (!g) return {};
  const url = `/travel-guides/${g.slug}`;
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: g.metaTitle, description: g.description, publishedTime: g.published, modifiedTime: g.modified },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guideBySlug[slug];
  if (!g) notFound();
  const url = `${siteUrl}/travel-guides/${g.slug}`;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    datePublished: g.published,
    dateModified: g.modified,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Rose Safaris Africa", url: siteUrl },
    publisher: { "@type": "Organization", name: "Rose Safaris Africa", url: siteUrl },
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Travel Guides", item: `${siteUrl}/travel-guides` },
      { "@type": "ListItem", position: 3, name: g.title, item: url },
    ],
  };
  const more = guides.filter((x) => x.slug !== g.slug && !g.related.some((r) => r.href.endsWith(x.slug))).slice(0, 3);
  return (
    <main>
      <SiteNav variant="full" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <article className="legal-page">
        <p className="eyebrow dark">KENYA TRAVEL GUIDE</p>
        <h1>{g.title}</h1>
        <p className="legal-lead">{g.lead}</p>
        {g.sections.map((s) => (
          <section key={s.h2}>
            <h2>{s.h2}</h2>
            {s.p?.map((t) => <p key={t.slice(0, 50)}>{t}</p>)}
            {s.ul ? <ul>{s.ul.map((i) => <li key={i}>{i}</li>)}</ul> : null}
            {s.table ? (
              <div className="table-scroll">
                <table>
                  <thead><tr>{s.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            ) : null}
            {s.after?.map((t) => <p key={t.slice(0, 50)}>{t}</p>)}
          </section>
        ))}
        <Faq items={g.faqs} />
        <h2>Keep planning</h2>
        <p>
          {g.related.map((r, i) => (
            <span key={r.href}>{i ? " · " : ""}<Link className="text-link dark-link" href={r.href}>{r.label} →</Link></span>
          ))}
        </p>
        <p>
          {more.map((r, i) => (
            <span key={r.slug}>{i ? " · " : ""}<Link className="text-link dark-link" href={`/travel-guides/${r.slug}`}>{r.title} →</Link></span>
          ))}
        </p>
        <p className="legal-note">Last updated {new Date(g.modified).toLocaleDateString("en-GB", { year: "numeric", month: "long", day: "numeric" })}. Seasons, fees and entry rules can change, so we confirm current details for your dates when we plan your journey.</p>
        <Link className="button button-dark" href="/journey">Plan your Kenya journey →</Link>
      </article>
    </main>
  );
}