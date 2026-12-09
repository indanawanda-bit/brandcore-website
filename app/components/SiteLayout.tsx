import Link from "next/link";
import FloatingWhatsApp from "./FloatingWhatsApp";
import MobileMenu from "./MobileMenu";
import { SECTOR_LINKS, SERVICE_LINKS } from "../lib/nav";
import { LOGO_URL, WA_URL } from "../lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <>
    <div className="topline"><div className="shell"><span>Digital PR Agency · Jasa Press Release · Distribusi Media</span><a href={WA_URL} target="_blank" rel="noopener noreferrer">Konsultasi gratis via WhatsApp: +62 812-8689-7880</a></div></div>
    <header className="nav"><div className="shell navinner">
      <Link href="/" className="brand brand-logo" aria-label="BrandCore Indonesia, ke beranda"><img src={LOGO_URL} alt="Logo BrandCore Indonesia" width="138" height="155" loading="eager" fetchPriority="high" /></Link>
      <nav className="navlinks" aria-label="Menu utama">
        <div className="navdrop">
          <Link href="/services" className="navdrop-trigger">Layanan <span aria-hidden="true">⌄</span></Link>
          <div className="navdrop-panel">
            <div className="navdrop-grid">{SERVICE_LINKS.map(s => <Link key={s.href} href={s.href}><b>{s.label}</b><small>{s.desc}</small></Link>)}</div>
            <div className="navdrop-foot">{SECTOR_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label} →</Link>)}<Link href="/services">Lihat semua layanan →</Link></div>
          </div>
        </div>
        <Link href="/products/corepr">CorePR</Link>
        <Link href="/portfolio">Portfolio</Link>
        <Link href="/insights">Insights</Link>
        <Link href="/about">Tentang Kami</Link>
      </nav>
      <div className="navactions">
        <a className="navlogin" href="https://apps.brandcore.id/login">Masuk CorePR</a>
        <Link className="navcta" href="/contact">Hubungi Kami</Link>
      </div>
      <MobileMenu />
    </div></header>
    {children}
    <footer className="footer"><div className="shell"><div className="footergrid">
      <div className="footer-brand-column"><div className="footer-brandlockup"><img src={LOGO_URL} alt="Logo BrandCore Indonesia" width="138" height="155" loading="lazy" /></div><p className="footer-tagline">Kami Bekerja dari Core-nya.</p><p className="footer-description">BrandCore adalah Digital PR Agency di Indonesia untuk press release, distribusi media, media monitoring, SEO, dan manajemen reputasi.</p><div className="footer-contacts"><a href="mailto:info@brandcore.id">info@brandcore.id</a><a href="mailto:business@brandcore.id">business@brandcore.id</a><a href={WA_URL} target="_blank" rel="noopener noreferrer">WhatsApp +62 812-8689-7880</a></div></div>
      <div className="footer-nav-column"><h4>Layanan</h4>{SERVICE_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label}</Link>)}</div>
      <div className="footer-nav-column"><h4>BrandCore</h4><Link href="/services">Semua Layanan</Link>{SECTOR_LINKS.map(s => <Link key={s.href} href={s.href}>{s.label}</Link>)}<Link href="/products/corepr">Aplikasi CorePR</Link><Link href="/portfolio">Portfolio</Link><Link href="/insights">Insights</Link><Link href="/about">Tentang Kami</Link><Link href="/contact">Kontak</Link></div>
      <div className="footer-nav-column"><h4>Mulai</h4><p className="footer-contact-note">Punya kebutuhan publikasi, PR, atau SEO? Konsultasi awal gratis.</p><Link className="footer-contact-cta" href="/contact">Hubungi Kami ↗</Link><a href="https://apps.brandcore.id/login">Masuk CorePR ↗</a><div className="footer-legal"><Link href="/legal/terms">Syarat & Ketentuan</Link><Link href="/legal/privacy">Kebijakan Privasi</Link><Link href="/legal/disclaimer">Disclaimer</Link><Link href="/legal/cookies">Kebijakan Cookie</Link></div></div>
    </div><div className="copyright"><span>© {new Date().getFullYear()} PT Brand Core Indonesia. Hak cipta dilindungi.</span><span>Digital PR Agency · Indonesia</span></div></div></footer>
    <FloatingWhatsApp />
  </>;
}
