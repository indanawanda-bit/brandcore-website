"use client";
import { ArrowLeft, Copy as CopyIcon, Mail } from "lucide-react";
import { useState } from "react";
import { WhatsApp } from "../../components/Icons";
import { GREETINGS, SEGMENTS, TEMPLATES, compose, gmailLink, greetingOf, isShared, mailLink, segmentOf, senderName, suggest, textOf, waLink, type Channel, type Greeting, type SegmentId } from "../pesan";
import { STATUS, addDays, contactsOf, isOpen, shortDate, type Activity, type Lead, type LeadDetail } from "../types";
import { NameForm } from "./PasswordDrawer";
import { Segmented } from "./charts";
import { Err, useDesk } from "./parts";

type Props = { lead: Lead; channel: Channel; activities: Activity[] | null; loadError: string; onLogged: (a: Activity[]) => void; /** Di Kirim beruntun: setelah dicatat, lanjut ke lead berikutnya. */ inQueue?: boolean };

const reveal = (el: HTMLElement | null) => el?.scrollIntoView({ block: "end" });

/** Menunggu riwayat dulu: template awal bergantung pada berapa kali lead sudah dihubungi. */
export default function Composer(p: Props) {
  if (p.loadError) return <Err>{p.loadError}</Err>;
  if (!p.activities) return <div className="sw-skel" aria-label="Menyiapkan pesan"><i /><i /><i /></div>;
  return <Editor {...p} activities={p.activities} />;
}

function Editor({ lead, channel, activities, onLogged, inQueue }: Props & { activities: Activity[] }) {
  const { data, open, run } = useDesk();
  const { me, today, templates } = data;
  const [first] = useState(() => {
    const segment = segmentOf(lead);
    return { segment, greeting: greetingOf(lead), template: suggest(lead, segment, channel, activities.filter(a => a.type === "chat" || a.type === "email").length).id };
  });
  const write = (o: Partial<{ segment: SegmentId; greeting: Greeting; template: string; sender: string }>) =>
    compose(TEMPLATES.find(t => t.id === (o.template ?? pick.template))!, lead, { greeting: o.greeting ?? pick.greeting, segment: o.segment ?? pick.segment, sender: o.sender ?? me.name, overrides: templates }, channel);
  const [pick, setPick] = useState(first);
  const [msg, setMsg] = useState(() => compose(TEMPLATES.find(t => t.id === first.template)!, lead, { ...first, sender: me.name, overrides: templates }, channel));
  const [edited, setEdited] = useState(false);
  const [before, setBefore] = useState<typeof msg | null>(null);
  const [sent, setSent] = useState(false);
  const [remind, setRemind] = useState(true);
  const [state, setState] = useState<{ busy?: boolean; error?: string; copied?: boolean }>({});

  const change = (o: Partial<typeof pick>) => { setBefore(edited ? msg : null); setPick({ ...pick, ...o }); setMsg(write(o)); setEdited(false); };
  const edit = (o: Partial<typeof msg>) => { setMsg({ ...msg, ...o }); setEdited(true); setBefore(null); };
  const contacts = contactsOf(lead), target = contacts.find(c => c.kind === channel);
  const template = TEMPLATES.find(t => t.id === pick.template)!;
  const hole = `${channel === "email" ? msg.subject : ""} ${msg.body}`.match(/\[[^\]\n]{2,40}\]/)?.[0];
  const future = isOpen(lead) && !(lead.next_follow_up && lead.next_follow_up > today), next = addDays(today, 3);
  if (!target) return <><p>Lead ini belum punya {channel === "wa" ? "nomor HP" : "email"}.</p><div className="sw-submit"><button type="button" className="btn btn-secondary btn-sm" onClick={() => open(lead.id)}>Kembali ke detail</button></div></>;

  const log = async () => {
    setState({ busy: true });
    const r = await run<LeadDetail>("activity_add", { lead_id: lead.id, type: channel === "wa" ? "chat" : "email", note: `Kirim pesan: ${template.name}`, ...(future && remind && { next_follow_up: next }) });
    if (!r.data) return setState({ error: r.error });
    onLogged(r.data.activities); if (!inQueue) open(lead.id);
  };
  const same = TEMPLATES.filter(t => t.status === lead.status), others = TEMPLATES.filter(t => t.status !== lead.status);
  return <div className="sw-write">
    {!inQueue && <div className="sw-write-msg"><button type="button" className="textlink" onClick={() => open(lead.id)}><ArrowLeft size={17} aria-hidden="true" /> Detail lead</button>
      {contacts.filter(c => c.kind !== "telepon").length > 1 && <Segmented label="Kirim lewat" value={channel} onChange={c => open(lead.id, c)} options={[{ id: "wa", label: "WhatsApp" }, { id: "email", label: "Email" }]} />}</div>}
    {!senderName(me.name) && <div className="sw-tip-box"><p>Nama akun ini masih &quot;{me.name}&quot;, jadi pesannya memakai &quot;tim BrandCore&quot;. Isi nama Anda supaya lebih personal.</p>
      <NameForm onSaved={() => { const el = document.querySelector<HTMLInputElement>("#pw-name"); if (el && !edited) setMsg(write({ sender: el.value })); }} /></div>}
    <div className="sw-form">
      <label htmlFor="cp-template">Template</label>
      <select id="cp-template" value={pick.template} onChange={e => change({ template: e.target.value })}>
        <optgroup label={`Untuk status ${STATUS[lead.status]}`}>{same.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</optgroup>
        <optgroup label="Lainnya">{others.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</optgroup></select>
      <div className="sw-pair"><div><label htmlFor="cp-greet">Sapaan</label><select id="cp-greet" value={pick.greeting} onChange={e => change({ greeting: e.target.value as Greeting })}>{GREETINGS.map(g => <option key={g}>{g}</option>)}</select></div>
        {textOf(template, templates).body.includes("[manfaat]") && <div><label htmlFor="cp-seg">Jenis klien</label><select id="cp-seg" value={pick.segment} onChange={e => change({ segment: e.target.value as SegmentId })}>{SEGMENTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>}</div>
      {channel === "email" && <><label htmlFor="cp-subject">Subjek</label><input id="cp-subject" value={msg.subject} maxLength={200} onChange={e => edit({ subject: e.target.value })} /></>}
      <label htmlFor="cp-body">Pesan, boleh diubah dulu</label>
      <textarea id="cp-body" rows={channel === "wa" ? 12 : 14} value={msg.body} maxLength={3000} onChange={e => edit({ body: e.target.value })} />
      {before && <p className="sw-hint">Pesannya disusun ulang. <button type="button" className="textlink" onClick={() => { setMsg(before); setEdited(true); setBefore(null); }}>Kembalikan tulisan saya</button></p>}
    </div>
    {isShared(lead, channel) && <p className="sw-tip-box">{channel === "wa" ? "Nomor" : "Email"} ini tampaknya milik kantor, bukan milik {lead.name || "PIC"} langsung.{pick.template !== "sambungkan" && " Pertimbangkan template \"Minta disambungkan ke PIC\"."}</p>}
    {hole && <p className="sw-tip-box">Bagian {hole} belum diisi.</p>}
    <div className="sw-submit">
      {channel === "wa" ? <a className="sw-wa-full" href={waLink(lead.phone, msg.body)} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)}><WhatsApp size={18} /> Buka WhatsApp</a>
        : <><a className="btn btn-primary btn-sm" href={gmailLink(lead.email, msg.subject, msg.body)} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)}><Mail size={17} aria-hidden="true" /> Buka di Gmail</a>
          <a className="btn btn-secondary btn-sm" href={mailLink(lead.email, msg.subject, msg.body)} onClick={() => setSent(true)}>Aplikasi email lain</a></>}
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigator.clipboard.writeText(msg.body).then(() => { setState({ copied: true }); setSent(true); }, () => {})}><CopyIcon size={16} aria-hidden="true" /> {state.copied ? "Tersalin" : "Salin pesan"}</button></div>
    {sent ? <section className="sw-sent" aria-live="polite" ref={reveal}><h3>Pesannya sudah terkirim?</h3>
      {future && <label className="sw-check"><input type="checkbox" checked={remind} onChange={e => setRemind(e.target.checked)} /> Ingatkan follow-up {shortDate(next, today)}</label>}
      <Err>{state.error}</Err>
      <div className="sw-submit"><button type="button" className="btn btn-primary btn-sm" disabled={state.busy} onClick={log}>{state.busy ? "Mencatat..." : inQueue ? "Sudah, lanjut" : "Catat sebagai kegiatan"}</button><button type="button" className="btn btn-secondary btn-sm" onClick={() => setSent(false)}>Belum dikirim</button></div></section>
      : <p className="sw-hint">{channel === "wa" ? `WhatsApp terbuka ke ${target.text} dengan pesan ini.` : `Email ke ${target.text} terbuka dengan isi ini.`} Anda tetap menekan tombol kirim sendiri.</p>}
  </div>;
}
