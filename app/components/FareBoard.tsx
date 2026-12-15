import { ArrowUpRight, Check, WhatsApp } from "./Icons";
import { WA_URL } from "../lib/seo";

export type Banner = {
  eyebrow: string; title: string; description: string; original_price: number;
  promo_price: number; discount_label: string; price_caption: string; footnote: string;
  cta_text: string; cta_url: string; background_start?: string; background_end?: string; image_url?: string | null;
};
const money = (v: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(v) || 0).replace(/\s/g, "");

export const PLANS = [
  { name: "Starter", for: "Untuk tim yang baru mulai", price: "Rp1.190.000", per: "/bulan" },
  { name: "Professional", for: "Untuk workflow PR aktif", price: "Rp2.499.000", per: "/bulan", featured: true },
  { name: "Business", for: "Untuk operasional berskala besar", price: "Rp4.890.000", per: "/bulan" },
  { name: "Enterprise", for: "Untuk kebutuhan khusus organisasi", price: "Hubungi kami", per: "" }
];

/** Promo publikasi (dari API banner) dan paket langganan CorePR. */
export default function FareBoard({ banner, showPromo = true }: { banner?: Banner | null; showPromo?: boolean }) {
  return <div className="pricing">
    {showPromo && banner && <div className="promo">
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
    <div className="plans">{PLANS.map(p => <div className={"plan" + (p.featured ? " plan-featured" : "")} key={p.name}>
      <h3>{p.name}</h3>
      <p>{p.for}</p>
      <div className="plan-price">{p.price}{p.per && <small>{p.per}</small>}</div>
      {p.per
        ? <a className={"btn " + (p.featured ? "btn-primary" : "btn-secondary")} href="https://apps.brandcore.id/register">Pilih {p.name} <ArrowUpRight size={16} aria-hidden="true" /></a>
        : <a className="btn btn-secondary" href={WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya ingin tanya paket CorePR Enterprise.")} target="_blank" rel="noopener noreferrer">Hubungi tim</a>}
    </div>)}</div>
    <p className="pricing-note"><Check size={16} aria-hidden="true" /> Hemat 15% untuk pembayaran tahunan.</p>
  </div>;
}
