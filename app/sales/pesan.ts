import type { Lead, Overrides, Status } from "./types";

/** Pesan WhatsApp dan email yang terisi otomatis dari data lead. Teks awal ada di sini; perubahan admin disimpan di database. */
export type Channel = "wa" | "email";
export const PLACEHOLDERS = [
  { key: "[sapaan]", label: "Kak Rina, atau Bapak/Ibu Rina Putri" }, { key: "[nama]", label: "Nama lengkap PIC" }, { key: "[anda]", label: "Kakak, atau Bapak/Ibu" }, { key: "[jabatan]", label: "Jabatan PIC" },
  { key: "[perusahaan]", label: "Nama perusahaan" }, { key: "[manfaat]", label: "Hal yang biasa dipublikasikan jenis klien ini" }, { key: "[pengirim]", label: "Nama sales yang mengirim" }, { key: "[panggilan]", label: "Kak, Mas, Mbak, Bapak, atau Ibu" }, { key: "[waktu]", label: "pagi, siang, sore, atau malam (WIB)" }
];

export type Template = { id: string; name: string; status: Status; subject: string; body: string };
// Tiga perkenalan ini tulisan Wanda sendiri; jangan diubah tanpa diminta.
// 5.000+ media = jaringan BrandCore menurut Wanda (25 Des 2026, sama dengan app/lib/proof.ts); sebagian masih negosiasi harga, jadi katalog CorePR baru berisi 2.000+. Angka ini tidak salah.
// Jangan memakai klaim seperti "terbesar" atau "nomor satu",
// dan jangan menyiratkan kita mengamati orangnya ("saya lihat", "di data kami", menyebut jabatan seperti membaca profil).
const HELLO = "Halo [sapaan], salam kenal ya! Semoga pesan ini tidak mengganggu.";
const ABOUT = "Saya [pengirim] dari BrandCore, agency digital PR dengan jaringan 5.000+ media di Indonesia. Kami mengembangkan CorePR, tools untuk membantu tim PR mengelola pekerjaannya di satu platform. Mulai dari bikin siaran pers, sistem approval, distribusi, rekap, monitoring sampai reporting dilakukan di satu tempat.";
const DEMO = "Kalau tertarik, saya bisa tunjukkan akun demo untuk lihat-lihat fitur tools kami sebagai bahan pertimbangan juga.";
const OTHER = "Kalau bukan [anda] yang menangani, boleh diarahkan ke rekan yang tepat ya.";
const THANKS = "Terima kasih! 😊";
export const TEMPLATES: Template[] = [
  { id: "perkenalan", name: "Perkenalan 1, templat LinkedIn", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\n${ABOUT}\n\nKalau boleh tahu, sekarang tim PR [perusahaan] pakai tools apa untuk mengelola operasional PR sehari-hari? ${DEMO}\n\n${OTHER}\n\n${THANKS}` },
  { id: "perkenalan-dua", name: "Perkenalan 2, santai", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `Halo [sapaan], salam kenal ya. Semoga tidak mengganggu waktunya.\n\nSaya [pengirim] dari BrandCore, agency digital PR dengan jaringan 5.000+ media di Indonesia. Dari pengalaman di lapangan, kami mengembangkan CorePR, sebuah platform untuk menyederhanakan kerja tim PR di satu tempat—mulai dari draf siaran pers, approval, distribusi, sampai monitoring dan reporting. Biasanya ini sangat membantu untuk merapikan alur publikasi [manfaat] yang padat.\n\nKalau boleh tahu, saat ini di [perusahaan] sendiri alur operasional PR-nya masih pakai cara manual atau sudah ada tools khusus, [panggilan]?\n\nKalau [anda] tertarik lihat-lihat sebagai referensi, saya senang sekali kalau bisa bagikan akses demonya. Tapi kalau kebetulan bukan ranah [anda], boleh bantu diarahkan ke rekan yang tepat ya.\n\nTerima kasih sebelumnya, [panggilan]! 😊` },
  { id: "perkenalan-tiga", name: "Perkenalan 3, lebih formal", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `Selamat [waktu] [sapaan], salam kenal. Saya [pengirim] dari BrandCore, agency digital PR dengan jaringan 5.000+ media di Indonesia.\n\nMohon maaf mengganggu waktunya sebentar. Kami di BrandCore sedang mengembangkan CorePR, platform terintegrasi untuk membantu tim PR mengelola workflow publikasi—mulai dari pembuatan rilis, alur persetujuan (approval), distribusi, hingga media monitoring dan reporting dalam satu dashboard.\n\nMengingat cukup banyak agenda [manfaat] di [perusahaan], saya penasaran apakah saat ini tim PR sudah menggunakan tools khusus untuk mendukung operasional sehari-hari? Apabila [anda] berkenan, saya bisa menyiapkan akses demo singkat agar [anda] bisa melihat fiturnya sebagai bahan pertimbangan.\n\nJika topik ini lebih relevan dengan rekan lain di tim, mohon berkenan untuk mengarahkannya ya, [panggilan]. Terima kasih banyak atas waktunya. 😊` },
  { id: "perkenalan-agensi", name: "Perkenalan untuk agensi", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\n${ABOUT}\n\nKalau boleh tahu, sekarang tim [perusahaan] pakai tools apa untuk mengelola pekerjaan PR para klien? ${DEMO}\n\n${OTHER}\n\n${THANKS}` },
  { id: "sambungkan", name: "Minta disambungkan ke PIC", status: "baru", subject: "Mohon diteruskan ke [sapaan], [perusahaan]",
    body: `Halo, salam kenal ya! Semoga pesan ini tidak mengganggu.\n\n${ABOUT}\n\nSaya ingin mengenalkan CorePR ke [sapaan], atau ke tim yang menangani PR di [perusahaan]. Boleh dibantu disambungkan, atau diberi tahu kontak yang tepat?\n\n${THANKS}` },
  { id: "perkenalan-inggris", name: "Perkenalan bahasa Inggris", status: "baru", subject: "Introduction from BrandCore",
    body: `Hello [nama], nice to meet you! I hope this message finds you well.\n\nI am [pengirim] from BrandCore, a digital PR agency with a network of 5,000+ media in Indonesia. We develop CorePR, a tool that helps PR teams manage their work on one platform: writing press releases, approvals, distribution, recaps, monitoring, and reporting.\n\nMay I ask what tools the PR team at [perusahaan] currently uses for day-to-day PR operations? If you are interested, I would be happy to show you a demo account.\n\nIf someone else handles this, could you point me to the right colleague?\n\nThank you! 😊` },
  { id: "tindak-lanjut", name: "Tindak lanjut pertama", status: "dihubungi", subject: "Menyambung pesan sebelumnya, [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore, mau menyambung pesan sebelumnya ya.\n\nSingkatnya, dengan CorePR urusan PR jadi seperti belanja di marketplace: pilih media, lihat harganya, bayar, lalu pantau sampai tayang.\n\nBarangkali [anda] sempat, penjelasan singkat soal CorePR ada di sini:\nhttps://www.brandcore.id/products/corepr\n\nKalau mau lihat-lihat fiturnya langsung, saya bisa tunjukkan akun demo. Atau kalau [perusahaan] sedang ada rencana publikasi, boleh cerita ke saya juga.\n\n${THANKS}` },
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
  { id: "agensi", name: "Agensi", match: /agensi|agency/i, body: "kampanye dan siaran pers klien" },
  { id: "instansi", name: "Instansi, BUMN, asosiasi", match: /bumn|bumd|instansi|pemerintah|dinas|kementerian|asosiasi|komunitas/i, body: "program, kegiatan, dan siaran pers" },
  { id: "hotel", name: "Hotel dan wisata", match: /hotel|wisata|resort|resor\b|rekreasi/i, body: "event, promo, dan program" },
  { id: "kesehatan", name: "Klinik, rumah sakit, farmasi", match: /klinik|rumah sakit|kesehatan|farmasi|healthcare/i, body: "layanan baru, edukasi kesehatan, dan kegiatan" },
  { id: "pendidikan", name: "Kampus dan sekolah", match: /kampus|sekolah|pendidikan|universitas/i, body: "kegiatan, prestasi, dan penerimaan siswa atau mahasiswa baru" },
  { id: "keuangan", name: "Keuangan dan teknologi", match: /bank|keuangan|fintech|asuransi|teknologi|telekomunikasi|startup|ventura|logistik/i, body: "peluncuran produk, siaran pers, dan kegiatan perusahaan" },
  { id: "brand", name: "Kuliner, ritel, kecantikan, fashion", match: /kuliner|kopi|resto|ritel|kecantikan|kosmetik|parfum|fashion|fesyen|fmcg|makanan|minuman/i, body: "produk baru, promo, dan event" },
  { id: "umum", name: "Perusahaan lainnya", match: /$^/, body: "siaran pers dan kegiatan perusahaan" }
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
    "[sapaan]": name ? `${c.greeting} ${["Kak", "Mas", "Mbak"].includes(c.greeting) ? firstName(name) : name}` : c.greeting === "dr." ? "Dokter" : c.greeting,
    "[nama]": name || you, "[anda]": you, "[jabatan]": title, "[perusahaan]": squeeze(l.company) || `perusahaan ${you}`, "[pengirim]": sender || "tim", "[panggilan]": c.greeting === "dr." ? "Dokter" : c.greeting, "[waktu]": dayPart()
  };
  let out = text.split("[manfaat]").join(c.overrides[`s:${c.segment}`]?.body || SEGMENTS.find(s => s.id === c.segment)!.body);
  // Tanpa jabatan, kalimat yang menyebutnya dihilangkan supaya tidak rumpang.
  if (!title) out = out.split("\n").map(line => line.split(/(?<=[.!?])\s+/).filter(s => !s.includes("[jabatan]")).join(" ")).join("\n");
  if (!sender) out = out.split("[pengirim] dari BrandCore").join("dari tim BrandCore").split("[pengirim] from BrandCore").join("with the BrandCore team").split("[pengirim]").join("tim BrandCore");
  return out.replace(/\[(sapaan|nama|anda|jabatan|perusahaan|pengirim|panggilan|waktu)\]/g, k => values[k]).replace(/\n{3,}/g, "\n\n").trim();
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
