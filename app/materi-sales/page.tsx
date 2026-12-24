import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { SALES_DOCS, SALES_VIDEOS, type SalesFile } from "../lib/sales-materials";
import { SALES_PATH, hasSession } from "../lib/sales-session";
import LoginForm from "./LoginForm";
import { logout } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Materi sales",
  description: "Halaman khusus tim BrandCore.",
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false, noarchive: true, googleBot: { index: false, follow: false } }
};

const url = (id: string) => `${SALES_PATH}/berkas/${id}`;
const size = (bytes: number) => `${(bytes / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;
const date = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function DownloadButton({ file, title, primary }: { file: SalesFile; title: string; primary?: boolean }) {
  return <a className={`btn btn-sm ${primary ? "btn-primary" : "btn-secondary"}`} href={`${url(file.id)}?unduh=1`} aria-label={`Unduh ${title}, ${file.label}, ${size(file.bytes)}`}>
    <Download size={17} aria-hidden="true" /> Unduh {file.label} <small>{size(file.bytes)}</small>
  </a>;
}

export default async function MateriSalesPage() {
  if (!(await hasSession())) return <main className="ms-gate"><LoginForm /></main>;

  return <main>
    <section className="page-hero ms-hero"><div className="shell">
      <div>
        <h1>Materi sales CorePR</h1>
        <p className="lead">Video, presentasi, dan panduan versi terbaru. Putar atau buka langsung di sini, atau unduh untuk dikirim.</p>
      </div>
      <form action={logout}><button className="btn btn-secondary btn-sm" type="submit">Keluar</button></form>
    </div></section>

    <section className="section ms-section" aria-labelledby="ms-video"><div className="shell">
      <h2 className="section-title" id="ms-video">Video tutorial</h2>
      <div className="ms-videos">
        {SALES_VIDEOS.map(v => <article key={v.file.id} className={`ms-video ms-${v.shape}`}>
          <video controls playsInline preload="none" poster={url(v.poster.id)} src={url(v.file.id)} aria-label={v.title} />
          <h3>{v.title}</h3>
          <p>{v.description}</p>
          <p className="ms-meta">Versi {v.version.slice(1)}, {date(v.updated)}</p>
          <div className="ms-actions"><DownloadButton file={{ ...v.file, label: "video" }} title={v.title} primary /></div>
        </article>)}
      </div>
    </div></section>

    <section className="section section-tint ms-section" aria-labelledby="ms-dokumen"><div className="shell">
      <h2 className="section-title" id="ms-dokumen">Presentasi dan panduan</h2>
      <ul className="ms-docs">
        {SALES_DOCS.map(d => <li key={d.title} className="ms-doc">
          <a className={`ms-cover ms-cover-${d.coverShape}`} href={url(d.preview)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true"><img src={url(d.cover.id)} alt="" loading="lazy" /></a>
          <div>
            <h3>{d.title}</h3>
            <p>{d.description}</p>
            <p className="ms-meta">Versi {d.version.slice(1)}, {date(d.updated)}, {d.pages}{d.internal && <span className="pill pill-wait">Untuk tim, jangan dikirim ke klien</span>}</p>
          </div>
          <div className="ms-actions">
            {d.files.map((f, i) => <DownloadButton key={f.id} file={f} title={d.title} primary={i === 0} />)}
            <a className="textlink" href={url(d.preview)} target="_blank" rel="noopener">Baca di browser <ExternalLink size={15} aria-hidden="true" /></a>
          </div>
        </li>)}
      </ul>
    </div></section>
  </main>;
}
