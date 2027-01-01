import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Supplier Terms",
  description: "The service, commercial and customer care standards Rose Safaris Africa expects from its travel partners and suppliers.",
  alternates: { canonical: "/supplier-terms" },
};

export default function Page(){return <main><SiteNav variant="back" /><section className="legal-page"><p className="eyebrow dark">PARTNER INFORMATION</p><h1>Supplier terms</h1><p className="legal-lead">A commercial framework for partners supporting Rose Safaris Africa journeys.</p><h2>Service standards</h2><p>Suppliers are expected to provide the agreed service safely, professionally and on time, and to communicate material changes or incidents promptly.</p><h2>Commercial terms</h2><p>Written supplier arrangements should cover pricing, availability, payment, cancellation, insurance and responsibilities for each service.</p><h2>Customer care</h2><p>Partners supporting a Rose journey should protect customer information and maintain the service standard represented in the confirmed itinerary.</p><p className="legal-note">Final supplier agreements should be reviewed against the actual supplier network, insurance requirements and applicable Kenyan law before onboarding partners.</p></section></main>}