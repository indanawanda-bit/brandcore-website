"use client";
import { CalendarCheck, FileSpreadsheet, Plus } from "lucide-react";
import { useState } from "react";
import { ACTIVITY, METRICS, STATUS, isDue, isStale, leadName, monthName, relativeDay, dayOf, rupiah, staleDays, type BoardRow, type Lead, type Numbers, type Recent } from "../types";
import type { Tab } from "./SalesBar";
import { FollowUp, StatusPill, WaButton, WhoSelect, useDesk } from "./parts";

const ZERO: Numbers = { leads: 0, contacted: 0, demos: 0, deals: 0 };
const sum = (rows: Numbers[]) => rows.reduce((a, r) => ({ leads: a.leads + r.leads, contacted: a.contacted + r.contacted, demos: a.demos + r.demos, deals: a.deals + r.deals }), ZERO);

export function Progress({ done, target, label }: { done: number; target: number; label: string }) {
  const pct = target ? Math.min(100, Math.round(done / target * 100)) : 0;
  return <div className="sw-progress">
    <span>{label}</span>
    <span className="sw-count"><b>{done.toLocaleString("id-ID")}</b>{target > 0 && ` dari ${target.toLocaleString("id-ID")}`}</span>
    {target > 0 && <span className={`sw-track${pct >= 100 ? " sw-full" : ""}`} role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ transform: `scaleX(${pct / 100})` }} /></span>}
  </div>;
}

function LeadRows({ leads, side, today }: { leads: Lead[]; side: (l: Lead) => React.ReactNode; today: string }) {
  const { open, admin, who, data } = useDesk();
  const [all, setAll] = useState(false);
  return <>
    <ul className="sw-rows">{leads.slice(0, all ? undefined : 6).map(l => <li key={l.id}>
      <button type="button" className="sw-row" onClick={() => open(l.id)}>
        <span className="sw-row-main"><b>{leadName(l)}</b><small>{[l.name && l.company, admin && !who && data.members.find(m => m.id === l.owner_id)?.name].filter(Boolean).join(", ") || (l.last_touch_at ? `Terakhir ${relativeDay(dayOf(l.last_touch_at), today)}` : "Belum dihubungi")}</small></span>
        <StatusPill status={l.status} /><span className="sw-row-side">{side(l)}</span>
      </button><WaButton lead={l} />
    </li>)}</ul>
    {leads.length > 6 && <button type="button" className="sw-more" onClick={() => setAll(!all)}>{all ? "Tampilkan lebih sedikit" : `Lihat semua (${leads.length})`}</button>}
  </>;
}

export const recentText = (a: Pick<Recent, "type" | "to_status">) =>
  a.type === "status" ? `Status jadi ${STATUS[a.to_status!]}` : ACTIVITY[a.type] + (a.to_status ? `, status jadi ${STATUS[a.to_status]}` : "");

export default function Home({ go }: { go: (t: Tab) => void }) {
  const { data, admin, who, open } = useDesk();
  const { me, today } = data;
  const rows: BoardRow[] = data.board.filter(b => who ? b.member_id === who : admin ? true : b.member_id === me.id);
  const done = sum(rows), target = sum(rows.map(r => r.target)), hasTarget = METRICS.some(m => target[m.key] > 0);
  const value = rows.reduce((a, r) => a + r.deal_value, 0);
  // Peringkat baru berarti kalau ada lebih dari satu sales dan orang ini sudah punya angka.
  const one = rows.length === 1 && (who || !admin) ? rows[0] : null;
  const mine = one && one.active && one.of > 1 && one.leads + one.contacted + one.demos + one.deals > 0 ? one : null;
  const leads = data.leads.filter(l => !who || l.owner_id === who);
  const due = leads.filter(l => isDue(l, today)).sort((a, b) => a.next_follow_up!.localeCompare(b.next_follow_up!));
  const stale = leads.filter(l => isStale(l, today)).sort((a, b) => staleDays(b, today) - staleDays(a, today));
  const dayName = new Date(`${today}T00:00:00Z`).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

  return <>
    <div className="sw-head"><div><h1>Halo, {me.name.split(" ")[0]}</h1><p>{dayName}</p></div>
      <div className="sw-head-actions"><WhoSelect /><button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah lead</button></div></div>

    {data.leads.length === 0 && <section className="sw-card sw-start"><h2>Mulai dari leads pertama</h2>
      <p>Setelah leads masuk, halaman ini menunjukkan siapa yang harus dihubungi hari ini dan sejauh mana target bulan ini tercapai.</p>
      <div className="sw-head-actions"><button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah satu lead</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => open("impor")}><FileSpreadsheet size={18} aria-hidden="true" /> Masukkan dari Excel</button>
        {admin && data.members.length === 1 && <button type="button" className="btn btn-secondary btn-sm" onClick={() => go("tim")}>Buat akun sales</button>}</div></section>}

    <section className="sw-card" aria-labelledby="sw-target"><div className="sw-card-head"><h2 id="sw-target">Target {monthName(data.month)}</h2>
      {(value > 0 || mine) && <p>{value > 0 && <>Nilai deal <b>{rupiah(value)}</b></>}{value > 0 && mine && ", "}{mine && <>peringkat <b>{mine.rank}</b> dari {mine.of} sales</>}</p>}</div>
      <div className="sw-progresses">{METRICS.map(m => <Progress key={m.key} label={m.label} done={done[m.key]} target={target[m.key]} />)}</div>
      {!hasTarget && <p className="sw-hint">{admin ? <>Target belum diisi. <button type="button" className="textlink" onClick={() => go("tim")}>Atur di menu Tim</button></> : "Target bulan ini belum diisi admin."}</p>}
    </section>

    <div className="sw-two">
      <section className="sw-card" aria-labelledby="sw-due"><div className="sw-card-head"><h2 id="sw-due">Follow-up hari ini</h2>{due.length > 0 && <p>{due.length} leads</p>}</div>
        {due.length ? <LeadRows leads={due} today={today} side={l => <FollowUp lead={l} today={today} />} />
          : <p className="sw-empty"><CalendarCheck size={20} aria-hidden="true" /> Tidak ada follow-up yang jatuh tempo. Jadwal berikutnya diisi saat mencatat kegiatan.</p>}</section>
      <section className="sw-card" aria-labelledby="sw-stale"><div className="sw-card-head"><h2 id="sw-stale">Lama tidak disentuh</h2>{stale.length > 0 && <p>{stale.length} leads</p>}</div>
        {stale.length ? <LeadRows leads={stale} today={today} side={l => `${staleDays(l, today)} hari`} />
          : <p className="sw-empty"><CalendarCheck size={20} aria-hidden="true" /> Aman. Leads tanpa jadwal yang didiamkan 7 hari akan muncul di sini.</p>}</section>
    </div>

    {!who && data.recent.length > 0 && <section className="sw-card" aria-labelledby="sw-recent"><div className="sw-card-head"><h2 id="sw-recent">Kegiatan terbaru</h2></div>
      <ul className="sw-rows">{data.recent.map(a => <li key={a.id}><button type="button" className="sw-row" onClick={() => open(a.lead_id)}>
        <span className="sw-row-main"><b>{a.lead}</b><small>{recentText(a)}{a.note && `: ${a.note}`}</small></span>
        <span className="sw-row-side">{admin && `${a.member}, `}{relativeDay(dayOf(a.happened_at), today)}</span></button></li>)}</ul></section>}
  </>;
}
