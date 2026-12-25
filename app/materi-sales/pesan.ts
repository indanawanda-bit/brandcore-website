import type { Lead, Overrides, Status } from "./types";

/** Pesan WhatsApp dan email yang terisi otomatis dari data lead. Teks awal ada di sini; perubahan admin disimpan di database. */
export type Channel = "wa" | "email";
export const PLACEHOLDERS = [
  { key: "[sapaan]", label: "Kak Rina, atau Bapak/Ibu Rina Putri" }, { key: "[nama]", label: "Nama lengkap PIC" }, { key: "[anda]", label: "Kakak, atau Bapak/Ibu" }, { key: "[jabatan]", label: "Jabatan PIC" },
  { key: "[perusahaan]", label: "Nama perusahaan" }, { key: "[manfaat]", label: "Kalimat sesuai jenis klien" }, { key: "[pengirim]", label: "Nama sales yang mengirim" }
];

export type Template = { id: string; name: string; status: Status; subject: string; body: string };
// Nada: hangat dan singkat, seperti templat LinkedIn milik Wanda. Satu pesan berisi satu ajakan yang mudah dijawab.
// Jangan memakai klaim seperti "terbesar" atau "nomor satu", dan jangan menyiratkan kita mengamati orangnya ("saya lihat", "di data kami").
// 2.000+ media = 1.682 media online + 440 Homeless Media di database CorePR, 25 Des 2026. Video 40 detik ada di menu Materi.
const HELLO = "Halo [sapaan], salam kenal ya. Saya [pengirim] dari BrandCore, agency digital PR dengan jaringan 2.000+ media di Indonesia.";
const TOOLS = "Karena itu kami membuat CorePR, tools untuk tim PR. Siaran pers, approval, pesanan media, sampai laporan hasil tayangnya dikerjakan di satu tempat.";
const OTHER = "Kalau bukan [anda] yang menangani, boleh diarahkan ke rekan yang tepat ya. Terima kasih! 😊";
export const TEMPLATES: Template[] = [
  { id: "perkenalan", name: "Perkenalan", status: "baru", subject: "Salam kenal dari BrandCore untuk tim PR [perusahaan]",
    body: `${HELLO}\n\n[manfaat]\n\n${TOOLS}\n\nBoleh saya kirim video singkatnya untuk tim PR [perusahaan]? Hanya 40 detik.\n\n${OTHER}` },
  { id: "perkenalan-agensi", name: "Perkenalan untuk agensi", status: "baru", subject: "Salam kenal dari BrandCore untuk [perusahaan]",
    body: `${HELLO}\n\n[manfaat]\n\nKarena itu kami membuat CorePR. Siaran pers, pesanan media, dan laporan tiap klien tersimpan di tempatnya masing-masing.\n\nBoleh saya kirim video singkatnya untuk tim [perusahaan]? Hanya 40 detik.\n\n${OTHER}` },
  { id: "undangan-demo", name: "Perkenalan singkat dan akun demo", status: "baru", subject: "Undangan melihat demo CorePR untuk [perusahaan]",
    body: `${HELLO}\n\nKami membuat CorePR, tools untuk tim PR. Siaran pers, approval, pesanan media, sampai laporan hasil tayangnya dikerjakan di satu tempat.\n\nMau coba langsung? Saya bisa kirim undangan akun demo. Isinya data contoh, jadi bebas dicoba-coba.\n\n${OTHER}` },
  { id: "sambungkan", name: "Minta disambungkan ke PIC", status: "baru", subject: "Mohon diteruskan ke [sapaan], [perusahaan]",
    body: `Halo, salam kenal ya. Saya [pengirim] dari BrandCore, agency digital PR dengan jaringan 2.000+ media di Indonesia.\n\nSaya ingin mengenalkan CorePR, tools untuk tim PR, ke [sapaan] atau rekan yang menangani PR di [perusahaan].\n\nBoleh dibantu disambungkan, atau diberi tahu kontak yang tepat? Terima kasih! 😊` },
  { id: "perkenalan-inggris", name: "Perkenalan bahasa Inggris", status: "baru", subject: "Introduction from BrandCore",
    body: `Hello [nama], nice to meet you. I am [pengirim] from BrandCore, a digital PR agency with a network of 2,000+ media in Indonesia.\n\nPR teams often lose time contacting media one by one and compiling the coverage afterwards. That is why we built CorePR, a tool where press releases, approvals, media orders, and coverage reports are handled in one place.\n\nMay I send a short video for the PR team at [perusahaan]? It is only 40 seconds.\n\nIf someone else handles this, please feel free to point me to the right colleague. Thank you! 😊` },
  { id: "tindak-lanjut", name: "Tindak lanjut pertama", status: "dihubungi", subject: "Menyambung pesan sebelumnya, [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore, menyambung pesan sebelumnya ya.\n\nKalau lebih enak lihat langsung, saya bisa siapkan akun demo CorePR untuk tim [perusahaan]. Isinya data contoh, jadi bebas dicoba-coba.\n\nMau saya kirim undangannya? Penjelasan singkatnya juga ada di sini:\nhttps://www.brandcore.id/products/corepr\n\nTerima kasih! 😊` },
  { id: "tindak-lanjut-akhir", name: "Tindak lanjut terakhir", status: "dihubungi", subject: "Pesan terakhir dari BrandCore untuk [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore. Saya tidak akan kirim pesan lagi setelah ini, supaya tidak mengganggu.\n\nKalau suatu saat [perusahaan] butuh bantuan publikasi atau tools untuk tim PR, balas saja pesan ini. Dengan senang hati saya bantu.\n\nSemoga lancar pekerjaannya! 😊` },
  { id: "setelah-demo", name: "Setelah demo", status: "demo", subject: "Terima kasih sudah melihat demo CorePR",
    body: `Halo [sapaan], terima kasih sudah meluangkan waktu untuk lihat demo CorePR ya!\n\nDari yang sudah dilihat, bagian mana yang paling membantu kerja tim [perusahaan]? Nanti saya siapkan penawaran yang sesuai kebutuhannya.\n\nTerima kasih! 😊` },
  { id: "tindak-lanjut-penawaran", name: "Tindak lanjut penawaran", status: "penawaran", subject: "Penawaran BrandCore untuk [perusahaan]",
    body: `Halo [sapaan], ini [pengirim] dari BrandCore, mau menyambung soal penawaran untuk [perusahaan].\n\nAda bagian yang mau disesuaikan, misalnya paket atau pilihan medianya? Kabari saya saja, nanti saya perbarui penawarannya.\n\nTerima kasih! 😊` },
  { id: "testimoni", name: "Terima kasih dan minta testimoni", status: "deal", subject: "Terima kasih dari BrandCore",
    body: `Halo [sapaan], terima kasih banyak sudah bekerja sama dengan BrandCore!\n\nKalau berkenan, boleh minta satu atau dua kalimat soal pengalaman [anda]? Saya akan izin dulu sebelum menampilkannya di website kami.\n\nTerima kasih! 😊` },
  { id: "menyapa-lagi", name: "Menyapa lagi", status: "gagal", subject: "Apa kabar, [perusahaan]?",
    body: `Halo [sapaan], apa kabar? Ini [pengirim] dari BrandCore.\n\nDulu kita sempat ngobrol soal publikasi [perusahaan]. Kalau sekarang ada rencana publikasi lagi, atau sedang cari tools untuk tim PR, saya senang bantu.\n\nTerima kasih! 😊` }
];

export type SegmentId = "umum" | "agensi" | "instansi" | "hotel" | "kesehatan" | "pendidikan" | "brand" | "keuangan";
export const SEGMENTS: { id: SegmentId; name: string; match: RegExp; body: string }[] = [
  { id: "agensi", name: "Agensi", match: /agensi|agency/i, body: "Kalau memegang beberapa klien, yang sering menyita waktu itu memesan media satu per satu, lalu menyusun laporan untuk tiap klien." },
  { id: "instansi", name: "Instansi, BUMN, asosiasi", match: /bumn|bumd|instansi|pemerintah|dinas|kementerian|asosiasi|komunitas/i, body: "Kegiatan humas biasanya padat. Yang sering menyita waktu itu menghubungi media satu per satu, lalu merekap beritanya untuk laporan ke pimpinan." },
  { id: "hotel", name: "Hotel dan wisata", match: /hotel|wisata|resort|resor\b|rekreasi/i, body: "Hotel dan tempat wisata biasanya punya banyak kabar, dari acara sampai promo. Yang sering menyita waktu itu menghubungi media satu per satu, lalu merekap hasil tayangnya." },
  { id: "kesehatan", name: "Klinik, rumah sakit, farmasi", match: /klinik|rumah sakit|kesehatan|farmasi|healthcare/i, body: "Kabar layanan baru dan edukasi kesehatan biasanya perlu disetujui dulu sebelum tayang. Yang sering menyita waktu itu menunggu approval, menghubungi media, lalu merekap hasil tayangnya." },
  { id: "pendidikan", name: "Kampus dan sekolah", match: /kampus|sekolah|pendidikan|universitas/i, body: "Kampus dan sekolah biasanya punya banyak kabar, dari prestasi sampai penerimaan siswa baru. Yang sering menyita waktu itu menghubungi media satu per satu, lalu merekap hasil tayangnya." },
  { id: "keuangan", name: "Keuangan dan teknologi", match: /bank|keuangan|fintech|asuransi|teknologi|telekomunikasi|startup|ventura|logistik/i, body: "Siaran pers biasanya perlu melewati beberapa approval dulu. Yang sering menyita waktu itu menunggu persetujuan, menghubungi media, lalu merekap hasil tayangnya." },
  { id: "brand", name: "Kuliner, ritel, kecantikan, fashion", match: /kuliner|kopi|resto|ritel|kecantikan|kosmetik|parfum|fashion|fesyen|fmcg|makanan|minuman/i, body: "Produk baru, promo, dan pembukaan gerai biasanya perlu cepat dikabarkan. Yang sering menyita waktu itu menghubungi media satu per satu, lalu merekap hasil tayangnya." },
  { id: "umum", name: "Perusahaan lainnya", match: /$^/, body: "Yang sering menyita waktu tim PR itu menghubungi media satu per satu, lalu merekap hasil tayangnya untuk laporan." }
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
