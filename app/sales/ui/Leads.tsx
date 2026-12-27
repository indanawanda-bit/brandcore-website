"use client";
import { FileDown, FileSpreadsheet, Plus, Search } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { SOURCE, SOURCES, STATUS, STATUSES, digits, isComplete, isDue, sourceLinks, type Source, type Status } from "../types";
import type { Focus } from "./SalesBar";
import { exportLeads } from "./excel";
import { ContactLines, FollowUp, Missing, StatusPill, WhoSelect, useDesk } from "./parts";

const PAGE = 50;

export default function Leads({ focus }: { focus: Focus | null }) {
  const { data, admin, who, open } = useDesk();
  const { today } = data;
  const [text, setText] = useState("");
  const [status, setStatus] = useState<Status | "">("");
  const [source, setSource] = useState<Source | "">("");
  const [only, setOnly] = useState<Focus | "">(focus || "");
  const [shown, setShown] = useState(PAGE);
  const [exporting, setExporting] = useState(false);
  const query = useDeferredValue(text.trim().toLowerCase());
  const owner = (id: string) => data.members.find(m => m.id === id)?.name || "";

  const scope = useMemo(() => {
    const number = digits(query).replace(/^0/, "62");
    return data.leads.filter(l => (!who || l.owner_id === who) && (!source || l.source === source)
      && (!query || `${l.name} ${l.company} ${l.title} ${l.email} ${SOURCE[l.source]} ${l.notes}`.toLowerCase().includes(query) || (number.length > 3 && l.phone.includes(number))));
  }, [data.leads, who, source, query]);
  const due = scope.filter(l => isDue(l, today)), missing = scope.filter(l => !isComplete(l));
  const base = only === "due" ? due : only === "kurang" ? missing : scope;
  const list = status ? base.filter(l => l.status === status) : base;
  const filtered = !!(query || status || source || only || who);
  const reset = () => { setText(""); setStatus(""); setSource(""); setOnly(""); };
  const pick = (f: Focus) => { setOnly(only === f ? "" : f); setShown(PAGE); };

  return <>
    <div className="sw-head"><div><h1>Leads</h1><p>Semua calon klien dan orang yang bisa dihubungi.</p></div><div className="sw-head-actions">
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => open("impor")}><FileSpreadsheet size={18} aria-hidden="true" /> Impor</button>
      <button type="button" className="btn btn-secondary btn-sm" disabled={!list.length || exporting} onClick={async () => { setExporting(true); try { await exportLeads(list, owner); } finally { setExporting(false); } }}><FileDown size={18} aria-hidden="true" /> {exporting ? "Menyiapkan..." : "Ekspor"}</button>
      <button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah lead</button></div></div>

    <div className="sw-tools">
      <label className="sw-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Cari leads</span><input type="search" value={text} onChange={e => { setText(e.target.value); setShown(PAGE); }} placeholder="Cari PIC, jabatan, perusahaan, atau nomor" /></label>
      <WhoSelect />
      <label className="sw-who"><span className="sr-only">Sumber</span><select value={source} onChange={e => setSource(e.target.value as Source | "")}><option value="">Semua sumber</option>{SOURCES.map(s => <option key={s} value={s}>{SOURCE[s]}</option>)}</select></label>
    </div>

    <div className="sw-card sw-flush">
      <div className="sw-filter"><div className="sw-tabline" role="group" aria-label="Status">
        <button type="button" aria-pressed={!status} onClick={() => setStatus("")}>Semua <small>{base.length}</small></button>
        {STATUSES.map(s => <button key={s} type="button" aria-pressed={status === s} onClick={() => { setStatus(status === s ? "" : s); setShown(PAGE); }}>{STATUS[s]} <small>{base.filter(l => l.status === s).length}</small></button>)}</div>
        <div className="sw-only"><button type="button" className="sw-chip" aria-pressed={only === "due"} onClick={() => pick("due")}>Perlu follow-up <small>{due.length}</small></button>
          <button type="button" className="sw-chip" aria-pressed={only === "kurang"} onClick={() => pick("kurang")}>Data belum lengkap <small>{missing.length}</small></button></div></div>
      {list.length ? <>
        <table className="sw-table"><thead><tr><th>Nama PIC</th><th>Jabatan</th><th>Perusahaan</th><th>Kontak</th><th>Sumber</th><th>Status</th><th>Follow-up</th>{admin && <th>Sales</th>}</tr></thead>
          <tbody>{list.slice(0, shown).map(l => <tr key={l.id} onClick={() => open(l.id)}>
            <td className="sw-t-name"><button type="button" onClick={e => { e.stopPropagation(); open(l.id); }}>{l.name || <Missing what="PIC" />}</button></td>
            <td className="sw-t-title">{l.title || <Missing what="Jabatan" />}</td>
            <td className="sw-t-company">{l.company || <Missing what="Perusahaan" />}</td>
            <td className="sw-t-contact"><ContactLines lead={l} /></td>
            <td className="sw-t-source"><span>{SOURCE[l.source] || SOURCE.lainnya}</span>{sourceLinks(l.notes).slice(0, 1).map(s => <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" title={`Buka halaman sumber: ${s.site}`} onClick={e => e.stopPropagation()}>{s.site}</a>)}</td>
            <td className="sw-t-status"><StatusPill status={l.status} /></td>
            <td className="sw-t-next"><FollowUp lead={l} today={today} /></td>
            {admin && <td className="sw-t-owner">{owner(l.owner_id)}</td>}
          </tr>)}</tbody></table>
        {list.length > shown && <button type="button" className="sw-more" onClick={() => setShown(shown + PAGE)}>Tampilkan {Math.min(PAGE, list.length - shown)} lagi dari {list.length}</button>}
      </> : <div className="sw-none">{filtered
        ? <><h2>Tidak ada leads yang cocok</h2><p>Ubah kata pencarian atau hapus filternya.</p><button type="button" className="btn btn-secondary btn-sm" onClick={reset}>Hapus filter</button></>
        : <><h2>Database leads masih kosong</h2><p>Tambah satu per satu, atau masukkan daftar yang sudah ada dari Excel.</p><button type="button" className="btn btn-primary btn-sm" onClick={() => open("impor")}>Masukkan dari Excel</button></>}</div>}
    </div>
  </>;
}
