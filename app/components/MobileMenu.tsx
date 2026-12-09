"use client";
import { useState } from "react";
import Link from "next/link";
import { SECTOR_LINKS, SERVICE_LINKS } from "../lib/nav";

export default function MobileMenu(){
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <div className="mobile-menu">
  <button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu-panel" onClick={()=>setOpen(v=>!v)}>
   <span>{open?"Tutup":"Menu"}</span><i className={open?"is-open":""}><b/><b/><b/></i>
  </button>
  {open&&<div className="mobile-menu-panel" id="mobile-menu-panel">
   <nav aria-label="Menu mobile">
    <Link href="/" onClick={close}>Beranda</Link>
    <details open><summary>Layanan <span>⌄</span></summary><div className="mobile-submenu">
     {SERVICE_LINKS.map(s=><Link key={s.href} href={s.href} onClick={close}>{s.label}</Link>)}
     {SECTOR_LINKS.map(s=><Link key={s.href} href={s.href} onClick={close}>{s.label}</Link>)}
     <Link href="/services" onClick={close}>Semua Layanan</Link>
    </div></details>
    <Link href="/products/corepr" onClick={close}>CorePR</Link>
    <Link href="/portfolio" onClick={close}>Portfolio</Link>
    <Link href="/insights" onClick={close}>Insights</Link>
    <Link href="/about" onClick={close}>Tentang Kami</Link>
    <a href="https://apps.brandcore.id/login" className="mobile-corepr-cta">Masuk CorePR ↗</a>
    <Link className="mobile-menu-contact" href="/contact" onClick={close}>Hubungi Kami ↗</Link>
   </nav>
  </div>}
 </div>;
}
