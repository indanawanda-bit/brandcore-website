/**
 * Isi paket CorePR. Satu sumber untuk kartu harga, tabel perbandingan, dan jawaban Asha di website.
 * Harus sama dengan aplikasi CorePR: tabel subscription_plans (harga, kuota, features), lib/seo-limits.ts,
 * dan menu di lib/asha-guide.ts. Dicek langsung 27 Des 2026. Kalau paket di aplikasi berubah, ubah juga di sini.
 */
export type Plan = {
  name: string; for: string; price: string; per: string; featured?: boolean;
  /** Kapasitas ringkas untuk kartu di beranda. */
  short: string[];
  /** Fitur utama yang belum ada, untuk kartu di beranda. */
  without?: string;
  /** Angka kapasitas di kartu lengkap. */
  quota: [string, string][];
  /** Judul daftar fitur, misalnya "Semua isi Starter, ditambah:". */
  lead: string;
  features: [title: string, detail: string][];
  /** Yang belum termasuk di paket ini. */
  missing?: string;
};

export const PLANS: Plan[] = [
  { name: "Starter", for: "Untuk tim kecil yang mulai merapikan kerja PR", price: "Rp899.000", per: "/bulan",
    short: ["3 klien, 3 pengguna", "5.000 link berita per tahun"], without: "Tanpa Reputasi",
    quota: [["3", "klien atau project"], ["3", "pengguna"], ["5.000", "link berita per tahun"]],
    lead: "Yang Anda dapatkan:",
    features: [
      ["Siaran Pers", "Tulis sendiri, unggah Word atau PDF, atau Dibuatkan AI. Bisa minta persetujuan lewat link."],
      ["Berita Tayang", "Tempel link berita. Judul, media, dan tanggal dibaca otomatis."],
      ["Agenda dan Kontak Wartawan", "Jadwal kegiatan PR dan buku alamat wartawan."],
      ["Laporan publikasi", "PDF, Google Sheets, dan Excel. Bisa memakai logo Anda."],
      ["Perangkat SEO", "14 alat, termasuk Geser Artikel Negatif. Cek halaman 10 kali per hari."],
      ["Catatan program ESG", "Program, anggaran, foto, dan dokumen."],
      ["Asha", "Asisten yang memandu cara memakai tiap menu."]
    ],
    missing: "Reputasi, Kompetitor, Performa Website, menu keuangan, dan laporan ESG" },
  { name: "Business", for: "Untuk agensi dan tim PR yang memantau reputasi brand", price: "Rp1.390.000", per: "/bulan",
    short: ["10 klien, 10 pengguna", "25.000 link berita per tahun", "20 kata kunci Reputasi"], without: "Tanpa Kompetitor",
    quota: [["10", "klien atau project"], ["10", "pengguna"], ["25.000", "link berita per tahun"], ["20", "kata kunci Reputasi"]],
    lead: "Semua fitur Starter, ditambah:",
    features: [
      ["Reputasi", "Pantau berita media online tentang brand Anda. Berita baru dicari setiap 15 menit."],
      ["Sentimen dan laporan Reputasi", "Berita positif, netral, atau negatif, lalu unduh PDF-nya."],
      ["Penanganan Isu", "Atur respons untuk berita negatif, atau susun rencana menggeser artikel lama dari halaman 1 Google."],
      ["Performa Website", "Hubungkan Google Search Console untuk 10 website. Lihat pencarian brand sebelum dan sesudah berita tayang."],
      ["ESG lengkap", "Aturan yang terkait, hal yang belum terpenuhi, dan laporan PDF."],
      ["Quotation dan Invoice", "Penawaran dan tagihan ke klien, lengkap dengan Laporan Keuangan. Untuk akun agensi."],
      ["Cek SEO lebih banyak", "Cek halaman 25 kali per hari."]
    ],
    missing: "Kompetitor" },
  { name: "Professional", for: "Semua fitur terbuka, termasuk Kompetitor", price: "Rp2.499.000", per: "/bulan", featured: true,
    short: ["30 klien, 30 pengguna", "100.000 link berita per tahun", "60 kata kunci Reputasi"],
    quota: [["30", "klien atau project"], ["30", "pengguna"], ["100.000", "link berita per tahun"], ["60", "kata kunci Reputasi"]],
    lead: "Semua fitur Business, ditambah:",
    features: [
      ["Kompetitor", "Bandingkan pemberitaan brand Anda dengan pesaing."],
      ["Brand Positioning", "Lihat brand mana yang paling sering dan paling positif diberitakan."],
      ["Coverage Race", "Grafik bergerak yang menunjukkan siapa menyalip siapa."],
      ["Performa Website lebih banyak", "Hubungkan sampai 30 website."],
      ["Cek SEO paling banyak", "Cek halaman 50 kali per hari."]
    ] },
  { name: "Custom", for: "Untuk kebutuhan khusus organisasi", price: "Harga khusus", per: "",
    short: [],
    quota: [["Khusus", "jumlah klien, pengguna, link berita, dan kata kunci sesuai kebutuhan"]],
    lead: "Semua fitur Professional, ditambah:",
    features: [
      ["Kapasitas disesuaikan", "Untuk organisasi yang butuh lebih dari 30 klien atau 30 pengguna."],
      ["Harga disepakati di depan", "Bicarakan kebutuhan Anda dengan tim kami lewat WhatsApp."]
    ] }
];

/** true = termasuk, false = tidak termasuk, teks = jumlahnya. Urutan nilai sama dengan PLANS. */
export type Cell = boolean | string;
type Row = { label: string; hint?: string; cells: [Cell, Cell, Cell, Cell] };
const ALL: Row["cells"] = [true, true, true, true];
const FROM_BUSINESS: Row["cells"] = [false, true, true, true];
const FROM_PRO: Row["cells"] = [false, false, true, true];

export const COMPARE: { title: string; rows: Row[] }[] = [
  { title: "Kapasitas", rows: [
    { label: "Klien atau project", hint: "Brand yang ditangani agensi, atau project komunikasi di perusahaan", cells: ["3", "10", "30", "Khusus"] },
    { label: "Pengguna", hint: "Anggota tim yang bisa masuk ke workspace", cells: ["3", "10", "30", "Khusus"] },
    { label: "Link berita per tahun", hint: "Berita yang dicatat di menu Berita Tayang", cells: ["5.000", "25.000", "100.000", "Khusus"] }
  ] },
  { title: "Kerja PR harian", rows: [
    { label: "Siaran Pers", hint: "Tulis sendiri, unggah Word atau PDF, atau ambil dari Google Docs", cells: ALL },
    { label: "Dibuatkan AI", hint: "Draf siaran pers, jatah per hari untuk satu workspace", cells: ["10", "10", "10", "10"] },
    { label: "Persetujuan lewat link", hint: "Klien atau atasan menyetujui atau minta revisi", cells: ALL },
    { label: "Berita Tayang", hint: "Tempel sampai 100 link sekaligus, datanya dibaca otomatis", cells: ALL },
    { label: "Agenda & Kegiatan", hint: "Jadwal dan catatan kegiatan PR", cells: ALL },
    { label: "Kontak Wartawan", hint: "Buku alamat wartawan dan editor", cells: ALL },
    { label: "Tim & Hak Akses", hint: "Undang anggota dan atur perannya", cells: ALL }
  ] },
  { title: "Laporan", rows: [
    { label: "Laporan publikasi", hint: "PDF, Google Sheets, dan Excel, lengkap dengan bukti tayang", cells: ALL },
    { label: "Executive Insight", hint: "Penjelasan arti angka di laporan PDF", cells: ALL },
    { label: "Logo dan warna sendiri", hint: "Tampil di aplikasi dan laporan PDF", cells: ALL }
  ] },
  { title: "Reputasi", rows: [
    { label: "Pantau berita media online", hint: "Berita baru dicari otomatis setiap 15 menit. Media sosial belum dipantau", cells: FROM_BUSINESS },
    { label: "Kata kunci yang dipantau", hint: "Nama brand, produk, atau tokoh", cells: [false, "20", "60", "Khusus"] },
    { label: "Berita per bulan", hint: "Batas berita yang masuk ke Reputasi", cells: [false, "20.000", "60.000", "Khusus"] },
    { label: "Dashboard dan sentimen", hint: "Berita positif, netral, dan negatif, Share of Voice, dan media teratas", cells: FROM_BUSINESS },
    { label: "Laporan Reputasi PDF", cells: FROM_BUSINESS },
    { label: "Penanganan Isu", hint: "Langkah respons, juru bicara, pernyataan singkat, tanya jawab wartawan, rencana geser artikel lama di Google, dan laporan PDF", cells: FROM_BUSINESS },
    { label: "Kompetitor", hint: "Bandingkan Share of Voice, Brand Positioning, dan Coverage Race dengan pesaing", cells: FROM_PRO }
  ] },
  { title: "SEO dan website", rows: [
    { label: "Cek SEO Halaman per hari", hint: "Skor, cara memperbaiki, dan laporan PDF", cells: ["10", "25", "50", "50"] },
    { label: "Cek domain, backlink, redirect, dan ide kata kunci", hint: "Jatah per hari untuk masing-masing alat", cells: ["10", "25", "50", "50"] },
    { label: "Geser Artikel Negatif", hint: "Rencana supaya berita negatif turun dari halaman 1 Google. Hasilnya tidak bisa dijamin", cells: ALL },
    { label: "Alat SEO lainnya", hint: "Pratinjau Google, kepadatan kata kunci, generator schema, link UTM, dan lainnya", cells: ALL },
    { label: "Performa Website", hint: "Jumlah website yang bisa dihubungkan ke Google Search Console", cells: [false, "10", "30", "Khusus"] },
    { label: "Dampak berita tayang", hint: "Pencarian nama brand sebelum dan sesudah berita, dengan laporan PDF", cells: FROM_BUSINESS }
  ] },
  { title: "ESG (fitur tambahan)", rows: [
    { label: "Catatan program", hint: "Lingkungan, sosial (termasuk CSR), dan tata kelola", cells: ALL },
    { label: "Kesesuaian aturan", hint: "Aturan yang terkait dan hal yang belum terpenuhi", cells: FROM_BUSINESS },
    { label: "Laporan ESG PDF", cells: FROM_BUSINESS }
  ] },
  { title: "Keuangan (akun agensi)", rows: [
    { label: "Quotation dan Invoice", hint: "Penawaran dan tagihan ke klien", cells: FROM_BUSINESS },
    { label: "Laporan Keuangan", hint: "Pembayaran yang diterima dan piutang", cells: FROM_BUSINESS }
  ] },
  { title: "Bantuan", rows: [
    { label: "Asha", hint: "Asisten yang menjawab pertanyaan dan memandu tiap menu", cells: ALL },
    { label: "Admin lewat WhatsApp", cells: ALL }
  ] }
];

export const PLAN_NOTE = "Memesan publikasi di media tidak perlu berlangganan. Biaya publikasi terpisah dari harga paket.";
