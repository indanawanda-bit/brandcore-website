import type { Metadata } from "next";
import { Download, ExternalLink } from "lucide-react";
import { SALES_GROUPS, SALES_PROMO_VIDEOS, SALES_VIDEOS, type SalesFile, type SalesVideo } from "../lib/sales-materials";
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
const size = (bytes: number) => bytes < 1_000_000 ? `${Math.ceil(bytes / 1000)} KB` : `${(bytes / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB`;
const date = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function DownloadButton({ file, title, primary }: { file: SalesFile; title: string; primary?: boolean }) {
  return <a className={`btn btn-sm ${primary ? "btn-primary" : "btn-secondary"}`} href={`${url(file.id)}?unduh=1`} aria-label={`Unduh ${title}, ${file.label}, ${size(file.bytes)}`}>
    <Download size={17} aria-hidden="true" /> Unduh {file.label} <small>{size(file.bytes)}</small>
  </a>;
}

function Audience({ internal }: { internal?: boolean }) {
  return internal
    ? <span className="pill pill-wait">Internal, jangan dikirim ke klien</span>
    : <span className="pill pill-ok">Boleh dikirim ke klien</span>;
}

function Videos({ videos }: { videos: SalesVideo[] }) {
  return <div className="ms-videos">
    {videos.map(v => <article key={v.file.id} className={`ms-video ms-${v.shape}`}>
      <video controls playsInline preload="none" poster={url(v.poster.id)} src={url(v.file.id)} aria-label={v.title} />
      <h3>{v.title}</h3>
      <p>{v.description}</p>
      <p className="ms-meta">Versi {v.version.slice(1)}, {date(v.updated)}<Audience /></p>
      <div className="ms-actions"><DownloadButton file={{ ...v.file, label: "video" }} title={v.title} primary /></div>
    </article>)}
  </div>;
}

const TABS = [{ id: "video", title: "Video" }, ...SALES_GROUPS];

export default async function MateriSalesPage() {
  if (!(await hasSession())) return <main className="ms-gate"><LoginForm /></main>;

  return <main>
    <section className="page-hero ms-hero"><div className="shell">
      <div>
        <h1>Materi sales CorePR</h1>
        <p className="lead">Semua bahan jualan versi terbaru. Cek labelnya dulu sebelum mengirim ke klien.</p>
      </div>
      <form action={logout}><button className="btn btn-secondary btn-sm" type="submit">Keluar</button></form>
    </div></section>

    <nav className="ms-nav" aria-label="Kategori materi"><div className="shell">
      {TABS.map(t => <a key={t.id} href={`#${t.id}`}>{t.title}</a>)}
    </div></nav>

    <section className="section ms-section" id="video" aria-labelledby="ms-video"><div className="shell">
      <h2 className="section-title" id="ms-video">Video promo 40 detik</h2>
      <Videos videos={SALES_PROMO_VIDEOS} />
      <h2 className="section-title ms-next">Video tutorial</h2>
      <Videos videos={SALES_VIDEOS} />
    </div></section>

    {SALES_GROUPS.map((g, n) => <section key={g.id} id={g.id} className={`section ms-section${n % 2 ? "" : " section-tint"}`} aria-labelledby={`ms-${g.id}`}><div className="shell">
      <h2 className="section-title" id={`ms-${g.id}`}>{g.title}</h2>
      <ul className="ms-docs">
        {g.docs.map(d => {
          const cover = <img src={url(d.cover.id)} alt="" loading="lazy" />;
          return <li key={d.title} className="ms-doc">
            {d.preview
              ? <a className={`ms-cover ms-cover-${d.coverShape}`} href={url(d.preview)} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">{cover}</a>
              : <div className={`ms-cover ms-cover-${d.coverShape}`}>{cover}</div>}
            <div>
              <h3>{d.title}</h3>
              <p>{d.description}</p>
              <p className="ms-meta">Versi {d.version.slice(1)}, {date(d.updated)}, {d.pages}<Audience internal={d.internal} /></p>
            </div>
            <div className="ms-actions">
              {d.files.map((f, i) => <DownloadButton key={f.id} file={f} title={d.title} primary={i === 0} />)}
              {d.preview && <a className="textlink" href={url(d.preview)} target="_blank" rel="noopener">Baca di browser <ExternalLink size={15} aria-hidden="true" /></a>}
            </div>
          </li>;
        })}
      </ul>
    </div></section>)}
  </main>;
}
