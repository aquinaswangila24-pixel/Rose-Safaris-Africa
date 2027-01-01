import SiteNav from "@/components/site-nav";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { maraPackages, nightlifePackages, parkPackages } from "@/lib/starting-packages";
import nightlifeImage from "@/app/destinations/nairobi/Ruby Nighclub.jpg";
import nairobiImage from "@/app/destinations/nairobi/Nairobi.jpg";
export const metadata: Metadata = { alternates: { canonical: "/" } };

const destinations = [
  { name: "Maasai Mara", type: "Wildlife · Safari · Photography", href: "/destinations/maasai-mara", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85" },
  { name: "Diani Coast", type: "Ocean · Culture · Relaxation", href: "/destinations/diani", image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=85" },
  { name: "Nairobi", type: "Food · Culture · Art", href: "/destinations/nairobi", image: nairobiImage.src }
];
export default function Home() {
  return <main>
    <SiteNav variant="full" />
    <section className="hero"><div className="hero-overlay"/><div className="hero-content"><p className="eyebrow">PRIVATE JOURNEYS · KENYA & AFRICA</p><h1>Kenya,<br/><em>on your terms.</em></h1><p className="hero-copy">Private vehicles. Personal service. Extraordinary experiences — planned around the way you want to travel.</p><div className="actions"><Link className="button button-light" href="/experiences">Explore experiences</Link><Link className="button button-outline" href="/journey">Design your journey</Link></div></div><div className="hero-caption">MAASAI MARA · KENYA</div></section>
    <section className="section safari-starting-prices">
      <div className="section-head"><div><p className="eyebrow dark">A PLACE TO BEGIN</p><h2>Safari journeys,<br/><em>with clear starting points.</em></h2></div><p className="lead">Choose a shared departure or a longer private journey. We confirm availability, accommodation and the final itinerary with you before booking.</p></div>
      <div className="feature-grid package-grid">
        {maraPackages.map((pkg)=><div key={pkg.slug}><h3>{pkg.title}</h3><p>{pkg.summary}</p><strong>From {pkg.price}</strong><p><Link className="button button-dark" style={{marginTop:18}} href={`/journey?trip=${pkg.slug}`}>Enquire about this trip →</Link></p></div>)}
        <div><span>PRIVATE · 7 DAYS / 6 NIGHTS</span><h3>Four-destination Kenya safari</h3><p>A private seven-day, six-night route through the Maasai Mara, Lake Nakuru, Lake Naivasha and Amboseli, with a professional driver-guide, private transport and curated stays.</p><strong>From US$3,000</strong><p><Link className="button button-dark" style={{marginTop:18}} href="/experiences/7-day-kenya-safari">Explore itinerary →</Link></p></div>
        <div><span>PRIVATE · 7 DAYS / 6 NIGHTS</span><h3>Kenya safari with bush flights</h3><p>A private seven-day, six-night four-region safari with bush flights, professional guiding and curated stays. The flight routing and final sequence are confirmed against availability.</p><strong>From US$5,500</strong><p><Link className="button button-dark" style={{marginTop:18}} href="/experiences/7-day-kenya-safari">Explore itinerary & flight option →</Link></p></div>
      </div>
      <div className="park-packages">
        <p className="eyebrow dark">MORE PARKS</p>
        <h3 className="park-packages-title">Shared safaris across Kenya’s parks</h3>
        <div className="feature-grid">
          {parkPackages.map((pkg)=><div key={pkg.slug}><p className="package-length">{pkg.length}</p><h3>{pkg.title}</h3><p>{pkg.summary}</p><strong>From {pkg.price} per person</strong><p><Link className="button button-dark" style={{marginTop:18}} href={`/journey?trip=${pkg.slug}`}>Plan this trip →</Link></p><Link className="text-link dark-link" href={pkg.guideHref}>About {pkg.destination} →</Link></div>)}
        </div>
      </div>
      <div className="park-packages" id="nightlife-packages">
        <p className="eyebrow dark">NIGHTLIFE · NAIROBI & THE COAST</p>
        <h3 className="park-packages-title">Nights out from US$200 per day</h3>
        <p className="package-intro">Choose the essential package, step up to a private car and driver from US$500 per day, or have a night customized around your group. Every package covers planning the evening with you, getting there and getting back.</p>
        <div className="feature-grid nightlife-packages">
          {nightlifePackages.map((pkg)=><div key={pkg.slug}><h3>{pkg.title}</h3><strong>{pkg.price}</strong><p>{pkg.summary}</p><p className="package-includes-label">{pkg.slug==="nightlife-custom"?"What it can include":"What’s included"}</p><ul className="package-includes">{pkg.includes.map((item)=><li key={item}>{item}</li>)}</ul><p>{pkg.note}</p><Link className="button button-dark" href={`/journey?trip=${pkg.slug}`}>{pkg.slug==="nightlife-custom"?"Request a custom quote →":"Enquire about this package →"}</Link></div>)}
        </div>
        <p className="fine">Food, drinks and rides are not unlimited. We confirm the allowance, hours, group size and any extra charges in writing before you commit. Personal security is not part of the US$200 or US$500 packages. <Link className="dark-link" href="/experiences/nightlife-and-party">Read the full nightlife details</Link>.</p>
      </div>
      <p className="fine">All prices are starting rates, not final quotes. Park entrance fees and balloon safaris are excluded unless expressly stated in a written itinerary. Final pricing depends on dates, availability, accommodation and traveller requirements.</p>
      <Link className="button button-dark" href="/journey">Plan My Trip →</Link>
    </section>
    <div className="trust-strip"><span>Private journeys</span><span>Local coordination</span><span>Professional drivers</span><span>One seamless booking</span></div><section className="intro section"><p className="eyebrow dark">ROSE SAFARIS AFRICA</p><h2>Your journey.<br/><em>Our logistics.</em></h2><p className="lead">From the moment you arrive, we coordinate the details that make travel effortless — private transport, professional drivers, stays and memorable local experiences.</p><div className="feature-grid"><div><span>01</span><h3>Private transport</h3><p>Your own vehicle and professional driver, arranged around your itinerary.</p></div><div><span>02</span><h3>Curated stays</h3><p>Hotels, lodges and camps selected to suit your route and travel style.</p></div><div><span>03</span><h3>Local experiences</h3><p>Wildlife, food, culture, coast and adventure — combined your way.</p></div></div></section>
    <section id="destinations" className="dark-section section"><div className="section-head"><div><p className="eyebrow">EXPLORE KENYA</p><h2>Go where<br/><em>you feel drawn.</em></h2></div><div className="actions"><Link className="text-link" href="/kenya-safaris">Explore Kenya safaris →</Link><Link className="text-link" href="/destinations">All destinations →</Link><Link className="text-link" href="/experiences">All experiences →</Link></div></div><div className="destination-grid">{destinations.map((d)=><Link className="destination-card" href={d.href} key={d.name} style={{backgroundImage:"url("+d.image+")"}}><div><p>{d.type}</p><h3>{d.name}</h3><span>Explore {d.name} →</span></div></Link>)}</div></section>
    <section className="section destination-discovery" aria-labelledby="destination-discovery-title">
      <div className="section-head"><div><p className="eyebrow dark">EXPLORE BEYOND THE FIRST STOP</p><h2 id="destination-discovery-title">Eleven ways<br/><em>to discover Kenya.</em></h2></div><p className="lead">From the open plains of the Mara to the Indian Ocean coast and the quieter north, explore the regions that can shape your journey.</p></div>
      <div className="feature-grid">
        {[
          ["Maasai Mara","Wildlife-rich plains and classic safari country.","/destinations/maasai-mara"],
          ["Amboseli","Elephants, open skies and views towards Kilimanjaro.","/destinations/amboseli"],
          ["Samburu","Northern landscapes and distinctive wildlife.","/destinations/samburu"],
          ["Tsavo","Vast wilderness and red-earth country.","/destinations/tsavo"],
          ["Laikipia","Conservancies, varied landscapes and quieter stays.","/destinations/laikipia"],
          ["Lake Nakuru","Rift Valley scenery and important rhino habitat.","/destinations/lake-nakuru"],
          ["Lake Naivasha","Freshwater landscapes and lakeside experiences.","/destinations/lake-naivasha"],
          ["Nairobi","Urban culture, food, art and wildlife experiences.","/destinations/nairobi"],
          ["Diani Coast","Indian Ocean beaches and coastal culture.","/destinations/diani"],
          ["Watamu","Marine experiences and a relaxed coastal setting.","/destinations/watamu"],
          ["Malindi","Swahili heritage and Indian Ocean stays.","/destinations/malindi"]
        ].map(([name,description,href])=><div key={href}><h3>{name}</h3><p>{description}</p><Link className="text-link dark-link" href={href}>Explore {name} →</Link></div>)}
      </div>
      <p className="fine">Not sure which regions belong together? <Link className="dark-link" href="/about">Learn about our approach</Link> or <Link className="dark-link" href="/journey">tell us what you want from your trip</Link>.</p>
    </section>
    <section className="dark-section section" aria-labelledby="home-nightlife-title">
      <div className="nightlife-feature">
        <Image src={nightlifeImage} alt="Nairobi nightlife at Ruby nightclub" sizes="(max-width:800px) 86vw, 42vw" />
        <div><p className="eyebrow">NAIROBI & THE COAST</p><h2 id="home-nightlife-title">Kenya<br/><em>after dark.</em></h2><p>Dinner, rooftops, live music and clubs, with transport, food and drinks arranged around your group. Nights out start from US$200 per day, or from US$500 with a private car and personal driver.</p><div className="actions"><Link className="button button-light" href="/experiences/nightlife-and-party">Explore nightlife packages →</Link></div></div>
      </div>
    </section>
    <section id="how-it-works" className="process section"><div className="section-head"><div><p className="eyebrow dark">HOW IT WORKS</p><h2>Simple for you.<br/><em>Seamless behind the scenes.</em></h2></div></div><div className="steps">{["Tell us how you want to travel.","We design and confirm your itinerary.","Secure your journey online.","Arrive. We handle the details."].map((s,i)=><div className="step" key={s}><span>0{i+1}</span><h3>{s}</h3></div>)}</div></section>
    <section id="about" className="statement"><div><p className="eyebrow">THE ROSE APPROACH</p><h2>Not a package.<br/><em>A journey made yours.</em></h2><p>We combine the freedom of private travel with the reassurance of having one local team coordinating the moving parts.</p><Link className="button button-light" href="/contact">Contact Us</Link></div></section>
  </main>;
}
