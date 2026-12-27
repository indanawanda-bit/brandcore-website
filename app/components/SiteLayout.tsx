import Link from "next/link";
import FloatingWhatsApp from "./FloatingWhatsApp";
import AshaChat from "./asha/AshaChat";
import MobileMenu from "./MobileMenu";
import { ArrowRight, Instagram, Mail, MapPin, ServiceIcon, WhatsApp } from "./Icons";
import { ABOUT_LINKS, SECTOR_LINKS, SERVICE_LINKS } from "../lib/nav";
import { ADDRESS, INSTAGRAM_HANDLE, INSTAGRAM_URL, LOGO_URL, WA_URL } from "../lib/seo";

export function SiteFooter() {
  return <>
    <footer className="footer"><div className="shell">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" className="brand-logo" aria-label="BrandCore Indonesia, ke beranda"><img src={LOGO_URL} alt="Logo BrandCore Indonesia" width="138" height="155" loading="lazy" /></Link>
          <p className="footer-tagline">Kami Bekerja dari Core-nya.</p>
          <p>BrandCore adalah Digital PR Agency di Indonesia untuk press release, distribusi media, media monitoring, SEO, dan manajemen reputasi.</p>
        </div>
        <div className="footer-contact">
          <a className="btn btn-primary" href={WA_URL} target="_blank" rel="noopener noreferrer"><WhatsApp /> +62 812-8689-7880</a>
          <a className="footer-line" href="mailto:info@brandcore.id"><Mail size={18} aria-hidden="true" />info@brandcore.id</a>
          <a className="footer-line" href="mailto:business@brandcore.id"><Mail size={18} aria-hidden="true" />business@brandcore.id</a>
          <a className="footer-line" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label={`Instagram BrandCore, ${INSTAGRAM_HANDLE}`}><Instagram size={18} aria-hidden="true" />{INSTAGRAM_HANDLE}</a>
          <address className="footer-line"><MapPin size={18} aria-hidden="true" />{ADDRESS}</address>
        </div>
      </div>
      <div className="footer-cols">
        <div><h2>Layanan</h2>{SERVICE_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label}</Link>)}</div>
        <div><h2>BrandCore</h2><Link href="/services">Semua Layanan</Link>{SECTOR_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label}</Link>)}<Link href="/products/corepr">Aplikasi CorePR</Link><Link href="/portfolio">Portfolio</Link><Link href="/insights">Insights</Link><Link href="/contact">Kontak</Link></div>
        <div><h2>Kenali Kami</h2>{ABOUT_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label}</Link>)}</div>
        <div><h2>CorePR</h2><Link href="/katalog-media">Katalog Media</Link><a href="https://apps.brandcore.id/register">Daftar CorePR</a><a href="https://apps.brandcore.id/login">Masuk CorePR</a><Link href="/products/corepr">Fitur & harga</Link><a href="https://apps.brandcore.id/kebijakan-privasi">Kebijakan Privasi CorePR</a><a href="https://apps.brandcore.id/syarat-layanan">Syarat Layanan CorePR</a></div>
        <div><h2>Legal</h2><Link href="/legal/terms">Syarat & Ketentuan</Link><Link href="/legal/privacy">Kebijakan Privasi</Link><Link href="/legal/disclaimer">Disclaimer</Link><Link href="/legal/cookies">Kebijakan Cookie</Link></div>
      </div>
      <div className="copyright"><span>© {new Date().getFullYear()} PT Brand Core Indonesia. Hak cipta dilindungi.</span><span>Digital PR Agency · Indonesia</span></div>
    </div></footer>
  </>;
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <>
    <a className="skip" href="#isi">Langsung ke isi</a>
    <header className="nav"><div className="shell navinner">
      <Link href="/" className="brand-logo" aria-label="BrandCore Indonesia, ke beranda"><img src={LOGO_URL} alt="Logo BrandCore Indonesia" width="138" height="155" loading="eager" fetchPriority="high" /></Link>
      <nav className="navlinks" aria-label="Menu utama">
        <div className="navdrop">
          <Link href="/services" className="navdrop-trigger">Layanan <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></Link>
          <div className="navdrop-panel">
            <ul className="navdrop-list">{SERVICE_LINKS.map(s => <li key={s.href}><Link href={s.href}><span className="icon-badge icon-badge-sm"><ServiceIcon href={s.href} size={18} /></span><span><b>{s.label}</b><small>{s.desc}</small></span></Link></li>)}</ul>
            <div className="navdrop-foot">{SECTOR_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label} <ArrowRight size={14} aria-hidden="true" /></Link>)}<Link href="/services">Semua layanan <ArrowRight size={14} aria-hidden="true" /></Link></div>
          </div>
        </div>
        <Link href="/katalog-media">Katalog Media</Link>
        <Link href="/products/corepr">CorePR</Link>
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/insights">Insights</Link>
        <div className="navdrop navdrop-right">
          <Link href="/about" className="navdrop-trigger">Kenali Kami <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></Link>
          <div className="navdrop-panel"><ul className="navdrop-list">{ABOUT_LINKS.map(s => <li key={s.href}><Link href={s.href}><span className="icon-badge icon-badge-sm"><ServiceIcon href={s.href} size={18} /></span><span><b>{s.label}</b><small>{s.desc}</small></span></Link></li>)}</ul></div>
        </div>
      </nav>
      <div className="navactions">
        <a className="navlogin" href="https://apps.brandcore.id/login">Masuk CorePR</a>
        <Link className="btn btn-primary btn-sm" href="/contact">Hubungi Kami</Link>
      </div>
      <MobileMenu />
    </div></header>
    <div id="isi">{children}</div>
    <SiteFooter />
    <AshaChat />
    <FloatingWhatsApp />
  </>;
}
