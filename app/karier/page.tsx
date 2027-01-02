import Breadcrumbs from "../components/Breadcrumbs";
import Link from "next/link";
import { ArrowRight, Check, ServiceIcon } from "../components/Icons";
import JsonLd from "../components/JsonLd";
import LeadsFace from "../components/LeadsFace";
import PageStory from "../components/PageStory";
import Write from "../components/Write";
import { JOBS, applyHref, type Job } from "../lib/jobs";
import { SITE_URL, pageLd, pageMetadata } from "../lib/seo";

const base = pageMetadata("karier");
const image = `${SITE_URL}/images/lowongan-admin-sales.png`;
/* Gambar lowongan muncul saat tautan halaman ini dibagikan. */
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [{ url: image, width: 1080, height: 1350, alt: "Lowongan kerja Admin Sales di BrandCore" }] },
  twitter: { ...base.twitter, images: [image] }
};

/** Tempat calon pelamar mengenal BrandCore lebih jauh. */
const ABOUT_LINKS = [
  { href: "/services", icon: "/jasa-press-release", label: "Layanan BrandCore", desc: "Yang kami kerjakan untuk klien" },
  { href: "/products/corepr", icon: "/products/corepr", label: "Aplikasi CorePR", desc: "Produk yang akan Anda bantu kenalkan" },
  { href: "/portfolio", icon: "/industries/corporate", label: "Portfolio", desc: "Klien dan berita yang sudah tayang" }
];

function List({ items }: { items: string[] }) {
  return <ul className="checklist">{items.map(x => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>;
}

function Role({ job }: { job: Job }) {
  const apply = applyHref(job);
  const steps: [string, React.ReactNode][] = [
    ["Kirim lamaran", <>Kirim CV dan perkenalan singkat ke <a className="textlink" href={apply}>{job.email}</a> dengan subjek <b>{job.title} - Nama Anda</b>. Ceritakan juga satu pengalaman saat Anda merapikan data atau pekerjaan yang tadinya berantakan.</>],
    ["Wawancara", "Kita berkenalan, lalu membahas jam kerja dan rincian bagi hasil."],
    ["Perjanjian kerja sama", "Semua yang disepakati ditulis dalam perjanjian sebelum Anda mulai."]
  ];
  return <article>
    <section className="page-hero"><div className="shell">
      <Breadcrumbs path="karier" />
      <div className="kr-hero">
        <div>
          <h1><Write now text={`Lowongan kerja: ${job.title}`} /></h1>
          <p className="lead">{job.intro}</p>
          <div className="actions">
            <a className="btn btn-primary btn-lg" href={apply}>Kirim lamaran</a>
            <a className="btn btn-secondary btn-lg" href="#detail">Lihat detail pekerjaan</a>
          </div>
        </div>
        <LeadsFace />
      </div>
    </div></section>

    <section className="section" id="detail"><div className="shell kr-detail">
      <div className="kr-main">
        <section data-reveal><h2><Write text="Yang akan Anda kerjakan" /></h2><ul className="kr-tasks">{job.tasks.map(x => <li key={x}>{x}</li>)}</ul></section>
        <section data-reveal><h2><Write text="Yang kami cari" /></h2><List items={job.needs} /><p className="kr-plus"><b>Nilai tambah, tidak wajib:</b> {job.plus}</p></section>
        <section data-reveal><h2><Write text="Sistem kerja dan penghasilan" /></h2>{job.pay.map(x => <p key={x}>{x}</p>)}</section>
      </div>
      <aside className="kr-side" aria-label="Ringkasan lowongan">
        <strong>{job.title}</strong>
        <dl>{job.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <a className="btn btn-primary btn-lg" href={apply}>Kirim lamaran</a>
        <p>Lowongan dibuka sampai posisi terisi.</p>
      </aside>
    </div></section>

    <section className="section section-tint" aria-labelledby="melamar-title"><div className="shell">
      <div className="section-head" data-reveal><h2 className="section-title" id="melamar-title"><Write text="Cara melamar" /></h2><p>BrandCore tidak memungut biaya apa pun selama proses rekrutmen.</p></div>
      <ol className="kr-steps" data-reveal>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </div></section>

    <section className="section" aria-labelledby="tentang-title"><div className="shell kr-about">
      <div data-reveal><h2 className="section-title" id="tentang-title"><Write text="Tentang BrandCore" /></h2><p>{job.about}</p></div>
      <ul>{ABOUT_LINKS.map(x => <li key={x.href}><Link className="card card-row" href={x.href}><span className="icon-badge"><ServiceIcon href={x.icon} /></span><span><b>{x.label}</b><small>{x.desc}</small></span><ArrowRight className="card-row-arrow" size={18} aria-hidden="true" /></Link></li>)}</ul>
    </div></section>

    <section className="section kr-end" aria-labelledby="akhir-title"><div className="shell"><div className="cta-panel" data-reveal>
      <div><h2 id="akhir-title"><Write text="Merasa cocok dengan posisi ini?" /></h2><p>Kirim CV dan perkenalan singkat Anda ke {job.email}.</p></div>
      <div className="actions"><a className="btn btn-light btn-lg" href={apply}>Kirim lamaran</a></div>
    </div></div></section>
  </article>;
}

export default function KarierPage() {
  const baseLd = pageLd("karier");
  const jobsLd = JOBS.map(job => ({
    "@type": "JobPosting",
    title: job.title,
    description: `${job.intro} ${job.tasks.join(" ")}`,
    datePosted: "2027-01-01",
    employmentType: "CONTRACTOR",
    hiringOrganization: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "BrandCore Indonesia",
      sameAs: SITE_URL
    },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: "Kab. Bogor", addressCountry: "ID" }
    },
    applicantLocationRequirements: { "@type": "Country", name: "Indonesia" },
    directApply: true
  }));
  const karierLd = { ...baseLd, "@graph": [...baseLd["@graph"], ...jobsLd] };

  return <main className="page-story">
    <JsonLd data={karierLd} />
    {JOBS.map(job => <Role key={job.title} job={job} />)}
    {JOBS.length === 0 && <section className="page-hero"><div className="shell">
      <Breadcrumbs path="karier" />
      <h1>Karier di BrandCore</h1><p className="lead">Belum ada lowongan yang dibuka saat ini. Lowongan baru akan tampil di halaman ini.</p>
    </div></section>}
    <PageStory />
  </main>;
}
