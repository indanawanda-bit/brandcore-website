"use client";
import { ChevronLeft, ChevronRight, FileDown, LogIn, LogOut, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { ATTENDANCE, ATTENDANCES, addDays, clock, dayOf, fixText, fullDay, isWeekend, monthName, recap, shortDate, type AttendanceMonth, type AttendancePerson, type AttendanceRow, type AttendanceStatus, type Recap } from "../types";
import type { Go } from "./SalesBar";
import { exportAttendance } from "./excel";
import { Drawer, Err, useDesk } from "./parts";

const TONE: Record<AttendanceStatus, string> = { hadir: "sw-deal", dinas: "sw-dihubungi", izin: "sw-demo", sakit: "sw-baru" };
const Pill = ({ row }: { row: AttendanceRow }) => <span className={`sw-pill ${TONE[row.status]}`}>{ATTENDANCE[row.status]}</span>;
const monthOf = (day: string) => `${day.slice(0, 7)}-01`;
const work = (r: AttendanceRow) => [r.touched > 0 && `${r.touched} diperbarui`, r.fresh > 0 && `${r.fresh} baru`].filter(Boolean).join(", ") || "Belum ada";

/* ---------- Tombol absen milik sales ---------- */
export function ClockCard() {
  const { data } = useDesk();
  if (!data.attendance) return null;
  const row = data.attendance.rows.find(r => r.member_id === data.me.id);
  return <section className="sw-card sw-clock" aria-labelledby="sw-clock"><div className="sw-card-head"><h2 id="sw-clock">Absen hari ini</h2>{row && <Pill row={row} />}</div>
    {row?.check_in ? <Working key={row.day} row={row} /> : <Start row={row} />}
  </section>;
}

function Start({ row }: { row?: AttendanceRow }) {
  const { run } = useDesk();
  const [other, setOther] = useState<Exclude<AttendanceStatus, "hadir"> | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const mark = async (status: AttendanceStatus, note = "") => {
    setBusy(true); setError("");
    const r = await run("attendance_mark", { status, note });
    setBusy(false);
    if (r.error) setError(r.error); else setOther(null);
  };
  return <>
    <p>{row ? `${ATTENDANCE[row.status]} sudah tercatat${row.note ? `: ${row.note}` : ""}. Kalau ternyata bekerja, tetap bisa absen masuk.` : `Tekan Absen masuk saat mulai kerja. Jamnya tercatat otomatis.`}</p>
    <div className="sw-clock-act"><button type="button" className="btn btn-primary sw-clock-btn" disabled={busy} onClick={() => mark("hadir")}><LogIn size={20} aria-hidden="true" /> {busy && !other ? "Mencatat..." : "Absen masuk"}</button>
      <div className="sw-clock-other" role="group" aria-label="Keterangan lain">{(["dinas", "izin", "sakit"] as const).filter(s => s !== row?.status).map(s =>
        <button key={s} type="button" className="sw-chip" aria-pressed={other === s} onClick={() => { setOther(other === s ? null : s); setError(""); }}>{ATTENDANCE[s]}</button>)}</div></div>
    {other && <form className="sw-form" onSubmit={e => { e.preventDefault(); mark(other, String(new FormData(e.currentTarget).get("note"))); }}>
      <label htmlFor="ck-note">{other === "izin" ? "Alasan izin" : other === "dinas" ? "Ke mana atau bertemu siapa, boleh kosong" : "Keterangan, boleh kosong"}</label>
      <input id="ck-note" name="note" key={other} maxLength={500} required={other === "izin"} autoFocus autoComplete="off" />
      <div className="sw-submit"><button className="btn btn-primary btn-sm" disabled={busy}>{busy ? "Mencatat..." : `Catat ${ATTENDANCE[other].toLowerCase()}`}</button></div></form>}
    <Err>{error}</Err>
  </>;
}

function Working({ row }: { row: AttendanceRow }) {
  const { run } = useDesk();
  const [note, setNote] = useState(row.note);
  const [state, setState] = useState<{ busy?: boolean; error?: string; saved?: boolean }>({});
  const send = async (action: "attendance_out" | "attendance_note") => {
    setState({ busy: true });
    const r = await run(action, { note });
    setState(r.error ? { error: r.error } : { saved: action === "attendance_note" });
  };
  return <>
    <dl className="sw-clock-times"><div><dt>Masuk</dt><dd>{clock(row.check_in)}</dd></div><div><dt>Pulang</dt><dd>{clock(row.check_out) || <span className="sw-mute">Belum</span>}</dd></div>
      <div><dt>Leads hari ini</dt><dd className="sw-clock-text">{work(row)}</dd></div></dl>
    {row.fix && <p className="sw-hint">{fixText(row.fix)}</p>}
    <div className="sw-form"><label htmlFor="ck-day">Catatan hari ini, boleh kosong</label>
      <textarea id="ck-day" rows={2} maxLength={500} value={note} onChange={e => { setNote(e.target.value); setState({}); }} placeholder="Misalnya: follow-up 5 leads, demo dengan 1 klien" /></div>
    <Err>{state.error}</Err>
    <div className="sw-submit">{!row.check_out && <button type="button" className="btn btn-primary sw-clock-btn" disabled={state.busy} onClick={() => send("attendance_out")}><LogOut size={20} aria-hidden="true" /> Absen pulang</button>}
        {note.trim() !== row.note && <button type="button" className="btn btn-secondary btn-sm" disabled={state.busy} onClick={() => send("attendance_note")}>{state.busy ? "Menyimpan..." : "Simpan catatan"}</button>}
        {state.saved && <span role="status" className="sw-saved">Catatan tersimpan.</span>}</div>
  </>;
}

/* ---------- Ringkasan hari ini di Beranda admin ---------- */
export function TodayCard({ go }: { go: Go }) {
  const { data } = useDesk();
  const people = data.members.filter(m => m.role === "sales" && m.active), rows = data.attendance!.rows.filter(r => people.some(p => p.id === r.member_id));
  if (!people.length) return null;
  const inside = rows.filter(r => r.check_in).length, away = rows.length - inside, none = people.length - rows.length;
  return <section className="sw-card sw-today" aria-labelledby="sw-today"><h2 id="sw-today">Absensi hari ini</h2>
    <p><b>{inside}</b> dari {people.length} sales sudah masuk{away > 0 && `, ${away} izin atau sakit`}{none > 0 && `, ${none} belum absen`}.</p>
    <button type="button" className="textlink" onClick={() => go("absensi")}>Lihat absensi</button></section>;
}

/* ---------- Halaman Absensi ---------- */
function useMonths() {
  const { data, run } = useDesk();
  const [months, setMonths] = useState<Record<string, AttendanceMonth>>({});
  const [error, setError] = useState("");
  const load = useCallback(async (month: string) => {
    const r = await run<AttendanceMonth>("attendance_month", { month });
    if (r.data) { const m = r.data; setMonths(all => ({ ...all, [m.month]: m })); setError(""); } else setError(r.error || "");
  }, [run]);
  return { months, load, error, stamp: data.attendance };
}

export default function Attendance() {
  const { data, admin } = useDesk();
  if (!data.attendance) return <><div className="sw-head"><h1>Absensi</h1></div><p className="sw-empty">Absensi sedang disiapkan. Coba lagi sebentar lagi.</p></>;
  return admin ? <Monitor /> : <Mine />;
}

function MonthNav({ month, today, onChange }: { month: string; today: string; onChange: (month: string) => void }) {
  return <div className="sw-month"><button type="button" className="sw-icon" onClick={() => onChange(monthOf(addDays(month, -1)))} aria-label="Bulan sebelumnya"><ChevronLeft size={19} aria-hidden="true" /></button>
    <b aria-live="polite">{monthName(month)}</b><button type="button" className="sw-icon" disabled={month >= monthOf(today)} onClick={() => onChange(monthOf(addDays(month, 32)))} aria-label="Bulan berikutnya"><ChevronRight size={19} aria-hidden="true" /></button></div>;
}

const Skeleton = () => <div className="sw-skel" aria-label="Memuat absensi"><i /><i /></div>;

function Totals({ r }: { r: Recap }) {
  return <dl className="sw-totals">{[["Hadir", r.hadir], ["Dinas luar", r.dinas], ["Izin", r.izin], ["Sakit", r.sakit], ["Tanpa kabar", r.missed.length]].map(([label, n]) => <div key={label}><dt>{label}</dt><dd>{n}</dd></div>)}</dl>;
}

/** Hari yang tercatat dan hari tanpa kabar, terbaru di atas. `onPick` hanya untuk admin. */
function Days({ r, today, onPick }: { r: Recap; today: string; onPick?: (day: string) => void }) {
  const list = [...r.rows.map(row => ({ day: row.day, row: row as AttendanceRow | null })), ...r.missed.map(day => ({ day, row: null }))].sort((a, b) => b.day.localeCompare(a.day));
  if (!list.length) return <p className="sw-empty">Belum ada absensi di bulan ini.</p>;
  return <ul className="sw-rows sw-days">{list.map(({ day, row }) => {
    const inner = <><span className="sw-row-main"><b>{fullDay(day)}</b>{row && <small>{[row.check_in && `Masuk ${clock(row.check_in)}`, row.check_out ? `pulang ${clock(row.check_out)}` : row.check_in && (day < today ? "lupa absen pulang" : "belum pulang"), row.touched + row.fresh > 0 && `leads: ${work(row)}`].filter(Boolean).join(", ")}</small>}
      {row?.note && <small className="sw-wrap-text">{row.note}</small>}{row?.fix && <small className="sw-wrap-text">{fixText(row.fix)}</small>}</span>
      {row ? <Pill row={row} /> : <span className="sw-pill sw-gagal">Tanpa kabar</span>}</>;
    return <li key={day}>{onPick ? <button type="button" className="sw-row" onClick={() => onPick(day)}>{inner}</button> : <div className="sw-row">{inner}</div>}</li>;
  })}</ul>;
}

function Mine() {
  const { data } = useDesk();
  const { today, me } = data, { since } = data.attendance!;
  const [month, setMonth] = useState(monthOf(today));
  const { months, load, error, stamp } = useMonths();
  useEffect(() => { void load(month); }, [month, load, stamp]);
  const m = months[month], person = m?.people.find(p => p.id === me.id);
  const r = m && person && recap(person, m.rows, month, since, today);
  return <>
    <div className="sw-head"><div><h1>Absensi</h1><p>{fullDay(today)}</p></div></div>
    <ClockCard />
    <section className="sw-card" aria-labelledby="ab-mine"><div className="sw-card-head"><h2 id="ab-mine">Riwayat saya</h2><MonthNav month={month} today={today} onChange={setMonth} /></div>
      <Err>{error}</Err>{r ? <><Totals r={r} /><Days r={r} today={today} /></> : !error && <Skeleton />}
      <p className="sw-hint">Ada jam yang keliru atau lupa absen? Minta admin mengoreksi.</p></section>
  </>;
}

type Picked = { person: AttendancePerson; day: string };

function Monitor() {
  const { data } = useDesk();
  const { today } = data, { since } = data.attendance!;
  const [day, setDay] = useState(today);
  const [month, setMonth] = useState(monthOf(today));
  const [person, setPerson] = useState<string | null>(null);
  const [picked, setPicked] = useState<Picked | null>(null);
  const [exporting, setExporting] = useState(false);
  const { months, load, error, stamp } = useMonths();
  const dayMonth = monthOf(day);
  useEffect(() => { void load(month); if (dayMonth !== month) void load(dayMonth); }, [month, dayMonth, load, stamp]);

  const m = months[month], d = months[dayMonth];
  const list = useMemo(() => m ? m.people.map(p => recap(p, m.rows, month, since, today)).filter(r => r.person.active || r.rows.length) : [], [m, month, since, today]);
  const open = list.find(r => r.person.id === person);
  const daily = d?.people.map(p => ({ p, row: d.rows.find(r => r.member_id === p.id && r.day === day) })).filter(x => x.row || (x.p.active && x.p.joined <= day)) || [];
  const empty = day === today ? "Belum absen" : isWeekend(day) || day < since ? "Tidak ada absen" : "Tanpa kabar";

  return <>
    <div className="sw-head"><div><h1>Absensi</h1><p>Siapa yang bekerja hari ini dan rekap tiap bulan.</p></div></div>

    <section className="sw-card sw-flush" aria-labelledby="ab-day"><div className="sw-card-head sw-att-head"><h2 id="ab-day">{day === today ? "Hari ini" : "Per hari"}</h2>
      <div className="sw-month"><button type="button" className="sw-icon" onClick={() => setDay(addDays(day, -1))} aria-label="Hari sebelumnya"><ChevronLeft size={19} aria-hidden="true" /></button><b aria-live="polite">{fullDay(day)}</b>
        <button type="button" className="sw-icon" disabled={day >= today} onClick={() => setDay(addDays(day, 1))} aria-label="Hari berikutnya"><ChevronRight size={19} aria-hidden="true" /></button></div></div>
      {error && <div className="sw-att-pad"><Err>{error}</Err></div>}
      {!d ? !error && <div className="sw-att-pad"><Skeleton /></div> : daily.length === 0 ? <p className="sw-empty sw-att-pad">Belum ada akun sales. Tambahkan lewat menu Tim.</p>
        : <table className="sw-att sw-att-day"><thead><tr><th>Nama</th><th>Status</th><th>Masuk</th><th>Pulang</th><th>Leads</th><th>Catatan</th><th><span className="sr-only">Pilihan lain</span></th></tr></thead>
          <tbody>{daily.map(({ p, row }) => <DayRow key={`${p.id}${day}`} person={p} day={day} today={day === today} row={row} empty={empty} reload={() => load(dayMonth)} onEdit={() => setPicked({ person: p, day })} />)}</tbody></table>}
    </section>

    <section className="sw-card sw-flush" aria-labelledby="ab-month"><div className="sw-card-head sw-att-head"><h2 id="ab-month">Rekap bulanan</h2><div className="sw-att-tools"><MonthNav month={month} today={today} onChange={x => { setMonth(x); setPerson(null); }} />
      <button type="button" className="btn btn-secondary btn-sm" disabled={!list.length || exporting} onClick={async () => { setExporting(true); try { await exportAttendance(month, list); } finally { setExporting(false); } }}><FileDown size={18} aria-hidden="true" /> {exporting ? "Menyiapkan..." : "Unduh Excel"}</button></div></div>
      {m ? list.length > 0 && <table className="sw-att sw-att-recap"><thead><tr><th>Nama</th><th>Hadir</th><th>Dinas luar</th><th>Izin</th><th>Sakit</th><th>Tanpa kabar</th><th>Leads</th></tr></thead>
        <tbody>{list.map(r => <tr key={r.person.id} onClick={() => setPerson(r.person.id)}>
          <td className="sw-att-name"><button type="button" onClick={e => { e.stopPropagation(); setPerson(r.person.id); }}>{r.person.name}</button>{!r.person.active && <small> nonaktif</small>}</td>
          <td data-label="Hadir">{r.hadir}</td><td data-label="Dinas luar">{r.dinas}</td><td data-label="Izin">{r.izin}</td><td data-label="Sakit">{r.sakit}</td>
          <td data-label="Tanpa kabar" className={r.missed.length ? "sw-late" : undefined}>{r.missed.length}</td><td data-label="Leads">{r.touched} diperbarui, {r.fresh} baru</td></tr>)}</tbody></table> : !error && <div className="sw-att-pad"><Skeleton /></div>}
      <p className="sw-hint sw-att-pad">Tanpa kabar adalah hari Senin sampai Jumat yang lewat tanpa absen, termasuk libur nasional.</p>
    </section>

    {picked ? <Fix picked={picked} row={months[monthOf(picked.day)]?.rows.find(r => r.member_id === picked.person.id && r.day === picked.day)} onClose={() => setPicked(null)} />
      : open && <Drawer title={open.person.name} sub={`Absensi ${monthName(month)}`} onClose={() => setPerson(null)}><Totals r={open} /><Days r={open} today={today} onPick={x => setPicked({ person: open.person, day: x })} /><p className="sw-hint">Ketuk harinya untuk mencatat atau mengubah.</p></Drawer>}
  </>;
}

/** Satu baris tabel harian. Hari ini: tombol absen langsung di kolom Masuk dan Pulang, berganti jadi jam saat ditekan. Hari yang lewat hanya bisa lewat panel Ubah. */
function DayRow({ person, day, today, row, empty, reload, onEdit }: { person: AttendancePerson; day: string; today: boolean; row?: AttendanceRow; empty: string; reload: () => Promise<void>; onEdit: () => void }) {
  const { run } = useDesk();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [more, setMore] = useState(false);
  const save = async (key: string, input: { status: AttendanceStatus; in?: string; out?: string }) => {
    setBusy(key); setError("");
    const r = await run("attendance_fix", { member_id: person.id, day, ...input });
    if (!r.error) await reload();
    setBusy(""); setMore(false); setError(r.error || "");
  };
  const away = !today || (!!row && !row.check_in);
  return <tr>
    <td className="sw-att-name"><button type="button" aria-label={`Ubah absensi ${person.name}`} onClick={onEdit}>{person.name}</button></td>
    <td className="sw-att-status">{row ? <Pill row={row} /> : <span className="sw-pill sw-gagal">{empty}</span>}</td>
    {row?.check_in ? <td data-label="Masuk"><b className="sw-att-time">{clock(row.check_in)}</b></td> : away ? <td data-label="Masuk">–</td>
      : <td className="sw-att-tap"><button type="button" className="btn btn-primary btn-sm" disabled={!!busy} aria-label={`Absen masuk ${person.name}`} onClick={() => save("in", { status: "hadir", in: "auto", out: "keep" })}><LogIn size={17} aria-hidden="true" /> {busy === "in" ? "Mencatat..." : "Absen masuk"}</button></td>}
    {row?.check_out ? <td data-label="Pulang"><b className="sw-att-time">{clock(row.check_out)}</b></td> : away ? <td data-label="Pulang">–</td>
      : <td className="sw-att-tap"><button type="button" className={`btn btn-sm ${row ? "btn-primary" : "btn-secondary"}`} disabled={!!busy || !row} title={row ? undefined : "Absen masuk dulu"} aria-label={`Absen pulang ${person.name}`} onClick={() => save("out", { status: row!.status, in: "auto", out: "auto" })}><LogOut size={17} aria-hidden="true" /> {busy === "out" ? "Mencatat..." : "Absen pulang"}</button></td>}
    <td data-label="Leads" className={row ? undefined : "sw-att-none"}>{row ? work(row) : "–"}</td>
    <td className="sw-att-note">{row?.note}{row?.fix && <small>{fixText(row.fix)}</small>}{error && <span className="sw-late" role="alert">{error}</span>}</td>
    <td className="sw-att-more">{row || !today ? <button type="button" className="sw-chip" aria-label={`Ubah absensi ${person.name}, jam atau status`} onClick={onEdit}>{row ? "Ubah" : "Catat"}</button>
      : more ? <div className="sw-chips" role="group" aria-label={`Keterangan lain untuk ${person.name}`}>
          <button type="button" className="sw-chip" disabled={!!busy} onClick={() => save("dinas", { status: "dinas", in: "auto", out: "keep" })}>Dinas luar</button>
          {(["izin", "sakit"] as const).map(s => <button key={s} type="button" className="sw-chip" disabled={!!busy} onClick={() => save(s, { status: s })}>{ATTENDANCE[s]}</button>)}
          <button type="button" className="sw-icon" disabled={!!busy} onClick={() => setMore(false)} aria-label="Batal"><X size={18} aria-hidden="true" /></button></div>
      : <button type="button" className="sw-chip" disabled={!!busy} aria-expanded={false} onClick={() => setMore(true)}>Lainnya</button>}</td>
  </tr>;
}

/** Mengubah status atau jam yang keliru, dan mencatat hari yang sudah lewat. */
function Fix({ picked: { person, day }, row, onClose }: { picked: Picked; row?: AttendanceRow; onClose: () => void }) {
  const { data, run } = useDesk();
  const [status, setStatus] = useState<AttendanceStatus>(row?.status || "hadir");
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ busy: true });
    const r = await run("attendance_fix", { member_id: person.id, day, status, in: f.get("in"), out: f.get("out"), reason: f.get("reason") });
    if (r.error) setState({ error: r.error }); else onClose();
  };
  const at = (iso?: string | null) => clock(iso || null).replace(".", ":");
  return <Drawer title={`Ubah absensi ${person.name}`} sub={fullDay(day)} onClose={onClose}>
    {row?.note && <p className="sw-notes sw-fix-note">{row.note}</p>}
    <form className="sw-form" onSubmit={submit}>
      <div className="sw-chips" role="group" aria-label="Status">{ATTENDANCES.map(s => <button key={s} type="button" className="sw-chip" aria-pressed={status === s} onClick={() => setStatus(s)}>{ATTENDANCE[s]}</button>)}</div>
      {(status === "hadir" || status === "dinas") && <div className="sw-pair"><div><label htmlFor="fx-in">Jam masuk</label><input id="fx-in" name="in" type="time" required defaultValue={at(row?.check_in)} /></div>
        <div><label htmlFor="fx-out">Jam pulang, boleh kosong</label><input id="fx-out" name="out" type="time" defaultValue={at(row?.check_out)} /></div></div>}
      <label htmlFor="fx-reason">Alasan, boleh kosong</label><input id="fx-reason" name="reason" maxLength={300} autoComplete="off" placeholder="Misalnya: lupa absen pulang" />
      <p className="sw-hint">Perubahan ini juga terlihat oleh {person.name}.{row?.fix && ` ${fixText(row.fix)}, ${shortDate(dayOf(row.fix.at), data.today)}.`}</p>
      <Err>{state.error}</Err><div className="sw-submit"><button className="btn btn-primary" disabled={state.busy}>{state.busy ? "Menyimpan..." : "Simpan"}</button></div>
    </form></Drawer>;
}
