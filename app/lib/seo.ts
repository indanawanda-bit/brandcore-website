export const SITE_URL = "https://www.brandcore.id";
export const LOGO_URL = `${SITE_URL}/brandcore-logo.png`;
export const OG_IMAGE_URL = `${SITE_URL}/og-brandcore.png`;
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
  /** Kata kunci pendukung yang relevan dengan intent pencarian. */
  keywords?: string[];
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
    title: "Jasa Press Release & Digital PR Agency Indonesia",
    description: "BrandCore, Digital PR Agency & marketplace publikasi 5.000+ media online Indonesia. Cek harga press release & advertorial di CorePR, garansi refund 100% jika gagal tayang.",
    keyword: "Digital PR Agency",
    keywords: ["jasa press release", "digital PR agency Indonesia", "jasa publikasi media online", "agency PR Indonesia", "distribusi press release", "CorePR"],
    name: "Beranda"
  },
  "jasa-press-release": {
    title: "Jasa Press Release & Publikasi Media Nasional",
    description: "Jasa press release & publikasi media nasional Indonesia. Penulisan naskah, pilih media sesuai topik, harga transparan di depan, promo 100+ media mulai Rp2 juta.",
    keyword: "jasa press release",
    keywords: ["jasa press release", "jasa press release media nasional", "jasa publikasi media online", "harga jasa press release", "sebar press release"],
    name: "Jasa Press Release",
    service: "Jasa Press Release",
    faq: [
      { q: "Apa saja yang termasuk dalam jasa press release BrandCore?", a: "Penulisan atau review naskah, penyuntingan judul dan kutipan, rekomendasi media sesuai topik, koordinasi penerbitan ke media yang disepakati, serta rekap tautan artikel yang sudah tayang." },
      { q: "Saya belum punya naskah, apakah bisa dibantu menulis?", a: "Bisa. Kirim poin-poin informasi, data, dan kutipan narasumber. Tim BrandCore menyusun naskah berita dan mengirim draf untuk Anda setujui sebelum didistribusikan." },
      { q: "Berapa harga jasa press release?", a: "Harga bergantung pada jumlah dan jenis media, serta apakah perlu penulisan naskah. Untuk promo saat ini, publikasi di 100+ media mulai Rp2.000.000. Rincian selalu dikirim sebelum Anda menyetujui pesanan." },
      { q: "Apakah press release pasti tayang di semua media?", a: "Tayang di media yang termasuk paket distribusi dikonfirmasi sebelum pesanan berjalan. Untuk liputan redaksional (earned media), keputusan tetap di tangan redaksi, sehingga tidak bisa dijamin. Sebagai gambaran, peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%. Jika gagal tayang, Anda dapat pindah media atau dana kembali 100%." },
      { q: "Berapa lama sampai berita terbit?", a: "Press Release umumnya sekitar 5 hari kerja, Advertorial 1 sampai 2 hari kerja, setelah naskah dan daftar media disetujui. Waktu pastinya mengikuti jadwal masing-masing media." }
    ]
  },
  "jasa-distribusi-media": {
    title: "Jasa Sebar & Distribusi Media ke 5.000+ Portal",
    description: "Jasa sebar press release & distribusi media online ke 5.000+ portal nasional dan daerah. Pilih media sendiri di CorePR, harga transparan, laporan bukti tayang.",
    keyword: "jasa distribusi media",
    keywords: ["jasa distribusi media", "jasa sebar press release", "jasa media placement", "publikasi media nasional", "distribusi berita online"],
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
    title: "Daftar Harga Press Release & Advertorial Media",
    description: "Daftar harga press release & advertorial media online Indonesia (nasional, bisnis, teknologi, daerah). Bandingkan Traffic, DA/DR & verifikasi Dewan Pers di CorePR.",
    keyword: "harga press release media online",
    keywords: ["harga press release media online", "daftar harga media placement", "harga advertorial media nasional", "katalog media online Indonesia", "pasang berita di media online"],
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
    keywords: ["layanan agency PR", "jasa public relations Indonesia", "agency PR Jakarta", "jasa press release dan SEO"],
    name: "Layanan"
  },
  "services/seo": {
    title: "Jasa SEO untuk Website Perusahaan & Brand",
    description: "Jasa SEO BrandCore: audit teknis, riset keyword, optimasi halaman, konten, dan laporan Search Console untuk menaikkan trafik organik secara berkelanjutan.",
    keyword: "jasa SEO",
    keywords: ["jasa SEO Indonesia", "jasa SEO perusahaan", "jasa audit SEO", "optimasi website Google"],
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
    keywords: ["konsultan PR Indonesia", "strategi komunikasi perusahaan", "media relations agency", "konsultan komunikasi krisis"],
    name: "Konsultan PR",
    service: "Konsultan PR",
    faq: [
      { q: "Kapan perusahaan butuh konsultan PR?", a: "Saat meluncurkan produk atau merek baru, menghadapi isu atau krisis, membangun hubungan dengan media, atau ketika pesan perusahaan belum konsisten di semua kanal." },
      { q: "Apa hasil kerja konsultan PR BrandCore?", a: "Dokumen strategi komunikasi, pesan kunci, peta pemangku kepentingan, rencana media relations, dan panduan respons isu, sesuai ruang lingkup yang disepakati." },
      { q: "Apakah bisa kontrak per proyek?", a: "Bisa, baik per proyek maupun retainer bulanan." }
    ]
  },
  "services/media-intelligence": {
    title: "Jasa Media Monitoring & AI Analisis Sentimen",
    description: "Jasa media monitoring BrandCore: pantau pemberitaan media online, sentimen, isu, dan kompetitor. Laporan harian, mingguan, atau bulanan untuk keputusan lebih cepat.",
    keyword: "jasa media monitoring",
    keywords: ["jasa media monitoring Indonesia", "aplikasi media monitoring", "analisis sentimen berita", "pemantauan pemberitaan media"],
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
    keywords: ["jasa kampanye digital", "KOL marketing Indonesia", "digital campaign agency"],
    name: "Kampanye Digital",
    service: "Jasa Kampanye Digital",
    faq: [
      { q: "Apa saja yang termasuk kampanye digital?", a: "Strategi dan konsep kampanye, kalender konten, produksi materi, pengelolaan media sosial, kerja sama KOL atau kreator, iklan berbayar, dan laporan hasil." },
      { q: "Bagaimana hasil kampanye diukur?", a: "Dengan indikator yang disepakati di awal, misalnya jangkauan, interaksi, klik, atau prospek. Laporan disusun sesuai indikator tersebut." }
    ]
  },
  "services/reputation-management": {
    title: "Jasa Manajemen Reputasi Online & Krisis PR",
    description: "Jasa manajemen reputasi BrandCore: pemetaan risiko, pemantauan isu, holding statement, dan panduan respons berbasis fakta untuk melindungi kepercayaan publik.",
    keyword: "jasa manajemen reputasi",
    keywords: ["jasa manajemen reputasi", "online reputation management Indonesia", "penanganan krisis PR", "mengatasi berita negatif Google"],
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
    keywords: ["dashboard komunikasi", "otomasi laporan PR", "digital intelligence Indonesia"],
    name: "Digital Intelligence",
    service: "Dashboard & Otomasi Data"
  },
  "products/corepr": {
    title: "CorePR: Platform PR, Distribusi & Monitoring Media",
    description: "Aplikasi manajemen PR & marketplace media Indonesia. Pesan publikasi, rekap 100 URL otomatis, AI media monitoring & sentimen, hingga laporan PDF di satu dasbor.",
    keyword: "aplikasi manajemen PR",
    keywords: ["CorePR", "aplikasi manajemen PR", "platform distribusi press release", "software media monitoring Indonesia", "tools PR agency"],
    name: "CorePR"
  },
  "industries/corporate": {
    title: "Jasa PR Perusahaan, Brand, Startup & BUMN",
    description: "Jasa PR untuk perusahaan, brand, startup, dan BUMN: komunikasi korporat, media relations, publikasi media nasional, SEO, dan pemantauan reputasi.",
    keyword: "jasa PR perusahaan",
    keywords: ["jasa PR perusahaan", "agency PR BUMN", "corporate communication agency Indonesia"],
    name: "PR Perusahaan"
  },
  "industries/government": {
    title: "Jasa Komunikasi Publik untuk Instansi Pemerintah",
    description: "BrandCore mendukung kementerian, lembaga, dan pemerintah daerah: strategi komunikasi publik, publikasi program, media monitoring, dan kampanye sosialisasi.",
    keyword: "jasa komunikasi publik pemerintah",
    keywords: ["jasa komunikasi publik", "publikasi instansi pemerintah", "media monitoring pemerintah"],
    name: "Instansi Pemerintah"
  },
  about: {
    title: "Tentang BrandCore, Digital PR Agency Indonesia",
    description: "BrandCore adalah agency PR Indonesia yang berdiri sejak 2020. Membantu perusahaan, UMKM, dan instansi tampil di media lewat tim kami atau aplikasi CorePR.",
    keyword: "agency PR Indonesia",
    keywords: ["tentang BrandCore", "PT Brand Core Indonesia", "agency PR Indonesia"],
    name: "Siapa BrandCore"
  },
  portfolio: {
    title: "Portfolio & Klien BrandCore Indonesia",
    description: "Portfolio BrandCore: kapabilitas komunikasi strategis, media placement, manajemen reputasi, dan visibilitas digital untuk perusahaan, BUMN, dan instansi.",
    keyword: "portfolio agency PR",
    keywords: ["portfolio agency PR", "klien BrandCore", "contoh liputan press release"],
    name: "Portfolio"
  },
  insights: {
    title: "Insights: Artikel PR, Press Release & SEO",
    description: "Artikel dan panduan praktis BrandCore tentang public relations, press release, media relations, manajemen reputasi, dan SEO untuk tim komunikasi dan pemilik brand.",
    keyword: "artikel PR",
    keywords: ["artikel PR", "panduan press release", "tips media relations", "artikel SEO Indonesia"],
    name: "Insights"
  },
  contact: {
    title: "Hubungi BrandCore: Konsultasi PR Gratis",
    description: "Hubungi BrandCore lewat WhatsApp atau email untuk konsultasi gratis kebutuhan press release, distribusi media online, SEO, dan strategi PR.",
    keyword: "kontak agency PR",
    keywords: ["kontak BrandCore", "konsultasi PR gratis", "hubungi agency PR Indonesia"],
    name: "Kontak"
  },
  "perjalanan-rilis": {
    title: "Alur & Cara Terbit Press Release di Media Online",
    description: "Tahap penerbitan press release di BrandCore dan CorePR: mulai dari pilih media, bayar, review naskah, pengiriman redaksi, hingga laporan tautan tayang.",
    keyword: "proses press release",
    keywords: ["cara terbit press release", "alur distribusi press release", "proses publikasi media online"],
    name: "Perjalanan Satu Rilis"
  },
  "press-release-atau-advertorial": {
    title: "Beda Press Release & Advertorial: Harga & Peluang",
    description: "Perbandingan Press Release vs Advertorial: gaya tulisan, panjang naskah, link dofollow, waktu tayang, peluang tayang, dan harga mulai dari katalog CorePR.",
    keyword: "beda press release dan advertorial",
    keywords: ["beda press release dan advertorial", "press release vs advertorial", "advertorial dofollow media online"],
    name: "Press Release atau Advertorial"
  },
  "kalau-berita-tidak-tayang": {
    title: "Garansi Press Release: Revisi & Dana Kembali 100%",
    description: "Berita gagal tayang atau ditolak media? Di BrandCore & CorePR Anda bebas pilih pindah ke media lain atau dana kembali 100% tanpa potongan.",
    keyword: "press release ditolak media",
    keywords: ["garansi press release tayang", "press release ditolak media", "refund publikasi media online"],
    name: "Kalau Berita Tidak Tayang"
  },
  "untuk-pemilik-media": {
    title: "Untuk Pemilik Media: Gabung Katalog BrandCore",
    description: "Daftarkan media online Anda ke katalog BrandCore dan CorePR agar lebih mudah ditemukan dan dipesan klien korporat, UMKM, dan agensi.",
    keyword: "daftarkan media online",
    keywords: ["daftarkan media online", "mitra publisher press release", "gabung katalog media CorePR"],
    name: "Untuk Pemilik Media"
  },
  karier: {
    title: "Karier di BrandCore: Lowongan Admin Sales",
    description: "Lowongan kerja di BrandCore, agency digital PR di Indonesia. Posisi yang sedang dibuka: Admin Sales, sistem kerja hybrid.",
    keyword: "lowongan kerja agency PR",
    keywords: ["lowongan kerja agency PR", "karier BrandCore", "lowongan admin sales hybrid"],
    name: "Karier"
  }
};

export const HOME_FAQ: Faq[] = [
  { q: "Apa itu Digital PR Agency?", a: "Digital PR Agency adalah agency PR yang menggabungkan kerja humas klasik (press release, media relations, manajemen reputasi) dengan kanal digital seperti media online, SEO, dan media sosial, sehingga hasilnya bisa diukur." },
  { q: "Apa saja layanan BrandCore?", a: "Jasa press release, jasa distribusi media online, konsultan PR, media monitoring, SEO, kampanye digital, manajemen reputasi, serta aplikasi CorePR untuk mengelola semuanya." },
  { q: "Berapa biaya memakai jasa press release dan agency PR BrandCore?", a: "Harga per media terlihat jelas di Katalog Media CorePR sebelum Anda membayar, dan tersedia promo publikasi 100+ media mulai Rp2.000.000. Untuk konsultasi dan kampanye PR, biaya dihitung per proyek atau bulanan. Konsultasi awal gratis." },
  { q: "Bagaimana jika berita atau press release tidak tayang di media yang dipilih?", a: "Jika sebuah media tidak bisa memuat materi Anda, Anda bebas memilih pindah ke media lain atau mengajukan pengembalian dana 100% tanpa potongan untuk media tersebut langsung dari CorePR." },
  { q: "Apakah BrandCore melayani UMKM?", a: "Ya. Selain perusahaan besar dan instansi pemerintah, UMKM bisa memesan distribusi media satuan atau paket hemat sesuai anggaran." },
  { q: "Bagaimana cara mulai bekerja sama?", a: "Anda bisa langsung memilih media dan memesan di CorePR, atau hubungi tim kami lewat WhatsApp untuk konsultasi gratis dan rekomendasi media." }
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
  const fullTitle = path ? `${seo.title} | BrandCore` : `BrandCore: ${seo.title}`;
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords || [seo.keyword, "BrandCore", "Digital PR Agency Indonesia"],
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      locale: "id_ID",
      siteName: "BrandCore Indonesia",
      url,
      title: fullTitle,
      description: seo.description,
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: `${fullTitle} — BrandCore Indonesia` }]
    },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description: seo.description,
      images: [OG_IMAGE_URL]
    }
  };
}
