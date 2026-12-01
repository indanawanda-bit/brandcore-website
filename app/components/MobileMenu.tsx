"use client";
import {useState} from "react";
import Link from "next/link";
export default function MobileMenu(){
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <div className="mobile-menu">
  <button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu-panel" onClick={()=>setOpen(v=>!v)}>
   <span>{open?"Tutup":"Menu"}</span><i className={open?"is-open":""}><b/><b/><b/></i>
  </button>
  {open&&<div className="mobile-menu-panel" id="mobile-menu-panel">
   <nav aria-label="Navigasi mobile">
    <Link href="/" onClick={close}>Home</Link><Link href="/about" onClick={close}>About</Link>
    <details><summary>Services <span>⌄</span></summary><div className="mobile-submenu">
     <Link href="/services" onClick={close}>Semua Layanan</Link>
     <Link href="/services/press-release-distribution" onClick={close}>Press Release Distribution</Link>
     <Link href="/services/seo" onClick={close}>SEO Services</Link>
     <Link href="/services/pr-consulting" onClick={close}>PR & Strategic Communication</Link>
     <Link href="/services/media-intelligence" onClick={close}>Media Intelligence</Link>
     <Link href="/services/digital-campaign" onClick={close}>Digital Campaign</Link>
     <Link href="/services/reputation-management" onClick={close}>Reputation Management</Link>
     <Link href="/services/digital-intelligence" onClick={close}>Digital Intelligence & Technology</Link>
    </div></details>
    <Link href="/products/corepr" className="mobile-corepr-cta" onClick={close}>Ke Dashboard CorePR ↗</Link><Link href="/portfolio" onClick={close}>Portfolio</Link><Link href="/insights" onClick={close}>Insights</Link>
    <Link className="mobile-menu-contact" href="/contact" onClick={close}>Let's Talk ↗</Link>
   </nav>
  </div>}
 </div>;
}
