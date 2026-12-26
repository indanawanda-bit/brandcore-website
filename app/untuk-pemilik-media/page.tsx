import KenaliPage, { Block, waLink } from "../components/KenaliPage";
import { Check, WhatsApp } from "../components/Icons";
import Write from "../components/Write";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata("untuk-pemilik-media");

const APPLY = waLink("Halo BrandCore, saya ingin media saya tampil di katalog.\n\nNama media:\nAlamat website:\nNama dan jabatan:\nLayanan (Press Release / Advertorial):\nHarga:");

const SHOWN: [string, string][] = [
  ["Nama dan logo", "Tampil di hasil pencarian, halaman detail, sampai laporan klien."],
  ["Tier, DA/DR, dan Traffic", "Membantu klien menimbang media Anda dengan cepat."],
  ["Topik dan wilayah", "Media daerah dan media khusus lebih mudah ditemukan klien yang tepat."],
  ["Layanan dan ketentuan", "Jumlah kata, link, dan perkiraan tayang tertulis di depan, jadi pesanan yang masuk sudah sesuai."]
];
const SEND = ["Nama media dan alamat website", "Nama, jabatan, dan nomor yang bisa dihubungi", "Layanan yang dibuka dan harganya", "Topik yang tidak bisa Anda terima", "Data Traffic atau DA/DR, bila ada"];
const NOT = ["Situs yang memuat judi, penipuan, atau berita bohong", "Situs yang sudah lama tidak memuat berita baru", "Situs yang mengaku sebagai media lain"];

function Listing() {
  return <div className="kr-face kn-listing" aria-hidden="true"><div className="kr-sheet">
    <div className="kr-sheet-head"><span className="kn-logo">M</span><span><b>Media Anda</b><small>mediaanda.com</small></span></div>
    <ul><li><b>Tier</b><span className="pill pill-brand">Tier 3</span></li><li><b>Topik</b><span>Ekonomi daerah</span></li><li><b>Press Release</b><span>Tersedia</span></li><li><b>Advertorial</b><span>Tersedia</span></li></ul>
    <span className="btn btn-primary btn-sm">Beli</span><p>Contoh ilustrasi</p>
  </div></div>;
}

export default function Page() {
  return <KenaliPage path="untuk-pemilik-media" title="Punya media? Tampilkan di katalog kami"
    lead="Klien BrandCore mencari dan memesan media lewat Katalog Media dan CorePR. Media Anda bisa ada di sana."
    actions={<a className="btn btn-primary btn-lg" href={APPLY} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> Ajukan media Anda</a>}
    face={<Listing />}>
    <Block id="tampil-title" title="Yang dilihat klien tentang media Anda" lead="Semua informasi penting ada di satu tempat, jadi klien bisa memutuskan sebelum bertanya.">
      <dl className="kn-defs" data-reveal>{SHOWN.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
    </Block>
    <section className="section section-tint" aria-labelledby="ajukan-title"><div className="shell kn-two">
      <div data-reveal><h2 className="section-title" id="ajukan-title"><Write text="Kirim ini lewat WhatsApp" /></h2>
        <ul className="checklist">{SEND.map(x => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul>
        <p>Tim kami memeriksa datanya dulu, lalu menghubungi Anda. Harga dan cara pembayaran disepakati bersama sebelum media Anda ditampilkan.</p></div>
      <div className="kn-box" data-reveal><h3>Yang belum bisa kami terima</h3><ul>{NOT.map(x => <li key={x}>{x}</li>)}</ul>
        <p>Isi berita tetap keputusan redaksi Anda. Kalau sebuah materi tidak cocok, Anda bisa meminta perubahan atau menolaknya.</p></div>
    </div></section>
    <section className="section" aria-labelledby="akhir-title"><div className="shell"><div className="cta-panel" data-reveal>
      <div><h2 id="akhir-title"><Write text="Ajukan media Anda sekarang" /></h2><p>Formatnya sudah kami siapkan di WhatsApp, Anda tinggal mengisi.</p></div>
      <div className="actions"><a className="btn btn-light btn-lg" href={APPLY} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> Buka WhatsApp</a></div>
    </div></div></section>
  </KenaliPage>;
}
