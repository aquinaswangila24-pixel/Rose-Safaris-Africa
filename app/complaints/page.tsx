import type { Metadata } from "next";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Complaints & Resolution",
  description: "How to raise a concern during or after your Rose Safaris Africa journey, and when to expect a response.",
  alternates: { canonical: "/complaints" },
};


export default function Page() {
 return <main><SiteNav variant="back" /><section className="legal-page"><p className="eyebrow dark">CUSTOMER CARE</p><h1>Complaints & Resolution</h1><p className="legal-lead">We aim to resolve service concerns promptly, fairly and with a clear record of what happened.</p>
 <h2>1. During your journey</h2><p>Please tell the Rose Safaris Africa team or the relevant service provider as soon as a problem occurs. Early notice gives us the best opportunity to correct an issue while the journey is still operating.</p>
 <h2>2. Formal complaints</h2><p>Send a written complaint to <a href="mailto:bookings@rosesafarisafrica.com">bookings@rosesafarisafrica.com</a>, including your booking reference, the service concerned, relevant dates and the outcome you are seeking.</p>
 <h2>3. Response targets</h2><p>We aim to acknowledge a complaint within 5 business days. We target a substantive response within 15 business days where the matter can be resolved directly. Matters requiring investigation by a supplier or other third party may take longer; we will keep the customer informed.</p>
 <h2>4. Resolution</h2><p>Depending on the circumstances, resolution may include corrective action, supplier escalation, a reasonable alternative arrangement, a credit or refund where applicable, or an explanation of why a requested remedy is not available.</p>
 <h2>5. Escalation</h2><p>If a complaint cannot be resolved directly, the customer retains any rights available under applicable Kenyan law and may pursue an appropriate external complaint or dispute-resolution route.</p>
 </section></main>;
}
