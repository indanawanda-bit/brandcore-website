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
export const STATS: Stat[] = [];

/** Testimoni klien. Ideal 2–3. Logo opsional (URL atau file di /public).
 * Contoh: { quote: "Rilis kami tayang di 40 media nasional dalam dua hari...", name: "Nama Lengkap",
 *           role: "Head of Corporate Communication", organization: "PT Contoh", logo: "/clients/contoh.png" }
 */
export type Testimonial = { quote: string; name: string; role: string; organization: string; logo?: string; photo?: string };
export const TESTIMONIALS: Testimonial[] = [];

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
export const COVERAGE: Coverage[] = [];

/** Tim inti. Ideal 3–4 orang. Foto opsional (taruh di /public/team/...).
 * Contoh: { name: "Nama Lengkap", role: "Founder & Managing Director", bio: "15 tahun di media relations...", photo: "/team/nama.jpg" }
 */
export type Member = { name: string; role: string; bio: string; photo?: string; linkedin?: string };
export const TEAM: Member[] = [];
