"use client";
import Write from "./Write";
import { useState } from "react";
import { WhatsApp } from "./Icons";
import { CheckCircle2 } from "lucide-react";

const NEEDS = ["Press release & distribusi media", "Media monitoring", "Manajemen reputasi", "SEO website", "Belum tahu, butuh saran"];

/** Formulir singkat: kirim kebutuhan, tim membalas dengan rekomendasi media dan estimasi biaya lewat WhatsApp. */
export default function FreeCheck() {
  const [brand, setBrand] = useState("");
  const [need, setNeed] = useState(NEEDS[0]);
  const [target, setTarget] = useState("");
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Halo BrandCore, saya ingin rekomendasi gratis.\nBrand/organisasi: ${brand}\nKebutuhan: ${need}${target ? "\nTarget media/wilayah: " + target : ""}`;
    window.open("https://wa.me/6281286897880?text=" + encodeURIComponent(text), "_blank", "noopener");
  };
  return <section className="section" aria-labelledby="cek-title"><div className="shell">
    <div className="freecheck" data-reveal>
      <div className="freecheck-copy">
        <h2 id="cek-title" className="section-title"><Write text="Minta rekomendasi media, gratis" /></h2>
        <p>Ceritakan brand dan kebutuhan Anda. Tim kami membalas lewat WhatsApp dengan daftar media yang cocok dan estimasi biayanya, tanpa kewajiban membeli.</p>
        <ul className="ticks-list">{["Daftar media sesuai target", "Estimasi biaya yang jelas", "Saran sudut berita"].map(t => <li key={t}><CheckCircle2 size={18} aria-hidden="true" />{t}</li>)}</ul>
      </div>
      <form data-actor="card" className="form freecheck-form" onSubmit={send}>
        <label htmlFor="fc-brand">Nama brand atau organisasi</label>
        <input id="fc-brand" required value={brand} onChange={e => setBrand(e.target.value)} placeholder="Contoh: PT Maju Bersama" autoComplete="organization" />
        <label htmlFor="fc-need">Kebutuhan</label>
        <select id="fc-need" value={need} onChange={e => setNeed(e.target.value)}>{NEEDS.map(n => <option key={n}>{n}</option>)}</select>
        <label htmlFor="fc-target">Target media atau wilayah <span className="muted">(opsional)</span></label>
        <input id="fc-target" value={target} onChange={e => setTarget(e.target.value)} placeholder="Contoh: media bisnis nasional, Jawa Timur" />
        <button className="btn btn-primary btn-lg" type="submit"><WhatsApp size={19} /> Kirim lewat WhatsApp</button>
        <p className="form-note">Data Anda tidak disimpan di website ini. Pesan langsung terbuka di WhatsApp.</p>
      </form>
    </div>
  </div></section>;
}
