"use client";
import { useId, useState } from "react";

const nf = (n: number) => n.toLocaleString("id-ID");
export type Point = { label: string; full: string; value: number };

/** Grafik area bergaris lurus, sama seperti Ringkasan di CorePR. Semua angka juga ada di tabel untuk pembaca layar. */
export function AreaChart({ points, unit }: { points: Point[]; unit: string }) {
  const id = useId();
  const [at, setAt] = useState<number | null>(null);
  const max = Math.max(2, ...points.map(p => p.value)), n = points.length;
  const x = (i: number) => n > 1 ? i / (n - 1) * 100 : 50, y = (v: number) => 100 - v / max * 100;
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.value)}`).join("");
  const top = points.reduce((b, p, i) => p.value > points[b].value ? i : b, 0);
  const every = n <= 7;
  const labelled = (i: number) => points[i].value > 0 && at !== i && (every || i === top || i === n - 1);
  const find = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(n - 1, Math.round((e.clientX - r.left) / r.width * (n - 1)))));
  };
  return <figure className="sw-area">
    <div className="sw-area-plot" tabIndex={0} role="group" aria-label={`Grafik ${unit}. Pakai panah kiri dan kanan untuk membaca tiap titik.`} aria-describedby={id}
      onPointerMove={find} onPointerDown={find} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)} onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setAt(n - 1); }}
      onKeyDown={e => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { e.preventDefault(); setAt(Math.max(0, Math.min(n - 1, (at ?? n - 1) + d))); } }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" x2="100" y1="50" y2="50" className="sw-grid" /><line x1="0" x2="100" y1="100" y2="100" className="sw-grid" />
        <path d={`${line}L${x(n - 1)} 100L${x(0)} 100Z`} className="sw-area-fill" /><path d={line} className="sw-area-line" />
        {at !== null && <line x1={x(at)} x2={x(at)} y1="0" y2="100" className="sw-cross" />}
      </svg>
      {points.map((p, i) => <i key={p.full} className="sw-dot" style={{ left: `${x(i)}%`, top: `${y(p.value)}%` }}>{labelled(i) && <em>{nf(p.value)}</em>}</i>)}
      {at !== null && <div className="sw-tip" aria-live="polite" style={{ left: `${x(at)}%`, top: `${y(points[at].value)}%`, translate: `${at === 0 && n > 1 ? "-14px" : at === n - 1 ? "calc(-100% + 14px)" : "-50%"} ${y(points[at].value) < 34 ? "16px" : "calc(-100% - 14px)"}` }}><b>{nf(points[at].value)}</b> {unit}<span>{points[at].full}</span></div>}
    </div>
    <div className="sw-area-x" aria-hidden="true">{points.map((p, i) => <span key={p.full} style={{ left: `${x(i)}%` }} className={n > 7 && i % 2 !== (n - 1) % 2 ? "sw-skip" : undefined}>{p.label}</span>)}</div>
    <table id={id} className="sr-only"><caption>{unit}</caption><tbody>{points.map(p => <tr key={p.full}><th scope="row">{p.full}</th><td>{p.value}</td></tr>)}</tbody></table>
  </figure>;
}

export type Bar = { key: string; label: string; value: number; side?: string; title?: string; of?: number };

/** Batang mendatar satu warna; angkanya selalu tertulis. `of` = batas target, digambar sebagai jalur di belakang batang. */
export function Bars({ rows, max, onPick }: { rows: Bar[]; max?: number; onPick?: (key: string) => void }) {
  const top = Math.max(1, max ?? 0, ...rows.map(r => Math.max(r.value, r.of || 0)));
  return <ul className="sw-bars">{rows.map(r => {
    const inner = <><span className="sw-bar-label">{r.label}</span><span className="sw-bar-num"><b>{nf(r.value)}</b>{r.side && <small>{r.side}</small>}</span>
      <span className="sw-bar-track">{!!r.of && <i className="sw-bar-of" style={{ width: `${r.of / top * 100}%` }} />}<i className="sw-bar-fill" style={{ width: `${r.value / top * 100}%` }} /></span></>;
    return <li key={r.key} title={r.title}>{onPick ? <button type="button" onClick={() => onPick(r.key)}>{inner}</button> : <div>{inner}</div>}</li>;
  })}</ul>;
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { id: T; label: string }[]; onChange: (v: T) => void }) {
  return <div className="sw-seg" role="group" aria-label={label}>{options.map(o => <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.label}</button>)}</div>;
}
