import Link from "next/link";
import Closing from "../components/Closing";
import KenaliPage, { Block, waLink } from "../components/KenaliPage";
import { WhatsApp } from "../components/Icons";
import { faqLd, pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("kalau-berita-tidak-tayang");

const CASES: { status: string; tone: "wait" | "brand" | "bad"; title: string; text: string; next: string }[] = [
  { status: "Proses publikasi", tone: "brand", title: "Belum tayang, masih diproses", text: "Setiap media punya jadwal sendiri. Press Release umumnya butuh sekitar 5 hari kerja, Advertorial 1–2 hari kerja.", next: "Pantau di Pesanan Saya. Kalau sudah lewat dari perkiraan, tanyakan ke admin lewat WhatsApp." },
  { status: "Perlu revisi", tone: "wait", title: "Redaksi meminta perubahan", text: "Biasanya soal judul, data yang kurang, atau kalimat yang terlalu promosi.", next: "Baca catatannya di pesanan, lalu kirim perbaikannya. Tim kami membantu bila perlu." },
  { status: "Ditolak media", tone: "bad", title: "Media tidak bisa memuatnya", text: "Redaksi berhak menolak materi yang tidak sesuai dengan aturan medianya.", next: "Anda yang menentukan: pindah ke media lain, atau dana untuk media itu dikembalikan 100%." }
];
/** Kebijakan dari pemilik (26 Des 2026). Klien memilih sendiri di Pesanan Saya (CorePR PR #220). Dana dan sisa selisih: pesanan BCA/QRIS ke rekening, pesanan Kredit Layanan kembali jadi kredit kecuali klien memilih rekening (PR #221). */
const SWAP: [string, string][] = [
  ["Harganya sama", "Langsung kami proses, tanpa biaya tambahan."],
  ["Lebih mahal", "Anda cukup membayar selisihnya."],
  ["Lebih murah", "Sisanya kembali ke Anda."]
];
const REFUND: [string, string][] = [
  ["Transfer BCA atau QRIS", "Kami transfer ke rekening Anda."],
  ["Kredit Layanan", "Langsung kembali jadi kredit, atau ke rekening kalau Anda memilihnya."]
];
const AVOID: [string, string][] = [
  ["Judul yang berisi iklan", "Untuk Press Release, tulis kabarnya. Simpan ajakan membeli untuk Advertorial."],
  ["Klaim tanpa bukti", "Kata seperti terbaik atau nomor satu perlu sumber yang bisa dicek."],
  ["Topik yang dibatasi media", "Media bisa menolak produk atau topik tertentu, misalnya judi online dan minuman keras. Tanyakan ke tim kami sebelum memesan."]
];

function Status() {
  return <div className="kr-face kn-status" aria-hidden="true"><div className="kr-sheet">
    <div className="kr-sheet-head"><img src="/brandcore-logo.png" alt="" width="138" height="155" /><span><b>Pesanan Saya</b><small>4 media dipesan</small></span></div>
    <ul><li><b>Media A</b><span className="pill pill-ok">Berhasil tayang</span></li><li><b>Media B</b><span className="pill pill-ok">Berhasil tayang</span></li><li><b>Media C</b><span className="pill pill-wait">Perlu revisi</span></li><li><b>Media D</b><span className="pill pill-bad">Ditolak media</span></li></ul>
    <p>Contoh ilustrasi</p>
  </div><div className="kr-toast"><span><b>Dana Media D kembali</b><small>100%, tanpa potongan</small></span></div></div>;
}

export default function Page() {
  const guaranteeFaq = faqLd([
    { q: "Apa yang terjadi jika press release gagal tayang atau ditolak media?", a: "Anda memiliki dua pilihan langsung di menu Pesanan Saya di CorePR: pindah ke media lain (jika harganya sama tanpa biaya tambahan, lebih mahal bayar selisihnya, lebih murah sisanya kembali) atau ajukan pengembalian dana 100% tanpa potongan." },
    { q: "Bagaimana proses pengembalian dana (refund) 100%?", a: "Untuk pembayaran lewat Transfer BCA atau QRIS, dana ditransfer kembali ke rekening Anda. Untuk pembayaran memakai Kredit Layanan, dana langsung kembali menjadi kredit atau dapat ditransfer ke rekening jika Anda memilihnya." },
    { q: "Mana layanan yang bergaransi tayang?", a: "Sebagian besar Advertorial di katalog BrandCore bergaransi tayang selama produk dan isi sesuai kebijakan redaksi. Press Release tidak bergaransi karena redaksi menilainya sebagai berita (perkiraan peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%)." }
  ]);
  return <KenaliPage path="kalau-berita-tidak-tayang" title="Kalau berita Anda tidak tayang"
    lead="Tidak semua materi langsung dimuat. Ini yang terjadi pada pesanan dan dana Anda di setiap keadaan."
    actions={<a className="btn btn-primary btn-lg" href="#keadaan">Lihat penjelasannya</a>} face={<Status />}
    extraLd={[guaranteeFaq]}>
    <div id="keadaan"><Block id="keadaan-title" title="Lihat dulu statusnya di CorePR">
      <ul className="kn-cases">{CASES.map(c => <li key={c.status} data-reveal><span className={`pill pill-${c.tone}`}>{c.status}</span><div><h3>{c.title}</h3><p>{c.text}</p></div><div><h4>Selanjutnya</h4><p>{c.next}</p></div></li>)}</ul>
    </Block></div>
    <Block tint id="pilihan-title" title="Gagal tayang? Anda punya dua pilihan" lead="Berlaku untuk setiap media di pesanan Anda yang akhirnya tidak memuat berita.">
      <div className="kn-choices" data-reveal>
        <section><h3>Pindah ke media lain</h3><p>Buka Pesanan Saya di CorePR, tekan Ganti media di media yang gagal tayang, lalu pilih penggantinya.</p>
          <dl>{SWAP.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
        <section><h3>Dana kembali 100%</h3><p>Pilih refund di Pesanan Saya. Seluruh yang Anda bayar untuk media itu kembali tanpa potongan. Tujuannya mengikuti cara Anda membayar.</p>
          <dl>{REFUND.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></section>
      </div>
      <p className="kn-next"><a className="btn btn-primary" href={waLink("Halo BrandCore, berita saya gagal tayang dan saya butuh saran media pengganti.\n\nNomor pesanan:\nMedia:")} target="_blank" rel="noopener noreferrer"><WhatsApp /> Minta saran media pengganti</a></p>
    </Block>
    <Block id="garansi-title" title="Mana yang bergaransi tayang?" lead="Sebagian besar Advertorial di katalog kami bergaransi tayang, selama produk dan isinya sesuai kebijakan redaksi. Press Release tidak, karena redaksi menilai isinya sebagai berita. Keterangannya tertulis di Detail setiap media sebelum Anda membayar. Peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%. Angka ini perkiraan, bukan jaminan.">
      <p><Link className="btn btn-secondary" href="/katalog-media">Cek di Katalog Media</Link></p>
    </Block>
    <Block tint id="hindari-title" title="Yang paling sering membuat rilis tertahan">
      <dl className="kn-defs kn-defs-3" data-reveal>{AVOID.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </Block>
    <Closing title="Ingin naskahnya dicek dulu?" text="Kirim draf Anda, kami beri tahu bagian yang perlu dirapikan sebelum dipesan." href={waLink("Halo BrandCore, saya ingin naskah saya dicek dulu sebelum memesan media.")} />
  </KenaliPage>;
}
