import Write from "./Write";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { Quote } from "lucide-react";
import { CASE_STUDIES, CLIENT_SECTORS, COVERAGE, STATS, TEAM, TESTIMONIALS, photoSet } from "../lib/proof";
import { insightPhoto } from "../lib/insight-photos";
import { mediaFavicon } from "../lib/media";
import { Split } from "./StoryFaces";

const initials = (n: string) => n.split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
const tanggal = (d: string) => { const t = new Date(d); return isNaN(+t) ? d : t.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }); };

/** Pita angka kredibilitas (tampil bila STATS diisi). */
export function StatsBand() {
  if (!STATS.length) return null;
  return <section className="stats" aria-label="BrandCore dalam angka"><div className="shell">
    <dl className="stats-grid" data-reveal>{STATS.map(s => <div key={s.label}>
      <dt>{s.label}</dt>
      <dd>{s.plain ? <span>{s.value}{s.suffix}</span> : <span data-count={s.value} data-suffix={s.suffix || ""}>{s.value.toLocaleString("id-ID")}{s.suffix}</span>}</dd>
    </div>)}</dl>
    {CLIENT_SECTORS.length > 0 && <div className="sectors-line" data-reveal><span className="muted">Di antaranya:</span>{CLIENT_SECTORS.map(x => <span className="sector-chip" key={x.label}><b>{x.value}</b> {x.label}</span>)}<span className="muted">dan sektor lainnya</span></div>}
  </div></section>;
}

/** Testimoni dan studi kasus (tampil bila salah satunya diisi). */
export function ProofSection({ actor }: { actor?: ReactNode }) {
  if (!TESTIMONIALS.length && !CASE_STUDIES.length) return null;
  return <section className="section" aria-labelledby="bukti-title"><div className="shell"><Split actor={actor} side="right">
    <div className="section-head center" data-reveal><h2 id="bukti-title" className="section-title"><Write text="Apa kata klien kami" /></h2><p>Hasil kerja bersama organisasi yang mengizinkan namanya ditampilkan.</p></div>
    {TESTIMONIALS.length > 0 && <div className="testimonials stagger" data-reveal>{TESTIMONIALS.map(t => <figure className="testimonial" key={t.name}>
      <Quote className="testimonial-mark" size={28} aria-hidden="true" />
      <blockquote>{t.quote}</blockquote>
      <figcaption>
        {t.photo ? <img className="avatar" src={t.photo} alt={"Foto " + t.name} width={44} height={44} /> : <span className="avatar">{initials(t.name)}</span>}
        <span><b>{t.name}</b>{(t.role || t.organization) && <small>{[t.role, t.organization].filter(Boolean).join(", ")}</small>}</span>
        {t.logo && <img className="testimonial-logo" src={t.logo} alt={"Logo " + t.organization} />}
      </figcaption>
    </figure>)}</div>}
    {CASE_STUDIES.length > 0 && <div className="cases stagger" data-reveal>{CASE_STUDIES.map(c => <article className="case card" key={c.title}>
      <span className="pill pill-brand">{c.sector}</span>
      <h3>{c.title}</h3><p className="muted">{c.client}</p>
      <p><b>Tantangan.</b> {c.challenge}</p><p><b>Hasil.</b> {c.result}</p>
      {c.figures && <dl className="figures">{c.figures.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>}
      {c.href && <a className="textlink" href={c.href} target="_blank" rel="noopener noreferrer">Lihat bukti <ArrowUpRight size={15} aria-hidden="true" /></a>}
    </article>)}</div>}
  </Split></div></section>;
}

/** Contoh liputan klien yang sudah tayang (tampil bila COVERAGE diisi). */
export function CoverageSection({ actor }: { actor?: ReactNode }) {
  if (!COVERAGE.length) return null;
  return <section className="section section-tint" aria-labelledby="liputan-title"><div className="shell"><Split actor={actor} side="center">
    <div className="section-head center" data-reveal><h2 id="liputan-title" className="section-title"><Write text="Liputan klien yang sudah tayang" /></h2><p>Setiap tautan bisa Anda buka dan periksa sendiri.</p></div>
    <ul className="coverage stagger" data-reveal>{COVERAGE.map(c => <li key={c.url}><a href={c.url} target="_blank" rel="noopener noreferrer" className="card">
      <span className="coverage-media"><img data-token="" src={mediaFavicon(c.domain)} alt={"Logo " + c.media} width="20" height="20" />{c.media}<small>{tanggal(c.date)}</small></span>
      <b>{c.title}</b>
      <span className="card-link">Baca di {c.domain} <ArrowUpRight size={15} aria-hidden="true" /></span>
    </a></li>)}</ul>
  </Split></div></section>;
}

/** Tim inti (tampil bila TEAM diisi). */
export function TeamSection({ actor }: { actor?: ReactNode }) {
  if (!TEAM.length) return null;
  return <section className="section" aria-labelledby="tim-title"><div className="shell"><Split actor={actor} side="center">
    <div className="section-head center" data-reveal><h2 id="tim-title" className="section-title"><Write text="Orang-orang di balik BrandCore" /></h2><p>Tim pimpinan yang memastikan setiap pekerjaan berjalan sesuai kesepakatan.</p></div>
    <ul className="team stagger" data-reveal>{TEAM.map(m => <li key={m.name} className="card">
      <span className="team-frame"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" pathLength={100} /></svg>{m.photo ? <img className="team-photo" src={m.photo} srcSet={photoSet(m.photo)} sizes="130px" alt={"Foto " + m.name + ", " + m.role + " BrandCore"} width={112} height={112} loading="lazy" decoding="async" /> : <span className="team-photo team-initials">{initials(m.name)}</span>}</span>
      <b>{m.name}</b><small>{m.role}</small><p>{m.bio}</p>
      {m.linkedin && <a className="textlink" href={m.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>}
    </li>)}</ul>
  </Split></div></section>;
}

type Article = { id: string; slug: string; title: string; excerpt: string; category: string; cover_image_url: string | null; published_at: string };
/** Tiga artikel Insights terbaru dari CMS CorePR. */
export async function LatestInsights() {
  let articles: Article[] = [];
  try { const r = await fetch("https://apps.brandcore.id/api/public/insights", { next: { revalidate: 600 } }); if (r.ok) articles = ((await r.json()).articles || []).slice(0, 3); } catch { /* sembunyikan bila gagal */ }
  if (!articles.length) return null;
  return <section className="section" aria-labelledby="insights-title"><div className="shell">
    <div className="section-head split-head" data-reveal>
      <div><h2 id="insights-title" className="section-title"><Write text="Insight terbaru" /></h2><p>Catatan tim BrandCore tentang PR, media, reputasi, dan SEO.</p></div>
      <Link className="btn btn-secondary" href="/insights">Semua artikel <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
    <ul className="articles stagger" data-reveal>{articles.map((a, i) => { const ph = insightPhoto(a); return <li key={a.id}><Link data-actor={i === Math.min(1, articles.length - 1) ? "card" : undefined} href={"/insights/" + a.slug}>
      <img src={ph.src} srcSet={ph.srcSet} sizes="(max-width: 700px) 92vw, 400px" alt={ph.alt} loading="lazy" decoding="async" width={800} height={450} />
      <div><h3>{a.title}</h3><p>{a.excerpt}</p><div className="article-meta"><span>{a.category}</span><span>{tanggal(a.published_at)}</span></div></div>
    </Link></li>; })}</ul>
  </div></section>;
}
