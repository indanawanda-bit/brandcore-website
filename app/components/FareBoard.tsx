import { ArrowUpRight, Check, WhatsApp } from "./Icons";
import { WA_URL } from "../lib/seo";

export type Banner = {
  eyebrow: string; title: string; description: string; original_price: number;
  promo_price: number; discount_label: string; price_caption: string; footnote: string;
  cta_text: string; cta_url: string; background_start?: string; background_end?: string; image_url?: string | null;
};
const money = (v: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(v) || 0).replace(/\s/g, "");

/* Sama persis dengan paket di aplikasi CorePR (tabel subscription_plans, dicek 20 Des 2026). */
export const PLANS: { name: string; for: string; price: string; per: string; featured?: boolean; items: [string, boolean][] }[] = [
  { name: "Starter", for: "Untuk tim kecil yang mulai merapikan kerja PR", price: "Rp899.000", per: "/bulan", items: [
    ["3 klien, 3 pengguna", true], ["5.000 link berita per tahun", true], ["Tambahan: catatan ESG", true], ["Tanpa Reputasi", false]] },
  { name: "Business", for: "Untuk agensi dan tim PR yang memantau reputasi brand", price: "Rp1.390.000", per: "/bulan", items: [
    ["10 klien, 10 pengguna", true], ["25.000 link berita per tahun", true], ["Reputasi: 20 kata kunci", true], ["Tambahan: ESG lengkap", true], ["Tanpa Kompetitor", false]] },
  { name: "Professional", for: "Semua fitur terbuka, termasuk Kompetitor", price: "Rp2.499.000", per: "/bulan", featured: true, items: [
    ["30 klien, 30 pengguna", true], ["100.000 link berita per tahun", true], ["Reputasi: 60 kata kunci", true], ["Kompetitor di Reputasi", true], ["Tambahan: ESG lengkap", true]] },
  { name: "Custom", for: "Untuk kebutuhan khusus organisasi", price: "Harga khusus", per: "", items: [
    ["Semua fitur terbuka", true], ["Kapasitas sesuai kebutuhan", true]] }
];

/** Promo publikasi (dari API banner) dan paket langganan CorePR. */
export default function FareBoard({ banner, showPromo = true }: { banner?: Banner | null; showPromo?: boolean }) {
  return <div className="pricing">
    {showPromo && banner && <div className="promo" data-actor="maroon">
      <div className="promo-copy">
        <h3>{banner.title}</h3>
        <p>{banner.description}</p>
      </div>
      <div className="promo-price">
        <div className="promo-was"><s>{money(banner.original_price)}</s><span className="pill pill-light">{banner.discount_label}</span></div>
        <strong>{money(banner.promo_price)}</strong>
        <small>{banner.footnote}</small>
        <a className="btn btn-light" href={banner.cta_url} target="_blank" rel="noopener noreferrer"><WhatsApp /> {banner.cta_text}</a>
      </div>
    </div>}
    <div className="plans stagger" data-reveal>{PLANS.map(p => <div className={"plan" + (p.featured ? " plan-featured" : "")} key={p.name}>
      {p.featured && <span className="plan-ribbon">Paling lengkap</span>}
      <h3>{p.name}</h3>
      <p>{p.for}</p>
      <div className="plan-price">{p.price}{p.per && <small>{p.per}</small>}</div>
      <ul className="plan-items">{p.items.map(([t, on]) => <li key={t} className={on ? "" : "off"}>{on ? <Check size={15} aria-hidden="true" /> : <span className="plan-dash" aria-hidden="true">–</span>}{t}</li>)}</ul>
      {p.per
        ? <a className={"btn " + (p.featured ? "btn-primary" : "btn-secondary")} href="https://apps.brandcore.id/register">Pilih {p.name} <ArrowUpRight size={16} aria-hidden="true" /></a>
        : <a className="btn btn-secondary" href={WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya ingin tanya paket CorePR Custom.")} target="_blank" rel="noopener noreferrer">Hubungi tim</a>}
    </div>)}</div>
    <p className="pricing-note"><Check size={16} aria-hidden="true" /> Hemat 15% untuk pembayaran tahunan.</p>
  </div>;
}
