import Link from "next/link";

const exploreLinks=[
  ["/kenya-safaris","Kenya Safaris"],
  ["/destinations","Destinations"],
  ["/experiences","Experiences"],
  ["/experiences/nightlife-and-party","Nightlife & Party"],
  ["/travel-guides","Travel Guides"],
  ["/faq","Frequently Asked Questions"],
  ["/about","About Rose Safaris"],
  ["/contact","Contact Us"],
] as const;
const policyLinks=[
  ["/terms","Terms & Conditions"],["/cancellation-policy","Cancellation & Refund"],["/payment-policy","Booking & Payment"],["/pricing-policy","Pricing & Quote Validity"],["/travel-information","Travel Information"],["/complaints","Complaints & Resolution"],["/privacy","Privacy & Data Protection"],["/cookies","Cookie Policy"],
] as const;

export default function SiteFooter(){return <footer className="site-footer">
  <div><div className="brand">ROSE <span>SAFARIS AFRICA</span></div><p>Private journeys across Kenya and beyond.</p><address>Neema Business Plaza, Kamiti Road, Nairobi, Kenya</address><p><a href="mailto:Bookings@rosesafarisafrica.com">Bookings@rosesafarisafrica.com</a></p><p>© {new Date().getFullYear()} Rose Safaris Africa</p></div>
  <div className="footer-policies"><span>Explore Rose Safaris</span><div>{exploreLinks.map(([href,label])=><Link href={href} key={href}>{label}</Link>)}</div></div>
  <div className="footer-policies"><span>Customer policies</span><div>{policyLinks.map(([href,label])=><Link href={href} key={href}>{label}</Link>)}</div></div>
</footer>}