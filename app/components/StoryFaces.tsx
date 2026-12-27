import type { CSSProperties, ReactNode } from "react";
import { MEDIA_NETWORK, mediaFavicon, mediaName } from "../lib/media";
import { COVERAGE, TEAM, photoSet } from "../lib/proof";
import { HOME_FAQ, type Faq } from "../lib/seo";
import { Check, FileText, Newspaper } from "./Icons";

/**
 * Bentuk-bentuk pemeran utama beranda (lihat storyFlight.ts). Semuanya ilustrasi (aria-hidden),
 * memakai nama media, judul liputan, dan foto yang memang sudah ada di website.
 */

/** Benda cerita di satu sisi dan isi di sisi lain, atau di tengah dengan isi di kiri dan kanannya. */
export function Split({ actor, side, phone, className = "", children }: { actor?: ReactNode; side: "left" | "right" | "center"; phone?: boolean; className?: string; children: ReactNode }) {
  if (!actor) return <>{children}</>;
  return <div className={`ss ss-${side} ${className}`}>
    <div className={"ss-actor" + (phone ? " ss-phone" : "")}>{actor}</div>
    <div className="ss-main">{children}</div>
  </div>;
}

const tick = (i = 0) => <i className="sf-tick" style={{ "--i": i } as CSSProperties}><Check strokeWidth={3} /></i>;
const logo = (domain: string, token = true) => <img src={mediaFavicon(domain)} alt={"Logo " + mediaName(domain)} width="32" height="32" data-token={token ? "" : undefined} />;
const Head = ({ title, sub }: { title: string; sub: string }) => <div className="sf-head"><img src="/brandcore-logo.png" alt="" width="138" height="155" /><span><b>{title}</b><small>{sub}</small></span></div>;

/** Lembar laporan: hasil dari alur rilis di bagian sebelumnya. */
export function ReportFace() {
  return <div className="sf" data-actor="card" aria-hidden="true"><div className="sf-in">
    <Head title="Laporan Publikasi" sub="Perusahaan Anda" />
    <div className="sf-sum"><b>6</b><span>dari 6 media<br />sudah tayang</span></div>
    <ul className="sf-rows">{MEDIA_NETWORK.slice(0, 6).map(([name, domain], i) => <li key={domain}>{logo(domain)}<b>{name}</b>{tick(i)}</li>)}</ul>
    <p className="sf-foot">Contoh ilustrasi</p>
  </div></div>;
}

/** Dinding media: rilis menyebar ke jaringan. */
export function WallFace() {
  return <div className="sf sf-wall" data-actor="maroon" aria-hidden="true"><ul>{MEDIA_NETWORK.slice(0, 30).map(([, domain], i) => {
    const near = i % 5 === 2 || i % 7 === 3;
    return <li key={domain} style={{ "--i": (i % 6) + Math.floor(i / 6) } as CSSProperties}>{logo(domain, i % 5 < 2)}{near && tick(i % 6)}</li>;
  })}</ul></div>;
}

/** Laporan dikirim ke klien. */
export function DeliveryFace() {
  return <div className="sf sf-delivery" data-actor="card" aria-hidden="true"><div className="sf-in">
    <Head title="Laporan siap dikirim" sub="Untuk atasan atau klien" />
    <div className="sf-file"><FileText strokeWidth={1.5} /><span><b>Laporan Publikasi.pdf</b><small>Contoh ilustrasi</small></span></div>
    <ul className="sf-rows">{["Nama media", "Tautan artikel", "Tanggal tayang"].map((t, i) => <li key={t}>{tick(i)}<b>{t}</b></li>)}</ul>
  </div></div>;
}

/** Artikel klien yang sudah tayang, dibuka di peramban. */
export function ArticleFace() {
  const c = COVERAGE[0]; if (!c) return null;
  return <div className="sf sf-article" data-actor="card" aria-hidden="true">
    <div className="sf-bar"><i /><i /><i /><span>{c.domain}</span></div>
    <div className="sf-in">
      <div className="sf-pub">{logo(c.domain, false)}<b>{c.media}</b></div>
      <strong>{c.title}</strong>
      <div className="sf-lines"><i /><i /><i /><i /><i /></div>
      <span className="sf-live">{tick()} Sudah tayang</span>
    </div>
  </div>;
}

/** Sampul laporan yang berganti warna untuk tiap jenis organisasi. */
export function CoverFace() {
  return <div className="sf sf-cover" data-actor="maroon" aria-hidden="true">{["Perusahaan Anda", "Instansi Anda", "Klien agensi Anda"].map((t, i) => <div className="sf-sheet" key={t} style={{ "--i": i } as CSSProperties}>
    <small>Laporan Publikasi</small><b>{t}</b><span><i /><i /><i /></span>
  </div>)}</div>;
}

/** Lembar kerja yang diperiksa tim. */
export function ReviewFace() {
  return <div className="sf" data-actor="card" aria-hidden="true"><div className="sf-in">
    <Head title="Rilis Anda" sub="Diperiksa di setiap langkah" />
    <ul className="sf-rows">{["Sudut berita dan naskah", "Daftar media dan harga", "Tautan yang sudah tayang", "Laporan untuk Anda"].map((t, i) => <li key={t}>{tick(i)}<b>{t}</b></li>)}</ul>
    <div className="sf-people">{TEAM.filter(m => m.photo).map(m => <img key={m.name} src={m.photo} srcSet={m.photo && photoSet(m.photo)} sizes="80px" alt="" width="112" height="112" />)}<span>Didampingi tim BrandCore</span></div>
  </div></div>;
}

/** Percakapan tanya jawab, isinya sama dengan FAQ. */
export function ChatFace({ f = HOME_FAQ[3] }: { f?: Faq }) {
  return <div className="sf sf-chat" data-actor="card" aria-hidden="true">
    <div className="sf-chat-top"><img src="/brandcore-logo.png" alt="" width="138" height="155" /><b>BrandCore Indonesia</b></div>
    <p className="me">{f.q}</p><p>{f.a}</p>
  </div>;
}

/** Penutup cerita: naskah, artikel tayang, laporan, dan logo media berkumpul di satu kartu. */
export function GatherFace() {
  const pieces = [
    { t: "Naskah", el: <><i /><i /><i /><i /></> },
    { t: "Sudah tayang", el: <Newspaper strokeWidth={1.5} /> },
    { t: "Laporan", el: <FileText strokeWidth={1.5} /> }
  ];
  return <div className="sf sf-gather" data-actor="card" data-gather="" aria-hidden="true"><div className="sf-in">
    <Head title="Laporan Publikasi" sub="Perusahaan Anda" />
    <ul className="gf-pieces">{pieces.map((p, i) => <li key={p.t} style={{ "--i": i } as CSSProperties}><span>{p.el}</span><b>{p.t}</b>{tick(i + 3)}</li>)}</ul>
    <ul className="gf-media">{MEDIA_NETWORK.slice(0, 12).map(([, domain], i) => <li key={domain} style={{ "--i": i } as CSSProperties}>{logo(domain)}</li>)}</ul>
    <p className="sf-foot">Contoh ilustrasi</p>
  </div></div>;
}
