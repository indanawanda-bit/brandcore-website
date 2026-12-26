import { Check } from "./Icons";

/** Contoh daftar calon klien, benda kerja sehari-hari Admin Sales. Semua isinya ilustrasi, bukan data nyata. */
const ROWS: [string, string, "ok" | "wait" | "brand"][] = [
  ["Perusahaan makanan", "Demo dijadwalkan", "ok"],
  ["Startup teknologi", "Follow-up hari ini", "wait"],
  ["Instansi daerah", "Penawaran dikirim", "brand"],
  ["Agensi kreatif", "Follow-up besok", "wait"],
  ["Rumah sakit", "Demo dijadwalkan", "ok"]
];

export default function LeadsFace() {
  return <div className="kr-face" aria-hidden="true">
    <div className="kr-sheet">
      <div className="kr-sheet-head"><img src="/brandcore-logo.png" alt="" width="138" height="155" /><span><b>Daftar calon klien</b><small>Dirapikan Admin Sales</small></span></div>
      <ul>{ROWS.map(([name, status, tone]) => <li key={name}><b>{name}</b><span className={`pill pill-${tone}`}>{status}</span></li>)}</ul>
      <p>Contoh ilustrasi</p>
    </div>
    <div className="kr-toast"><i><Check size={16} strokeWidth={3} /></i><span><b>Jadwal demo tercatat</b><small>Tim sales sudah diingatkan</small></span></div>
  </div>;
}
