/** Lowongan yang tampil di /karier. Hapus isinya dari daftar ini kalau posisinya sudah terisi. */
export type Job = {
  title: string; email: string; intro: string; about: string;
  facts: [string, string][]; tasks: string[]; needs: string[]; plus: string; pay: string[];
};

export const JOBS: Job[] = [{
  title: "Admin Sales",
  email: "hello@brandcore.id",
  intro: "Kami mencari orang yang rapi, teliti, dan senang membantu tim sales bekerja lebih lancar.",
  about: "BrandCore adalah agency digital PR di Indonesia. Kami membantu perusahaan, agensi, dan instansi mengurus publikasi media. Kami juga punya CorePR, aplikasi untuk membantu tim PR membuat siaran pers, memesan publikasi, memantau pemberitaan, dan menyusun laporan.",
  facts: [["Lokasi", "Hybrid"], ["Status", "Mitra (freelance)"], ["Penghasilan", "Bagi hasil 15%"]],
  tasks: [
    "Mencatat dan merapikan data calon klien: nama, jabatan, perusahaan, dan kontak.",
    "Mengingatkan tim sales soal jadwal follow-up dan memperbarui status setiap calon klien.",
    "Membalas pertanyaan awal lewat WhatsApp dan email, lalu meneruskannya ke tim yang tepat.",
    "Mengatur jadwal presentasi dan demo CorePR.",
    "Menyiapkan penawaran harga, invoice, dan materi presentasi.",
    "Membuat rekap pencapaian tim sales secara berkala."
  ],
  needs: [
    "Teliti dan rapi saat mengelola data.",
    "Komunikasi tertulis yang ramah, jelas, dan sopan.",
    "Terbiasa memakai Excel atau Google Sheets, email, dan WhatsApp untuk bekerja.",
    "Bisa mengatur prioritas dan menepati tenggat.",
    "Bisa menjaga kerahasiaan data klien."
  ],
  plus: "pernah bekerja sebagai admin atau sales support, atau mengenal dunia PR, media, dan agency.",
  pay: [
    "Posisi ini adalah kerja sama mitra dengan sistem bagi hasil, tanpa gaji pokok. Anda mendapat 15% dari keuntungan penjualan.",
    "Kerjanya hybrid. Jam kerja dan rincian bagi hasil dijelaskan saat wawancara dan ditulis dalam perjanjian kerja sama."
  ]
}];

export const applyHref = (job: Job) => `mailto:${job.email}?subject=${encodeURIComponent(`${job.title} - Nama Anda`)}`;
