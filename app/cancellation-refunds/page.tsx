import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Requesting a Cancellation or Refund",
  description: "How to ask Rose Safaris Africa for a cancellation, how trip-specific supplier charges apply and when refunds are paid.",
  alternates: { canonical: "/cancellation-refunds" },
};

export default function Page(){return <main><SiteNav variant="back" /><section className="legal-page"><p className="eyebrow dark">CUSTOMER INFORMATION</p><h1>Cancellation & refunds</h1><p className="legal-lead">Cancellation terms are tied to the specific journey and the suppliers involved.</p><h2>Trip-specific terms</h2><p>The cancellation terms applicable to a journey should be stated in its quote or booking confirmation. Supplier cancellation charges and non-refundable components may vary by service and timing.</p><h2>Requesting a cancellation</h2><p>Customers should contact Rose Safaris Africa as soon as possible. The team will confirm the applicable supplier charges and any amount eligible for refund.</p><h2>Refund timing</h2><p>Where a refund is approved, Rose Safaris Africa will communicate the amount and method. Payment-provider processing times can affect when funds are received.</p><p className="legal-note">The final cancellation schedule should be reviewed against supplier contracts and applicable Kenyan consumer requirements before live commercial use.</p></section></main>}