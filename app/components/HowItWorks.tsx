import { FileText, Send, Radio, ClipboardCheck } from "lucide-react";

const STEPS = [
  { icon: FileText, t: "Susun cerita", d: "Kami bantu menemukan sudut berita dan menulis naskah press release yang layak dimuat." },
  { icon: Send, t: "Pilih & kirim ke media", d: "Pilih media dari katalog sesuai target, atau minta rekomendasi tim dari jaringan 5.000+ media. Harga jelas di depan." },
  { icon: Radio, t: "Tayang di media", d: "Status setiap media terpantau. Tautan artikel tercatat begitu terbit." },
  { icon: ClipboardCheck, t: "Laporan siap dikirim", d: "Laporan berisi tautan dan tanggal tayang, siap diteruskan ke atasan atau klien." }
];

/** Ilustrasi alur kerja: empat tahap yang tersambung garis; garis tergambar saat bagian ini terlihat. */
export default function HowItWorks() {
  return <div className="flow" data-reveal>
    <svg className="flow-line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true">
      <path d="M60 20 H940" pathLength={1} />
    </svg>
    <ol>{STEPS.map(({ icon: I, t, d }, i) => <li key={t} style={{ "--i": i } as React.CSSProperties}>
      <span className="flow-node"><I size={24} strokeWidth={1.75} aria-hidden="true" /><span className="flow-num">{i + 1}</span></span>
      <h3>{t}</h3><p>{d}</p>
    </li>)}</ol>
  </div>;
}
