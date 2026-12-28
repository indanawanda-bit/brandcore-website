"use client";
import { CalendarCheck, CalendarClock, CircleAlert, FileSpreadsheet, Plus, Send, UsersRound, Wallet } from "lucide-react";
import { useMemo, useState } from "react";
import { ACTIVITY, GROUP, GROUPS, METRICS, SOURCE, SOURCES, STATUS, addDays, dayOf, isComplete, isDue, isOpen, leadName, leadsIn, monthName, relativeDay, rupiah, shortDate, staleDays, type BoardRow, type Group, type Lead, type Numbers, type Recent, type Status } from "../types";
import type { Go } from "./SalesBar";
import { ClockCard, TodayCard } from "./Attendance";
import Board from "./Board";
import { AreaChart, Bars, Segmented, type Point } from "./charts";
import { Avatar, ContactIcons, FollowUp, WhoSelect, useDesk } from "./parts";

const ZERO: Numbers = { leads: 0, contacted: 0, demos: 0, deals: 0 };
const sum = (rows: Numbers[]) => rows.reduce((a, r) => ({ leads: a.leads + r.leads, contacted: a.contacted + r.contacted, demos: a.demos + r.demos, deals: a.deals + r.deals }), ZERO);
const nf = (n: number) => n.toLocaleString("id-ID");

export function Progress({ done, target, label }: { done: number; target: number; label: string }) {
  const pct = target ? Math.min(100, Math.round(done / target * 100)) : 0;
  return <div className="sw-progress">
    <span>{label}</span>
    <span className="sw-count"><b>{nf(done)}</b>{target > 0 && ` dari ${nf(target)}`}</span>
    <span className={`sw-track${pct >= 100 ? " sw-full" : ""}`} role={target > 0 ? "progressbar" : undefined} aria-label={target > 0 ? label : undefined} aria-valuenow={target > 0 ? pct : undefined} aria-valuemin={target > 0 ? 0 : undefined} aria-valuemax={target > 0 ? 100 : undefined}><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
  </div>;
}

function LeadRows({ leads, side, today }: { leads: Lead[]; side: (l: Lead) => React.ReactNode; today: string }) {
  const { open, admin, who, data } = useDesk();
  const [all, setAll] = useState(false);
  return <>
    <ul className="sw-rows">{leads.slice(0, all ? undefined : 5).map(l => <li key={l.id}>
      <button type="button" className="sw-row" onClick={() => open(l.id)}>
        <Avatar lead={l} /><span className="sw-row-main"><b>{leadName(l)}</b><small>{[l.name && l.company, admin && !who && data.members.find(m => m.id === l.owner_id)?.name].filter(Boolean).join(", ") || (l.last_touch_at ? `Terakhir ${relativeDay(dayOf(l.last_touch_at), today)}` : "Belum dihubungi")}</small><small className="sw-call-side">{side(l)}</small></span>
      </button><ContactIcons lead={l} />
    </li>)}</ul>
    {leads.length > 5 && <button type="button" className="sw-more" onClick={() => setAll(!all)}>{all ? "Tampilkan lebih sedikit" : `Lihat semua (${leads.length})`}</button>}
  </>;
}

/* ---------- Siapa yang dihubungi sekarang ---------- */
const NONE: Record<Group, string> = {
  due: "Tidak ada follow-up yang jatuh tempo. Jadwal berikutnya diisi saat mencatat kegiatan.",
  baru: "Semua leads sudah pernah dihubungi.",
  diam: "Aman. Leads tanpa jadwal yang didiamkan 7 hari akan muncul di sini."
};
function CallList({ leads, today }: { leads: Lead[]; today: string }) {
  const { open } = useDesk();
  const lists = useMemo(() => Object.fromEntries(GROUPS.map(g => [g, leadsIn(leads, g, today)])) as Record<Group, Lead[]>, [leads, today]);
  const [group, setGroup] = useState<Group>(() => GROUPS.find(g => lists[g].length) || "due");
  const list = lists[group];
  return <section className="sw-card sw-call" aria-labelledby="sw-call"><div className="sw-card-head"><h2 id="sw-call">Hubungi sekarang</h2>
      <button type="button" className="sw-wa-full" onClick={() => open(`kirim-${group}`)}><Send size={16} aria-hidden="true" /> Kirim beruntun</button></div>
    <div className="sw-tabline" role="group" aria-label="Kelompok leads">{GROUPS.map(g => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>{GROUP[g].label} <small>{lists[g].length}</small></button>)}</div>
    {list.length ? <LeadRows key={group} leads={list} today={today} side={l => group === "due" ? <FollowUp lead={l} today={today} /> : group === "diam" ? `${staleDays(l, today)} hari` : `Masuk ${relativeDay(dayOf(l.created_at), today)}`} />
      : <p className="sw-empty"><CalendarCheck size={20} aria-hidden="true" /> {NONE[group]}</p>}
  </section>;
}

export const recentText = (a: Pick<Recent, "type" | "to_status">) =>
  a.type === "status" ? `Status jadi ${STATUS[a.to_status!]}` : ACTIVITY[a.type] + (a.to_status ? `, status jadi ${STATUS[a.to_status]}` : "");

/* ---------- Grafik dari waktu ke waktu ---------- */
type Range = "7" | "30" | "84";
type Metric = "leads" | "kegiatan";
const RANGES: { id: Range; label: string }[] = [{ id: "7", label: "7 hari" }, { id: "30", label: "30 hari" }, { id: "84", label: "12 minggu" }];

/** 7 hari ditampilkan per hari; rentang lebih panjang dijumlahkan per 7 hari, dihitung mundur dari hari ini. */
function series(days: Map<string, number>, today: string, range: Range): Point[] {
  const total = Number(range), step = range === "7" ? 1 : 7, points: Point[] = [];
  for (let end = 0; end < total; end += step) {
    const size = Math.min(step, total - end), to = addDays(today, -end), from = addDays(to, 1 - size);
    let value = 0;
    for (let i = 0; i < size; i++) value += days.get(addDays(from, i)) || 0;
    const span = size === 1 ? shortDate(to, today) : `${shortDate(from, today)} sampai ${shortDate(to, today)}`;
    points.unshift({ label: end === 0 && step === 1 ? "Hari ini" : shortDate(to, today), full: span, value });
  }
  return points;
}

function Trend({ leads }: { leads: Lead[] }) {
  const { data, who } = useDesk();
  const [metric, setMetric] = useState<Metric>("leads");
  const [range, setRange] = useState<Range>("7");
  const points = useMemo(() => {
    const days = new Map<string, number>(), add = (d: string, n: number) => days.set(d, (days.get(d) || 0) + n);
    if (metric === "leads") for (const l of leads) add(dayOf(l.created_at), 1);
    else for (const a of data.activity_days) if (!who || a.owner_id === who) add(a.day, a.n);
    return series(days, data.today, range);
  }, [leads, data.activity_days, data.today, who, metric, range]);
  const total = points.reduce((a, p) => a + p.value, 0);
  const unit = metric === "leads" ? "leads baru" : "kegiatan";
  return <section className="sw-card" aria-labelledby="sw-trend"><div className="sw-card-head"><h2 id="sw-trend">Dari waktu ke waktu</h2>
    <div className="sw-segs"><Segmented label="Yang ditampilkan" value={metric} onChange={setMetric} options={[{ id: "leads", label: "Leads baru" }, { id: "kegiatan", label: "Kegiatan" }]} />
      <Segmented label="Rentang waktu" value={range} onChange={setRange} options={RANGES} /></div></div>
    <p className="sw-big"><b>{nf(total)}</b> {unit} dalam {RANGES.find(r => r.id === range)!.label} terakhir{range !== "7" && <span>, dijumlahkan per minggu</span>}</p>
    <AreaChart points={points} unit={unit} />
  </section>;
}

/* ---------- Corong: berapa leads yang sudah sampai tiap tahap ---------- */
const STEPS: Status[] = ["dihubungi", "demo", "penawaran", "deal"];
function Funnel({ leads }: { leads: Lead[] }) {
  const lost = leads.filter(l => l.status === "gagal").length, rest = leads.filter(l => l.status !== "gagal");
  const order = ["baru", ...STEPS];
  const counts = [rest.length, ...STEPS.map(s => rest.filter(l => order.indexOf(l.status) >= order.indexOf(s)).length)];
  const rows = counts.map((value, i) => {
    const label = i ? STATUS[STEPS[i - 1]] : "Leads masuk", before = i ? counts[i - 1] : 0;
    return { key: label, label, value, side: i && before ? `${Math.round(value / before * 100)}%` : undefined, title: i && before ? `${value} dari ${before} leads di tahap sebelumnya` : undefined };
  });
  return <section className="sw-card" aria-labelledby="sw-funnel"><div className="sw-card-head"><h2 id="sw-funnel">Perjalanan leads</h2></div>
    <Bars rows={rows} max={rest.length} />
    <p className="sw-hint">Persen dihitung dari tahap sebelumnya.{lost > 0 && ` ${nf(lost)} leads Gagal tidak ikut dihitung.`}</p></section>;
}

/* ---------- Performa per sales, hanya admin ---------- */
type Score = keyof Numbers | "activities";
function Performance({ go }: { go: Go }) {
  const { data } = useDesk();
  const [metric, setMetric] = useState<Score>("contacted");
  const rows = data.board.filter(b => b.active).map(b => {
    const target = metric === "activities" ? 0 : b.target[metric];
    return { key: b.member_id, label: b.name, value: b[metric], of: target, side: target ? `target ${nf(target)}` : undefined };
  }).sort((a, b) => b.value - a.value);
  return <section className="sw-card" aria-labelledby="sw-perf"><div className="sw-card-head"><h2 id="sw-perf">Performa per sales</h2>
    <label className="sw-who"><span className="sr-only">Angka yang dibandingkan</span><select value={metric} onChange={e => setMetric(e.target.value as Score)}>{METRICS.map(m => <option key={m.key} value={m.key}>{m.label}</option>)}<option value="activities">Kegiatan</option></select></label></div>
    {rows.length ? <><Bars rows={rows} /><p className="sw-hint">Bulan {monthName(data.month)}. <button type="button" className="textlink" onClick={() => go("tim")}>Lihat peringkat dan atur target</button></p></>
      : <p className="sw-empty">Belum ada akun sales. <button type="button" className="textlink" onClick={() => go("tim")}>Buat akun sales</button></p>}
  </section>;
}

export default function Home({ go }: { go: Go }) {
  const { data, admin, who, open } = useDesk();
  const { me, today } = data;
  const rows: BoardRow[] = data.board.filter(b => who ? b.member_id === who : admin ? true : b.member_id === me.id);
  const done = sum(rows), target = sum(rows.map(r => r.target)), hasTarget = METRICS.some(m => target[m.key] > 0);
  const won = rows.reduce((a, r) => a + r.deal_value, 0);
  // Peringkat baru berarti kalau ada lebih dari satu sales dan orang ini sudah punya angka.
  const one = rows.length === 1 && (who || !admin) ? rows[0] : null;
  const mine = one && one.active && one.of > 1 && one.leads + one.contacted + one.demos + one.deals > 0 ? one : null;
  const leads = useMemo(() => data.leads.filter(l => !who || l.owner_id === who), [data.leads, who]);
  const due = leads.filter(l => isDue(l, today));
  const late = due.filter(l => l.next_follow_up! < today).length;
  const fresh = leads.filter(l => l.status === "baru").length;
  const missing = leads.filter(l => !isComplete(l)).length;
  const open_ = leads.filter(isOpen), running = open_.reduce((a, l) => a + (l.value || 0), 0);
  const dayName = new Date(`${today}T00:00:00Z`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

  return <>
    <div className="sw-head"><div><h1>Halo, {me.name.split(" ")[0]}</h1><p>{dayName}</p></div>
      <div className="sw-head-actions"><WhoSelect /><button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah lead</button></div></div>

    {data.attendance && (admin ? <TodayCard go={go} /> : <ClockCard />)}

    {data.leads.length === 0 && <section className="sw-card sw-start"><h2>Mulai dari leads pertama</h2>
      <p>Setelah leads masuk, halaman ini menunjukkan siapa yang harus dihubungi hari ini dan sejauh mana target bulan ini tercapai.</p>
      <div className="sw-head-actions"><button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah satu lead</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => open("impor")}><FileSpreadsheet size={18} aria-hidden="true" /> Masukkan dari Excel</button>
        {admin && data.members.length === 1 && <button type="button" className="btn btn-secondary btn-sm" onClick={() => go("tim")}>Buat akun sales</button>}</div></section>}

    <div className="sw-kpis">
      <button type="button" onClick={() => go("leads")}><span><UsersRound size={18} aria-hidden="true" />Total leads</span><b>{nf(leads.length)}</b><small>{fresh ? `${nf(fresh)} belum dihubungi` : "semua sudah dihubungi"}</small></button>
      <button type="button" onClick={() => go("leads", "due")}><span><CalendarClock size={18} aria-hidden="true" />Perlu follow-up</span><b>{nf(due.length)}</b><small className={late ? "sw-late" : undefined}>{late ? `${nf(late)} terlambat` : "jatuh tempo hari ini"}</small></button>
      <button type="button" onClick={() => go("leads", "kurang")}><span><CircleAlert size={18} aria-hidden="true" />Data belum lengkap</span><b>{nf(missing)}</b><small>PIC, jabatan, atau perusahaan</small></button>
      <button type="button" onClick={() => go("papan")}><span><Wallet size={18} aria-hidden="true" />Nilai yang berjalan</span><b title={rupiah(running)}>{running < 1e9 ? rupiah(running) : `Rp${(running / 1e9).toLocaleString("id-ID", { maximumFractionDigits: 2 })} miliar`}</b><small>dari {nf(open_.length)} leads terbuka</small></button>
    </div>

    {data.leads.length > 0 && <div className="sw-desk"><Board mini={go} /><CallList key={who} leads={leads} today={today} /></div>}

    <div className="sw-wide">
      <Trend leads={leads} />
      <section className="sw-card" aria-labelledby="sw-target"><div className="sw-card-head"><h2 id="sw-target">Target {monthName(data.month)}</h2></div>
        <div className="sw-goals">{METRICS.map(m => <Progress key={m.key} label={m.label} done={done[m.key]} target={target[m.key]} />)}</div>
        {(won > 0 || mine) && <p className="sw-hint">{won > 0 && <>Nilai deal <b>{rupiah(won)}</b>. </>}{mine && <>Peringkat <b>{mine.rank}</b> dari {mine.of} sales.</>}</p>}
        {!hasTarget && <p className="sw-hint">{admin ? <>Target belum diisi. <button type="button" className="textlink" onClick={() => go("tim")}>Atur target</button></> : "Target bulan ini belum diisi admin."}</p>}
      </section>
    </div>

    <div className={admin && !who ? "sw-three" : "sw-two"}>
      <Funnel leads={leads} />
      <section className="sw-card" aria-labelledby="sw-source"><div className="sw-card-head"><h2 id="sw-source">Sumber leads</h2></div>
        <Bars rows={SOURCES.map(s => ({ key: s, label: SOURCE[s], value: leads.filter(l => l.source === s).length })).filter(r => r.value > 0).sort((a, b) => b.value - a.value)} /></section>
      {admin && !who && <Performance go={go} />}
    </div>

    {!who && data.recent.length > 0 && <section className="sw-card" aria-labelledby="sw-recent"><div className="sw-card-head"><h2 id="sw-recent">Kegiatan terbaru</h2></div>
      <ul className="sw-rows">{data.recent.slice(0, 6).map(a => <li key={a.id}><button type="button" className="sw-row" onClick={() => open(a.lead_id)}>
        <span className="sw-row-main"><b>{a.lead}</b><small>{recentText(a)}{a.note && `: ${a.note}`}</small></span>
        <span className="sw-row-side">{admin && `${a.member}, `}{relativeDay(dayOf(a.happened_at), today)}</span></button></li>)}</ul></section>}
  </>;
}
