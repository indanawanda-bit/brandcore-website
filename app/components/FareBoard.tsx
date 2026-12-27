import { ArrowUpRight, Check, WhatsApp } from "./Icons";
import { WA_URL } from "../lib/seo";
import { PLANS, PLAN_NOTE } from "../lib/plans";
import PlanCompare from "./PlanCompare";
import PlanDetail from "./PlanDetail";

export type Banner = {
  eyebrow: string; title: string; description: string; original_price: number;
  promo_price: number; discount_label: string; price_caption: string; footnote: string;
  cta_text: string; cta_url: string; background_start?: string; background_end?: string; image_url?: string | null;
};
const money = (v: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(v) || 0).replace(/\s/g, "");

/** Promo publikasi (dari API banner) dan paket langganan CorePR. detail = isi lengkap tiap paket dan tabel perbandingan. */
export default function FareBoard({ banner, showPromo = true, detail = false }: { banner?: Banner | null; showPromo?: boolean; detail?: boolean }) {
  return <div className={"pricing" + (detail ? "" : " pricing-brief")}>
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
      {detail ? <>
        <dl className="plan-quota">{p.quota.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
        <b className="plan-lead">{p.lead}</b>
        <ul className="plan-items plan-full">{p.features.map(([t, d]) => <li key={t}><Check size={16} aria-hidden="true" /><span><b>{t}</b>{d}</span></li>)}</ul>
        {p.missing && <p className="plan-missing"><b>Belum termasuk:</b> {p.missing}.</p>}
      </> : <>
        <ul className="plan-items">
          {p.short.map(t => <li key={t}><Check size={15} aria-hidden="true" />{t}</li>)}
          <li className="plan-lead">{p.lead}</li>
          {p.features.map(([t]) => <li key={t}><Check size={15} aria-hidden="true" />{t}</li>)}
          {p.without && <li className="off"><span className="plan-dash" aria-hidden="true">–</span>{p.without}</li>}
        </ul>
      </>}
      <div className="plan-actions">
        {!detail && <PlanDetail name={p.name} />}
        {p.per
          ? <a className={"btn " + (p.featured ? "btn-primary" : "btn-secondary")} href="https://apps.brandcore.id/register">{detail ? <>Pilih {p.name} <ArrowUpRight size={16} aria-hidden="true" /></> : <>Pilih paket<span className="sr-only"> {p.name}</span></>}</a>
          : <a className="btn btn-secondary" href={WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya ingin tanya paket CorePR Custom.")} target="_blank" rel="noopener noreferrer">Hubungi tim</a>}
      </div>
    </div>)}</div>
    {detail && <p className="pricing-note"><Check size={16} aria-hidden="true" /> Hemat 15% untuk pembayaran tahunan.</p>}
    {detail && <><p className="pricing-note">{PLAN_NOTE}</p><PlanCompare /></>}
  </div>;
}
