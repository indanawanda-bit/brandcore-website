const S = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/* Bentuk ikon mengikuti lucide (FileText, Send, Radio, ClipboardCheck), dipecah supaya tiap bagiannya bisa bergerak. */
const STEPS = [
  { t: "Susun cerita", d: "Kami bantu menemukan sudut berita dan menulis naskah press release yang layak dimuat.",
    icon: <svg {...S}><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path className="fi-l1" pathLength={1} d="M8 9h2" /><path className="fi-l2" pathLength={1} d="M8 13h8" /><path className="fi-l3" pathLength={1} d="M8 17h8" /></svg> },
  { t: "Pilih & kirim ke media", d: "Pilih media dari katalog sesuai target, atau minta rekomendasi tim dari jaringan 5.000+ media. Harga jelas di depan.",
    icon: <svg {...S} className="fi-plane"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></svg> },
  { t: "Tayang di media", d: "Status setiap media terpantau. Tautan artikel tercatat begitu terbit.",
    icon: <svg {...S}><g className="fi-w2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" /><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" /></g><g className="fi-w1"><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" /><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" /></g><circle cx="12" cy="12" r="2" /></svg> },
  { t: "Laporan siap dikirim", d: "Laporan berisi tautan dan tanggal tayang, siap diteruskan ke atasan atau klien.",
    icon: <svg {...S}><rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path className="fi-check" pathLength={1} d="m9 14 2 2 4-4" /></svg> }
];

/**
 * Alur kerja: satu rilis berjalan dari langkah 1 sampai 4, lalu berulang (jam bersama --flow-t).
 * Semua gerak ada di globals.css (.flow); tanpa JavaScript atau dengan reduced motion tampil diam dan lengkap.
 */
export default function HowItWorks() {
  return <div className="flow" data-reveal>
    <ol>{STEPS.map(({ icon, t, d }, i) => <li key={t} style={{ "--i": i } as React.CSSProperties}>
      <span className="flow-node"><span className="flow-ic">{icon}</span><span className="flow-num">{i + 1}</span></span>
      {i < STEPS.length - 1 && <span className="flow-link" aria-hidden="true"><i className="flow-fill" /><i className="flow-run" /></span>}
      <div className="flow-text"><h3>{t}</h3><p>{d}</p></div>
    </li>)}</ol>
  </div>;
}
