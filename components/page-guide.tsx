import Link from "next/link";
import Faq from "@/components/faq";
import { pageContent } from "@/lib/page-content";

export default function PageGuide({ id }: { id: string }) {
  const c = pageContent[id];
  if (!c) return null;
  return (
    <section className="section seo-block" aria-labelledby={`pg-${id.replace(/\W/g, "-")}`}>
      <p className="eyebrow dark">{c.eyebrow}</p>
      <h2 id={`pg-${id.replace(/\W/g, "-")}`}>{c.heading}</h2>
      {c.sections.map((s) => (
        <div key={s.h2}>
          <h3 className="seo-h3">{s.h2}</h3>
          {s.p?.map((t) => <p key={t.slice(0, 50)}>{t}</p>)}
          {s.ul ? <ul>{s.ul.map((i) => <li key={i}>{i}</li>)}</ul> : null}
          {s.table ? (
            <div className="table-scroll">
              <table className="seo-table">
                <thead><tr>{s.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
                <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c2, i) => <td key={i}>{c2}</td>)}</tr>)}</tbody>
              </table>
            </div>
          ) : null}
          {s.after?.map((t) => <p key={t.slice(0, 50)}>{t}</p>)}
        </div>
      ))}
      <Faq items={c.faqs} />
      <div className="related-links">
        {c.links.map((l) => <Link key={l.href} className="text-link dark-link" href={l.href}>{l.label} →</Link>)}
      </div>
    </section>
  );
}