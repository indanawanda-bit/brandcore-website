export const SITE_URL = "https://www.brandcore.id";
export const LOGO_URL = "https://apps.brandcore.id/brandcore-logo-transparent.png";
/** Akun resmi BrandCore, dipakai di schema Organization (sameAs). */
export const INSTAGRAM_URL = "https://www.instagram.com/brandcore_id/";
export const INSTAGRAM_HANDLE = "@brandcore_id";
export const SOCIAL_URLS = ["https://www.linkedin.com/company/brandcore-id/", INSTAGRAM_URL];
/** Alamat resmi, ditulis persis seperti dari pemilik. Jangan menambah kecamatan atau kode pos tanpa konfirmasi. */
const STREET = "GTA Blok A, Waringin Jaya", REGION = "Kab. Bogor";
export const ADDRESS = `${STREET}, ${REGION}`;
export const ADDRESS_LD = { "@type": "PostalAddress", streetAddress: STREET, addressLocality: REGION, addressCountry: "ID" };
export const WA_NUMBER = "6281286897880";
export const WA_URL = `https://wa.me/${WA_NUMBER}`;

export type Faq = { q: string; a: string };
export type PageSeo = {
  /** Judul untuk tag <title> (tanpa akhiran merek, template menambahkan "| BrandCore"). */
  title: string;
  description: string;
  /** Kata kunci utama halaman. */
  keyword: string;
  /** Nama singkat untuk breadcrumb & schema. */
  name: string;
  /** Nama layanan untuk schema Service (hanya halaman layanan). */
  service?: string;
  faq?: Faq[];
};

/**
 * Satu halaman = satu kata kunci utama.
 * Kunci = path tanpa garis miring di depan ("" untuk beranda).
 */
export const SEO: Record<string, PageSeo> = {
  "": {
    title: "Digital PR Agency & Agency PR Indonesia",
    description: "BrandCore, Digital PR Agency di Indonesia. Urusan PR, seperti belanja di marketplace: pilih media, lihat harga, pesan press release, pantau sampai tayang.",
    keyword: "Digital PR Agency",
    name: "Beranda"
  },
  "jasa-press-release": {
    title: "Jasa Press Release & Publikasi Media Online",
    description: "Jasa press release BrandCore: penulisan naskah, review, pilihan media sesuai topik, dan laporan tautan tayang. Biaya dan daftar media jelas sebelum terbit.",
    keyword: "jasa press release",
    name: "Jasa Press Release",
    service: "Jasa Press Release",
    faq: [
      { q: "Apa saja yang termasuk dalam jasa press release BrandCore?", a: "Penulisan atau review naskah, penyuntingan judul dan kutipan, rekomendasi media sesuai topik, koordinasi penerbitan ke media yang disepakati, serta rekap tautan artikel yang sudah tayang." },
      { q: "Saya belum punya naskah, apakah bisa dibantu menulis?", a: "Bisa. Kirim poin-poin informasi, data, dan kutipan narasumber. Tim BrandCore menyusun naskah berita dan mengirim draf untuk Anda setujui sebelum didistribusikan." },
      { q: "Berapa harga jasa press release?", a: "Harga bergantung pada jumlah dan jenis media, serta apakah perlu penulisan naskah. Untuk promo saat ini, publikasi di 100+ media mulai Rp2.000.000. Rincian selalu dikirim sebelum Anda menyetujui pesanan." },
      { q: "Apakah press release pasti tayang di semua media?", a: "Tayang di media yang termasuk paket distribusi dikonfirmasi sebelum pesanan berjalan. Untuk liputan redaksional (earned media), keputusan tetap di tangan redaksi, sehingga tidak bisa dijamin. Sebagai gambaran, peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%." },
      { q: "Berapa lama sampai berita terbit?", a: "Press Release umumnya sekitar 5 hari kerja, Advertorial 1 sampai 2 hari kerja, setelah naskah dan daftar media disetujui. Waktu pastinya mengikuti jadwal masing-masing media." }
    ]
  },
  "jasa-distribusi-media": {
    title: "Jasa Distribusi Media Online ke 5.000+ Media",
    description: "Jasa distribusi media BrandCore: sebar rilis ke 5.000+ media online nasional dan daerah. Pilih media sendiri lewat CorePR dan pantau bukti tayang.",
    keyword: "jasa distribusi media",
    name: "Jasa Distribusi Media",
    service: "Jasa Distribusi Media Online",
    faq: [
      { q: "Apa beda jasa distribusi media dengan jasa press release?", a: "Jasa press release berfokus pada isi berita: menulis dan merapikan naskah. Jasa distribusi media berfokus pada penyebaran: memilih media, mengirim materi, dan mengumpulkan bukti tayang. Keduanya bisa dipesan terpisah atau sekaligus." },
      { q: "Berapa banyak media yang tersedia?", a: "Jaringan distribusi kami lebih dari 5.000 media online, mulai dari portal berita nasional, media bisnis, teknologi, gaya hidup, hingga media daerah. Media yang bisa langsung dipesan beserta harganya ada di halaman Katalog Media. Untuk media lain, tim BrandCore siap membantu." },
      { q: "Bisakah saya memilih media sendiri?", a: "Bisa. Di CorePR Anda dapat menyaring media berdasarkan kategori, wilayah, dan harga, lalu memesan langsung. Jika ragu, tim BrandCore bisa memberi rekomendasi." },
      { q: "Bagaimana saya tahu artikel sudah tayang?", a: "Setiap tautan artikel yang terbit dicatat di dasbor CorePR dan bisa diunduh sebagai laporan." },
      { q: "Apakah ada paket hemat?", a: "Ada. Paket promo publikasi di 100+ media saat ini Rp2.000.000. Ketentuan promo dikonfirmasi saat pemesanan." }
    ]
  },
  "katalog-media": {
    title: "Katalog Media: Harga Press Release & Advertorial",
    description: "Belanja media seperti di marketplace: bandingkan Traffic, DA/DR, serta harga Press Release dan Advertorial, lalu pesan langsung lewat CorePR.",
    keyword: "harga press release media online",
    name: "Katalog Media",
    faq: [
      { q: "Apa beda Press Release dan Advertorial?", a: "Press Release adalah berita yang tayang sesuai kebijakan redaksi. Advertorial adalah artikel promosi berbayar dengan fasilitas lebih, misalnya backlink atau pilihan jadwal tayang, tergantung medianya. Fasilitas tiap media bisa dilihat di tombol Detail." },
      { q: "Bagaimana cara memesan?", a: "Klik Beli, pilih layanan, lalu masuk atau daftar akun CorePR. Media pilihan Anda langsung ada di Keranjang, dan Anda bisa menambah media lain sebelum membayar." },
      { q: "Cara bayarnya apa saja?", a: "Di Keranjang CorePR Anda bisa membayar dengan transfer BCA, QRIS, atau saldo Kredit Layanan." },
      { q: "Apakah harga di sini sama dengan di CorePR?", a: "Ya. Daftar ini diambil langsung dari CorePR dan diperbarui otomatis. Total pesanan bisa Anda cek di Keranjang sebelum membayar." }
    ]
  },
  services: {
    title: "Layanan Agency PR: Press Release, Media & SEO",
    description: "Semua layanan BrandCore dalam satu halaman: jasa press release, distribusi media, konsultan PR, media monitoring, SEO, kampanye digital, dan manajemen reputasi.",
    keyword: "layanan agency PR",
    name: "Layanan"
  },
  "services/seo": {
    title: "Jasa SEO untuk Website Perusahaan & Brand",
    description: "Jasa SEO BrandCore: audit teknis, riset keyword, optimasi halaman, konten, dan laporan Search Console untuk menaikkan trafik organik secara berkelanjutan.",
    keyword: "jasa SEO",
    name: "Jasa SEO",
    service: "Jasa SEO",
    faq: [
      { q: "Berapa lama hasil SEO terlihat?", a: "Perbaikan teknis bisa terlihat dalam beberapa minggu, sedangkan kenaikan peringkat untuk kata kunci yang kompetitif umumnya butuh 3 sampai 6 bulan atau lebih." },
      { q: "Apakah BrandCore menjamin peringkat 1 Google?", a: "Tidak. Tidak ada pihak yang bisa menjamin posisi di Google karena algoritmanya dikendalikan Google. Kami menetapkan target terukur seperti impresi, klik, dan jumlah kata kunci yang naik." },
      { q: "Apa saja yang dikerjakan dalam jasa SEO?", a: "Audit teknis, perbaikan kecepatan, struktur judul dan meta, schema markup, internal link, riset kata kunci, rencana konten, dan laporan bulanan." },
      { q: "Apakah press release membantu SEO?", a: "Bisa membantu, karena artikel di media tepercaya menambah sebutan merek dan tautan ke website Anda. Efeknya paling terasa bila digabung dengan perbaikan website itu sendiri." }
    ]
  },
  "services/pr-consulting": {
    title: "Konsultan PR & Strategi Komunikasi Perusahaan",
    description: "Konsultan PR BrandCore membantu menyusun strategi komunikasi, pesan kunci, media relations, dan komunikasi krisis untuk perusahaan dan institusi.",
    keyword: "konsultan PR",
    name: "Konsultan PR",
    service: "Konsultan PR",
    faq: [
      { q: "Kapan perusahaan butuh konsultan PR?", a: "Saat meluncurkan produk atau merek baru, menghadapi isu atau krisis, membangun hubungan dengan media, atau ketika pesan perusahaan belum konsisten di semua kanal." },
      { q: "Apa hasil kerja konsultan PR BrandCore?", a: "Dokumen strategi komunikasi, pesan kunci, peta pemangku kepentingan, rencana media relations, dan panduan respons isu, sesuai ruang lingkup yang disepakati." },
      { q: "Apakah bisa kontrak per proyek?", a: "Bisa, baik per proyek maupun retainer bulanan." }
    ]
  },
  "services/media-intelligence": {
    title: "Jasa Media Monitoring & Analisis Pemberitaan",
    description: "Jasa media monitoring BrandCore: pantau pemberitaan, sentimen, isu, dan kompetitor. Laporan harian, mingguan, atau bulanan untuk keputusan yang lebih cepat.",
    keyword: "jasa media monitoring",
    name: "Media Monitoring",
    service: "Jasa Media Monitoring",
    faq: [
      { q: "Media apa saja yang dipantau?", a: "Portal berita online, dan bila termasuk cakupan, media cetak, televisi, serta media sosial. Cakupan sumber ditetapkan di awal proyek." },
      { q: "Seberapa sering laporan dikirim?", a: "Bisa harian, mingguan, atau bulanan. Untuk isu sensitif tersedia peringatan cepat (alert)." },
      { q: "Apakah bisa memantau kompetitor?", a: "Bisa. Kata kunci merek, tokoh, produk, dan kompetitor dapat dipantau dalam satu laporan." }
    ]
  },
  "services/digital-campaign": {
    title: "Jasa Kampanye Digital: Konten, Medsos & KOL",
    description: "Jasa kampanye digital BrandCore: strategi kampanye, produksi konten, pengelolaan media sosial, kerja sama KOL, dan iklan digital dengan target yang terukur.",
    keyword: "jasa kampanye digital",
    name: "Kampanye Digital",
    service: "Jasa Kampanye Digital",
    faq: [
      { q: "Apa saja yang termasuk kampanye digital?", a: "Strategi dan konsep kampanye, kalender konten, produksi materi, pengelolaan media sosial, kerja sama KOL atau kreator, iklan berbayar, dan laporan hasil." },
      { q: "Bagaimana hasil kampanye diukur?", a: "Dengan indikator yang disepakati di awal, misalnya jangkauan, interaksi, klik, atau prospek. Laporan disusun sesuai indikator tersebut." }
    ]
  },
  "services/reputation-management": {
    title: "Jasa Manajemen Reputasi & Penanganan Isu",
    description: "Jasa manajemen reputasi BrandCore: pemetaan risiko, pemantauan isu, holding statement, dan panduan respons berbasis fakta untuk melindungi kepercayaan publik.",
    keyword: "jasa manajemen reputasi",
    name: "Manajemen Reputasi",
    service: "Jasa Manajemen Reputasi",
    faq: [
      { q: "Apakah BrandCore bisa menghapus berita negatif?", a: "Tidak. Kami tidak menghapus berita dan tidak meminta media mencabutnya. Yang kami bantu adalah menyiapkan respons yang jujur, meluruskan fakta, lalu menerbitkan informasi resmi dan berita positif yang benar supaya lebih mudah ditemukan di Google. Urutan hasil pencarian tetap ditentukan Google, jadi hasilnya tidak bisa kami jamin." },
      { q: "Kapan sebaiknya mulai menyiapkan manajemen reputasi?", a: "Sebelum krisis terjadi. Peta risiko dan panduan respons yang siap pakai membuat tim lebih cepat dan tenang saat isu muncul." }
    ]
  },
  "services/digital-intelligence": {
    title: "Dashboard Data & Otomasi Laporan Komunikasi",
    description: "BrandCore membangun dashboard, integrasi data, dan otomasi laporan agar tim komunikasi dan manajemen bisa mengambil keputusan lebih cepat.",
    keyword: "dashboard data komunikasi",
    name: "Digital Intelligence",
    service: "Dashboard & Otomasi Data"
  },
  "products/corepr": {
    title: "CorePR: Aplikasi Manajemen PR & Distribusi Media",
    description: "CorePR adalah aplikasi manajemen PR dari BrandCore: pesan media seperti belanja di marketplace, pantau berita, dan buat laporan PR dalam satu dasbor.",
    keyword: "aplikasi manajemen PR",
    name: "CorePR"
  },
  "industries/corporate": {
    title: "Jasa PR Perusahaan, Brand & BUMN",
    description: "Jasa PR untuk perusahaan, brand, dan BUMN: komunikasi korporat, media relations, publikasi, SEO, dan pemantauan reputasi dalam satu tim.",
    keyword: "jasa PR perusahaan",
    name: "PR Perusahaan"
  },
  "industries/government": {
    title: "Jasa Komunikasi Publik untuk Instansi Pemerintah",
    description: "BrandCore mendukung kementerian, lembaga, dan pemerintah daerah: strategi komunikasi publik, publikasi program, media monitoring, dan kampanye sosialisasi.",
    keyword: "jasa komunikasi publik pemerintah",
    name: "Instansi Pemerintah"
  },
  about: {
    title: "Tentang BrandCore, Agency PR Indonesia",
    description: "BrandCore adalah agency PR Indonesia yang berdiri sejak 2020, di awal pandemi. Membantu brand besar dan kecil tampil di media, lewat tim kami atau CorePR.",
    keyword: "agency PR Indonesia",
    name: "Siapa BrandCore"
  },
  portfolio: {
    title: "Portfolio & Klien BrandCore",
    description: "Portfolio BrandCore: kapabilitas komunikasi strategis, media dan reputasi, serta visibilitas digital, dan organisasi yang pernah bekerja sama dengan kami.",
    keyword: "portfolio agency PR",
    name: "Portfolio"
  },
  insights: {
    title: "Insights: Artikel PR, Media & SEO",
    description: "Artikel dan panduan BrandCore tentang public relations, press release, media relations, reputasi, dan SEO untuk tim komunikasi dan pemilik brand.",
    keyword: "artikel PR",
    name: "Insights"
  },
  contact: {
    title: "Hubungi BrandCore: Konsultasi PR Gratis",
    description: "Hubungi BrandCore lewat WhatsApp atau email untuk konsultasi gratis kebutuhan press release, distribusi media, SEO, dan strategi PR.",
    keyword: "kontak agency PR",
    name: "Kontak"
  },
  "perjalanan-rilis": {
    title: "Perjalanan Satu Rilis, dari Bahan Jadi Berita",
    description: "Tahap penerbitan rilis di BrandCore: bagian Anda, bagian tim kami, dan status yang terlihat di CorePR sampai berita tayang.",
    keyword: "proses press release",
    name: "Perjalanan Satu Rilis"
  },
  "press-release-atau-advertorial": {
    title: "Press Release atau Advertorial? Ini Bedanya",
    description: "Beda Press Release dan Advertorial: gaya tulisan, panjang naskah, link, waktu tayang, peluang tayang, dan harga. Cocokkan dengan kebutuhan Anda.",
    keyword: "beda press release dan advertorial",
    name: "Press Release atau Advertorial"
  },
  "kalau-berita-tidak-tayang": {
    title: "Kalau Berita Tidak Tayang: Revisi & Dana Kembali",
    description: "Berita gagal tayang? Pilih pindah ke media lain atau dana kembali 100%. Lihat juga yang terjadi saat rilis perlu revisi.",
    keyword: "press release ditolak media",
    name: "Kalau Berita Tidak Tayang"
  },
  "untuk-pemilik-media": {
    title: "Untuk Pemilik Media: Tampil di Katalog BrandCore",
    description: "Ajukan media online Anda ke katalog BrandCore dan CorePR. Lihat data yang ditampilkan ke klien dan data yang perlu dikirim.",
    keyword: "daftarkan media online",
    name: "Untuk Pemilik Media"
  },
  karier: {
    title: "Karier di BrandCore: Lowongan Admin Sales",
    description: "Lowongan kerja di BrandCore, agency digital PR di Indonesia. Posisi yang sedang dibuka: Admin Sales, sistem kerja hybrid.",
    keyword: "lowongan kerja agency PR",
    name: "Karier"
  }
};

export const HOME_FAQ: Faq[] = [
  { q: "Apa itu Digital PR Agency?", a: "Digital PR Agency adalah agency PR yang menggabungkan kerja humas klasik (press release, media relations, manajemen reputasi) dengan kanal digital seperti media online, SEO, dan media sosial, sehingga hasilnya bisa diukur." },
  { q: "Apa saja layanan BrandCore?", a: "Jasa press release, jasa distribusi media online, konsultan PR, media monitoring, SEO, kampanye digital, manajemen reputasi, serta aplikasi CorePR untuk mengelola semuanya." },
  { q: "Berapa biaya memakai agency PR BrandCore?", a: "Tergantung layanan. Distribusi media bisa dipesan satuan lewat CorePR, sedangkan konsultasi dan kampanye dihitung per proyek atau bulanan. Konsultasi awal gratis." },
  { q: "Apakah BrandCore melayani UMKM?", a: "Ya. Selain perusahaan besar dan instansi pemerintah, UMKM bisa memesan distribusi media dengan anggaran yang disesuaikan." },
  { q: "Bagaimana cara mulai bekerja sama?", a: "Hubungi kami lewat WhatsApp atau halaman Kontak, ceritakan kebutuhan Anda, lalu tim kami mengirim rekomendasi dan penawaran." }
];

export function canonical(path: string) {
  return path ? `${SITE_URL}/${path}` : SITE_URL;
}

export function breadcrumbLd(path: string) {
  const parts = path ? path.split("/") : [];
  const items = [{ name: "Beranda", url: SITE_URL }];
  let acc = "";
  for (const part of parts) {
    acc = acc ? `${acc}/${part}` : part;
    const seo = SEO[acc];
    if (!seo) continue; // lewati segmen tanpa halaman sendiri (mis. "industries")
    items.push({ name: seo.name, url: canonical(acc) });
  }
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url }))
  };
}

export function faqLd(faq: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
}

export function serviceLd(path: string) {
  const seo = SEO[path];
  if (!seo?.service) return null;
  return {
    "@type": "Service",
    name: seo.service,
    serviceType: seo.keyword,
    description: seo.description,
    url: canonical(path),
    areaServed: { "@type": "Country", name: "Indonesia" },
    provider: { "@id": `${SITE_URL}/#organization` }
  };
}

export function pageLd(path: string) {
  const seo = SEO[path];
  const graph: object[] = [breadcrumbLd(path)];
  const svc = serviceLd(path);
  if (svc) graph.push(svc);
  if (seo?.faq?.length) graph.push(faqLd(seo.faq));
  return { "@context": "https://schema.org", "@graph": graph };
}

export function pageMetadata(path: string) {
  const seo = SEO[path];
  if (!seo) return {};
  const url = canonical(path);
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: { type: "website" as const, locale: "id_ID", siteName: "BrandCore Indonesia", url, title: `${seo.title} | BrandCore`, description: seo.description, images: [{ url: LOGO_URL, width: 138, height: 155, alt: "Logo BrandCore Indonesia" }] },
    twitter: { card: "summary" as const, title: `${seo.title} | BrandCore`, description: seo.description, images: [LOGO_URL] }
  };
}
