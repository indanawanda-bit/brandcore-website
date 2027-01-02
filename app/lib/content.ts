export type Section = { heading: string; body: string; items?: string[]; /** Daftar hal yang TIDAK dikerjakan: ikon silang, bukan centang. */ deny?: boolean; steps?: string[] };
export type PageContent = { title: string; eyebrow: string; intro: string; sections: Section[] };

/** Konten baru / yang ditulis ulang. Menimpa isi lama di app/[...slug]/page.tsx. */
export const PAGE_OVERRIDES: Record<string, PageContent> = {
  "jasa-press-release": {
    eyebrow: "Jasa Press Release",
    title: "Jasa Press Release untuk Perusahaan, Brand & Institusi",
    intro: "Punya kabar penting yang perlu diketahui publik? BrandCore membantu dari menulis naskah berita, merapikan judul dan kutipan, memilih media yang cocok, sampai mengirim laporan tautan artikel yang sudah tayang. Harga dan daftar media disepakati di depan, tanpa biaya tersembunyi.",
    sections: [
      { heading: "Kapan Anda butuh jasa press release?", body: "Press release adalah cara resmi menyampaikan kabar organisasi kepada media dan publik. Beberapa momen yang paling sering kami tangani:", items: [
        "Peluncuran produk, layanan, atau cabang baru.",
        "Kerja sama bisnis, investasi, atau pencapaian perusahaan.",
        "Kegiatan CSR, acara, seminar, dan penghargaan.",
        "Pengumuman resmi, klarifikasi, atau perubahan manajemen.",
        "Program dan kebijakan instansi yang perlu disosialisasikan."
      ] },
      { heading: "Apa yang Anda dapatkan", body: "Satu paket kerja yang jelas, dari naskah sampai bukti tayang:", items: [
        "Penulisan naskah baru, atau review naskah yang sudah Anda punya.",
        "Judul, lead, kutipan narasumber, dan data yang rapi sesuai kaidah berita.",
        "Rekomendasi media berdasarkan topik, target pembaca, wilayah, dan anggaran.",
        "Koordinasi penerbitan ke media yang tercantum di penawaran.",
        "Laporan berisi tautan artikel dan tanggal tayang, tersimpan di dasbor CorePR."
      ] },
      { heading: "Press release yang menarik bagi redaksi", body: "Media menerima ratusan rilis setiap hari. Naskah yang dimuat biasanya punya sudut berita yang jelas, fakta yang bisa dicek, dan kutipan yang hidup. Tim BrandCore membantu menemukan sudut itu: apa yang baru, siapa yang terdampak, dan mengapa pembaca perlu tahu sekarang. Hasilnya naskah yang enak dibaca wartawan, bukan sekadar iklan yang dibungkus berita." },
      { heading: "Harga jasa press release", body: "Biaya dihitung dari jumlah dan jenis media yang dipilih, serta apakah naskah perlu ditulis dari awal. Untuk anggaran yang terbatas, kami bantu memilih kombinasi media yang paling relevan, bukan sekadar yang paling banyak. Saat ini tersedia promo publikasi di 100+ media mulai Rp2.000.000. Penawaran resmi selalu dikirim sebelum pekerjaan berjalan." },
      { heading: "Cara pesan jasa press release", body: "Prosesnya singkat dan bisa dilakukan sepenuhnya online:", steps: [
        "Ceritakan kabar yang ingin dipublikasikan lewat WhatsApp atau halaman Kontak.",
        "Kami kirim rekomendasi media dan penawaran harga.",
        "Setujui penawaran, lalu kirim bahan atau setujui draf naskah dari tim kami.",
        "Berita didistribusikan ke media yang disepakati.",
        "Terima laporan tautan tayang di dasbor CorePR."
      ] },
      { heading: "Hal yang perlu Anda ketahui", body: "Kami bekerja dengan transparan. Berita di media yang termasuk paket distribusi dikonfirmasi sebelum pesanan berjalan. Untuk liputan murni redaksional, keputusan tetap di tangan redaksi, sehingga BrandCore tidak menjanjikan berita pasti dimuat, tidak mengubah isi setelah terbit, dan tidak menjamin artikel tetap tersedia selamanya di website media." }
    ]
  },
  "jasa-distribusi-media": {
    eyebrow: "Jasa Distribusi Media",
    title: "Jasa Distribusi Media Online ke 5.000+ Portal Berita",
    intro: "Sebarkan rilis dan artikel Anda ke media online nasional maupun daerah. Lewat CorePR, Anda bisa memilih media sendiri, melihat harganya, membayar, dan memantau bukti tayang dalam satu dasbor. Butuh rekomendasi? Tim BrandCore siap membantu.",
    sections: [
      { heading: "Kenapa distribusi media penting?", body: "Satu berita yang hanya tayang di website sendiri jarang dibaca orang di luar pelanggan Anda. Saat kabar yang sama muncul di banyak media tepercaya, jangkauannya lebih luas, nama merek lebih mudah ditemukan di Google, dan calon klien lebih yakin karena melihat bukti dari pihak ketiga." },
      { heading: "Pilihan jaringan media", body: "Lebih dari 5.000 media dalam jaringan distribusi BrandCore, dikelompokkan supaya mudah dipilih sesuai target:", items: [
        "Portal berita nasional untuk jangkauan pembaca yang luas.",
        "Media bisnis dan ekonomi untuk kabar korporat, investasi, dan kinerja.",
        "Media teknologi, otomotif, gaya hidup, kesehatan, dan topik khusus lainnya.",
        "Media daerah untuk menjangkau pembaca di kota atau provinsi tertentu.",
        "Liputan TV dan akun media sosial berita (homeless media) sebagai tambahan."
      ] },
      { heading: "Pesan sendiri lewat CorePR", body: "CorePR adalah aplikasi milik BrandCore untuk memesan distribusi media tanpa bolak-balik chat. Anda bisa menyaring media berdasarkan kategori dan harga, memasukkan ke keranjang, membayar dengan transfer atau QRIS, lalu mengirim materi artikel. Status setiap pesanan dan tautan tayang tercatat rapi, siap diunduh sebagai laporan." },
      { heading: "Paket dan harga", body: "Harga setiap media terlihat jelas di CorePR sebelum Anda membayar. Untuk kebutuhan besar, tersedia paket hemat: saat ini promo publikasi di 100+ media seharga Rp2.000.000. Tim kami juga bisa menyusun paket khusus sesuai anggaran." },
      { heading: "Alur distribusi media", body: "Dari pilih media sampai laporan, semuanya terpantau:", steps: [
        "Daftar atau masuk ke CorePR, lalu pilih media yang diinginkan.",
        "Bayar pesanan dan kirim materi artikel atau press release.",
        "Tim BrandCore memeriksa materi dan mengirimnya ke media.",
        "Tautan artikel yang tayang muncul di dasbor Anda.",
        "Unduh laporan publikasi untuk atasan atau klien."
      ] },
      { heading: "Aturan yang kami jaga", body: "Materi harus berisi informasi yang benar dan tidak melanggar hukum. Setiap media punya ketentuan isi dan jadwal masing-masing, sehingga beberapa media bisa meminta penyesuaian judul atau isi. Kami tidak melayani berita bohong, ujaran kebencian, atau konten yang menyerang pihak lain." }
    ]
  },
  about: {
    eyebrow: "Siapa BrandCore",
    title: "Agency PR yang juga membuat aplikasinya sendiri",
    intro: "BrandCore membantu perusahaan, instansi, dan agensi menerbitkan kabar di media dan menjaga reputasinya. Pekerjaan itu bisa Anda serahkan ke tim kami, atau Anda jalankan sendiri lewat CorePR, aplikasi buatan kami.",
    sections: [
      { heading: "Lahir di awal pandemi, 2020", body: "Tahun 2020, hampir semua kegiatan pindah ke layar. Acara peluncuran batal, pertemuan dengan wartawan berganti jadi panggilan video, dan orang mencari kabar lewat ponsel dari rumah. Distribusi media dan pekerjaan PR ikut berubah: rilis dikirim, dibahas, dan dilaporkan secara online. BrandCore berdiri pada masa itu, untuk membantu organisasi tetap bisa menyampaikan kabarnya ketika cara lama tidak lagi bisa dipakai." },
      { heading: "Brand kecil juga punya kabar", body: "Warung kopi yang membuka cabang kedua, usaha rumahan yang mulai kirim ke luar kota, komunitas yang menggerakkan warganya. Kabar seperti ini sama berharganya dengan pengumuman perusahaan besar. Karena itu media bisa dipesan satu per satu, dengan harga yang terlihat sejak awal. Brand kecil bisa mulai dari satu media dulu, lalu menambah saat sudah siap." },
      { heading: "Satu tempat, dua pilihan", body: "Ada klien yang ingin ditemani dari menyusun pesan sampai laporan. Ada juga yang sudah punya tim dan hanya butuh alat yang rapi. Kami menyiapkan keduanya: tim yang bisa diajak bicara, dan CorePR tempat harga media, status pesanan, dan laporan bisa dilihat kapan saja." },
      { heading: "Kami bekerja dari core-nya", body: "Sebelum membahas media mana yang dipakai, kami bertanya dulu: apa kabarnya, siapa yang perlu tahu, dan apa yang ingin Anda capai. Jawabannya menentukan bentuk rilis, pilihan media, dan anggaran. Kadang jawabannya cukup beberapa media yang tepat, bukan sebanyak-banyaknya." },
      { heading: "Yang tidak kami kerjakan", body: "Kepercayaan juga dibangun dari hal yang kami tolak:", deny: true, items: [
        "Menghapus berita dari media.",
        "Menjual buzzer, bot, like, komentar, atau traffic palsu.",
        "Menjanjikan peringkat tertentu di Google.",
        "Menerbitkan berita bohong atau konten yang menyerang pihak lain."
      ] }
    ]
  },
  services: {
    eyebrow: "Layanan BrandCore",
    title: "Layanan Agency PR untuk Publikasi, Reputasi & Visibilitas Digital",
    intro: "Pilih layanan sesuai kebutuhan Anda. Mulai dari menerbitkan berita di media, memantau pemberitaan, menjaga reputasi, sampai menaikkan trafik website. Semua bisa dipesan terpisah atau digabung dalam satu program PR.",
    sections: []
  },
  "industries/corporate": {
    eyebrow: "Untuk Perusahaan & Brand",
    title: "Jasa PR Perusahaan untuk Brand, Startup & BUMN",
    intro: "Perusahaan yang dikenal dan dipercaya lebih mudah menjual, merekrut, dan menarik investor. BrandCore menjadi tim PR luar untuk perusahaan Anda: menyusun pesan, menerbitkan berita, memantau media, dan menjaga reputasi.",
    sections: [
      { heading: "Masalah yang sering kami bantu selesaikan", body: "Setiap perusahaan punya tantangan berbeda, tetapi beberapa pola sering muncul:", items: [
        "Produk bagus tetapi nama merek belum dikenal.",
        "Pencapaian perusahaan tidak pernah muncul di media.",
        "Tim internal kecil sehingga kerja PR tidak rutin.",
        "Ada isu atau ulasan negatif yang perlu ditangani dengan tenang.",
        "Website sulit ditemukan di Google."
      ] },
      { heading: "Layanan yang biasa dipakai perusahaan", body: "Kombinasi yang paling sering dipilih klien korporat:", items: [
        "Jasa press release dan distribusi media untuk setiap kabar penting.",
        "Konsultan PR untuk strategi komunikasi tahunan dan media relations.",
        "Media monitoring untuk memantau merek dan kompetitor.",
        "SEO untuk website perusahaan.",
        "Manajemen reputasi dan panduan komunikasi krisis."
      ] },
      { heading: "Cara kerja dengan tim Anda", body: "Kami menyesuaikan dengan struktur perusahaan: bisa sebagai tim PR penuh untuk perusahaan yang belum punya divisi komunikasi, atau sebagai pendukung tim korporat yang sudah ada. Laporan dibuat rutin agar manajemen bisa melihat hasilnya." }
    ]
  },
  "industries/government": {
    eyebrow: "Untuk Instansi Pemerintah",
    title: "Jasa Komunikasi Publik untuk Kementerian, Lembaga & Pemda",
    intro: "Program pemerintah baru berdampak bila masyarakat tahu dan paham. BrandCore membantu instansi menyampaikan informasi publik dengan jelas, memantau isu dan sentimen, serta mengukur jangkauan sosialisasi.",
    sections: [
      { heading: "Kebutuhan yang kami dukung", body: "Layanan disusun dengan memperhatikan mandat, akuntabilitas, dan kepentingan publik:", items: [
        "Strategi komunikasi publik dan pesan kunci program.",
        "Publikasi program dan kegiatan di media online nasional dan daerah.",
        "Pemantauan pemberitaan, isu, dan sentimen publik.",
        "Kampanye sosialisasi dan edukasi masyarakat.",
        "Laporan kinerja komunikasi untuk pimpinan."
      ] },
      { heading: "Laporan yang bisa dipertanggungjawabkan", body: "Setiap publikasi tercatat dengan tautan dan tanggal tayang, dan laporan pemantauan menjelaskan sumber serta metodenya. Dokumen ini memudahkan pertanggungjawaban kegiatan dan evaluasi program berikutnya." },
      { heading: "Cara memulai", body: "Sampaikan program, target masyarakat, dan jadwal kegiatan melalui halaman Kontak. Kami menyusun usulan kerja dan anggaran sesuai ketentuan pengadaan yang berlaku di instansi Anda." }
    ]
  },
  contact: {
    eyebrow: "Kontak",
    title: "Hubungi BrandCore",
    intro: "Ceritakan kebutuhan publikasi, PR, atau SEO Anda. Konsultasi awal gratis, dan biasanya kami balas di hari kerja yang sama.",
    sections: []
  }
};

/** Halaman yang dihapus karena dobel atau tipis (lihat redirect di next.config.ts). */
export const REMOVED_PAGES = ["press-release", "services/press-release-distribution", "products", "industries", "team", "careers"];

/** Tautan terkait di bawah setiap halaman layanan (internal linking). */
export const RELATED: Record<string, string[]> = {
  "jasa-press-release": ["katalog-media", "jasa-distribusi-media", "press-release-atau-advertorial", "kalau-berita-tidak-tayang", "products/corepr"],
  "jasa-distribusi-media": ["katalog-media", "jasa-press-release", "perjalanan-rilis", "kalau-berita-tidak-tayang", "products/corepr"],
  "services/seo": ["jasa-press-release", "katalog-media", "jasa-distribusi-media", "services/digital-campaign"],
  "services/pr-consulting": ["jasa-press-release", "services/reputation-management", "services/media-intelligence"],
  "services/media-intelligence": ["services/reputation-management", "services/pr-consulting", "products/corepr"],
  "services/digital-campaign": ["services/seo", "jasa-distribusi-media", "services/pr-consulting"],
  "services/reputation-management": ["services/media-intelligence", "services/pr-consulting", "jasa-press-release"],
  "services/digital-intelligence": ["services/media-intelligence", "products/corepr"],
  "industries/corporate": ["jasa-press-release", "katalog-media", "services/pr-consulting", "services/seo"],
  "industries/government": ["jasa-distribusi-media", "services/media-intelligence", "services/pr-consulting", "industries/corporate"]
};
