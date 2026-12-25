"use client";
import { Plus } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { STATUS, STATUSES, isOpen, leadName, rupiah, type Lead, type Status } from "../types";
import { Err, ContactIcons, FollowUp, WhoSelect, useDesk } from "./parts";

const PAGE = 30;
type Drag = { id: string; x: number; y: number; dx: number; dy: number; width: number; over: Status | null };

/**
 * Papan alur. Kartu digeser dengan mouse, atau ditahan sebentar lalu digeser di HP
 * (supaya menggulir tetap biasa). Menu status di tiap kartu melakukan hal yang sama tanpa menggeser.
 */
export default function Board() {
  const { data, admin, who, open, run } = useDesk();
  const [moved, setMoved] = useState<Record<string, Status>>({});
  const [drag, setDrag] = useState<Drag | null>(null);
  const [error, setError] = useState("");
  const [said, setSaid] = useState("");
  const [shown, setShown] = useState<Partial<Record<Status, number>>>({});
  const board = useRef<HTMLDivElement>(null);
  const live = useRef<Drag | null>(null);
  const skipClick = useRef(false);

  const statusOf = (l: Lead) => moved[l.id] || l.status;
  const leads = data.leads.filter(l => !who || l.owner_id === who);
  const dragged = drag && data.leads.find(l => l.id === drag.id);

  const move = async (lead: Lead, status: Status) => {
    if (status === statusOf(lead)) return;
    setError(""); setMoved(m => ({ ...m, [lead.id]: status }));
    const r = await run("lead_status", { id: lead.id, status });
    setMoved(m => { const { [lead.id]: _, ...rest } = m; return rest; });
    if (r.error) setError(`${leadName(lead)} belum pindah. ${r.error}`); else setSaid(`${leadName(lead)} pindah ke ${STATUS[status]}`);
  };

  const down = (e: PointerEvent<HTMLElement>, lead: Lead) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("select,a,.sw-ci")) return;
    const card = e.currentTarget, touch = e.pointerType !== "mouse", x0 = e.clientX, y0 = e.clientY, box = card.getBoundingClientRect();
    let last = { x: x0, y: y0 }, frame = 0, timer = 0;
    skipClick.current = false;

    const place = () => {
      const column = document.elementsFromPoint(last.x, last.y).find((el): el is HTMLElement => el instanceof HTMLElement && !!el.dataset.status);
      live.current = { id: lead.id, x: last.x, y: last.y, dx: x0 - box.left, dy: y0 - box.top, width: box.width, over: (column?.dataset.status as Status) || null };
      setDrag(live.current);
    };
    // Papan ikut bergulir saat kartu dibawa ke tepi.
    const edge = () => {
      const el = board.current!, r = el.getBoundingClientRect(), zone = 56;
      const step = last.x > Math.min(r.right, innerWidth) - zone ? 12 : last.x < Math.max(r.left, 0) + zone ? -12 : 0;
      if (step) { el.scrollLeft += step; place(); }
      frame = requestAnimationFrame(edge);
    };
    const start = () => { skipClick.current = true; el.classList.add("sw-dragging"); place(); frame = requestAnimationFrame(edge); };
    const el = board.current!;
    const onMove = (ev: globalThis.PointerEvent) => {
      last = { x: ev.clientX, y: ev.clientY };
      if (live.current) return place();
      const far = Math.hypot(last.x - x0, last.y - y0) > 6;
      if (far) { if (touch) stop(); else start(); }
    };
    const block = (ev: TouchEvent) => { if (live.current) ev.preventDefault(); };
    const key = (ev: KeyboardEvent) => { if (ev.key === "Escape") stop(); };
    const stop = () => {
      clearTimeout(timer); cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", stop);
      window.removeEventListener("keydown", key); card.removeEventListener("touchmove", block);
      el.classList.remove("sw-dragging"); live.current = null; setDrag(null);
    };
    const up = () => { const to = live.current?.over; stop(); if (to) void move(lead, to); };
    if (touch) timer = window.setTimeout(start, 260);
    window.addEventListener("pointermove", onMove); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", stop);
    window.addEventListener("keydown", key); card.addEventListener("touchmove", block, { passive: false });
  };

  const face = (l: Lead) => <>
    <button type="button" className="sw-kard-name">{leadName(l)}</button>
    {l.name && <small>{[l.title, l.company].filter(Boolean).join(", ")}</small>}
    <div className="sw-kard-meta">{isOpen(l) && l.next_follow_up && <FollowUp lead={l} today={data.today} />}{l.value ? <span>{rupiah(l.value)}</span> : null}{admin && !who && <span className="sw-mute">{data.members.find(m => m.id === l.owner_id)?.name}</span>}</div>
  </>;

  return <>
    <div className="sw-head"><div><h1>Papan alur</h1><p className="sw-only-mouse">Geser kartu ke kolom berikutnya saat statusnya berubah.</p><p className="sw-only-touch">Tahan kartu, lalu geser. Atau pilih status di kartunya.</p></div>
      <div className="sw-head-actions"><WhoSelect /><button type="button" className="btn btn-primary btn-sm" onClick={() => open("baru")}><Plus size={18} aria-hidden="true" /> Tambah lead</button></div></div>
    <Err>{error}</Err><p role="status" className="sr-only">{said}</p>
    <div className="sw-kanban" ref={board} tabIndex={0} role="group" aria-label="Papan alur leads">
      {STATUSES.map(s => {
        const all = leads.filter(l => statusOf(l) === s), limit = shown[s] || PAGE, value = all.reduce((a, l) => a + (l.value || 0), 0);
        return <section key={s} data-status={s} className={`sw-col${drag?.over === s ? " sw-over" : ""}`} aria-label={`${STATUS[s]}, ${all.length} leads`}>
          <header><span className={`sw-pill sw-${s}`}>{STATUS[s]}</span><b>{all.length}</b>{value > 0 && <small>{rupiah(value)}</small>}</header>
          <ul>{all.slice(0, limit).map(l => <li key={l.id} className={`sw-kard${drag?.id === l.id ? " sw-gone" : ""}${moved[l.id] ? " sw-saving" : ""}`} onPointerDown={e => down(e, l)} onClick={e => { if (!(e.target as HTMLElement).closest("select,a,.sw-ci") && (e.detail === 0 || !skipClick.current)) open(l.id); }} onContextMenu={e => { if (live.current) e.preventDefault(); }}>
            {face(l)}
            <div className="sw-kard-foot"><select value={statusOf(l)} disabled={!!moved[l.id]} aria-label={`Status ${leadName(l)}`} onChange={e => move(l, e.target.value as Status)}>{STATUSES.map(x => <option key={x} value={x}>{STATUS[x]}</option>)}</select><ContactIcons lead={l} /></div>
          </li>)}</ul>
          {all.length > limit && <button type="button" className="sw-more" onClick={() => setShown({ ...shown, [s]: limit + PAGE })}>Tampilkan {Math.min(PAGE, all.length - limit)} lagi</button>}
          {all.length === 0 && <p className="sw-col-empty">Belum ada leads</p>}
        </section>;
      })}
    </div>
    {drag && dragged && <div className="sw-kard sw-ghost" aria-hidden="true" style={{ width: drag.width, transform: `translate(${drag.x - drag.dx}px,${drag.y - drag.dy}px)` }}>{face(dragged)}</div>}
  </>;
}
