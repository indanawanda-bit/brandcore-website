import { SOURCE, STATUS, attendanceLabel, clock, dayOf, digits, fullDay, monthName, showPhone, type Lead, type Recap, type Source, type Status } from "../types";

export type ImportRow = { name: string; company: string; title: string; phone: string; email: string; source: Source; status: Status; notes: string; value: number | null; next_follow_up: string | null; created: string | null };
type Cell = string | number | boolean | Date | null;

export const COLUMNS = ["Nama PIC", "Jabatan", "Nama perusahaan", "Nomor telepon", "Email", "Sumber", "Status", "Perkiraan nilai", "Follow-up berikutnya", "Tanggal masuk", "Catatan"];
const WIDTHS = [24, 26, 30, 18, 28, 12, 13, 17, 21, 15, 44];
const head = (titles: string[]) => titles.map(value => ({ value, fontWeight: "bold" as const, backgroundColor: "#92283a", textColor: "#ffffff" }));
const text = (value: string) => ({ value, type: String });

async function write(rows: Parameters<typeof import("write-excel-file/browser")["default"]>[0], widths: number[], file: string) {
  const { default: writeXlsx } = await import("write-excel-file/browser");
  await writeXlsx(rows as never, { columns: widths.map(width => ({ width })), stickyRowsCount: 1, sheet: "Leads" } as never).toFile(file);
}

export function exportLeads(leads: Lead[], owner: (id: string) => string) {
  const rows = leads.map(l => [text(l.name), text(l.title), text(l.company), text(showPhone(l.phone).replace(/ /g, "")), text(l.email), text(SOURCE[l.source]), text(STATUS[l.status]),
    l.value ? { value: l.value, type: Number, format: "#,##0" } : null, text(l.next_follow_up || ""), text(dayOf(l.created_at)), text(l.notes), text(owner(l.owner_id))]);
  return write([head([...COLUMNS, "Sales"]), ...rows] as never, [...WIDTHS, 18], `Leads-BrandCore-${dayOf(new Date().toISOString())}.xlsx`);
}

/** Dua lembar: rekap per orang dan rincian per hari, termasuk hari tanpa kabar. */
export async function exportAttendance(month: string, list: Recap[]) {
  const { default: writeXlsx } = await import("write-excel-file/browser");
  const num = (value: number) => ({ value, type: Number });
  const total = list.map(r => [text(r.person.name), ...[r.hadir, r.late, r.dinas, r.izin, r.sakit, r.missed.length, r.noOut, r.touched, r.fresh].map(num)]);
  const days = list.flatMap(r => [
    ...r.rows.map(a => ({ day: a.day, name: r.person.name, cells: [attendanceLabel(a), clock(a.check_in), clock(a.check_out)], touched: a.touched, fresh: a.fresh, note: a.note, fix: a.fix ? `${a.fix.by}: ${a.fix.reason}` : "" })),
    ...r.missed.map(day => ({ day, name: r.person.name, cells: ["Tanpa kabar", "", ""], touched: 0, fresh: 0, note: "", fix: "" }))
  ]).sort((a, b) => a.day.localeCompare(b.day) || a.name.localeCompare(b.name));
  const sheet = (name: string, titles: string[], rows: unknown[][], widths: number[]) => ({ sheet: name, data: [head(titles), ...rows], columns: widths.map(width => ({ width })), stickyRowsCount: 1 });
  await writeXlsx([
    sheet("Rekap", ["Nama", "Hadir", "Di antaranya terlambat", "Dinas luar", "Izin", "Sakit", "Tanpa kabar", "Lupa absen pulang", "Leads diperbarui", "Leads baru"], total, [24, 10, 23, 12, 10, 10, 14, 19, 17, 12]),
    sheet("Harian", ["Tanggal", "Hari", "Nama", "Status", "Masuk", "Pulang", "Leads diperbarui", "Leads baru", "Catatan", "Koreksi admin"],
      days.map(d => [text(d.day), text(fullDay(d.day).split(",")[0]), text(d.name), ...d.cells.map(text), num(d.touched), num(d.fresh), text(d.note), text(d.fix)]), [13, 10, 24, 13, 9, 9, 17, 12, 44, 36])
  ] as never).toFile(`Absensi-Sales-${monthName(month).replace(" ", "-")}.xlsx`);
}

export const downloadTemplate = () => write([head(COLUMNS), [text("Contoh: Rina Putri"), text("Manajer Humas"), text("PT Contoh Sejahtera"), text("081234567890"), text("rina@contoh.co.id"), text("LinkedIn"), text("Baru"),
  { value: 15000000, type: Number, format: "#,##0" }, text("2027-01-15"), text(""), text("Hapus baris contoh ini sebelum diimpor")]] as never, WIDTHS, "Contoh-Impor-Leads.xlsx");

/** CSV dengan pemisah koma, titik koma, atau tab; tanda kutip didukung. */
export function parseCsv(source: string): Cell[][] {
  const s = source.replace(/^\uFEFF/, "");
  const first = s.slice(0, s.search(/\r?\n|$/));
  const sep = [";", "\t", ","].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows: string[][] = [[]];
  let cell = "", quoted = false;
  const push = () => { rows[rows.length - 1].push(cell); cell = ""; };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) { if (c !== '"') cell += c; else if (s[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"' && !cell) quoted = true;
    else if (c === sep) push();
    else if (c === "\n") { push(); rows.push([]); }
    else if (c !== "\r") cell += c;
  }
  push();
  return rows;
}

const ALIASES: [keyof ImportRow, RegExp][] = [
  ["company", /perusahaan|company|instansi|organisasi|organization|kantor|brand/], ["title", /jabatan|posisi|position|title|role/],
  ["phone", /whats|\bwa\b|telepon|telp|phone|nomor|\bhp\b|mobile|kontak/], ["email", /e-?mail/], ["source", /sumber|source|asal/], ["status", /status|tahap|stage/],
  ["value", /nilai|value|budget|anggaran/], ["next_follow_up", /follow/], ["created", /tanggal|masuk|date|created/], ["notes", /catatan|notes?|keterangan|remark/], ["name", /nama|name|\bpic\b/]
];

const MONTHS = ["jan", "feb", "mar", "apr", "mei|may", "jun", "jul", "agu|aug", "sep", "okt|oct", "nov", "des|dec"];
export function toDay(v: Cell): string | null {
  if (v instanceof Date) return isNaN(+v) ? null : v.toISOString().slice(0, 10);
  const s = String(v ?? "").trim().toLowerCase();
  let y = 0, m = 0, d = 0, r: RegExpMatchArray | null;
  if ((r = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) [y, m, d] = [+r[1], +r[2], +r[3]];
  else if ((r = s.match(/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{4}|\d{2})\b/))) [d, m, y] = [+r[1], +r[2], +r[3]];
  else if ((r = s.match(/^(\d{1,2})[- ]([a-z]+)\.?[- ](\d{4}|\d{2})\b/))) { d = +r[1]; m = MONTHS.findIndex(x => new RegExp(`^(${x})`).test(r![2])) + 1; y = +r[3]; }
  if (y && y < 100) y += 2000;
  const date = new Date(Date.UTC(y, m - 1, d));
  return y > 1990 && y < 2100 && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date.toISOString().slice(0, 10) : null;
}

const toStatus = (v: string): Status => /deal|won|menang|closed won/.test(v) ? "deal" : /gagal|lost|batal|tolak/.test(v) ? "gagal" : /penawaran|proposal|quot/.test(v) ? "penawaran" : /demo|meeting/.test(v) ? "demo" : /^(sudah )?(di)?hubungi|^contacted|follow/.test(v) ? "dihubungi" : "baru";
const toSource = (v: string): Source => /linked/.test(v) ? "linkedin" : /wa\b|whats/.test(v) ? "wa" : /refer|kenalan/.test(v) ? "referral" : /pr agency|agensi pr/.test(v) ? "pr_agency" : /siaran pers|press release/.test(v) ? "siaran_pers" : /riset/.test(v) ? "riset" : /apollo|kaspr/.test(v) ? "kontak_db" : /excel|^file/.test(v) ? "file" : /web|asha/.test(v) ? "website" : "lainnya";

/** Judul kolom dikenali dari namanya, jadi urutan dan bahasanya bebas. */
export function toRows(table: Cell[][]): { rows: ImportRow[]; used: string[]; ignored: string[] } | null {
  const at = table.findIndex(r => r.filter(c => ALIASES.some(([, re]) => re.test(String(c ?? "").toLowerCase()))).length >= 2);
  if (at < 0) return null;
  const map = new Map<keyof ImportRow, number>(), used: string[] = [], ignored: string[] = [];
  table[at].forEach((c, i) => {
    const title = String(c ?? "").trim(), hit = title && ALIASES.find(([k, re]) => !map.has(k) && re.test(title.toLowerCase()));
    if (hit) { map.set(hit[0], i); used.push(title); } else if (title) ignored.push(title);
  });
  if (!map.has("name") && !map.has("company")) return null;
  const rows = table.slice(at + 1).filter(r => r.some(c => String(c ?? "").trim())).map(r => {
    const raw = (k: keyof ImportRow): Cell => map.has(k) ? r[map.get(k)!] ?? null : null;
    const str = (k: keyof ImportRow) => String(raw(k) ?? "").trim();
    const v = raw("value"), n = typeof v === "number" ? Math.round(v) : Number(digits(str("value").replace(/[.,]\d{1,2}$/, "")));
    return { name: str("name"), company: str("company"), title: str("title"), phone: str("phone"), email: str("email"), source: toSource(str("source").toLowerCase()), status: toStatus(str("status").toLowerCase()),
      notes: str("notes"), value: n > 0 && n <= 1e12 ? n : null, next_follow_up: toDay(raw("next_follow_up")), created: toDay(raw("created")) };
  });
  return { rows, used, ignored };
}

export async function readFile(file: File) {
  if (/\.(csv|txt)$/i.test(file.name)) return toRows(parseCsv(await file.text()));
  const { readSheet } = await import("read-excel-file/browser");
  return toRows(await readSheet(file) as Cell[][]);
}
