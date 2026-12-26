import Breadcrumbs from "../components/Breadcrumbs";
import { Check } from "../components/Icons";
import JsonLd from "../components/JsonLd";
import Write from "../components/Write";
import { JOBS, applyHref } from "../lib/jobs";
import { SITE_URL, pageLd, pageMetadata } from "../lib/seo";

const base = pageMetadata("karier");
const image = `${SITE_URL}/images/lowongan-admin-sales.png`;
/* Gambar lowongan muncul saat tautan halaman ini dibagikan. */
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [{ url: image, width: 1080, height: 1350, alt: "Lowongan kerja Admin Sales di BrandCore" }] },
  twitter: { ...base.twitter, images: [image] }
};

function List({ items }: { items: string[] }) {
  return <ul className="checklist">{items.map(x => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>;
}

export default function KarierPage() {
  return <main>
    <JsonLd data={pageLd("karier")} />
    {JOBS.map(job => <article key={job.title}>
      <section className="page-hero"><div className="shell">
        <Breadcrumbs path="karier" />
        <div className="page-hero-copy">
          <h1><Write now text={`Lowongan kerja: ${job.title}`} /></h1>
          <p className="lead">{job.intro}</p>
          <ul className="job-facts">{job.facts.map(([k, v]) => <li key={k}><small>{k}</small><b>{v}</b></li>)}</ul>
          <div className="actions"><a className="btn btn-primary btn-lg" href={applyHref(job)}>Kirim lamaran</a></div>
        </div>
      </div></section>
      <div className="doc"><div className="shell">
        <section className="doc-section"><h2>Tentang BrandCore</h2><div className="doc-body"><p>{job.about}</p></div></section>
        <section className="doc-section"><h2>Yang akan Anda kerjakan</h2><div className="doc-body"><List items={job.tasks} /></div></section>
        <section className="doc-section"><h2>Yang kami cari</h2><div className="doc-body"><List items={job.needs} /><p><b>Nilai tambah, tidak wajib:</b> {job.plus}</p></div></section>
        <section className="doc-section"><h2>Sistem kerja dan penghasilan</h2><div className="doc-body">{job.pay.map(x => <p key={x}>{x}</p>)}</div></section>
        <section className="doc-section"><h2>Cara melamar</h2><div className="doc-body">
          <p>Kirim CV dan perkenalan singkat ke <a className="textlink" href={applyHref(job)}>{job.email}</a> dengan subjek <b>{job.title} - Nama Anda</b>. Ceritakan juga satu pengalaman saat Anda merapikan data atau pekerjaan yang tadinya berantakan.</p>
          <p>Lowongan dibuka sampai posisi terisi. BrandCore tidak memungut biaya apa pun selama proses rekrutmen.</p>
        </div></section>
      </div></div>
    </article>)}
  </main>;
}
