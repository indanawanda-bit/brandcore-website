// Pengetahuan Asha soal Dewan Pers. Isinya sama dengan lib/dewan-pers.ts di repo pr-intelligence-platform.
/** Pertanyaan soal verifikasi, kredibilitas, atau media abal-abal. */
export const asksPress = (q: string) => /\b(dewan ?pers|press council|ter?verifikasi|verifikasi|verified|kredibel|kredibilitas|terpercaya|abal(?:-| )?abal|media resmi|sertifikat|administratif|faktual)\b(?!\.co)/i.test(q);

/** Pengetahuan Asha soal Dewan Pers. Jumlahnya dihitung dari katalog, jadi ikut berubah saat daftar dicek ulang. */
export function pressFacts(catalog: { tier: string; dp?: string | null }[]): string {
  const n = (f: (m: { tier: string; dp?: string | null }) => boolean) => catalog.filter(f).length.toLocaleString("id-ID");
  return [
    "Dewan Pers adalah lembaga independen yang antara lain mendata dan memverifikasi perusahaan pers di Indonesia. Status di katalog dicocokkan dengan daftar resmi di situs Dewan Pers dan dicek ulang otomatis sekitar seminggu sekali.",
    catalog.some(m => m.dp) ? `Dari ${n(() => true)} media online yang bisa dipesan di katalog, ${n(m => !!m.dp)} terverifikasi Dewan Pers: ${n(m => m.dp === "faktual")} faktual dan ${n(m => m.dp === "administratif")} administratif. Menurut Tier: ${["Tier 1", "Tier 2", "Tier 3", "Tier 4"].map(t => `${t} ada ${n(m => !!m.dp && m.tier === t)}`).join(", ")}.` : "",
    "Administratif: dokumen perusahaan medianya sudah diperiksa. Faktual: Dewan Pers juga mengecek langsung ke medianya, jadi pemeriksaannya lebih lengkap. Satu media punya satu status.",
    "Tandanya centang hijau di sebelah nama media, dan ada saringan Terverifikasi Dewan Pers di Katalog Media. Tekan Detail untuk melihat statusnya, tanggal pengecekan, dan nomor sertifikat kalau dicantumkan Dewan Pers.",
    "Media tanpa tanda: belum ditemukan yang cocok di daftar resmi. Itu BUKAN berarti medianya palsu atau abal-abal. Bisa jadi belum mendaftar, masih diproses, atau terdaftar dengan alamat situs lain. Medianya tetap bisa dipesan.",
    "Kapan memilih yang terverifikasi: kalau perusahaan, instansi, atau tender mensyaratkannya, atau kalau butuh media yang statusnya gampang ditunjukkan ke atasan. Kalau tujuannya jangkauan, daerah tertentu, atau hemat anggaran, pertimbangkan juga Traffic, wilayah, dan harga.",
    "Verifikasi adalah status perusahaan medianya. Verifikasi tidak menjamin berita pasti tayang, tidak menjamin peringkat Google, dan bukan persetujuan Dewan Pers atas isi beritanya.",
  ].filter(Boolean).join("\n");
}
