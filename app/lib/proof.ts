/**
 * Bukti nyata dari klien. Isi hanya dengan data yang sudah disetujui klien.
 * Selama array kosong, bagiannya tidak tampil di website.
 */
export type CaseStudy = {
  client: string;        // nama klien sesuai izin
  sector: string;        // mis. "BUMN Energi"
  title: string;         // ringkasan pekerjaan
  challenge: string;
  result: string;        // hasil yang bisa dicek
  figures?: { label: string; value: string }[]; // mis. { label: "Media tayang", value: "124" }
  href?: string;         // tautan laporan / artikel, opsional
};
export type Testimonial = { quote: string; name: string; role: string; organization: string };

export const CASE_STUDIES: CaseStudy[] = [];
export const TESTIMONIALS: Testimonial[] = [];
