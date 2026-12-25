"use client";
import { FileSpreadsheet } from "lucide-react";
import { useState } from "react";
import { STATUS, leadName, missingData } from "../types";
import { downloadTemplate, readFile, type ImportRow } from "./excel";
import { Drawer, Err, useDesk } from "./parts";

const CHUNK = 250, MAX = 5000;
type Parsed = { file: string; rows: ImportRow[]; used: string[]; ignored: string[] };
type Total = { added: number; duplicates: number; invalid: number };

export default function ImportDrawer() {
  const { data, admin, who, close, run } = useDesk();
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [error, setError] = useState("");
  const [sent, setSent] = useState<number | null>(null);
  const [total, setTotal] = useState<Total | null>(null);
  const [owner, setOwner] = useState(who || data.me.id);

  const incomplete = parsed?.rows.filter(r => missingData(r).length).length || 0;

  const pick = async (file?: File) => {
    if (!file) return;
    setError(""); setParsed(null); setTotal(null);
    if (/\.xls$/i.test(file.name)) return setError("Ini format Excel lama (.xls). Buka di Excel, pilih Save As, lalu simpan sebagai .xlsx.");
    try {
      const r = await readFile(file);
      if (!r) return setError("Kolom Nama atau Perusahaan tidak ditemukan. Baris pertama harus berisi judul kolom, seperti di file contoh.");
      if (!r.rows.length) return setError("File ini belum berisi baris leads.");
      if (r.rows.length > MAX) return setError(`File berisi ${r.rows.length.toLocaleString("id-ID")} baris. Bagi menjadi maksimal ${MAX.toLocaleString("id-ID")} baris per file.`);
      setParsed({ file: file.name, ...r });
    } catch {
      setError("File ini tidak bisa dibaca. Simpan ulang sebagai .xlsx atau .csv, lalu pilih lagi.");
    }
  };
  const send = async () => {
    if (!parsed) return;
    const t: Total = { added: 0, duplicates: 0, invalid: 0 };
    setError("");
    for (let i = 0; i < parsed.rows.length; i += CHUNK) {
      setSent(i);
      const r = await run<Total>("leads_import", { owner_id: owner, rows: parsed.rows.slice(i, i + CHUNK) });
      if (!r.data) { setSent(null); return setError(`${r.error} ${t.added ? `${t.added} leads sudah masuk. Impor ulang file yang sama aman, yang sudah masuk akan dilewati.` : ""}`); }
      t.added += r.data.added; t.duplicates += r.data.duplicates; t.invalid += r.data.invalid;
    }
    setSent(null); setTotal(t);
  };

  return <Drawer title="Masukkan leads dari Excel" onClose={close}>
    {total ? <div className="sw-result"><h3>{total.added.toLocaleString("id-ID")} leads masuk</h3>
      {total.duplicates > 0 && <p>{total.duplicates.toLocaleString("id-ID")} dilewati karena kontaknya sudah ada di database.</p>}
      {total.invalid > 0 && <p>{total.invalid.toLocaleString("id-ID")} dilewati karena nama dan perusahaannya kosong.</p>}
      <div className="sw-submit"><button type="button" className="btn btn-primary" onClick={close}>Lihat leads</button></div></div>
      : <>
        <p>Pakai file .xlsx atau .csv. Kolom dikenali dari judulnya, jadi urutannya bebas. <button type="button" className="textlink" onClick={() => downloadTemplate()}>Unduh file contoh</button></p>
        <label className="sw-drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); pick(e.dataTransfer.files[0]); }}>
          <FileSpreadsheet size={26} strokeWidth={1.6} aria-hidden="true" /><b>{parsed ? parsed.file : "Pilih file"}</b><span>{parsed ? "Ketuk untuk mengganti file" : "atau seret ke sini"}</span>
          <input type="file" accept=".xlsx,.xls,.csv,.txt" disabled={sent !== null} onChange={e => { pick(e.target.files?.[0]); e.target.value = ""; }} /></label>
        <Err>{error}</Err>
        {parsed && <>
          <h3>{parsed.rows.length.toLocaleString("id-ID")} baris siap masuk</h3>
          <ul className="sw-preview">{parsed.rows.slice(0, 4).map((r, i) => <li key={i}><b>{leadName(r) || "Tanpa nama"}</b><span>{[r.name && r.company, r.phone || r.email, STATUS[r.status]].filter(Boolean).join(", ")}</span></li>)}</ul>
          {incomplete > 0 && <p className="sw-hint">{incomplete.toLocaleString("id-ID")} baris belum punya PIC, jabatan, atau perusahaan. Tetap bisa masuk, lalu dilengkapi lewat saringan Data belum lengkap.</p>}
          {parsed.ignored.length > 0 && <p className="sw-hint">Kolom yang tidak dipakai: {parsed.ignored.join(", ")}.</p>}
          <p className="sw-hint">Tanpa kolom Tanggal masuk, leads dihitung masuk hari ini dan ikut target bulan ini.</p>
          {admin && <div className="sw-form"><label htmlFor="im-owner">Ditangani oleh</label><select id="im-owner" value={owner} onChange={e => setOwner(e.target.value)}>{data.members.filter(m => m.active).map(m => <option key={m.id} value={m.id}>{m.name}{m.id === data.me.id ? " (saya)" : ""}</option>)}</select></div>}
          <div className="sw-submit"><button type="button" className="btn btn-primary" disabled={sent !== null} onClick={send}>{sent !== null ? `Memasukkan... ${Math.round(sent / parsed.rows.length * 100)}%` : `Masukkan ${parsed.rows.length.toLocaleString("id-ID")} leads`}</button></div>
        </>}
      </>}
  </Drawer>;
}
