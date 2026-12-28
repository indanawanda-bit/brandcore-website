export type Status = "baru" | "dihubungi" | "demo" | "penawaran" | "deal" | "gagal";
export type Source = "linkedin" | "wa" | "referral" | "website" | "pr_agency" | "siaran_pers" | "riset" | "kontak_db" | "file" | "lainnya";
export type ActivityType = "chat" | "telepon" | "email" | "demo" | "penawaran" | "catatan" | "status";
export type Member = { id: string; name: string; email: string | null; role: "admin" | "sales"; active: boolean; ready: boolean; last_login_at: string | null };
export type Lead = {
  id: string; owner_id: string; name: string; company: string; title: string; phone: string; email: string; source: Source; status: Status;
  notes: string; value: number | null; next_follow_up: string | null; last_touch_at: string | null; created_at: string;
};
export type Activity = { id: string; type: ActivityType; to_status: Status | null; note: string; happened_at: string; member_id: string; member: string };
export type Recent = { id: string; lead_id: string; type: ActivityType; to_status: Status | null; note: string; happened_at: string; created_at: string; member: string; lead: string };
export type Numbers = { leads: number; contacted: number; demos: number; deals: number };
export type BoardRow = Numbers & { member_id: string; name: string; active: boolean; deal_value: number; activities: number; rank: number; of: number; target: Numbers };
export type Workspace = { me: Member; today: string; month: string; board: BoardRow[]; members: Member[]; leads: Lead[]; recent: Recent[]; activity_days: { day: string; owner_id: string; n: number }[]; templates: Overrides; attendance?: AttendanceToday };
/** Teks template yang sudah diubah admin. Kunci: `t:<template>` atau `s:<jenis klien>`. */
export type Overrides = Record<string, { body: string; subject: string }>;
export type AttendanceStatus = "hadir" | "dinas" | "izin" | "sakit";
export type AttendanceRow = {
  member_id: string; day: string; status: AttendanceStatus; check_in: string | null; check_out: string | null; note: string;
  /** Lead yang dicatat kegiatannya dan lead baru pada hari itu. */
  touched: number; fresh: number; fix: { by: string; reason: string; at: string } | null;
};
export type AttendanceToday = { since: string; rows: AttendanceRow[] };
export type AttendancePerson = { id: string; name: string; active: boolean; joined: string };
export type AttendanceMonth = { month: string; rows: AttendanceRow[]; people: AttendancePerson[] };
export type LeadDetail = { lead: Lead; activities: Activity[] };
export type Result<T> = { data: T; error?: undefined; signedOut?: undefined } | { data?: undefined; error: string; signedOut?: boolean };

export const STATUS: Record<Status, string> = { baru: "Baru", dihubungi: "Dihubungi", demo: "Demo", penawaran: "Penawaran", deal: "Deal", gagal: "Gagal" };
export const STATUSES = Object.keys(STATUS) as Status[];
export const SOURCE: Record<Source, string> = { linkedin: "LinkedIn", wa: "WhatsApp", referral: "Referral", website: "Website BrandCore", pr_agency: "Riset PR agency", siaran_pers: "Siaran pers", riset: "Riset web", kontak_db: "Apollo / Kaspr", file: "File Excel", lainnya: "Lainnya" };
export const SOURCES = Object.keys(SOURCE) as Source[];
/** Halaman asal data lead, diambil dari baris "Sumber: ..." di catatannya. */
export function sourceLinks(notes: string): { href: string; site: string }[] {
  const found = (notes.match(/^Sumber\b[^:\n]*:.*$/gm) || []).flatMap(line => line.match(/https?:\/\/[^\s,;()<>"]+/g) || []);
  return [...new Set(found)].flatMap(href => { try { return [{ href, site: new URL(href).hostname.replace(/^www\./, "") }]; } catch { return []; } });
}
export const ACTIVITY: Record<ActivityType, string> = { chat: "Chat", telepon: "Telepon", email: "Email", demo: "Demo", penawaran: "Kirim penawaran", catatan: "Catatan", status: "Ubah status" };
export const METRICS: { key: keyof Numbers; label: string }[] = [
  { key: "leads", label: "Leads baru" }, { key: "contacted", label: "Dihubungi" }, { key: "demos", label: "Demo" }, { key: "deals", label: "Deal" }
];

export const isOpen = (l: Lead) => l.status !== "deal" && l.status !== "gagal";
export const leadName = (l: Pick<Lead, "name" | "company">) => l.name || l.company;

/** PIC, jabatan, dan perusahaan wajib ada supaya lead bisa dihubungi dengan benar. */
export const missingData = (l: Pick<Lead, "name" | "title" | "company">) => [!l.name.trim() && "nama PIC", !l.title.trim() && "jabatan", !l.company.trim() && "nama perusahaan"].filter(Boolean) as string[];
export const isComplete = (l: Lead) => !missingData(l).length;

/* ---------- Tanggal: selalu waktu Jakarta, format YYYY-MM-DD ---------- */
export const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
export const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 864e5);
export const shortDate = (day: string, today: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("id-ID", { day: "numeric", month: "short", ...(day.slice(0, 4) !== today.slice(0, 4) && { year: "numeric" }), timeZone: "UTC" });
export const monthName = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("id-ID", { month: "long", year: "numeric", timeZone: "UTC" });
export function relativeDay(day: string, today: string) {
  const n = daysBetween(day, today);
  return n === 0 ? "hari ini" : n === 1 ? "kemarin" : n > 1 && n < 30 ? `${n} hari lalu` : shortDate(day, today);
}
export const clock = (iso: string | null) => iso ? new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }) : "";
export const fullDay = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
export const isWeekend = (day: string) => [0, 6].includes(new Date(`${day}T00:00:00Z`).getUTCDay());

/* ---------- Absensi ---------- */
export const ATTENDANCE: Record<AttendanceStatus, string> = { hadir: "Hadir", dinas: "Dinas luar", izin: "Izin", sakit: "Sakit" };
export const ATTENDANCES = Object.keys(ATTENDANCE) as AttendanceStatus[];
/** Jejak perubahan oleh admin. Yang dicatat lewat tombol tidak punya alasan. */
export const fixText = (fix: { by: string; reason: string }) => fix.reason === "Tanpa keterangan" ? `Dicatat ${fix.by}` : `Dikoreksi ${fix.by}: ${fix.reason}`;
/** Hari kerja (Senin sampai Jumat) yang sudah lewat tanpa absen sama sekali, sejak absensi berjalan atau akunnya dibuat. */
export function missedDays(p: AttendancePerson, rows: AttendanceRow[], month: string, since: string, today: string) {
  if (!p.active) return [];
  const have = new Set(rows.filter(r => r.member_id === p.id).map(r => r.day)), list: string[] = [];
  for (let d = [month, since, p.joined].sort().at(-1)!; d < today && d.slice(0, 7) === month.slice(0, 7); d = addDays(d, 1)) if (!isWeekend(d) && !have.has(d)) list.push(d);
  return list;
}
export function recap(p: AttendancePerson, rows: AttendanceRow[], month: string, since: string, today: string) {
  const mine = rows.filter(r => r.member_id === p.id), n = (s: AttendanceStatus) => mine.filter(r => r.status === s).length;
  return { person: p, rows: mine, hadir: n("hadir"), dinas: n("dinas"), izin: n("izin"), sakit: n("sakit"),
    missed: missedDays(p, rows, month, since, today), noOut: mine.filter(r => r.check_in && !r.check_out && r.day < today).length,
    touched: mine.reduce((a, r) => a + r.touched, 0), fresh: mine.reduce((a, r) => a + r.fresh, 0) };
}
export type Recap = ReturnType<typeof recap>;

export const STALE_DAYS = 7;
/** Lead terbuka yang tidak disentuh 7 hari atau lebih dan belum punya jadwal follow-up. */
export const staleDays = (l: Lead, today: string) => isOpen(l) && !l.next_follow_up ? daysBetween(dayOf(l.last_touch_at || l.created_at), today) : 0;
export const isStale = (l: Lead, today: string) => staleDays(l, today) >= STALE_DAYS;
export const isDue = (l: Lead, today: string) => isOpen(l) && !!l.next_follow_up && l.next_follow_up <= today;

/** Kelompok leads yang perlu dihubungi. Satu lead hanya masuk satu kelompok. */
export type Group = "due" | "baru" | "diam";
export const GROUP: Record<Group, { label: string; hint: string }> = {
  due: { label: "Follow-up", hint: "Jadwalnya hari ini atau sudah lewat" },
  baru: { label: "Baru", hint: "Belum pernah dihubungi" },
  diam: { label: "Didiamkan", hint: `${STALE_DAYS} hari atau lebih tanpa kabar dan tanpa jadwal` }
};
export const GROUPS = Object.keys(GROUP) as Group[];
export function leadsIn(leads: Lead[], g: Group, today: string): Lead[] {
  if (g === "due") return leads.filter(l => isDue(l, today)).sort((a, b) => a.next_follow_up!.localeCompare(b.next_follow_up!));
  if (g === "baru") return leads.filter(l => l.status === "baru" && !isDue(l, today));
  return leads.filter(l => l.status !== "baru" && isStale(l, today)).sort((a, b) => staleDays(b, today) - staleDays(a, today));
}

export const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
export const digits = (s: string) => s.replace(/\D/g, "");
/** Kode area dua angka (021, 022, 024, 031, 061); kode area lain tiga angka. */
const SHORT_AREA = /^(21|22|24|31|61)/;
export const showPhone = (p: string) => {
  if (!p.startsWith("62")) return p;
  const n = `0${p.slice(2)}`, area = SHORT_AREA.test(p.slice(2)) ? 3 : 4, rest = n.slice(area), cut = rest.length < 7 ? 3 : 4;
  return [n.slice(0, area), rest.slice(0, cut), rest.slice(cut)].filter(Boolean).join(" ");
};
export type Contact = { kind: "wa" | "telepon" | "email"; label: string; text: string; href: string };
/** Satu-satunya tempat yang menentukan jenis nomor. WhatsApp hanya untuk nomor HP Indonesia (0811 sampai 0899); 0800 dan nomor kantor cuma bisa ditelepon. */
export function contactsOf(l: Pick<Lead, "phone" | "email">): Contact[] {
  const list: Contact[] = [];
  if (/^628[1-9]\d{7,10}$/.test(l.phone)) list.push({ kind: "wa", label: "Chat WhatsApp", text: showPhone(l.phone), href: `https://wa.me/${l.phone}` });
  else if (l.phone) {
    const special = /^6280/.test(l.phone);
    list.push({ kind: "telepon", label: /^62800/.test(l.phone) ? "Telepon bebas pulsa" : special ? "Telepon layanan" : /^62[2-79]/.test(l.phone) ? "Telepon kantor" : "Telepon", text: showPhone(l.phone), href: special ? `tel:0${l.phone.slice(2)}` : `tel:+${l.phone}` });
  }
  if (l.email) list.push({ kind: "email", label: "Kirim email", text: l.email, href: `mailto:${l.email}` });
  return list;
}
