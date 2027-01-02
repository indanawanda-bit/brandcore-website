import Link from "next/link";
import Closing from "../components/Closing";
import AppDemo from "../components/demo/AppDemo";
import KenaliPage, { Block, waLink } from "../components/KenaliPage";
import { ArrowRight } from "../components/Icons";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("perjalanan-rilis");

/** Nama status sama persis dengan yang tampil di menu Pesanan Saya di CorePR. */
const STAGES: { name: string; you: string; us: string; status: string; tone: "wait" | "brand" | "ok" }[] = [
  { name: "Media dipilih", you: "Pilih media dari katalog, atau sebutkan topik dan anggaran Anda.", us: "Memberi rekomendasi media kalau Anda minta dibantu.", status: "Menunggu pembayaran", tone: "wait" },
  { name: "Pesanan dibayar", you: "Bayar dengan Kredit Layanan, Transfer BCA, atau QRIS.", us: "Memeriksa bukti bayar, lalu membuka pesanan.", status: "Menunggu antrean", tone: "wait" },
  { name: "Materi masuk", you: "Kirim naskah, foto, dan kutipan. Belum punya naskah? Kirim poin-poinnya.", us: "Memeriksa materi dan merapikannya sebelum dikirim.", status: "Materi disiapkan", tone: "brand" },
  { name: "Di tangan redaksi", you: "Jawab bila redaksi meminta data atau perubahan.", us: "Mengirim ke media dan mengabari Anda kalau ada catatan.", status: "Dikirim ke media", tone: "brand" },
  { name: "Jadi berita", you: "Buka tautannya, unduh laporannya, bagikan ke atasan atau klien.", us: "Mencatat tautan artikel di pesanan Anda.", status: "Berhasil tayang", tone: "ok" }
];

const PREPARE: [string, string][] = [
  ["Satu kabar utama", "Apa yang baru, dalam satu kalimat. Kalau ada dua kabar, sebaiknya jadi dua rilis."],
  ["Angka dan tanggal", "Data yang bisa dicek membuat redaksi lebih yakin memuatnya."],
  ["Kutipan narasumber", "Nama lengkap, jabatan, dan ucapan yang sudah disetujui orangnya."],
  ["Foto yang layak muat", "Foto asli dan tajam, lengkap dengan keterangan siapa dan di mana."]
];

export default function Page() {
  const howToLd = {
    "@type": "HowTo",
    name: "Cara Menerbitkan Press Release di Media Online lewat BrandCore & CorePR",
    description: "Alur penerbitan press release dari pemilihan media hingga laporan tautan tayang di CorePR.",
    step: STAGES.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: `${s.you} ${s.us}`
    }))
  };
  return <KenaliPage path="perjalanan-rilis" title="Perjalanan satu rilis, dari bahan sampai jadi berita"
    lead="Lihat siapa mengerjakan apa di setiap tahap, dan status apa yang muncul di layar Anda."
    actions={<><Link className="btn btn-primary btn-lg" href="/katalog-media">Buka Katalog Media</Link><a className="btn btn-secondary btn-lg" href="#tahap">Lihat tahapnya</a></>}
    face={<AppDemo script="distribution" caption="Ilustrasi CorePR dengan data contoh." />}
    extraLd={[howToLd]}>
    <div id="tahap"><Block id="tahap-title" title="Siapa mengerjakan apa" lead="Statusnya bisa Anda lihat kapan saja di menu Pesanan Saya di CorePR.">
      <table className="kn-table kn-stages">
        <thead><tr><th scope="col">Tahap</th><th scope="col">Anda</th><th scope="col">Tim BrandCore</th><th scope="col">Status di CorePR</th></tr></thead>
        <tbody>{STAGES.map(s => <tr key={s.name}><th scope="row">{s.name}</th><td data-label="Anda">{s.you}</td><td data-label="Tim BrandCore">{s.us}</td><td data-label="Status di CorePR"><span className={`pill pill-${s.tone}`}>{s.status}</span></td></tr>)}</tbody>
      </table>
    </Block></div>
    <Block tint id="siap-title" title="Empat bahan yang membuat rilis lancar" lead="Semakin lengkap bahannya di awal, semakin sedikit bolak-baliknya.">
      <dl className="kn-defs" data-reveal>{PREPARE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      <p className="kn-next"><Link className="textlink" href="/press-release-atau-advertorial">Bingung memilih Press Release atau Advertorial? <ArrowRight size={16} aria-hidden="true" /></Link></p>
    </Block>
    <Closing title="Sudah punya kabar untuk diterbitkan?" text="Ceritakan ke tim kami, atau langsung pilih medianya di CorePR." href={waLink("Halo BrandCore, saya punya kabar yang ingin diterbitkan di media.")} />
  </KenaliPage>;
}
