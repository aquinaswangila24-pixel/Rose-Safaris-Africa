import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Booking Conditions",
  description: "How a Rose Safaris Africa quote becomes a confirmed Kenya journey, including what to check before you accept and how later changes are handled.",
  alternates: { canonical: "/booking-conditions" },
};

export default function Page(){return <main><SiteNav variant="back" /><section className="legal-page"><p className="eyebrow dark">CUSTOMER INFORMATION</p><h1>Booking conditions</h1><p className="legal-lead">The practical framework for moving from a tailored proposal to a confirmed journey.</p><h2>Quotes</h2><p>Quotes are subject to availability until accepted and confirmed. Accommodation, transport, activities and other supplier services depend on availability at the time of confirmation.</p><h2>Before confirmation</h2><p>Customers should review the itinerary, traveller details, inclusions, exclusions, price, payment schedule and applicable cancellation terms before accepting a quote.</p><h2>Changes</h2><p>Changes requested after confirmation may affect availability, itinerary and price. Any material additional supplier costs will be communicated before the change is confirmed.</p><h2>Booking record</h2><p>The customer portal and written booking confirmation are the primary records for the confirmed journey, including the agreed price and payment status.</p><p className="legal-note">This customer-facing framework should be reviewed by the business's legal adviser against its final supplier agreements and applicable Kenyan law before live commercial use.</p></section></main>}