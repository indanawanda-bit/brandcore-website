"use client";
import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";

const ROWS = [
  ["Kompas.com", "Ekonomi"],
  ["Detik.com", "Finance"],
  ["CNBC Indonesia", "Market"],
  ["Bisnis.com", "Korporasi"],
  ["ANTARA", "Ekonomi"]
] as const;

/** Ilustrasi laporan distribusi di CorePR yang bergerak: status media berganti dari Proses ke Tayang. Data contoh. */
export default function ProductPreview() {
  const [live, setLive] = useState(3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLive(1);
    const id = window.setInterval(() => setLive(n => (n >= ROWS.length + 2 ? 1 : n + 1)), 1300);
    return () => window.clearInterval(id);
  }, []);
  const shown = Math.min(live, ROWS.length);
  return <div className="preview-wrap">
    <figure className="preview" aria-label="Ilustrasi laporan distribusi press release di CorePR">
      <div className="preview-bar"><span className="preview-dots" aria-hidden="true"><i /><i /><i /></span><span>apps.brandcore.id</span></div>
      <div className="preview-body">
        <div className="preview-head">
          <div><small>Laporan publikasi</small><b>Peluncuran layanan baru</b></div>
          <span className="pill pill-ok"><Check size={14} strokeWidth={2.5} aria-hidden="true" /> {shown} dari {ROWS.length} tayang</span>
        </div>
        <div className="preview-progress" aria-hidden="true"><span style={{ width: `${(shown / ROWS.length) * 100}%` }} /></div>
        <div className="preview-stats">
          <div><small>Media dipilih</small><b>{ROWS.length}</b></div>
          <div><small>Sudah tayang</small><b>{shown}</b></div>
          <div><small>Diproses</small><b>{ROWS.length - shown}</b></div>
        </div>
        <table className="preview-table">
          <thead><tr><th scope="col">Media</th><th scope="col">Rubrik</th><th scope="col">Status</th></tr></thead>
          <tbody>{ROWS.map(([m, r], i) => { const ok = i < shown; return <tr key={m} className={ok ? "row-live" : undefined}><td>{m}</td><td>{r}</td><td><span className={"pill " + (ok ? "pill-ok" : "pill-wait")}>{ok ? "Tayang" : "Proses"}</span></td></tr>; })}</tbody>
        </table>
      </div>
      <figcaption>Ilustrasi tampilan CorePR dengan data contoh.</figcaption>
    </figure>
    <div className="float-card float-a" aria-hidden="true"><span className="icon-badge icon-badge-sm"><Link2 size={17} /></span><span><b>Tautan tayang tercatat</b><small>kompas.com/read/…</small></span></div>
    <div className="float-card float-b" aria-hidden="true"><span className="float-dot" /><span><b>{shown} media tayang</b><small>diperbarui otomatis</small></span></div>
  </div>;
}
