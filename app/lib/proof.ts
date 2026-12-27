/**
 * BUKTI NYATA untuk beranda dan halaman Portfolio.
 * Isi HANYA dengan data asli yang sudah disetujui klien. Setiap bagian otomatis
 * tampil di website begitu array-nya berisi, dan tersembunyi selama kosong.
 * Contoh pengisian ada di komentar di atas setiap array.
 */

/** Angka kredibilitas, tampil sebagai pita angka di bawah logo klien. Ideal 3–4 angka.
 * Contoh: { value: 250, suffix: "+", label: "Klien dilayani" }
 *         { value: 1200, suffix: "+", label: "Rilis tayang di media" }
 *         { value: 2019, suffix: "", label: "Berdiri sejak", plain: true }   // plain: tanpa animasi hitung
 */
export type Stat = { value: number; suffix?: string; label: string; plain?: boolean };
export const STATS: Stat[] = [
  { value: 200, label: "Klien dilayani" },
  { value: 5000, suffix: "+", label: "Media dalam jaringan distribusi" }
];

/** Sebaran klien per sektor (sebagian), tampil di bawah pita angka. */
export const CLIENT_SECTORS: { label: string; value: number }[] = [
  { label: "UMKM", value: 23 },
  { label: "Lembaga negara", value: 8 },
  { label: "Bank & asuransi", value: 6 },
  { label: "Startup", value: 6 },
  { label: "Energi", value: 4 }
];

/** Testimoni klien. Ideal 2–3. Logo opsional (URL atau file di /public).
 * Contoh: { quote: "Rilis kami tayang di 40 media nasional dalam dua hari...", name: "Nama Lengkap",
 *           role: "Head of Corporate Communication", organization: "PT Contoh", logo: "/clients/contoh.png" }
 */
export type Testimonial = { quote: string; name: string; role?: string; organization?: string; logo?: string; photo?: string };
export const TESTIMONIALS: Testimonial[] = [
  { quote: "Harganya terjangkau dan transparan sejak awal. Kami juga bisa memilih sendiri media yang kami inginkan.", name: "Ferry Jo", role: "Klien BrandCore" },
  { quote: "Pekerjaan administrasi PR jadi jauh lebih mudah. Semuanya diurus CorePR, kami cukup menempelkan URL publikasi.", name: "Annika Sedya", role: "Pengguna CorePR" },
  { quote: "Untuk agency yang mengelola banyak publikasi klien, aplikasi manajemen PR CorePR by BrandCore sangat memudahkan pekerjaan. Bagi kami, ini solusi terbaik.", name: "Keanu R. Suhardja", role: "Agency, pengguna CorePR" }
];

/** Studi kasus singkat. Ideal 2–3.
 * Contoh: { client: "PT Contoh", sector: "BUMN Energi", title: "Publikasi program transisi energi",
 *           challenge: "Program baru belum dikenal publik.", result: "Tayang di 124 media dalam 3 hari.",
 *           figures: [{ label: "Media tayang", value: "124" }, { label: "Sentimen positif", value: "92%" }] }
 */
export type CaseStudy = {
  client: string; sector: string; title: string; challenge: string; result: string;
  figures?: { label: string; value: string }[]; href?: string;
};
export const CASE_STUDIES: CaseStudy[] = [];

/** Contoh liputan klien yang sudah tayang (bukti publikasi). Ideal 6.
 * Contoh: { media: "Kompas.com", domain: "kompas.com", title: "Judul artikel persis seperti di media",
 *           url: "https://www.kompas.com/...", date: "2026-11-20" }
 */
export type Coverage = { media: string; domain: string; title: string; url: string; date: string };
export const COVERAGE: Coverage[] = [
  { media: "Kompas.com", domain: "kompas.com", title: "Peneliti ITS Kembangkan Model Perhitungan Premi Asuransi Kapal Penumpang", url: "https://www.kompas.com/edu/read/2026/11/24/153900871/peneliti-its-kembangkan-model-perhitungan-premi-asuransi-kapal-penumpang", date: "2026-11-24" },
  { media: "The Jakarta Post", domain: "thejakartapost.com", title: "Dentons Global CEO Visits Indonesia, Strengthens Legal Support for Energy Transition", url: "https://www.thejakartapost.com/adv/2025/05/16/dentons-global-ceo-visits-indonesia-strengthens-legal-support-for-energy-transition", date: "2025-05-16" },
  { media: "Detik.com", domain: "detik.com", title: "FLOQ Raih Investasi US$ 11,3 Juta, Siap Perkuat Industri Aset Digital RI", url: "https://finance.detik.com/fintech/d-8523213/floq-raih-investasi-us-11-3-juta-siap-perkuat-industri-aset-digital-ri", date: "2026-06-08" },
  { media: "IDN Times", domain: "idntimes.com", title: "FLOQ Raih Investasi Strategis Senilai USD 11,3 Juta", url: "https://www.idntimes.com/business/economy/floq-raih-investasi-strategis-senilai-usd-11-3-juta-02-4rhw2-h1761j", date: "2026-06-08" },
  { media: "Metro TV News", domain: "metrotvnews.com", title: "Transformasi ERP, Solusi Digital Percepat Produksi dan Distribusi Industri Susu Olahan", url: "https://www.metrotvnews.com/read/N4ECow15-transformasi-erp-solusi-digital-percepat-produksi-dan-distribusi-industri-susu-olahan", date: "2026-06-24" },
  { media: "VIVA", domain: "viva.co.id", title: "Perkuat Kontrol Operasional dan Costing, ABC Kogen Dairy & TMS Consulting Transformasi Sistem ERP", url: "https://www.viva.co.id/bisnis/1907912-perkuat-kontrol-operasional-dan-costing-abc-kogen-dairy-tms-consulting-transformasi-sistem-erp", date: "2026-06-22" }
];

/** Tim inti. Foto opsional (taruh di /public/team/...).
 * Contoh: { name: "Nama Lengkap", role: "Founder & Managing Director", bio: "15 tahun di media relations...", photo: "/team/nama.jpg" }
 */
export type Member = { name: string; role: string; bio: string; photo?: string; linkedin?: string };
/** Foto tim tersedia dalam dua ukuran: nama.jpg (480px) dan nama-264.jpg untuk layar yang tidak butuh ukuran penuh. */
export const photoSet = (photo: string) => `${photo.replace(/\.jpg$/, "-264.jpg")} 264w, ${photo} 480w`;
export const TEAM: Member[] = [
  { name: "Ramanda", role: "Chief Operating Officer", bio: "Mengelola operasional layanan, tim, dan kualitas eksekusi setiap proyek.", photo: "/team/ramanda.jpg" },
  { name: "Ahmad Munjin", role: "Chief Executive Officer", bio: "Memimpin arah dan strategi BrandCore serta pengembangan layanan untuk klien.", photo: "/team/ahmad-munjin.jpg" }
];
