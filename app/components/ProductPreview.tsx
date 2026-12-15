import { Check } from "./Icons";

const ROWS = [
  ["Kompas.com", "Ekonomi", "tayang"],
  ["Detik.com", "Finance", "tayang"],
  ["CNBC Indonesia", "Market", "tayang"],
  ["Bisnis.com", "Korporasi", "proses"],
  ["ANTARA", "Ekonomi", "proses"]
] as const;

/** Ilustrasi laporan distribusi di CorePR. Data contoh, bukan data klien. */
export default function ProductPreview() {
  return <figure className="preview" aria-label="Ilustrasi laporan distribusi press release di CorePR">
    <div className="preview-bar"><span className="preview-dots" aria-hidden="true"><i /><i /><i /></span><span>apps.brandcore.id</span></div>
    <div className="preview-body">
      <div className="preview-head">
        <div><small>Laporan publikasi</small><b>Peluncuran layanan baru</b></div>
        <span className="pill pill-ok"><Check size={14} strokeWidth={2.5} aria-hidden="true" /> 3 dari 5 tayang</span>
      </div>
      <div className="preview-stats">
        <div><small>Media dipilih</small><b>5</b></div>
        <div><small>Sudah tayang</small><b>3</b></div>
        <div><small>Diproses</small><b>2</b></div>
      </div>
      <table className="preview-table">
        <thead><tr><th scope="col">Media</th><th scope="col">Rubrik</th><th scope="col">Status</th></tr></thead>
        <tbody>{ROWS.map(([m, r, s]) => <tr key={m}><td>{m}</td><td>{r}</td><td><span className={"pill " + (s === "tayang" ? "pill-ok" : "pill-wait")}>{s === "tayang" ? "Tayang" : "Proses"}</span></td></tr>)}</tbody>
      </table>
    </div>
    <figcaption>Ilustrasi tampilan CorePR dengan data contoh.</figcaption>
  </figure>;
}
