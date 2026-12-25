import type { Lead, Overrides, Status } from "./types";

/** Pesan WhatsApp dan email yang terisi otomatis dari data lead. Teks awal ada di sini; perubahan admin disimpan di database. */
export type Channel = "wa" | "email";
export const PLACEHOLDERS = [
  { key: "[sapaan]", label: "Kak Rina, atau Bapak/Ibu Rina Putri" }, { key: "[nama]", label: "Nama lengkap PIC" }, { key: "[anda]", label: "Kakak, atau Bapak/Ibu" }, { key: "[jabatan]", label: "Jabatan PIC" },
  { key: "[perusahaan]", label: "Nama perusahaan" }, { key: "[manfaat]", label: "Kalimat sesuai jenis klien" }, { key: "[pengirim]", label: "Nama sales yang mengirim" }, { key: "[waktu]", label: "pagi, siang, sore, atau malam (WIB)" }
];

export type Template = { id: string; name: string; status: Status; subject: string; body: string };
// Angka media dicek di database CorePR 25 Des 2026: 1.682 media online dan 440 Homeless Media. Jangan memakai klaim seperti "terbesar" atau "nomor satu",
// dan jangan menyiratkan kita mengamati orangnya ("saya lihat", "di data kami", menyebut jabatan seperti membaca profil).
const HELLO = "Halo [sapaan], selamat [waktu]. Saya [pengirim] dari BrandCore.";
const ABOUT = "tampil di 2.000+ media online dan Homeless Media lewat satu platform bernama CorePR, lengkap dengan laporan hasil tayang otomatis.";
const OTHER = "Kalau bukan [anda] yang menangani, boleh diarahkan ke rekan yang tepat?";
export const TEMPLATES: Template[] = [
  { id: "perkenalan", name: "Perkenalan", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\nBrandCore adalah Digital PR Agency yang membantu perusahaan dan instansi ${ABOUT}\n\nSaya menghubungi tim humas/PR [perusahaan] karena mungkin ini bisa meringankan kerja publikasi. [manfaat]\n\n${OTHER} Kalau berkenan, saya kirimkan contoh laporannya.` },
  { id: "perkenalan-agensi", name: "Perkenalan untuk agensi", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\nBrandCore adalah Digital PR Agency yang membantu perusahaan dan agensi ${ABOUT}\n\nSaya menghubungi [perusahaan] karena mungkin ini bisa meringankan kerja tim. [manfaat]\n\n${OTHER} Kalau berkenan, saya kirimkan contoh laporannya.` },
  { id: "undangan-demo", name: "Perkenalan dan undangan demo", status: "baru", subject: "Undangan melihat demo CorePR untuk [perusahaan]",
    body: `${HELLO}\n\nBrandCore adalah Digital PR Agency yang membantu perusahaan dan instansi ${ABOUT}\n\nKalau [anda] berkenan, saya kirim undangan akun demo. Isinya data contoh, jadi aman dicoba.\n\n${OTHER}` },
  { id: "sambungkan", name: "Minta disambungkan ke PIC", status: "baru", subject: "Mohon diteruskan ke [sapaan], [perusahaan]",
    body: `Halo, selamat [waktu]. Saya [pengirim] dari BrandCore.\n\nBrandCore adalah Digital PR Agency yang membantu perusahaan dan instansi ${ABOUT}\n\nSaya ingin mengenalkan layanan ini ke [sapaan], atau ke tim yang mengurus publikasi di [perusahaan]. Boleh dibantu disambungkan, atau diberi tahu kontak yang tepat? Terima kasih.` },
  { id: "perkenalan-inggris", name: "Perkenalan bahasa Inggris", status: "baru", subject: "Introduction from BrandCore",
    body: "Hello [nama], I am [pengirim] from BrandCore, a digital PR agency in Indonesia.\n\nBrandCore helps companies get published in 2,000+ Indonesian online media and social media news accounts through one platform called CorePR, with automatic coverage reports.\n\nAre you the right person to speak to about media publications at [perusahaan]? If not, I would be grateful if you could point me to the right colleague." },
  { id: "tindak-lanjut", name: "Tindak lanjut pertama", status: "dihubungi", subject: "Menyambung pesan sebelumnya, [perusahaan]",
    body: "Halo [sapaan], saya [pengirim] dari BrandCore, menyambung pesan sebelumnya.\n\nDi CorePR ada 1.500+ media online yang bisa dipesan untuk Press Release, mulai Rp500.000 per media (belum termasuk PPN). Penjelasan singkatnya ada di sini:\nhttps://www.brandcore.id/products/corepr\n\nKalau [perusahaan] ada rencana publikasi dalam waktu dekat, saya siap bantu." },
  { id: "tindak-lanjut-akhir", name: "Tindak lanjut terakhir", status: "dihubungi", subject: "Pesan terakhir dari BrandCore untuk [perusahaan]",
    body: "Halo [sapaan], saya [pengirim] dari BrandCore. Ini pesan terakhir dari saya supaya tidak mengganggu.\n\nKalau suatu saat [perusahaan] perlu bantuan publikasi atau laporan PR, silakan balas pesan ini kapan saja.\n\nTerima kasih, semoga pekerjaannya lancar." },
  { id: "setelah-demo", name: "Setelah demo", status: "demo", subject: "Terima kasih sudah melihat demo CorePR",
    body: "Halo [sapaan], terima kasih sudah meluangkan waktu untuk demo CorePR.\n\nMenurut [anda], bagian mana yang paling berguna untuk tim [perusahaan]? Kalau ada yang masih membingungkan, saya siap bantu jelaskan.\n\nKalau sudah cocok, saya siapkan penawaran tertulisnya." },
  { id: "tindak-lanjut-penawaran", name: "Tindak lanjut penawaran", status: "penawaran", subject: "Penawaran BrandCore untuk [perusahaan]",
    body: "Halo [sapaan], saya [pengirim] dari BrandCore. Saya mau memastikan penawaran untuk [perusahaan] sudah bisa dibuka.\n\nKalau ada yang perlu disesuaikan, kabari saya saja. Kalau sudah cocok, saya siapkan langkah berikutnya." },
  { id: "testimoni", name: "Terima kasih dan minta testimoni", status: "deal", subject: "Terima kasih dari BrandCore",
    body: "Halo [sapaan], terima kasih sudah bekerja sama dengan BrandCore.\n\nKalau berkenan, boleh minta satu atau dua kalimat tentang pengalaman [anda]? Saya izin dulu sebelum menampilkannya di website kami." },
  { id: "menyapa-lagi", name: "Menyapa lagi", status: "gagal", subject: "Apa kabar, [perusahaan]?",
    body: "Halo [sapaan], apa kabar? Saya [pengirim] dari BrandCore.\n\nSebelumnya kita sempat berkomunikasi soal publikasi [perusahaan]. Kalau sekarang ada rencana publikasi lagi, saya senang bantu.\n\nSemoga lancar semua urusannya." }
];

export type SegmentId = "umum" | "agensi" | "instansi" | "hotel" | "kesehatan" | "pendidikan" | "brand" | "keuangan";
/** `formal` menentukan sapaan awal: Bapak/Ibu atau Kak. */
export const SEGMENTS: { id: SegmentId; name: string; formal: boolean; match: RegExp; body: string }[] = [
  { id: "agensi", name: "Agensi", formal: false, match: /agensi|agency/i, body: "Siaran pers, pesanan media, dan laporan tiap klien tersimpan di tempatnya masing-masing." },
  { id: "instansi", name: "Instansi, BUMN, asosiasi", formal: true, match: /bumn|bumd|instansi|pemerintah|dinas|kementerian|asosiasi|komunitas/i, body: "Misalnya untuk menayangkan berita program dan menyusun laporannya untuk pimpinan." },
  { id: "hotel", name: "Hotel dan wisata", formal: false, match: /hotel|wisata|resort|resor\b|rekreasi/i, body: "Misalnya untuk kabar acara, promo, dan program terbaru." },
  { id: "kesehatan", name: "Klinik, rumah sakit, farmasi", formal: true, match: /klinik|rumah sakit|kesehatan|farmasi|healthcare/i, body: "Misalnya untuk kabar layanan baru dan edukasi kesehatan." },
  { id: "pendidikan", name: "Kampus dan sekolah", formal: true, match: /kampus|sekolah|pendidikan|universitas/i, body: "Misalnya untuk kabar prestasi, penerimaan siswa atau mahasiswa baru, dan kegiatan kampus." },
  { id: "keuangan", name: "Keuangan dan teknologi", formal: true, match: /bank|keuangan|fintech|asuransi|teknologi|telekomunikasi|startup|ventura|logistik/i, body: "Misalnya untuk menayangkan siaran pers dan merangkum pemberitaannya dalam satu laporan." },
  { id: "brand", name: "Kuliner, ritel, kecantikan, fashion", formal: false, match: /kuliner|kopi|resto|ritel|kecantikan|kosmetik|parfum|fashion|fesyen|fmcg|makanan|minuman/i, body: "Misalnya untuk mengenalkan produk baru, promo, dan pembukaan gerai." },
  { id: "umum", name: "Perusahaan lainnya", formal: true, match: /$^/, body: "Misalnya untuk menayangkan siaran pers dan menyusun laporannya." }
];
/** Dibaca dari baris "Segmen:" di catatan; kalau tidak ada, dari nama perusahaan. */
export function segmentOf(l: Pick<Lead, "notes" | "company">): SegmentId {
  const noted = l.notes.match(/^Segmen:\s*(.+)$/im)?.[1];
  return (SEGMENTS.find(s => s.match.test(noted || l.company)) || SEGMENTS[SEGMENTS.length - 1]).id;
}

export type Greeting = "Kak" | "Bapak" | "Ibu" | "Bapak/Ibu" | "dr.";
export const GREETINGS: Greeting[] = ["Kak", "Bapak", "Ibu", "Bapak/Ibu", "dr."];
const DOCTOR = /^dr\.?\s+/i;
export const greetingOf = (l: Pick<Lead, "name">, segment: SegmentId): Greeting => DOCTOR.test(l.name) ? "dr." : SEGMENTS.find(s => s.id === segment)!.formal ? "Bapak/Ibu" : "Kak";

const squeeze = (s: string) => s.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
/** "Rina Putri" jadi "Rina"; "Muhammad Yudha" dan "M. Yudha" tetap dua kata. */
function firstName(name: string) {
  const w = name.split(" ");
  return w.length > 1 && (/^(muhammad|mohammad|mohamad|muhamad|moh|muh|md|siti)\.?$/i.test(w[0]) || w[0].replace(".", "").length < 3) ? `${w[0]} ${w[1]}` : w[0];
}
const cleanTitle = (t: string) => /tidak dicantumkan/i.test(t) ? "" : squeeze(t.split(";")[0]);
/** Akun yang masih bernama "Admin" tidak disebut sebagai nama orang. */
export const senderName = (name: string) => /^(admin|administrator|sales|tim|brandcore)$/i.test(name.trim()) ? "" : name.trim();

function dayPart() {
  const h = Number(new Date().toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Jakarta" })) % 24;
  return h >= 4 && h < 11 ? "pagi" : h >= 11 && h < 15 ? "siang" : h >= 15 && h < 18 ? "sore" : "malam";
}

export type Choice = { greeting: Greeting; segment: SegmentId; sender: string; overrides: Overrides };
export function fill(text: string, l: Pick<Lead, "name" | "title" | "company">, c: Choice) {
  const name = squeeze(l.name.split(",")[0]).replace(DOCTOR, "");
  const you = c.greeting === "Kak" ? "Kakak" : c.greeting === "dr." ? "Dokter" : c.greeting;
  const title = cleanTitle(l.title), sender = senderName(c.sender);
  const values: Record<string, string> = {
    "[sapaan]": name ? `${c.greeting} ${c.greeting === "Kak" ? firstName(name) : name}` : c.greeting === "dr." ? "Dokter" : c.greeting,
    "[nama]": name || you, "[anda]": you, "[jabatan]": title, "[perusahaan]": squeeze(l.company) || `perusahaan ${you}`, "[pengirim]": sender || "tim", "[waktu]": dayPart()
  };
  let out = text.split("[manfaat]").join(c.overrides[`s:${c.segment}`]?.body || SEGMENTS.find(s => s.id === c.segment)!.body);
  // Tanpa jabatan, kalimat yang menyebutnya dihilangkan supaya tidak rumpang.
  if (!title) out = out.split("\n").map(line => line.split(/(?<=[.!?])\s+/).filter(s => !s.includes("[jabatan]")).join(" ")).join("\n");
  if (!sender) out = out.split("[pengirim] dari BrandCore").join("dari tim BrandCore").split("[pengirim] from BrandCore").join("with the BrandCore team").split("[pengirim]").join("tim BrandCore");
  return out.replace(/\[(sapaan|nama|anda|jabatan|perusahaan|pengirim|waktu)\]/g, k => values[k]).replace(/\n{3,}/g, "\n\n").trim();
}
export const textOf = (t: Template, o: Overrides) => o[`t:${t.id}`] || { subject: t.subject, body: t.body };

export function compose(t: Template, l: Pick<Lead, "name" | "title" | "company">, c: Choice, channel: Channel) {
  const raw = textOf(t, c.overrides), sender = senderName(c.sender), body = fill(raw.body, l, c);
  return { subject: fill(raw.subject || t.subject, l, c), body: channel === "email" ? `${body}\n\n${t.id.endsWith("inggris") ? "Best regards" : "Salam"},\n${sender ? `${sender}\n` : ""}BrandCore Indonesia` : body };
}

/** Nomor atau email umum milik kantor (dibaca dari baris "Kontak:" di catatan): pesannya minta disambungkan dulu, bukan langsung menyapa PIC. */
export function isShared(l: Pick<Lead, "notes">, channel: Channel) {
  const line = l.notes.match(/^Kontak:\s*(.+)$/im)?.[1] || "";
  if (channel === "email" && /^email PIC|dan email PIC\b/i.test(line)) return false;
  if (/disambungkan|diteruskan/i.test(line)) return true;
  if (/khusus media|humas dari|tim PR|media relations|Media & Partnership/i.test(line)) return false;
  return channel === "wa" ? /bukan (nomor pribadi|milik)|layanan|reservasi|situs resmi|dari berita|panitia|email perusahaan/i.test(line)
    : !/email [^.]*(corporate|marketing|kontak pers)/i.test(line) && /email (layanan|umum|kantor|perusahaan)|situs resmi/i.test(line);
}

/** `contacts` = berapa kali lead sudah di-chat atau diemail. */
export function suggest(l: Lead, segment: SegmentId, channel: Channel, contacts: number): Template {
  const id = l.status === "baru" ? /bahasa Inggris/i.test(l.notes) ? "perkenalan-inggris" : isShared(l, channel) ? "sambungkan" : segment === "agensi" ? "perkenalan-agensi" : "perkenalan"
    : l.status === "dihubungi" && contacts >= 2 ? "tindak-lanjut-akhir" : TEMPLATES.find(t => t.status === l.status)!.id;
  return TEMPLATES.find(t => t.id === id)!;
}

export const waLink = (phone: string, body: string) => `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
const crlf = (s: string) => encodeURIComponent(s.replace(/\n/g, "\r\n"));
export const mailLink = (to: string, subject: string, body: string) => `mailto:${encodeURIComponent(to).replace("%40", "@")}?subject=${encodeURIComponent(subject)}&body=${crlf(body)}`;
export const gmailLink = (to: string, subject: string, body: string) => `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${crlf(body)}`;
