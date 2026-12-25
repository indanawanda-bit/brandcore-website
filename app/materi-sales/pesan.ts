import type { Lead, Overrides, Status } from "./types";

/** Pesan WhatsApp dan email yang terisi otomatis dari data lead. Teks awal ada di sini; perubahan admin disimpan di database. */
export type Channel = "wa" | "email";
export const PLACEHOLDERS = [
  { key: "[sapaan]", label: "Kak Rina, atau Bapak/Ibu Rina Putri" }, { key: "[nama]", label: "Nama lengkap PIC" }, { key: "[anda]", label: "Kakak, atau Bapak/Ibu" }, { key: "[jabatan]", label: "Jabatan PIC" },
  { key: "[perusahaan]", label: "Nama perusahaan" }, { key: "[manfaat]", label: "Kalimat sesuai jenis klien" }, { key: "[pengirim]", label: "Nama sales yang mengirim" }
];

export type Template = { id: string; name: string; status: Status; subject: string; body: string };
// Gaya dan isi perkenalan mengikuti templat LinkedIn milik Wanda; versi lain sudah ditolak. 2.000+ media = 1.682 online + 440 Homeless Media (25 Des 2026).
// Jangan memakai klaim seperti "terbesar" atau "nomor satu",
// dan jangan menyiratkan kita mengamati orangnya ("saya lihat", "di data kami", menyebut jabatan seperti membaca profil).
const HELLO = "Halo [sapaan], salam kenal ya! Semoga pesan ini tidak mengganggu.";
const ABOUT = "Saya [pengirim] dari BrandCore, agency digital PR dengan jaringan 2.000+ media di Indonesia. Kami mengembangkan CorePR, tools untuk membantu tim PR mengelola pekerjaannya di satu platform. Mulai dari bikin siaran pers, sistem approval, distribusi, rekap, monitoring sampai reporting dilakukan di satu tempat.";
const DEMO = "Kalau tertarik, saya bisa tunjukkan akun demo untuk lihat-lihat fitur tools kami sebagai bahan pertimbangan juga.";
const OTHER = "Kalau bukan [anda] yang menangani, boleh diarahkan ke rekan yang tepat ya.";
const THANKS = "Terima kasih! 😊";
export const TEMPLATES: Template[] = [
  { id: "perkenalan", name: "Perkenalan", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\n${ABOUT}\n\nKalau boleh tahu, sekarang tim PR [perusahaan] pakai tools apa untuk mengelola operasional PR sehari-hari? ${DEMO}\n\n${OTHER}\n\n${THANKS}` },
  { id: "perkenalan-agensi", name: "Perkenalan untuk agensi", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\n${ABOUT}\n\nKalau boleh tahu, sekarang tim [perusahaan] pakai tools apa untuk mengelola pekerjaan PR para klien? ${DEMO}\n\n${OTHER}\n\n${THANKS}` },
  { id: "undangan-demo", name: "Perkenalan singkat dan akun demo", status: "baru", subject: "Undangan melihat demo CorePR untuk [perusahaan]",
    body: `Halo [sapaan], salam kenal ya!\n\nSaya [pengirim] dari BrandCore, agency digital PR dengan jaringan 2.000+ media di Indonesia. Kami mengembangkan CorePR, tools untuk tim PR. Bikin siaran pers, approval, distribusi, monitoring, sampai reporting jadi di satu tempat.\n\nKalau [anda] tertarik, saya kirim undangan akun demo ya. Isinya data contoh, jadi aman dicoba.\n\n${THANKS}` },
  { id: "sambungkan", name: "Minta disambungkan ke PIC", status: "baru", subject: "Mohon diteruskan ke [sapaan], [perusahaan]",
    body: `Halo, salam kenal ya! Semoga pesan ini tidak mengganggu.\n\n${ABOUT}\n\nSaya ingin mengenalkan CorePR ke [sapaan], atau ke tim yang menangani PR di [perusahaan]. Boleh dibantu disambungkan, atau diberi tahu kontak yang tepat?\n\n${THANKS}` },
  { id: "perkenalan-inggris", name: "Perkenalan bahasa Inggris", status: "baru", subject: "Introduction from BrandCore",
    body: `Hello [nama], nice to meet you! I hope this message finds you well.\n\nI am [pengirim] from BrandCore, a digital PR agency with a network of 2,000+ media in Indonesia. We develop CorePR, a tool that helps PR teams manage their work on one platform: writing press releases, approvals, distribution, recaps, monitoring, and reporting.\n\nMay I ask what tools the PR team at [perusahaan] currently uses for day-to-day PR operations? If you are interested, I would be happy to show you a demo account.\n\nIf someone else handles this, could you point me to the right colleague?\n\nThank you! 😊` },
  { id: "tindak-lanjut", name: "Tindak lanjut pertama", status: "dihubungi", subject: "Menyambung pesan sebelumnya, [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore, mau menyambung pesan sebelumnya ya.\n\nBarangkali [anda] sempat, penjelasan singkat soal CorePR ada di sini:\nhttps://www.brandcore.id/products/corepr\n\nKalau mau lihat-lihat fiturnya langsung, saya bisa tunjukkan akun demo. Atau kalau [perusahaan] sedang ada rencana publikasi, boleh cerita ke saya juga.\n\n${THANKS}` },
  { id: "tindak-lanjut-akhir", name: "Tindak lanjut terakhir", status: "dihubungi", subject: "Pesan terakhir dari BrandCore untuk [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore. Ini pesan terakhir dari saya ya, supaya tidak mengganggu.\n\nKalau suatu saat [perusahaan] butuh tools PR atau bantuan publikasi, silakan balas pesan ini kapan saja. Dengan senang hati saya bantu.\n\nTerima kasih, semoga lancar pekerjaannya! 😊` },
  { id: "setelah-demo", name: "Setelah demo", status: "demo", subject: "Terima kasih sudah melihat demo CorePR",
    body: `Halo [sapaan], terima kasih sudah meluangkan waktu untuk lihat demo CorePR ya!\n\nKalau boleh tahu, fitur mana yang paling kepakai untuk tim [perusahaan]? Kalau ada yang masih membingungkan, tanya saja, nanti saya bantu jelaskan.\n\nKalau sudah cocok, saya siapkan penawarannya ya.\n\n${THANKS}` },
  { id: "tindak-lanjut-penawaran", name: "Tindak lanjut penawaran", status: "penawaran", subject: "Penawaran BrandCore untuk [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore. Mau memastikan, penawaran untuk [perusahaan] sudah bisa dibuka ya?\n\nKalau ada yang mau disesuaikan atau ditanyakan, kabari saya saja. Kalau sudah cocok, saya siapkan langkah berikutnya.\n\n${THANKS}` },
  { id: "testimoni", name: "Terima kasih dan minta testimoni", status: "deal", subject: "Terima kasih dari BrandCore",
    body: `Halo [sapaan], terima kasih banyak sudah bekerja sama dengan BrandCore!\n\nKalau berkenan, boleh minta satu atau dua kalimat soal pengalaman [anda]? Saya akan izin dulu sebelum menampilkannya di website kami.\n\n${THANKS}` },
  { id: "menyapa-lagi", name: "Menyapa lagi", status: "gagal", subject: "Apa kabar, [perusahaan]?",
    body: `Halo [sapaan], apa kabar? Ini [pengirim] dari BrandCore.\n\nDulu kita sempat ngobrol soal publikasi [perusahaan]. Kalau sekarang ada rencana publikasi lagi, atau sedang cari tools untuk tim PR, saya senang bantu.\n\n${THANKS}` }
];

export type SegmentId = "umum" | "agensi" | "instansi" | "hotel" | "kesehatan" | "pendidikan" | "brand" | "keuangan";
export const SEGMENTS: { id: SegmentId; name: string; match: RegExp; body: string }[] = [
  { id: "agensi", name: "Agensi", match: /agensi|agency/i, body: "Kalau pegang beberapa klien, pekerjaan tiap klien juga tersimpan di tempatnya masing-masing." },
  { id: "instansi", name: "Instansi, BUMN, asosiasi", match: /bumn|bumd|instansi|pemerintah|dinas|kementerian|asosiasi|komunitas/i, body: "Cocok juga untuk publikasi program dan laporan ke pimpinan." },
  { id: "hotel", name: "Hotel dan wisata", match: /hotel|wisata|resort|resor\b|rekreasi/i, body: "Cocok juga untuk publikasi acara, promo, dan program terbaru." },
  { id: "kesehatan", name: "Klinik, rumah sakit, farmasi", match: /klinik|rumah sakit|kesehatan|farmasi|healthcare/i, body: "Cocok juga untuk publikasi layanan baru dan edukasi kesehatan." },
  { id: "pendidikan", name: "Kampus dan sekolah", match: /kampus|sekolah|pendidikan|universitas/i, body: "Cocok juga untuk publikasi prestasi, penerimaan siswa atau mahasiswa baru, dan kegiatan kampus." },
  { id: "keuangan", name: "Keuangan dan teknologi", match: /bank|keuangan|fintech|asuransi|teknologi|telekomunikasi|startup|ventura|logistik/i, body: "Cocok juga untuk tim komunikasi yang perlu merangkum pemberitaan dalam satu laporan." },
  { id: "brand", name: "Kuliner, ritel, kecantikan, fashion", match: /kuliner|kopi|resto|ritel|kecantikan|kosmetik|parfum|fashion|fesyen|fmcg|makanan|minuman/i, body: "Cocok juga untuk publikasi produk baru, promo, dan pembukaan gerai." },
  { id: "umum", name: "Perusahaan lainnya", match: /$^/, body: "Cocok juga untuk perusahaan yang rutin mengirim siaran pers." }
];
/** Dibaca dari baris "Segmen:" di catatan; kalau tidak ada, dari nama perusahaan. */
export function segmentOf(l: Pick<Lead, "notes" | "company">): SegmentId {
  const noted = l.notes.match(/^Segmen:\s*(.+)$/im)?.[1];
  return (SEGMENTS.find(s => s.match.test(noted || l.company)) || SEGMENTS[SEGMENTS.length - 1]).id;
}

export type Greeting = "Kak" | "Mas" | "Mbak" | "Bapak" | "Ibu" | "Bapak/Ibu" | "dr.";
export const GREETINGS: Greeting[] = ["Kak", "Mas", "Mbak", "Bapak", "Ibu", "Bapak/Ibu", "dr."];
const DOCTOR = /^dr\.?\s+/i;
export const greetingOf = (l: Pick<Lead, "name">): Greeting => DOCTOR.test(l.name) ? "dr." : "Kak";

const squeeze = (s: string) => s.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
/** "Rina Putri" jadi "Rina"; "Muhammad Yudha" dan "M. Yudha" tetap dua kata. */
function firstName(name: string) {
  const w = name.split(" ");
  return w.length > 1 && (/^(muhammad|mohammad|mohamad|muhamad|moh|muh|md|siti)\.?$/i.test(w[0]) || w[0].replace(".", "").length < 3) ? `${w[0]} ${w[1]}` : w[0];
}
const cleanTitle = (t: string) => /tidak dicantumkan/i.test(t) ? "" : squeeze(t.split(";")[0]);
/** Akun yang masih bernama "Admin" tidak disebut sebagai nama orang. */
export const senderName = (name: string) => /^(admin|administrator|sales|tim|brandcore)$/i.test(name.trim()) ? "" : name.trim();

export type Choice = { greeting: Greeting; segment: SegmentId; sender: string; overrides: Overrides };
export function fill(text: string, l: Pick<Lead, "name" | "title" | "company">, c: Choice) {
  const name = squeeze(l.name.split(",")[0]).replace(DOCTOR, "");
  const you = c.greeting === "Kak" ? "Kakak" : c.greeting === "dr." ? "Dokter" : c.greeting;
  const title = cleanTitle(l.title), sender = senderName(c.sender);
  const values: Record<string, string> = {
    "[sapaan]": name ? `${c.greeting} ${["Kak", "Mas", "Mbak"].includes(c.greeting) ? firstName(name) : name}` : c.greeting === "dr." ? "Dokter" : c.greeting,
    "[nama]": name || you, "[anda]": you, "[jabatan]": title, "[perusahaan]": squeeze(l.company) || `perusahaan ${you}`, "[pengirim]": sender || "tim"
  };
  let out = text.split("[manfaat]").join(c.overrides[`s:${c.segment}`]?.body || SEGMENTS.find(s => s.id === c.segment)!.body);
  // Tanpa jabatan, kalimat yang menyebutnya dihilangkan supaya tidak rumpang.
  if (!title) out = out.split("\n").map(line => line.split(/(?<=[.!?])\s+/).filter(s => !s.includes("[jabatan]")).join(" ")).join("\n");
  if (!sender) out = out.split("[pengirim] dari BrandCore").join("dari tim BrandCore").split("[pengirim] from BrandCore").join("with the BrandCore team").split("[pengirim]").join("tim BrandCore");
  return out.replace(/\[(sapaan|nama|anda|jabatan|perusahaan|pengirim)\]/g, k => values[k]).replace(/\n{3,}/g, "\n\n").trim();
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
