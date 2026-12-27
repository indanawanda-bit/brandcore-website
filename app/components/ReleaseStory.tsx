"use client";
import Write from "./Write";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MEDIA_NETWORK, mediaFavicon } from "../lib/media";
import { Check, Pause, Play } from "./Icons";

const STEPS = [
  { t: "Susun cerita", d: "Kami bantu menemukan sudut berita dan menulis naskah press release yang layak dimuat." },
  { t: "Pilih & kirim ke media", d: "Pilih media dari katalog sesuai target, atau minta rekomendasi tim dari jaringan 5.000+ media. Harga jelas di depan." },
  { t: "Tayang di media", d: "Status setiap media terpantau. Tautan artikel tercatat begitu terbit." },
  { t: "Laporan siap dikirim", d: "Laporan berisi tautan dan tanggal tayang, siap diteruskan ke atasan atau klien." }
];
const MEDIA = MEDIA_NETWORK.slice(0, 6);
const TITLE = ["Perusahaan Anda", "Luncurkan Layanan Baru"];
const BODY = ["Perusahaan Anda resmi meluncurkan layanan", "baru untuk pelanggan di seluruh Indonesia.", "Layanan ini hadir setelah melihat kebutuhan", "pelanggan yang terus berkembang."];
const QUOTE = ["“Kami ingin lebih dekat dengan pelanggan,”", "ujar pimpinan Perusahaan Anda."];
const CLOSE = ["Informasi lengkap dan cara mendaftar tersedia", "di situs resmi Perusahaan Anda."];

/** Garis dari lembar rilis ke tiap media: lebar (panggung 600x500) dan sempit (panggung 440x460). */
const WIDE = MEDIA.map((_, i) => { const y = 76 + i * 69.6; return `M218 250 C275 250 275 ${y} 330 ${y}`; });
const NARROW = MEDIA.map((_, i) => { const x = i % 2 ? 327 : 113, y = 236 + Math.floor(i / 2) * 68; return `M220 178 C220 ${y - 20} ${x} 200 ${x} ${y}`; });

/**
 * Satu rilis diikuti dari naskah sampai laporan. Lembar yang sama berpindah peran di tiap langkah.
 * Perpindahan langkah mengikuti selesainya animasi bilah (onAnimationEnd), jadi jeda di CSS ikut menjeda alurnya.
 * Reduced motion: tidak berputar sendiri, langkah tetap bisa dipilih.
 */
export default function ReleaseStory() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [live, setLive] = useState<boolean>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const line = (text: string, i: number, cls = "") => <span key={text} className={"rs-line " + cls} style={{ "--l": i } as CSSProperties}>{text}</span>;

  return <div className="rs" ref={ref} data-step={step} data-live={live} data-paused={paused || undefined}>
    <div className="rs-copy">
      <div data-reveal>
        <h2 id="alur-title" className="section-title"><Write text="Dari naskah sampai laporan, dalam satu alur" /></h2>
        <p className="rs-lead">Anda tahu posisi setiap rilis: sedang ditulis, sudah dikirim, atau sudah tayang.</p>
      </div>
      <ol className="rs-steps">{STEPS.map((s, i) => <li key={s.t} data-on={i === step || undefined}>
        <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => setStep(i)}>
          <span className="rs-num">{i + 1}</span><span className="rs-name">{s.t}</span>
          <span className="rs-track" aria-hidden="true">{i === step && <i onAnimationEnd={() => setStep((i + 1) % STEPS.length)} />}</span>
        </button>
        <div className="rs-desc"><p>{s.d}</p></div>
      </li>)}</ol>
    </div>

    <div className="rs-stage" data-reveal data-actor="maroon">
      <div className="rs-scene" aria-hidden="true">
        {[WIDE, NARROW].map((set, k) => <svg key={k} className={"rs-wires " + (k ? "rs-narrow" : "rs-wide")} viewBox={k ? "0 0 440 460" : "0 0 600 500"} fill="none">
          {set.map((d, i) => <g key={d} style={{ "--m": i } as CSSProperties}><path className="rs-wire" pathLength={1} d={d} /><path className="rs-pulse" pathLength={1} d={d} /></g>)}
        </svg>)}

        <ul className="rs-media">{MEDIA.map(([name, domain], i) => <li key={domain} style={{ "--m": i, "--col": i % 2, "--row": Math.floor(i / 2) } as CSSProperties}>
          <img src={mediaFavicon(domain)} alt={"Logo " + name} width="32" height="32" />
          <span><b>{name}</b><span className="rs-status"><em className="rs-sent">Terkirim</em><em className="rs-up">Tayang</em></span></span>
          <i className="rs-tick"><Check strokeWidth={3} /></i>
        </li>)}</ul>

        <div className="rs-sheet">
          <div className="rs-bar"><i /><i /><i /><span>media-online.id/layanan-baru</span></div>
          <div className="rs-page rs-draft">
            <span className="rs-kind">Press release</span>
            <strong>{TITLE.map((t, i) => line(t, i))}</strong>
            <p>{BODY.map((t, i) => line(t, i + 2))}</p>
            <p>{QUOTE.map((t, i) => line(t, i + 6))}</p>
            <p>{CLOSE.map((t, i) => line(t, i + 8))}</p>
          </div>
          <div className="rs-page rs-report">
            <div className="rs-rhead"><img src="/brandcore-logo.png" alt="" width="138" height="155" /><span><b>Laporan Publikasi</b><small>Perusahaan Anda</small></span></div>
            <div className="rs-sum"><b>6</b><span>dari 6 media<br />sudah tayang</span></div>
            <ul>{MEDIA.map(([name, domain], i) => <li key={domain} style={{ "--m": i } as CSSProperties}><img src={mediaFavicon(domain)} alt={"Logo " + name} width="32" height="32" /><b>{name}</b><u>Buka tautan</u></li>)}</ul>
          </div>
          <span className="rs-note rs-note-link"><Check strokeWidth={3} /> Tautan artikel tercatat</span>
          <span className="rs-note rs-note-pdf"><Check strokeWidth={3} /> PDF siap dikirim</span>
        </div>
      </div>
      <span className="rs-example">Contoh ilustrasi</span>
      <button type="button" className="rs-pause" onClick={() => setPaused(p => !p)} aria-label={paused ? "Putar animasi" : "Jeda animasi"}>{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</button>
    </div>
  </div>;
}
