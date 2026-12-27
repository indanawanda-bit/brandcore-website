"use client";
import { Trash2 } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ACTIVITY, SOURCE, SOURCES, sourceLinks, STATUS, STATUSES, addDays, dayOf, digits, isOpen, leadName, missingData, relativeDay, rupiah, shortDate, showPhone, type Activity, type ActivityType, type Lead, type LeadDetail, type Status } from "../types";
import type { Channel } from "../pesan";
import Composer from "./Composer";
import { recentText } from "./Home";
import { ContactButtons, Drawer, Err, FollowUp, StatusPill, useDesk } from "./parts";

const values = (e: FormEvent<HTMLFormElement>) => Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;

export default function LeadDrawer({ id, write }: { id: string; write: Channel | null }) {
  const { data, close, open, run } = useDesk();
  const lead = data.leads.find(l => l.id === id);
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (id === "baru") return;
    run<LeadDetail>("lead_get", { id }).then(r => r.data ? setActivities(r.data.activities) : setError(r.error || ""));
  }, [id, run]);

  if (id === "baru") return <Drawer title="Tambah lead" onClose={close}><LeadForm onSaved={d => open(d.lead.id)} /></Drawer>;
  if (!lead) return <Drawer title="Lead" onClose={close}>{error ? <Err>{error}</Err> : <p className="sw-mute">Membuka...</p>}</Drawer>;

  return <Drawer title={leadName(lead)} sub={[write && lead.title, lead.name && lead.company].filter(Boolean).join(", ")} onClose={close}>
    {write ? <Composer key={write} lead={lead} channel={write} activities={activities} loadError={error} onLogged={setActivities} />
      : editing ? <LeadForm lead={lead} onCancel={() => setEditing(false)} onSaved={d => { setActivities(d.activities); setEditing(false); }} />
      : <Detail lead={lead} activities={activities} setActivities={setActivities} edit={() => setEditing(true)} loadError={error} />}
  </Drawer>;
}

function Detail({ lead, activities, setActivities, edit, loadError }: { lead: Lead; activities: Activity[] | null; setActivities: (a: Activity[]) => void; edit: () => void; loadError: string }) {
  const { data, admin, run, close } = useDesk();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [removing, setRemoving] = useState(false);
  const { today, me } = data;
  const missing = missingData(lead);
  const act = async (action: string, input: Record<string, unknown>) => {
    setBusy(true); setError("");
    const r = await run<LeadDetail>(action, input);
    setBusy(false);
    if (r.data) setActivities(r.data.activities); else setError(r.error || "");
  };
  return <>
    {missing.length > 0 && <div className="sw-lack"><span>Data belum lengkap: {missing.join(", ")}.</span><button type="button" className="btn btn-secondary btn-sm" onClick={edit}>Lengkapi</button></div>}
    <dl className="sw-facts sw-who-is"><div><dt>Nama PIC</dt><dd>{lead.name || "-"}</dd></div><div><dt>Jabatan</dt><dd>{lead.title || "-"}</dd></div><div><dt>Perusahaan</dt><dd>{lead.company || "-"}</dd></div></dl>
    <ContactButtons lead={lead} />
    <dl className="sw-facts">
      <div><dt><label htmlFor="sw-status">Status</label></dt><dd><select id="sw-status" value={lead.status} disabled={busy} onChange={e => act("lead_status", { id: lead.id, status: e.target.value as Status })}>{STATUSES.map(s => <option key={s} value={s}>{STATUS[s]}</option>)}</select></dd></div>
      <div><dt>Follow-up</dt><dd>{isOpen(lead) ? <FollowUp lead={lead} today={today} /> : <StatusPill status={lead.status} />}</dd></div>
      <div><dt>Sumber</dt><dd>{SOURCE[lead.source] || SOURCE.lainnya}{sourceLinks(lead.notes).map(s => <a key={s.href} className="sw-src" href={s.href} target="_blank" rel="noopener noreferrer">{s.site}</a>)}</dd></div>
      <div><dt>Perkiraan nilai</dt><dd>{lead.value ? rupiah(lead.value) : <span className="sw-mute">Belum diisi</span>}</dd></div>
      {admin && <div><dt>Sales</dt><dd>{data.members.find(m => m.id === lead.owner_id)?.name}</dd></div>}
      <div><dt>Masuk</dt><dd>{shortDate(dayOf(lead.created_at), today)}</dd></div>
    </dl>
    {lead.notes && <p className="sw-notes">{lead.notes}</p>}
    <div className="sw-edit"><button type="button" className="textlink" onClick={edit}>Ubah data lead</button>
      {admin && (removing ? <span className="sw-confirm">Hapus beserta riwayatnya? <button type="button" className="textlink" disabled={busy} onClick={async () => { setBusy(true); const r = await run("lead_delete", { id: lead.id }); setBusy(false); if (r.error) setError(r.error); else close(); }}>Ya, hapus</button><button type="button" className="textlink sw-plain" onClick={() => setRemoving(false)}>Batal</button></span>
        : <button type="button" className="textlink sw-plain" onClick={() => setRemoving(true)}><Trash2 size={16} aria-hidden="true" /> Hapus lead</button>)}</div>
    <Err>{error}</Err>

    <ActivityForm lead={lead} onSaved={d => setActivities(d.activities)} />

    <section className="sw-history" aria-labelledby="sw-history"><h3 id="sw-history">Riwayat</h3>
      {loadError ? <Err>{loadError}</Err> : !activities ? <div className="sw-skel" aria-label="Memuat riwayat"><i /><i /><i /></div>
        : activities.length === 0 ? <p className="sw-mute">Belum ada kegiatan. Catat chat atau telepon pertama di atas.</p>
          : <ol>{activities.map(a => <li key={a.id}><p><b>{recentText(a)}</b><span>{relativeDay(dayOf(a.happened_at), today)}, {a.member}</span></p>
            {a.note && <p>{a.note}</p>}
            {a.type !== "status" && (admin || a.member_id === me.id) && <button type="button" className="sw-undo" disabled={busy} onClick={() => act("activity_delete", { id: a.id })} aria-label={`Hapus catatan ${ACTIVITY[a.type]}`}><Trash2 size={15} aria-hidden="true" /></button>}</li>)}</ol>}
    </section>
  </>;
}

const TYPES = (Object.keys(ACTIVITY) as ActivityType[]).filter(t => t !== "status");

function ActivityForm({ lead, onSaved }: { lead: Lead; onSaved: (d: LeadDetail) => void }) {
  const { data: { today }, run } = useDesk();
  const keep = lead.next_follow_up && lead.next_follow_up > today ? lead.next_follow_up : "";
  const [type, setType] = useState<ActivityType>("chat");
  const [next, setNext] = useState(keep);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = values(e);
    setBusy(true); setError(""); setSaved("");
    const r = await run<LeadDetail>("activity_add", { lead_id: lead.id, type, note: v.note, date: v.date || null, next_follow_up: next || null });
    setBusy(false);
    if (!r.data) return setError(r.error || "");
    form.current?.reset(); form.current?.removeAttribute("data-dirty");
    const now = r.data.lead;
    setSaved(`Tersimpan.${now.status !== lead.status ? ` Status jadi ${STATUS[now.status]}.` : ""}${now.next_follow_up ? ` Follow-up berikutnya ${shortDate(now.next_follow_up, today)}.` : ""}`);
    setNext(now.next_follow_up || "");
    onSaved(r.data);
  };
  const quick = [["Besok", 1], ["3 hari lagi", 3], ["1 minggu lagi", 7]] as const;
  return <form ref={form} className="sw-form sw-log" onSubmit={submit}>
    <h3>Catat kegiatan</h3>
    <div className="sw-chips" role="group" aria-label="Jenis kegiatan">{TYPES.map(t => <button key={t} type="button" className="sw-chip" aria-pressed={type === t} onClick={() => setType(t)}>{ACTIVITY[t]}</button>)}</div>
    <label htmlFor="sw-note">Hasilnya</label>
    <textarea id="sw-note" name="note" rows={2} maxLength={2000} placeholder="Contoh: minta penawaran 5 media nasional" />
    <div className="sw-pair">
      <div><label htmlFor="sw-date">Tanggal kegiatan</label><input id="sw-date" name="date" type="date" defaultValue={today} max={today} /></div>
      {isOpen(lead) && <div><label htmlFor="sw-next">Follow-up berikutnya</label><input id="sw-next" type="date" min={today} value={next} onChange={e => setNext(e.target.value)} /></div>}
    </div>
    {isOpen(lead) && <div className="sw-chips" role="group" aria-label="Pilih cepat follow-up">{quick.map(([l, n]) => <button key={n} type="button" className="sw-chip" aria-pressed={next === addDays(today, n)} onClick={() => setNext(next === addDays(today, n) ? "" : addDays(today, n))}>{l}</button>)}</div>}
    <Err>{error}</Err>
    <div className="sw-submit"><button className="btn btn-primary btn-sm" disabled={busy}>{busy ? "Menyimpan..." : "Simpan kegiatan"}</button><span role="status" className="sw-saved">{saved}</span></div>
  </form>;
}

function LeadForm({ lead, onSaved, onCancel }: { lead?: Lead; onSaved: (d: LeadDetail) => void; onCancel?: () => void }) {
  const { data, admin, who, run } = useDesk();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [value, setValue] = useState(lead?.value ? lead.value.toLocaleString("id-ID") : "");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget, v = values(e);
    setBusy(true); setError("");
    const r = await run<LeadDetail>("lead_save", { ...v, id: lead?.id ?? null, value: digits(value) ? Number(digits(value)) : null, next_follow_up: v.next_follow_up || null });
    setBusy(false);
    if (!r.data) return setError(r.error || "");
    el.removeAttribute("data-dirty");
    onSaved(r.data);
  };
  const owners = data.members.filter(m => m.active || m.id === lead?.owner_id);
  return <form className="sw-form" onSubmit={submit}>
    <label htmlFor="lf-name">Nama PIC</label><input id="lf-name" name="name" required defaultValue={lead?.name} maxLength={120} autoFocus={!lead} autoComplete="off" />
    <div className="sw-pair"><div><label htmlFor="lf-title">Jabatan</label><input id="lf-title" name="title" required defaultValue={lead?.title} maxLength={120} autoComplete="off" /></div>
      <div><label htmlFor="lf-company">Nama perusahaan</label><input id="lf-company" name="company" required defaultValue={lead?.company} maxLength={160} autoComplete="off" /></div></div>
    <div className="sw-pair"><div><label htmlFor="lf-phone">Nomor HP atau telepon</label><input id="lf-phone" name="phone" type="tel" defaultValue={lead ? showPhone(lead.phone) : ""} placeholder="0812 3456 7890" autoComplete="off" /></div>
      <div><label htmlFor="lf-email">Email</label><input id="lf-email" name="email" type="email" defaultValue={lead?.email} maxLength={160} autoComplete="off" /></div></div>
    <div className="sw-pair"><div><label htmlFor="lf-source">Sumber</label><select id="lf-source" name="source" defaultValue={lead?.source || "linkedin"}>{SOURCES.map(s => <option key={s} value={s}>{SOURCE[s]}</option>)}</select></div>
      <div><label htmlFor="lf-status">Status</label><select id="lf-status" name="status" defaultValue={lead?.status || "baru"}>{STATUSES.map(s => <option key={s} value={s}>{STATUS[s]}</option>)}</select></div></div>
    <div className="sw-pair"><div><label htmlFor="lf-next">Follow-up berikutnya</label><input id="lf-next" name="next_follow_up" type="date" defaultValue={lead?.next_follow_up || ""} /></div>
      <div><label htmlFor="lf-value">Perkiraan nilai (Rp)</label><input id="lf-value" inputMode="numeric" value={value} onChange={e => { const d = digits(e.target.value).slice(0, 12); setValue(d ? Number(d).toLocaleString("id-ID") : ""); }} placeholder="Boleh dikosongkan" /></div></div>
    {admin && <><label htmlFor="lf-owner">Ditangani oleh</label><select id="lf-owner" name="owner_id" defaultValue={lead?.owner_id || owners.find(m => m.id === who)?.id || data.me.id}>{owners.map(m => <option key={m.id} value={m.id}>{m.name}{m.id === data.me.id ? " (saya)" : ""}</option>)}</select></>}
    <label htmlFor="lf-notes">Catatan</label><textarea id="lf-notes" name="notes" rows={3} maxLength={4000} defaultValue={lead?.notes} />
    <Err>{error}</Err>
    <div className="sw-submit"><button className="btn btn-primary" disabled={busy}>{busy ? "Menyimpan..." : lead ? "Simpan perubahan" : "Simpan lead"}</button>
      {onCancel && <button type="button" className="btn btn-secondary" onClick={onCancel}>Batal</button>}</div>
  </form>;
}
