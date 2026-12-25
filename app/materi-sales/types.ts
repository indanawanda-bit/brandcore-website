export type Status = "baru" | "dihubungi" | "demo" | "penawaran" | "deal" | "gagal";
export type Source = "linkedin" | "wa" | "referral" | "lainnya";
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
export type Workspace = { me: Member; today: string; month: string; board: BoardRow[]; members: Member[]; leads: Lead[]; recent: Recent[]; activity_days: { day: string; owner_id: string; n: number }[] };
export type LeadDetail = { lead: Lead; activities: Activity[] };
export type Result<T> = { data: T; error?: undefined; signedOut?: undefined } | { data?: undefined; error: string; signedOut?: boolean };

export const STATUS: Record<Status, string> = { baru: "Baru", dihubungi: "Dihubungi", demo: "Demo", penawaran: "Penawaran", deal: "Deal", gagal: "Gagal" };
export const STATUSES = Object.keys(STATUS) as Status[];
export const SOURCE: Record<Source, string> = { linkedin: "LinkedIn", wa: "WhatsApp", referral: "Referral", lainnya: "Lainnya" };
export const SOURCES = Object.keys(SOURCE) as Source[];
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
export const STALE_DAYS = 7;
/** Lead terbuka yang tidak disentuh 7 hari atau lebih dan belum punya jadwal follow-up. */
export const staleDays = (l: Lead, today: string) => isOpen(l) && !l.next_follow_up ? daysBetween(dayOf(l.last_touch_at || l.created_at), today) : 0;
export const isStale = (l: Lead, today: string) => staleDays(l, today) >= STALE_DAYS;
export const isDue = (l: Lead, today: string) => isOpen(l) && !!l.next_follow_up && l.next_follow_up <= today;

export const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
export const digits = (s: string) => s.replace(/\D/g, "");
export const showPhone = (p: string) => p.startsWith("62") ? `0${p.slice(2)}`.replace(/(\d{4})(\d{4})(\d+)/, "$1 $2 $3") : p;
