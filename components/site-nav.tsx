"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const siteLinks = [
  ["/kenya-safaris", "Kenya Safaris"],
  ["/destinations", "Destinations"],
  ["/experiences", "Experiences"],
  ["/experiences/nightlife-and-party", "Nightlife"],
  ["/travel-guides", "Travel Guides"],
  ["/about", "About"],
] as const;

type SiteNavProps = { variant?: "full" | "back"; backHref?: string; backLabel?: string; };

export default function SiteNav({variant="full",backHref="/",backLabel="← Home"}:SiteNavProps){
  const pathname=usePathname();
  const {data:session,isPending}=authClient.useSession();
  const isAdmin=!isPending&&session?.user.role==="admin";
  const accountReady=!isPending;
  const [menuOpen,setMenuOpen]=useState(false);
  useEffect(()=>{setMenuOpen(false);},[pathname]);
  useEffect(()=>{
    if(!menuOpen)return;
    const close=(e:KeyboardEvent)=>{if(e.key==="Escape")setMenuOpen(false);};
    window.addEventListener("keydown",close);
    return ()=>window.removeEventListener("keydown",close);
  },[menuOpen]);
  const signOut=async()=>{await authClient.signOut();window.location.href="/";};
  return <nav className="nav solid">
    <Link className="brand" href="/" aria-label="Rose Safaris Africa home">ROSE <span>SAFARIS AFRICA</span></Link>
    {variant==="full"?<div className="navlinks">
      {siteLinks.map(([href,label])=><Link href={href} key={href} aria-current={pathname===href?"page":undefined}>{label}</Link>)}
    </div>:<Link className="text-link dark-link nav-back-link" href={backHref}>{backLabel}</Link>}
    <div className="navlinks">
      {isAdmin?<Link className="text-link dark-link" href="/admin" aria-current={pathname==="/admin"?"page":undefined}>Operations dashboard</Link>:<Link className="text-link dark-link" href="/account" aria-current={pathname==="/account"?"page":undefined}>{session ? "My Journey" : "Sign in"}</Link>}
      {session?<button type="button" className="text-button" onClick={signOut}>Sign out</button>:null}
    </div>
    {accountReady&&!isAdmin&&variant==="full"?<Link className="nav-contact-link" href="/contact">Contact Us</Link>:null}
    {accountReady&&!isAdmin&&variant==="full"?<Link className="navcta" href="/journey"><span className="navcta-full">Plan my journey</span><span className="navcta-mobile">Plan</span></Link>:null}
    {accountReady&&!isAdmin&&variant==="back"&&!session?<Link className="navcta" href="/journey"><span className="navcta-full">Plan my journey</span><span className="navcta-mobile">Plan</span></Link>:null}
    <button type="button" className="nav-menu-button" aria-expanded={menuOpen} aria-controls="site-menu" onClick={()=>setMenuOpen((open)=>!open)}>{menuOpen?"Close":"Menu"}</button>
    <div className="nav-menu" id="site-menu" hidden={!menuOpen}>
      {siteLinks.map(([href,label])=><Link href={href} key={href} aria-current={pathname===href?"page":undefined} onClick={()=>setMenuOpen(false)}>{label}</Link>)}
      <Link href="/contact" onClick={()=>setMenuOpen(false)}>Contact Us</Link>
      {isAdmin?<Link href="/admin">Operations dashboard</Link>:<Link href="/account" onClick={()=>setMenuOpen(false)}>{session?"My Journey":"Sign in"}</Link>}
      {session?<button type="button" onClick={signOut}>Sign out</button>:null}
    </div>
    {isPending?<span className="sr-only" role="status">Checking account</span>:null}
  </nav>;
}
