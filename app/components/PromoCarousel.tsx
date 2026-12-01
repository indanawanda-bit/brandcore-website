"use client";

import { useEffect, useState } from "react";

type Banner = {
  eyebrow: string; title: string; description: string; original_price: number;
  promo_price: number; discount_label: string; price_caption: string; footnote: string;
  cta_text: string; cta_url: string; background_start: string; background_end: string;
  image_url?: string | null;
};

const money = (value:number) => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(value)||0);

export default function PromoCarousel({ banner }: { banner: Banner }) {
  const [active,setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive(v => (v+1)%2), 6500);
    return () => window.clearInterval(timer);
  }, []);
  return <section className="promo-section promo-carousel-section" aria-label="Promo BrandCore dan paket langganan CorePR">
    <div className="shell">
      <div className="promo-carousel">
        <div className={`promo-slide ${active===0?"is-active":"is-hidden"}`} aria-hidden={active!==0}>
          <div className="promo-banner" style={{backgroundImage:banner.image_url ? "linear-gradient(110deg, "+banner.background_start+", "+banner.background_end+"), url("+banner.image_url+")" : "linear-gradient(110deg, "+banner.background_start+", "+banner.background_end+")",backgroundSize:"cover",backgroundPosition:"center"}}>
            <div className="promo-copy">
              <div className="promo-kicker"><span className="promo-dot"></span> {banner.eyebrow}</div>
              <h2>{banner.title}</h2><p>{banner.description}</p>
              <a className="promo-cta" href={banner.cta_url} target="_blank" rel="noopener noreferrer">{banner.cta_text} <span aria-hidden="true">↗</span></a>
            </div>
            <div className="promo-price"><span className="promo-badge">{banner.discount_label}</span><span className="promo-old-price">{money(banner.original_price)}</span><span className="promo-price-label">{banner.price_caption}</span><strong>{money(banner.promo_price)}</strong><small>{banner.footnote}</small></div>
          </div>
        </div>
        <div className={`promo-slide ${active===1?"is-active":"is-hidden"}`} aria-hidden={active!==1}>
          <div className="corepr-subscription-banner">
            <div className="corepr-sub-copy">
              <span className="corepr-sub-kicker">LANGGANAN COREPR</span>
              <h2>Semua aktivitas PR, dalam satu kendali.</h2>
              <p>Kelola klien, publikasi, distribusi media, monitoring, dan laporan melalui workspace PR terintegrasi.</p>
              <ul><li>Database dan distribusi media</li><li>Monitoring publikasi & analisis sentimen AI</li><li>Manajemen campaign, konten, dan laporan</li></ul>
              <a className="corepr-sub-cta" href="https://apps.brandcore.id/register">Pilih Paket CorePR <span>↗</span></a>
            </div>
            <div className="corepr-sub-visual">
              <div className="corepr-dashboard-frame"><img src="/corepr-media-preview.svg" alt="Pratinjau antarmuka distribusi media CorePR" /></div>
              <div className="corepr-sub-person" aria-label="Ilustrasi profesional perempuan Indonesia"><span>BC</span><b>Partner kerja tim PR Anda</b><small>CorePR by BrandCore</small></div>
              <div className="corepr-plan-stack">
                <div className="corepr-plan-heading">PILIH PAKET LANGGANAN</div>
                <div className="corepr-plan"><span><b>Starter</b><small>Untuk tim yang baru mulai</small></span><strong>Rp1.190.000<small>/bulan</small></strong></div>
                <div className="corepr-plan featured"><span><b>Professional</b><small>Untuk workflow PR aktif</small></span><strong>Rp2.499.000<small>/bulan</small></strong></div>
                <div className="corepr-plan"><span><b>Business</b><small>Untuk operasional berskala besar</small></span><strong>Rp4.890.000<small>/bulan</small></strong></div>
                <div className="corepr-plan"><span><b>Enterprise</b><small>Kebutuhan khusus organisasi</small></span><strong>Hubungi kami</strong></div>
                <div className="corepr-yearly">Hemat 15% untuk pembayaran tahunan</div>
              </div>
            </div>
          </div>
        </div>
        <div className="promo-carousel-controls">
          <button type="button" aria-label="Banner sebelumnya" onClick={()=>setActive(v=>(v+1)%2)}>‹</button>
          <div><button type="button" className={active===0?"active":""} aria-label="Tampilkan promo publikasi" onClick={()=>setActive(0)}></button><button type="button" className={active===1?"active":""} aria-label="Tampilkan paket CorePR" onClick={()=>setActive(1)}></button></div>
          <button type="button" aria-label="Banner berikutnya" onClick={()=>setActive(v=>(v+1)%2)}>›</button>
        </div>
      </div>
    </div>
  </section>;
}
