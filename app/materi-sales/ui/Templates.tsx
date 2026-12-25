"use client";
import { useRef, useState } from "react";
import { PLACEHOLDERS, SEGMENTS, TEMPLATES, compose, fill, type SegmentId } from "../pesan";
import { STATUS, type Overrides } from "../types";
import { Drawer, Err, StatusPill, useDesk } from "./parts";

type Item = { key: string; name: string; subject?: string; body: string; segment?: SegmentId };
const SAMPLE = { name: "Rina Putri", title: "Manajer Humas", company: "PT Contoh Sejahtera" };

/** Pengaturan teks pesan di menu Tim, hanya untuk admin. */
export default function Templates() {
  const { data: { templates } } = useDesk();
  const [item, setItem] = useState<Item | null>(null);
  const row = (i: Item, side: React.ReactNode) => <li key={i.key}><button type="button" className="sw-row" onClick={() => setItem(i)}>
    <span className="sw-row-main"><b>{i.name}</b><small>{(templates[i.key]?.body || i.body).replace(/\s+/g, " ")}</small></span>{side}<span className="sw-row-side">{templates[i.key] ? "Sudah diubah" : "Teks awal"}</span></button></li>;
  return <>
    <div className="sw-two">
      <section className="sw-card" aria-labelledby="tp-t"><div className="sw-card-head"><h2 id="tp-t">Template pesan</h2></div>
        <p className="sw-hint">Dipakai saat sales menekan tombol WhatsApp atau email di lead.</p>
        <ul className="sw-rows">{TEMPLATES.map(t => row({ key: `t:${t.id}`, name: t.name, subject: t.subject, body: t.body }, <StatusPill status={t.status} />))}</ul></section>
      <section className="sw-card" aria-labelledby="tp-s"><div className="sw-card-head"><h2 id="tp-s">Publikasi per jenis klien</h2></div>
        <p className="sw-hint">Mengisi bagian [manfaat], misalnya "merapikan alur publikasi [manfaat]". Jenis klien dibaca dari catatan lead.</p>
        <ul className="sw-rows">{SEGMENTS.map(s => row({ key: `s:${s.id}`, name: s.name, body: s.body, segment: s.id }, null))}</ul></section>
    </div>
    {item && <Panel key={item.key} item={item} onClose={() => setItem(null)} />}
  </>;
}

function Panel({ item, onClose }: { item: Item; onClose: () => void }) {
  const { data: { me, templates }, run } = useDesk();
  const saved = templates[item.key];
  const [body, setBody] = useState(saved?.body || item.body);
  const [subject, setSubject] = useState(saved?.subject || item.subject || "");
  const [state, setState] = useState<{ busy?: boolean; error?: string }>({});
  const area = useRef<HTMLTextAreaElement>(null);
  const template = TEMPLATES.find(t => `t:${t.id}` === item.key);
  const choice = { greeting: "Kak" as const, segment: item.segment || "umum" as const, sender: me.name, overrides: { ...templates, [item.key]: { body, subject } } };
  const preview = template ? compose(template, SAMPLE, choice, "wa").body : fill("[manfaat]", SAMPLE, choice);
  const save = async (reset: boolean) => {
    setState({ busy: true });
    const r = await run<Overrides>("template_save", { key: item.key, body: reset ? null : body, subject });
    if (r.error) setState({ error: r.error }); else onClose();
  };
  const insert = (k: string) => {
    const el = area.current!, at = el.selectionStart, end = el.selectionEnd;
    setBody(body.slice(0, at) + k + body.slice(end));
    requestAnimationFrame(() => { el.focus(); el.setSelectionRange(at + k.length, at + k.length); });
  };
  return <Drawer title={item.name} sub={template ? `Template untuk status ${STATUS[template.status]}` : "Kalimat untuk jenis klien ini"} onClose={onClose}>
    <form className="sw-form" onSubmit={e => { e.preventDefault(); void save(false); }}>
      {template && <><label htmlFor="tp-subject">Subjek email</label><input id="tp-subject" value={subject} maxLength={200} required onChange={e => setSubject(e.target.value)} /></>}
      <label htmlFor="tp-body">{template ? "Isi pesan" : "Yang biasa dipublikasikan"}</label><textarea id="tp-body" ref={area} rows={template ? 11 : 4} value={body} maxLength={3000} required onChange={e => setBody(e.target.value)} />
      {template && <><p className="sw-hint">Klik untuk menyisipkan bagian yang terisi otomatis. Kalau jabatan kosong, kalimat yang memakai [jabatan] tidak ikut dikirim.</p>
        <div className="sw-keys">{PLACEHOLDERS.map(p => <button key={p.key} type="button" title={p.label} onClick={() => insert(p.key)}>{p.key}</button>)}</div></>}
      <h3>Contoh hasilnya</h3><p className="sw-preview-msg">{preview}</p>
      <Err>{state.error}</Err>
      <div className="sw-submit"><button className="btn btn-primary btn-sm" disabled={state.busy}>{state.busy ? "Menyimpan..." : "Simpan"}</button>
        {saved && <button type="button" className="btn btn-secondary btn-sm" disabled={state.busy} onClick={() => save(true)}>Kembalikan ke teks awal</button>}</div>
    </form></Drawer>;
}
