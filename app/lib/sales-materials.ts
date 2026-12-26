/**
 * Daftar materi sales di /sales (halaman berpassword).
 *
 * Repo ini publik, jadi berkasnya TIDAK disimpan di sini, melainkan di Vercel Blob privat.
 * Mengganti versi: unggah berkas baru ke Blob dengan nama baru (mis. deck/CorePR-Deck-Sales-v12.pdf),
 * lalu ubah pathname, version, updated, dan bytes di bawah. Lihat README bagian "Materi sales".
 */
export type SalesFile = { id: string; label: string; pathname: string; bytes: number };
export type SalesVideo = { title: string; description: string; version: string; updated: string; shape: "wide" | "tall"; file: SalesFile; poster: SalesFile };
/** `internal`: hanya untuk tim. Tanpa tanda ini berarti boleh dikirim ke klien. `preview`: id PDF yang bisa dibaca di browser. */
export type SalesDoc = { title: string; description: string; version: string; updated: string; pages: string; internal?: boolean; coverShape: "wide" | "tall"; cover: SalesFile; preview?: string; files: SalesFile[] };
export type SalesGroup = { id: string; title: string; docs: SalesDoc[] };

export const SALES_PROMO_VIDEOS: SalesVideo[] = [
  {
    title: "Video promo, format lebar",
    description: "Perkenalan CorePR dalam 40 detik, tanpa suara. Untuk email, laptop, dan layar rapat.",
    version: "v2", updated: "2026-12-24", shape: "wide",
    file: { id: "promo-lebar", label: "video lebar", pathname: "video/CorePR-Promo-v2-lebar.mp4", bytes: 7902877 },
    poster: { id: "sampul-promo-lebar", label: "sampul", pathname: "sampul/promo-lebar-v2.jpg", bytes: 0 }
  },
  {
    title: "Format vertikal",
    description: "Isi yang sama untuk WhatsApp, Reels, dan TikTok.",
    version: "v2", updated: "2026-12-24", shape: "tall",
    file: { id: "promo-vertikal", label: "video vertikal", pathname: "video/CorePR-Promo-v2-vertikal.mp4", bytes: 8412951 },
    poster: { id: "sampul-promo-vertikal", label: "sampul", pathname: "sampul/promo-vertikal-v2.jpg", bytes: 0 }
  }
];

export const SALES_VIDEOS: SalesVideo[] = [
  {
    title: "Video tutorial, format lebar",
    description: "Cara memakai CorePR dari siaran pers sampai laporan, untuk presentasi, laptop, dan YouTube.",
    version: "v5", updated: "2026-12-20", shape: "wide",
    file: { id: "video-lebar", label: "video lebar", pathname: "video/CorePR-Tutorial-v5-lebar.mp4", bytes: 21358047 },
    poster: { id: "sampul-video-lebar", label: "sampul", pathname: "sampul/video-lebar-v5.jpg", bytes: 0 }
  },
  {
    title: "Format vertikal",
    description: "Isi yang sama untuk WhatsApp, Reels, dan TikTok.",
    version: "v5", updated: "2026-12-20", shape: "tall",
    file: { id: "video-vertikal", label: "video vertikal", pathname: "video/CorePR-Tutorial-v5-vertikal.mp4", bytes: 22753569 },
    poster: { id: "sampul-video-vertikal", label: "sampul", pathname: "sampul/video-vertikal-v5.jpg", bytes: 0 }
  }
];

export const SALES_GROUPS: SalesGroup[] = [
  {
    id: "produk", title: "Kenalkan CorePR",
    docs: [
      {
        title: "Presentasi CorePR",
        description: "Slide untuk calon klien agensi, perusahaan, dan pemerintah. Ke klien, kirim yang PDF, karena file PowerPoint berisi catatan pembicara.",
        version: "v11", updated: "2026-12-25", pages: "29 slide", coverShape: "wide",
        cover: { id: "sampul-deck", label: "sampul", pathname: "sampul/deck-v9.jpg", bytes: 0 },
        preview: "deck-pdf",
        files: [
          { id: "deck-pdf", label: "PDF", pathname: "deck/CorePR-Deck-Sales-v11.pdf", bytes: 1530436 },
          { id: "deck-pptx", label: "PowerPoint", pathname: "deck/CorePR-Deck-Sales-v11.pptx", bytes: 4813109 }
        ]
      },
      {
        title: "Ringkasan 1 halaman",
        description: "Fitur, harga paket, dan biaya media dalam satu halaman. Versi gambar enak dikirim lewat WhatsApp.",
        version: "v4", updated: "2026-12-25", pages: "1 halaman", coverShape: "tall",
        cover: { id: "sampul-ringkasan", label: "sampul", pathname: "sampul/ringkasan-v4.jpg", bytes: 0 },
        preview: "ringkasan-pdf",
        files: [
          { id: "ringkasan-pdf", label: "PDF", pathname: "ringkas/Ringkasan-CorePR-v4.pdf", bytes: 37619 },
          { id: "ringkasan-jpg", label: "gambar", pathname: "ringkas/Ringkasan-CorePR-v4.jpg", bytes: 361918 }
        ]
      },
      {
        title: "Contoh publikasi klien",
        description: "Empat cerita klien dan enam beritanya yang sudah tayang, lengkap dengan link.",
        version: "v1", updated: "2026-12-24", pages: "1 halaman", coverShape: "tall",
        cover: { id: "sampul-kasus", label: "sampul", pathname: "sampul/kasus-v1.jpg", bytes: 0 },
        preview: "kasus-pdf",
        files: [
          { id: "kasus-pdf", label: "PDF", pathname: "contoh/Contoh-Publikasi-Klien-v1.pdf", bytes: 32902 }
        ]
      }
    ]
  },
  {
    id: "harga", title: "Daftar harga media",
    docs: [
      {
        title: "Media Tier 1 dan Tier 2",
        description: "Harga Press Release di 54 media, beserta Traffic dan DA. Belum termasuk PPN.",
        version: "v2", updated: "2026-12-24", pages: "2 halaman", coverShape: "tall",
        cover: { id: "sampul-tier", label: "sampul", pathname: "sampul/tier-v2.jpg", bytes: 0 },
        preview: "tier-pdf",
        files: [
          { id: "tier-pdf", label: "PDF", pathname: "harga/Daftar-Media-Tier-1-dan-2-v2.pdf", bytes: 34546 },
          { id: "tier-xlsx", label: "Excel", pathname: "harga/Daftar-Media-Tier-1-dan-2-v2.xlsx", bytes: 17224 }
        ]
      },
      {
        title: "Homeless Media",
        description: "Harga setiap layanan di 440 akun, belum termasuk PPN. Bisa disaring menurut wilayah dan jumlah followers.",
        version: "v2", updated: "2026-12-24", pages: "440 akun", coverShape: "wide",
        cover: { id: "sampul-homeless", label: "sampul", pathname: "sampul/homeless-v1.jpg", bytes: 0 },
        files: [
          { id: "homeless-xlsx", label: "Excel", pathname: "harga/Daftar-Harga-Homeless-Media-v2.xlsx", bytes: 66340 }
        ]
      }
    ]
  },
  {
    id: "contoh", title: "Contoh dokumen",
    docs: [
      {
        title: "Contoh laporan Publikasi",
        description: "Laporan berita tayang untuk ditunjukkan ke calon klien. Nama dan angkanya fiktif.",
        version: "v1", updated: "2026-12-24", pages: "5 halaman", coverShape: "tall",
        cover: { id: "sampul-laporan-publikasi", label: "sampul", pathname: "sampul/publikasi-v1.jpg", bytes: 0 },
        preview: "laporan-publikasi-pdf",
        files: [
          { id: "laporan-publikasi-pdf", label: "PDF", pathname: "contoh/Contoh-Laporan-Publikasi-v1.pdf", bytes: 475201 }
        ]
      },
      {
        title: "Contoh laporan Reputasi",
        description: "Laporan pantauan berita, sentimen, dan kompetitor. Nama dan angkanya fiktif.",
        version: "v1", updated: "2026-12-24", pages: "13 halaman", coverShape: "tall",
        cover: { id: "sampul-laporan-reputasi", label: "sampul", pathname: "sampul/reputasi-v1.jpg", bytes: 0 },
        preview: "laporan-reputasi-pdf",
        files: [
          { id: "laporan-reputasi-pdf", label: "PDF", pathname: "contoh/Contoh-Laporan-Reputasi-v1.pdf", bytes: 948676 }
        ]
      },
      {
        title: "Contoh penawaran",
        description: "Bentuk penawaran harga dari CorePR, dengan klien fiktif.",
        version: "v2", updated: "2026-12-24", pages: "1 halaman", coverShape: "tall",
        cover: { id: "sampul-penawaran", label: "sampul", pathname: "sampul/penawaran-v2.jpg", bytes: 0 },
        preview: "penawaran-pdf",
        files: [
          { id: "penawaran-pdf", label: "PDF", pathname: "contoh/Contoh-Penawaran-v2.pdf", bytes: 59650 }
        ]
      },
      {
        title: "Contoh invoice",
        description: "Bentuk tagihan dari CorePR. Klien dan nomor rekeningnya bukan data asli.",
        version: "v2", updated: "2026-12-24", pages: "1 halaman", coverShape: "tall",
        cover: { id: "sampul-invoice", label: "sampul", pathname: "sampul/invoice-v2.jpg", bytes: 0 },
        preview: "invoice-pdf",
        files: [
          { id: "invoice-pdf", label: "PDF", pathname: "contoh/Contoh-Invoice-v2.pdf", bytes: 136465 }
        ]
      }
    ]
  },
  {
    id: "legal", title: "Ketentuan dan logo",
    docs: [
      {
        title: "Syarat Layanan",
        description: "Ketentuan memakai CorePR, sama dengan yang ada di aplikasi.",
        version: "v1", updated: "2026-12-24", pages: "2 halaman", coverShape: "tall",
        cover: { id: "sampul-syarat", label: "sampul", pathname: "sampul/syarat-v1.jpg", bytes: 0 },
        preview: "syarat-pdf",
        files: [
          { id: "syarat-pdf", label: "PDF", pathname: "legal/Syarat-Layanan-CorePR-v1.pdf", bytes: 36625 }
        ]
      },
      {
        title: "Kebijakan Privasi",
        description: "Data apa yang disimpan dan cara menjaganya, sama dengan yang ada di aplikasi.",
        version: "v1", updated: "2026-12-24", pages: "2 halaman", coverShape: "tall",
        cover: { id: "sampul-privasi", label: "sampul", pathname: "sampul/privasi-v1.jpg", bytes: 0 },
        preview: "privasi-pdf",
        files: [
          { id: "privasi-pdf", label: "PDF", pathname: "legal/Kebijakan-Privasi-CorePR-v1.pdf", bytes: 32787 }
        ]
      },
      {
        title: "Logo BrandCore",
        description: "Logo resmi untuk latar terang dan gelap, format PNG 138 x 155 piksel.",
        version: "v1", updated: "2026-12-24", pages: "3 gambar", coverShape: "wide",
        cover: { id: "sampul-logo", label: "sampul", pathname: "sampul/logo-v1.jpg", bytes: 0 },
        files: [
          { id: "logo-zip", label: "ZIP", pathname: "logo/Logo-BrandCore-v1.zip", bytes: 16326 }
        ]
      }
    ]
  },
  {
    id: "internal", title: "Pegangan tim sales",
    docs: [
      {
        title: "Panduan presentasi",
        description: "Kalimat siap ucap per slide, pembagian waktu, dan jawaban untuk pertanyaan calon klien.",
        version: "v5", updated: "2026-12-26", pages: "12 halaman", internal: true, coverShape: "tall",
        cover: { id: "sampul-panduan", label: "sampul", pathname: "sampul/panduan-v1.jpg", bytes: 0 },
        preview: "panduan-pdf",
        files: [
          { id: "panduan-pdf", label: "PDF", pathname: "panduan/Panduan-Presentasi-CorePR-v5.pdf", bytes: 988898 },
          { id: "panduan-docx", label: "Word", pathname: "panduan/Panduan-Presentasi-CorePR-v5.docx", bytes: 977911 }
        ]
      },
      {
        title: "Skrip chat WhatsApp",
        description: "21 pesan siap salin, dari membuka obrolan sampai kalau berita gagal tayang.",
        version: "v5", updated: "2026-12-26", pages: "4 halaman", internal: true, coverShape: "tall",
        cover: { id: "sampul-whatsapp", label: "sampul", pathname: "sampul/whatsapp-v3.jpg", bytes: 0 },
        preview: "whatsapp-pdf",
        files: [
          { id: "whatsapp-docx", label: "Word", pathname: "panduan/Skrip-WhatsApp-v5.docx", bytes: 48972 },
          { id: "whatsapp-pdf", label: "PDF", pathname: "panduan/Skrip-WhatsApp-v5.pdf", bytes: 57477 }
        ]
      },
      {
        title: "Tanya jawab klien",
        description: "26 jawaban siap pakai, termasuk soal gagal tayang, PPN, termin, kontrak, dan ESG.",
        version: "v5", updated: "2026-12-26", pages: "3 halaman", internal: true, coverShape: "tall",
        cover: { id: "sampul-tanya", label: "sampul", pathname: "sampul/tanya-v4.jpg", bytes: 0 },
        preview: "tanya-pdf",
        files: [
          { id: "tanya-pdf", label: "PDF", pathname: "panduan/Tanya-Jawab-Klien-v5.pdf", bytes: 59487 },
          { id: "tanya-docx", label: "Word", pathname: "panduan/Tanya-Jawab-Klien-v5.docx", bytes: 49132 }
        ]
      },
      {
        title: "Panduan demo",
        description: "Cara mengundang calon klien ke akun demo dan menyiapkan contoh siaran pers.",
        version: "v1", updated: "2026-12-24", pages: "2 halaman", internal: true, coverShape: "tall",
        cover: { id: "sampul-demo", label: "sampul", pathname: "sampul/demo-v1.jpg", bytes: 0 },
        preview: "demo-pdf",
        files: [
          { id: "demo-pdf", label: "PDF", pathname: "panduan/Panduan-Demo-v1.pdf", bytes: 36518 }
        ]
      },
      {
        title: "Manual book CorePR",
        description: "Panduan kerja admin dan pengetahuan produk: fitur, harga, dan tanya jawab.",
        version: "v5", updated: "2026-12-26", pages: "29 halaman", internal: true, coverShape: "tall",
        cover: { id: "sampul-manual", label: "sampul", pathname: "sampul/manual-v1.jpg", bytes: 0 },
        preview: "manual-pdf",
        files: [{ id: "manual-pdf", label: "PDF", pathname: "manual/Buku-Panduan-CorePR-v5.pdf", bytes: 3439848 }]
      }
    ]
  }
];

const VIDEOS = [...SALES_PROMO_VIDEOS, ...SALES_VIDEOS];
const DOCS = SALES_GROUPS.flatMap(g => g.docs);
const ALL: SalesFile[] = [...VIDEOS.flatMap(v => [v.file, v.poster]), ...DOCS.flatMap(d => [d.cover, ...d.files])];
export const findSalesFile = (id: string) => ALL.find(f => f.id === id);
