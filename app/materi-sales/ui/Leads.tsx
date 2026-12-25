"use client";
import { FileDown, FileSpreadsheet, Plus, Search } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { SOURCE, SOURCES, STATUS, STATUSES, dayOf, digits, isDue, leadName, relativeDay, showPhone, type Source, type Status } from "../types";
import { exportLeads } from "./excel";
import { FollowUp, StatusPill, WaButton, WhoSelect, useDesk } from "./parts";

const PAGE = 50;

export default function Leads() {
  const { data, admin, who, open } = useDesk();
  const { today } = data;
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status | "">("");
  const [source, setSource] = useState<Source | "">("");
  const [due, setDue] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [exporting, setExporting] = useState(false);
  const query = useDeferredValue(text.trim().toLowerCase());
  const owner = (id: string) => data.members.find(m => m.id === id)?.name || "";

  const base = useMemo(() => {
    const number = digits(query).replace(/^0/, "62");
    return data.leads.filter(l => (!who || l.owner_id === who) && (!source || l.source === source) && (!due || isDue(l, today))
      && (!query || `${l.name} ${l.company} ${l.title} ${l.email} ${l.notes}`.toLowerCase().includes(query) || (number.length > 3 && l.phone.includes(number))));
  }, [data.leads, who, source, due, query, today]);
  const list = status ? base.filter(l => l.status === status) : base;
  const filtered = !!(query || status || source || due || who);
  const reset = () => { setText(""); setStatus(""); setSource(""); setDue(false); };

  return <>
    <div className="sw-head"><h1>Leads</h1><div className="sw-head-actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => open("impor")}><FileSpreadsheet size={18} aria-hidden="true" /> Impor</button>
      <button type="button" className="btn btn-secondary btn-sm" disabled={!list.length || exporting} onClick={async () => { setExporting(true); try { await exportLeads(list, owner); } finally { setExporting(false); } }}><FileDown size={18} aria-hidden="true" /> {exporting ? "Menyiapkan..." : "Ekspor"}</button>
      <button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah lead</button></div></div>

    <div className="sw-tools">
      <label className="sw-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Cari leads</span><input type="search" value={text} onChange={e => { setText(e.target.value); setShown(PAGE); }} placeholder="Cari nama, perusahaan, atau nomor" /></label>
      <WhoSelect />
      <label className="sw-who"><span className="sr-only">Sumber</span><select value={source} onChange={e => setSource(e.target.value as Source | "")}><option value="">Semua sumber</option>{SOURCES.map(s => <option key={s} value={s}>{SOURCE[s]}</option>)}</select></label>
      <button type="button" className="sw-chip" aria-pressed={due} onClick={() => setDue(!due)}>Perlu follow-up</button>
    </div>
    <div className="sw-chips" role="group" aria-label="Status">
      <button type="button" className="sw-chip" aria-pressed={!status} onClick={() => setStatus("")}>Semua <small>{base.length}</small></button>
      {STATUSES.map(s => <button key={s} type="button" className="sw-chip" aria-pressed={status === s} onClick={() => { setStatus(status === s ? "" : s); setShown(PAGE); }}>{STATUS[s]} <small>{base.filter(l => l.status === s).length}</small></button>)}
    </div>

    {list.length ? <div className="sw-card sw-flush">
      <table className="sw-table"><thead><tr><th>Lead</th><th>Kontak</th><th>Status</th><th>Follow-up</th><th>Terakhir disentuh</th><th>Sumber</th>{admin && <th>Sales</th>}</tr></thead>
        <tbody>{list.slice(0, shown).map(l => <tr key={l.id} onClick={() => open(l.id)}>
          <td className="sw-t-name"><button type="button" onClick={e => { e.stopPropagation(); open(l.id); }}>{leadName(l)}</button><small>{[l.title, l.name && l.company].filter(Boolean).join(", ")}</small></td>
          <td className="sw-t-contact"><span><WaButton lead={l} /><span>{l.phone ? showPhone(l.phone) : l.email || <span className="sw-mute">Belum ada</span>}</span></span></td>
          <td className="sw-t-status"><StatusPill status={l.status} /></td>
          <td data-label="Follow-up"><FollowUp lead={l} today={today} /></td>
          <td data-label="Terakhir">{l.last_touch_at ? relativeDay(dayOf(l.last_touch_at), today) : <span className="sw-mute">Belum pernah</span>}</td>
          <td data-label="Sumber">{SOURCE[l.source]}</td>
          {admin && <td data-label="Sales">{owner(l.owner_id)}</td>}
        </tr>)}</tbody></table>
      {list.length > shown && <button type="button" className="sw-more" onClick={() => setShown(shown + PAGE)}>Tampilkan {Math.min(PAGE, list.length - shown)} lagi dari {list.length}</button>}
    </div> : <div className="sw-card sw-none">{filtered
      ? <><h2>Tidak ada leads yang cocok</h2><p>Ubah kata pencarian atau hapus filternya.</p><button type="button" className="btn btn-secondary btn-sm" onClick={reset}>Hapus filter</button></>
      : <><h2>Database leads masih kosong</h2><p>Tambah satu per satu, atau masukkan daftar yang sudah ada dari Excel.</p><button type="button" className="btn btn-primary btn-sm" onClick={() => open("impor")}>Masukkan dari Excel</button></>}</div>}
  </>;
}
