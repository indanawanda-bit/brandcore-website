"use client";
import { useState } from "react";
import Link from "next/link";
import { ABOUT_LINKS, SECTOR_LINKS, SERVICE_LINKS } from "../lib/nav";

export default function MobileMenu(){
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <div className="mobile-menu">
  <button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu-panel" onClick={()=>setOpen(v=>!v)}>
   {open?"Tutup":"Menu"}
  </button>
  {open&&<div className="mobile-menu-panel" id="mobile-menu-panel">
   <nav aria-label="Menu mobile">
    <Link href="/" onClick={close}>Beranda</Link>
    <details><summary>Layanan</summary><div className="mobile-submenu">
     {SERVICE_LINKS.map(s=><Link key={s.href} href={s.href} onClick={close}>{s.label}</Link>)}
     {SECTOR_LINKS.map(s=><Link key={s.href} href={s.href} onClick={close}>{s.label}</Link>)}
     <Link href="/services" onClick={close}>Semua layanan</Link>
    </div></details>
    <Link href="/katalog-media" onClick={close}>Katalog Media</Link>
    <Link href="/products/corepr" onClick={close}>CorePR</Link>
    <Link href="/portfolio" onClick={close}>Portfolio</Link>
    <Link href="/insights" onClick={close}>Insights</Link>
    <details><summary>Kenali Kami</summary><div className="mobile-submenu">
     {ABOUT_LINKS.map(s=><Link key={s.href} href={s.href} onClick={close}>{s.label}</Link>)}
    </div></details>
    <div className="mobile-menu-actions">
     <Link className="btn btn-primary" href="/contact" onClick={close}>Hubungi Kami</Link>
     <a className="btn btn-secondary" href="https://apps.brandcore.id/login">Masuk CorePR</a>
    </div>
   </nav>
  </div>}
 </div>;
}
