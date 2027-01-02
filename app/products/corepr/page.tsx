import Write from "../../components/Write";
import Link from "next/link";
import type { Metadata } from "next";
import { faqLd, OG_IMAGE_URL, pageMetadata, pageLd, SITE_URL as SITE, WA_URL } from "../../lib/seo";
import JsonLd from "../../components/JsonLd";
import Breadcrumbs from "../../components/Breadcrumbs";
import AppDemo from "../../components/demo/AppDemo";
import FareBoard from "../../components/FareBoard";
import Closing from "../../components/Closing";
import PageStory from "../../components/PageStory";
import { ChatFace } from "../../components/StoryFaces";
import { ArrowRight, ArrowUpRight, Plus } from "../../components/Icons";
import { Link2, Database, Smile, FolderKanban, Users, ClipboardList, ScanSearch, CalendarDays, Leaf, Newspaper, ReceiptText, ShoppingCart, FileCheck2 } from "lucide-react";

const FEATURE_ICONS = [Link2, Database, Smile, FolderKanban, Users, ClipboardList, ScanSearch, CalendarDays];

export const metadata: Metadata = pageMetadata("products/corepr");

const features = [
  ["Input publikasi dari URL", "Tempel URL artikel untuk mengekstrak judul, tanggal publikasi, dan identitas media secara otomatis. Hasilnya dapat ditinjau sebelum disimpan."],
  ["Database media & tier", "Cocokkan domain artikel dengan database media organisasi untuk mengisi nama media dan tier jika tersedia."],
  ["Analisis sentimen", "Klasifikasi sentimen dan penjelasan berbantuan AI ketika konten artikel berhasil dianalisis. Hasil yang belum pasti dapat ditinjau tim."],
  ["Manajemen publikasi", "Kelola publikasi, kaitkan dengan press release atau campaign, cari data, periksa duplikasi, dan perbarui informasi."],
  ["Klien & workspace", "Atur klien, organisasi, anggota tim, dan peran akses dalam workspace."],
  ["Pusat laporan", "Konsolidasikan data publikasi dan hasil monitoring untuk mendukung pelaporan PR."],
  ["Monitoring keyword", "Pantau artikel berdasarkan keyword organisasi atau klien dan tinjau hasil pencocokan."],
  ["Aktivitas & kalender PR", "Catat aktivitas PR, rencanakan agenda, dan kelola pekerjaan komunikasi dalam satu alur."]
];

/* Hanya alur yang benar ada di aplikasi (dicek 25 Des 2026). Jangan menulis "satu-satunya" atau "terbesar". */
const shopping = [
  [Newspaper, "Pilih media", "Cari media online atau akun Homeless Media, lalu bandingkan sesuai target Anda."],
  [ReceiptText, "Harga terlihat di depan", "Harga layanan tampil di katalog sebelum Anda memesan."],
  [ShoppingCart, "Masukkan keranjang, bayar", "Pesan beberapa media sekaligus. Bayar dengan Kredit Layanan, transfer BCA, atau QRIS."],
  [FileCheck2, "Pantau sampai tayang", "Lihat status tiap media di Pesanan Saya, lalu unduh laporannya."]
] as const;

const steps = [
  ["Pilih campaign", "Hubungkan publikasi dengan press release atau campaign yang relevan."],
  ["Tempel URL artikel", "Satu URL per baris, hingga 100 URL per batch."],
  ["Ekstraksi otomatis", "CorePR mengambil metadata artikel dan mencocokkan domain media dengan database."],
  ["Tinjau hasil", "Periksa judul, tanggal, media, tier, sentimen, dan tandai data yang perlu diperbaiki."],
  ["Simpan & laporkan", "Simpan publikasi ke workspace dan gunakan datanya untuk monitoring serta laporan."]
];

const roles = [["Owner", "Pemilik workspace"], ["Admin", "Administrasi organisasi"], ["Project Admin", "Koordinasi proyek"], ["Editor", "Mengelola konten & publikasi"], ["Viewer", "Akses baca saja"]];

const audiences = [["PR & digital agency", "Kelola banyak klien, campaign, publikasi, dan laporan dalam workspace yang terstruktur."], ["Corporate communication", "Pantau eksposur media, dokumentasikan aktivitas PR, dan susun insight untuk kebutuhan internal."], ["Pemerintah & institusi", "Organisasikan data pemberitaan, monitoring isu, dan pelaporan komunikasi institusi."]];

const faq = [
  ["Apa itu CorePR?", "CorePR adalah aplikasi manajemen PR yang membantu tim mengurangi pekerjaan operasional PR yang repetitif melalui otomatisasi input publikasi, pengelolaan data media, monitoring, dan pelaporan dalam satu workspace."],
  ["Bagaimana input publikasi otomatis bekerja?", "Pengguna menempelkan URL artikel, satu URL per baris. CorePR mencoba mengekstrak judul, tanggal, dan identitas media, lalu mencocokkan domain dengan Media Database. Hasilnya dapat diperiksa dan diperbaiki sebelum disimpan."],
  ["Apakah CorePR dapat memproses banyak URL sekaligus?", "Modul publikasi saat ini mendukung hingga 100 URL dalam satu batch. URL diproses bertahap dan hasil ekstraksi ditampilkan untuk ditinjau."],
  ["Apakah sentimen artikel otomatis dianalisis?", "CorePR memiliki alur analisis sentimen berbantuan AI untuk artikel yang berhasil diproses. Hasil yang gagal, tidak lengkap, atau perlu verifikasi tetap membutuhkan pemeriksaan pengguna."],
  ["Apakah CorePR bisa mencatat program CSR dan ESG?", "Bisa, sebagai fitur tambahan. Semua paket bisa mencatat program lingkungan, sosial, dan tata kelola. Mulai paket Business ada daftar aturan terkait, hal yang belum terpenuhi, dan laporan ESG PDF. Hasilnya panduan awal, jadi tetap konfirmasikan ke konsultan hukum."],
  ["Siapa yang dapat menggunakan CorePR?", "CorePR dirancang untuk PR agency, tim corporate communication, dan organisasi atau institusi yang mengelola publikasi serta aktivitas komunikasi."],
  ["Apakah data antarorganisasi terpisah?", "CorePR menggunakan struktur workspace organisasi dan kontrol akses berbasis keanggotaan. Konfigurasi database dan kebijakan keamanan tetap perlu diaktifkan dan diuji sebelum penggunaan produksi."]
];

export default function CorePRPage() {
  const baseLd = pageLd("products/corepr");
  const coreprLd = {
    ...baseLd,
    "@graph": [
      ...baseLd["@graph"],
      {
        "@type": "SoftwareApplication",
        name: "CorePR",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        inLanguage: "id-ID",
        url: "https://apps.brandcore.id",
        screenshot: OG_IMAGE_URL,
        description: "Aplikasi manajemen PR, marketplace distribusi press release, AI media monitoring, dan pelaporan publikasi dari BrandCore Indonesia.",
        featureList: features.map(([title]) => title),
        publisher: { "@id": SITE + "/#organization" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "IDR",
          lowPrice: "899000",
          highPrice: "2499000",
          offerCount: 3,
          offers: [
            { "@type": "Offer", name: "CorePR Starter", price: "899000", priceCurrency: "IDR", url: `${SITE}/products/corepr#harga-corepr` },
            { "@type": "Offer", name: "CorePR Business", price: "1390000", priceCurrency: "IDR", url: `${SITE}/products/corepr#harga-corepr` },
            { "@type": "Offer", name: "CorePR Professional", price: "2499000", priceCurrency: "IDR", url: `${SITE}/products/corepr#harga-corepr` }
          ]
        }
      },
      faqLd(faq.map(([q, a]) => ({ q, a })))
    ]
  };
  return (
    <main className="page-story">
      <JsonLd data={coreprLd} />

      <section className="hero hero-sub"><div className="shell hero-grid has-demo">
        <Breadcrumbs path="products/corepr" />
        <div className="hero-copy">
          <h1><Write now text="Aplikasi manajemen PR: kurangi kerja manual," of={9} /> <span className="accent"><Write now text="fokus pada strategi." from={6} of={9} /></span></h1>
          <p className="lead">CorePR membantu tim dan agency mengubah pekerjaan operasional yang berulang menjadi alur kerja yang rapi. Tempel URL artikel untuk mengambil data publikasi otomatis, kelola coverage, tinjau sentimen, dan susun laporan dalam satu workspace.</p>
          <div className="actions">
            <a className="btn btn-primary btn-lg" href="https://apps.brandcore.id/register">Mulai gunakan CorePR <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="btn btn-secondary btn-lg" href="#harga-corepr">Lihat harga</a>
          </div>
        </div>
        <AppDemo script="distribution" caption="Ilustrasi CorePR dengan data contoh: pilih media, bayar, pantau status tayang, lalu unduh laporan." />
      </div></section>

      <section className="section" aria-labelledby="belanja-title">
        <div className="shell">
          <div className="section-head center" data-reveal><h2 className="section-title" id="belanja-title"><Write text="Urusan PR, seperti belanja di marketplace" /></h2><p>Tidak perlu bertanya harga ke media satu per satu. Semuanya dipesan dan dipantau dari CorePR.</p></div>
          <ul className="features features-4 stagger" data-reveal>{shopping.map(([I, t, d]) => <li key={t}><span className="icon-badge"><I size={22} strokeWidth={1.75} aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p></li>)}</ul>
          <p className="center-link"><Link className="textlink" href="/katalog-media">Lihat katalog media <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="otomatis-title">
        <div className="shell split">
          <div>
            <h2 className="section-title" id="otomatis-title"><Write text="Tempel URL, CorePR mengisi datanya" /></h2>
            <p className="section-lead">Tim tetap memeriksa hasil ekstraksi sebelum disimpan atau dilaporkan.</p>
            <ol className="steps stagger" data-reveal>{steps.map(([t, d]) => <li key={t}><span><b>{t}.</b> {d}</span></li>)}</ol>
          </div>
          <figure data-reveal data-actor="card" data-real="" className="extract card" aria-label="Ilustrasi alur ekstraksi URL di CorePR">
            <div className="extract-urls"><small>URL artikel</small>https://news-example.id/brand-update…<br />https://media-example.id/company-news…<br />https://portal-example.id/industry…</div>
            <dl>
              <div><dt>Media</dt><dd>Outlet cocok dengan database</dd></div>
              <div><dt>Judul</dt><dd>Diambil dari artikel</dd></div>
              <div><dt>Tanggal</dt><dd>Tanggal tayang terdeteksi</dd></div>
              <div><dt>Sentimen</dt><dd>Berbantuan AI, perlu ditinjau</dd></div>
              <div><dt>Status</dt><dd><span className="pill pill-ok">Siap ditinjau</span></dd></div>
            </dl>
            <figcaption>Contoh alur. Hasil bergantung pada akses dan metadata sumber artikel.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="fitur" aria-labelledby="fitur-title">
        <div className="shell">
          <div className="section-head center" data-reveal><h2 className="section-title" id="fitur-title"><Write text="Semua kebutuhan kerja PR dalam satu workspace" /></h2><p>Dari input publikasi sampai laporan, supaya waktu tim lebih banyak untuk analisis dan strategi.</p></div>
          <ul className="features features-4 stagger" data-reveal>{features.map(([t, d], i) => { const I = FEATURE_ICONS[i]; return <li key={t}><span className="icon-badge"><I size={22} strokeWidth={1.75} aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p></li>; })}</ul>
          <p className="addon-note"><Leaf size={18} aria-hidden="true" /><span><b>Fitur tambahan: ESG.</b> Catat program lingkungan, sosial (termasuk CSR), dan tata kelola. Mulai paket Business, Anda juga bisa melihat aturan terkait dan mengunduh laporan ESG.</span></p>
        </div>
      </section>

      <section className="section section-tint" id="harga-corepr" aria-labelledby="harga-title">
        <div className="shell">
          <div className="section-head center" data-reveal><h2 className="section-title" id="harga-title"><Write text="Harga CorePR" /></h2><p>Harga langganan per bulan. Pembayaran tahunan hemat 15%.</p></div>
          <div data-reveal><FareBoard showPromo={false} detail /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="untuk-title">
        <div className="shell split">
          <div><h2 className="section-title" id="untuk-title"><Write text="Untuk siapa" /></h2><ul className="mini-cards">{audiences.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul></div>
          <div><h2 className="section-title"><Write text="Peran akses" /></h2><p className="section-lead">Setiap organisasi bekerja di workspace masing-masing, dengan peran yang mengatur tanggung jawab anggota.</p><ul className="roles">{roles.map(([r, d]) => <li key={r}><b>{r}</b><span>{d}</span></li>)}</ul></div>
        </div>
      </section>

      <section className="section section-tint"><div className="shell">
        <section className="faq" aria-labelledby="corepr-faq">
          <div className="faq-side"><div className="faq-intro" data-reveal><h2 className="section-title" id="corepr-faq"><Write text="Pertanyaan tentang CorePR" /></h2><p>Masih ada pertanyaan? Tim kami siap membantu lewat WhatsApp.</p></div><div className="ss-actor"><ChatFace f={{ q: faq[0][0], a: faq[0][1] }} /></div></div>
          <div className="faq-list">{faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<Plus className="faq-icon" size={18} aria-hidden="true" /></summary><p>{a}</p></details>)}</div>
        </section>
      </div></section>

      <Closing title="Beri tim PR lebih banyak ruang untuk berpikir." text="Daftar dan coba alurnya, atau bicarakan dulu kebutuhan tim Anda."
        href={WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya ingin konsultasi tentang CorePR.")}
        second={<a className="btn btn-outline-light btn-lg" href="https://apps.brandcore.id/register">Mulai gunakan CorePR</a>} />
      <PageStory />
    </main>
  );
}
