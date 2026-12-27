"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, X } from "./Icons";
import PlanCompare from "./PlanCompare";
import { PLANS } from "../lib/plans";

/** Tombol "Lihat detail" di kartu paket beranda: isi lengkap satu paket dan tabel perbandingan, tanpa pindah halaman. */
export default function PlanDetail({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className="btn btn-secondary plan-more" onClick={() => setOpen(true)} aria-haspopup="dialog">Detail<span className="sr-only"> paket {name}</span></button>
    {open && <PlanDialog name={name} onClose={() => setOpen(false)} />}
  </>;
}

function PlanDialog({ name, onClose }: { name: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const plan = PLANS.find(p => p.name === name)!;
  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);

  return createPortal(<dialog ref={ref} className="mk-dialog pd" aria-labelledby="pd-title" onClose={onClose}
    onKeyDown={e => e.stopPropagation()} onClick={e => { if (e.target === e.currentTarget) ref.current?.close(); }}>
    <div className="mk-dialog-box">
      <header>
        <div><h2 id="pd-title">Paket {plan.name}</h2><p><b>{plan.price}</b>{plan.per} · {plan.for}</p></div>
        <button type="button" className="mk-close" onClick={() => ref.current?.close()} aria-label="Tutup"><X size={20} aria-hidden="true" /></button>
      </header>
      <div className="mk-dialog-body" tabIndex={0} role="region" aria-label={"Isi paket " + plan.name}>
        <dl className="pd-quota">{plan.quota.map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
        <h3>{plan.lead}</h3>
        <ul className="plan-items plan-full pd-features">{plan.features.map(([t, d]) => <li key={t}><Check size={16} aria-hidden="true" /><span><b>{t}</b>{d}</span></li>)}</ul>
        {plan.missing && <p className="plan-missing"><b>Belum termasuk:</b> {plan.missing}.</p>}
        <PlanCompare />
      </div>
      {plan.per && <footer><a className="btn btn-primary" href="https://apps.brandcore.id/register">Pilih {plan.name} <ArrowUpRight size={16} aria-hidden="true" /></a></footer>}
    </div>
  </dialog>, document.body);
}
