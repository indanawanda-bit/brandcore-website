"use client";
import { CalendarCheck } from "lucide-react";
import { useEffect, useState } from "react";
import type { Channel } from "../pesan";
import { GROUP, GROUPS, contactsOf, leadName, leadsIn, type Activity, type Group, type Lead, type LeadDetail } from "../types";
import Composer from "./Composer";
import { Segmented } from "./charts";
import { Drawer, Err, useDesk } from "./parts";

/** Sekali jalan dibatasi supaya nomor WhatsApp sales tidak dianggap spam. */
const MAX = 20;

/** Kirim beruntun: satu lead selesai, pesan untuk lead berikutnya langsung siap. Tombol kirim tetap ditekan orangnya di WhatsApp atau Gmail. */
export default function SendQueue({ first }: { first: Group }) {
  const { data, who, close } = useDesk();
  const [group, setGroup] = useState(first);
  const [channel, setChannel] = useState<Channel>("wa");
  // Daftar dikunci saat mulai; lead yang sudah dicatat keluar dari kelompoknya dan tidak boleh menggeser urutan.
  const [ids, setIds] = useState<string[] | null>(null);
  const [at, setAt] = useState(0);
  const [sent, setSent] = useState(0);

  const owner = who || data.me.id, mine = data.leads.filter(l => l.owner_id === owner);
  const reachable = (g: Group, c: Channel) => leadsIn(mine, g, data.today).filter(l => contactsOf(l).some(x => x.kind === c));
  const ready = reachable(group, channel), n = Math.min(MAX, ready.length);
  const next = () => setAt(i => i + 1);

  if (!ids) return <Drawer title="Kirim beruntun" sub={owner === data.me.id ? "Leads milik Anda" : `Leads milik ${data.members.find(m => m.id === owner)?.name}`} onClose={close}>
    <p>Pesan tiap lead sudah terisi. Anda tinggal mengirim, mencatat, lalu lanjut ke lead berikutnya.</p>
    <fieldset className="sw-pick"><legend>Siapa yang dihubungi</legend>
      {GROUPS.map(g => { const count = reachable(g, channel).length; return <label key={g}>
        <input type="radio" name="kelompok" checked={group === g} onChange={() => setGroup(g)} /><span><b>{GROUP[g].label}</b><small>{GROUP[g].hint}</small></span><em>{count}</em></label>; })}</fieldset>
    <div className="sw-pick-channel"><span>Kirim lewat</span><Segmented label="Kirim lewat" value={channel} onChange={setChannel} options={[{ id: "wa", label: "WhatsApp" }, { id: "email", label: "Email" }]} /></div>
    {ready.length > MAX && <p className="sw-tip-box">Sekali jalan paling banyak {MAX} leads. Kirim sedikit demi sedikit supaya {channel === "wa" ? "nomor WhatsApp" : "email"} Anda tidak dianggap spam.</p>}
    <div className="sw-submit"><button type="button" className="btn btn-primary" disabled={!n} onClick={() => { setIds(ready.slice(0, MAX).map(l => l.id)); setAt(0); setSent(0); }}>{n ? `Mulai, ${n} leads` : `Tidak ada leads dengan ${channel === "wa" ? "nomor HP" : "email"}`}</button></div>
  </Drawer>;

  const lead = data.leads.find(l => l.id === ids[at]);
  if (at >= ids.length) return <Drawer title="Kirim beruntun" sub="Selesai" onClose={close}>
    <p className="sw-empty"><CalendarCheck size={20} aria-hidden="true" /> {sent} dari {ids.length} leads tercatat sudah dihubungi.</p>
    <div className="sw-submit"><button type="button" className="btn btn-primary btn-sm" onClick={close}>Tutup</button><button type="button" className="btn btn-secondary btn-sm" onClick={() => setIds(null)}>Pilih leads lagi</button></div>
  </Drawer>;

  return <Drawer title={lead ? leadName(lead) : "Kirim beruntun"} sub={lead && [lead.title, lead.name && lead.company].filter(Boolean).join(", ")} onClose={close}>
    <div className="sw-queue"><span className="sw-track" role="progressbar" aria-label="Kemajuan" aria-valuemin={0} aria-valuemax={ids.length} aria-valuenow={at}><i style={{ transform: `scaleX(${at / ids.length})` }} /></span>
      <p aria-live="polite">Lead {at + 1} dari {ids.length}</p><button type="button" className="textlink" onClick={next}>Lewati</button></div>
    {lead ? <Step key={lead.id} lead={lead} channel={channel} onSent={() => { setSent(s => s + 1); next(); }} /> : <p className="sw-mute">Lead ini sudah tidak ada. Tekan Lewati untuk lanjut.</p>}
  </Drawer>;
}

function Step({ lead, channel, onSent }: { lead: Lead; channel: Channel; onSent: () => void }) {
  const { run } = useDesk();
  const [activities, setActivities] = useState<Activity[] | null>(null);
  const [error, setError] = useState("");
  const id = lead.id;
  useEffect(() => {
    let here = true;
    run<LeadDetail>("lead_get", { id }).then(r => { if (here) { if (r.data) setActivities(r.data.activities); else setError(r.error || ""); } });
    return () => { here = false; };
  }, [id, run]);
  return error ? <Err>{error}</Err> : <Composer lead={lead} channel={channel} activities={activities} loadError="" onLogged={onSent} inQueue />;
}
