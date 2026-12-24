/**
 * Daftar materi sales di /materi-sales (halaman berpassword).
 *
 * Repo ini publik, jadi berkasnya TIDAK disimpan di sini, melainkan di Vercel Blob privat.
 * Mengganti versi: unggah berkas baru ke Blob dengan nama baru (mis. deck/CorePR-Deck-Sales-v10.pdf),
 * lalu ubah pathname, version, updated, dan bytes di bawah. Lihat README bagian "Materi sales".
 */
export type SalesFile = { id: string; label: string; pathname: string; bytes: number };
export type SalesVideo = { title: string; description: string; version: string; updated: string; shape: "wide" | "tall"; file: SalesFile; poster: SalesFile };
export type SalesDoc = { title: string; description: string; version: string; updated: string; pages: string; internal?: boolean; coverShape: "wide" | "tall"; cover: SalesFile; preview: string; files: SalesFile[] };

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

export const SALES_DOCS: SalesDoc[] = [
  {
    title: "Presentasi CorePR",
    description: "Slide untuk calon klien agensi, perusahaan, dan pemerintah, lengkap dengan catatan pembicara di file PowerPoint.",
    version: "v9", updated: "2026-12-24", pages: "29 slide", coverShape: "wide",
    cover: { id: "sampul-deck", label: "sampul", pathname: "sampul/deck-v9.jpg", bytes: 0 },
    preview: "deck-pdf",
    files: [
      { id: "deck-pptx", label: "PowerPoint", pathname: "deck/CorePR-Deck-Sales-v9.pptx", bytes: 4680957 },
      { id: "deck-pdf", label: "PDF", pathname: "deck/CorePR-Deck-Sales-v9.pdf", bytes: 1529648 }
    ]
  },
  {
    title: "Panduan presentasi",
    description: "Kalimat siap ucap per slide, pembagian waktu, dan jawaban untuk pertanyaan calon klien.",
    version: "v1", updated: "2026-12-24", pages: "12 halaman", internal: true, coverShape: "tall",
    cover: { id: "sampul-panduan", label: "sampul", pathname: "sampul/panduan-v1.jpg", bytes: 0 },
    preview: "panduan-pdf",
    files: [
      { id: "panduan-pdf", label: "PDF", pathname: "panduan/Panduan-Presentasi-CorePR-v1.pdf", bytes: 1032562 },
      { id: "panduan-docx", label: "Word", pathname: "panduan/Panduan-Presentasi-CorePR-v1.docx", bytes: 1360876 }
    ]
  },
  {
    title: "Manual book CorePR",
    description: "Panduan kerja admin dan pengetahuan produk: fitur, harga, dan tanya jawab.",
    version: "v1", updated: "2026-12-20", pages: "29 halaman", internal: true, coverShape: "tall",
    cover: { id: "sampul-manual", label: "sampul", pathname: "sampul/manual-v1.jpg", bytes: 0 },
    preview: "manual-pdf",
    files: [{ id: "manual-pdf", label: "PDF", pathname: "manual/Buku-Panduan-CorePR-v1.pdf", bytes: 3260495 }]
  }
];

const ALL: SalesFile[] = [...SALES_VIDEOS.flatMap(v => [v.file, v.poster]), ...SALES_DOCS.flatMap(d => [d.cover, ...d.files])];
export const findSalesFile = (id: string) => ALL.find(f => f.id === id);
