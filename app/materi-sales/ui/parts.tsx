"use client";
import { X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { WhatsApp } from "../../components/Icons";
import { STATUS, daysBetween, isDue, isOpen, leadName, shortDate, type Lead, type Result, type Status, type Workspace } from "../types";

export type Desk = {
  data: Workspace;
  admin: boolean;
  /** Pilihan admin: id sales yang sedang dilihat, atau "" untuk semua. */
  who: string;
  setWho: (id: string) => void;
  open: (lead: string) => void;
  close: () => void;
  run: <T>(action: string, input?: Record<string, unknown>) => Promise<Result<T>>;
  refresh: () => Promise<void>;
};
const DeskContext = createContext<Desk | null>(null);
export const DeskProvider = DeskContext.Provider;
export const useDesk = () => useContext(DeskContext)!;

/** Panel samping. Kalau ada isian yang belum disimpan, menutupnya bertanya dulu. */
export function Drawer({ title, sub, onClose, children }: { title: string; sub?: ReactNode; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [asking, setAsking] = useState(false);
  const dirty = () => !!ref.current?.querySelector("form[data-dirty]");
  const leave = () => dirty() ? setAsking(true) : onClose();
  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("sw-lock");
    return () => document.documentElement.classList.remove("sw-lock");
  }, []);
  return <dialog ref={ref} className="sw-drawer" aria-labelledby="sw-drawer-title" onCancel={e => { if (e.target === ref.current) { e.preventDefault(); leave(); } }}
    onMouseDown={e => { if (e.target === ref.current) leave(); }}
    onInput={e => { (e.target as HTMLElement).closest("form")?.setAttribute("data-dirty", ""); }}>
    <div className="sw-drawer-box">
      <header><div><h2 id="sw-drawer-title">{title}</h2>{sub && <p>{sub}</p>}</div>
        <button type="button" className="sw-icon" onClick={leave} aria-label="Tutup"><X size={20} aria-hidden="true" /></button></header>
      {asking && <div className="sw-ask" role="alert"><span>Isian belum disimpan.</span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Buang isian</button>
        <button type="button" className="btn btn-primary btn-sm" onClick={() => setAsking(false)}>Lanjut mengisi</button></div>}
      <div className="sw-drawer-body">{children}</div>
    </div>
  </dialog>;
}

export const StatusPill = ({ status }: { status: Status }) => <span className={`sw-pill sw-${status}`}>{STATUS[status]}</span>;

export function WaButton({ lead, full }: { lead: Lead; full?: boolean }) {
  if (!lead.phone) return null;
  return <a className={`sw-wa${full ? " sw-wa-full" : ""}`} href={`https://wa.me/${lead.phone}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} aria-label={`Chat WhatsApp ${leadName(lead)}`}>
    <WhatsApp size={18} />{full && "WhatsApp"}</a>;
}

export function FollowUp({ lead, today }: { lead: Lead; today: string }) {
  if (!isOpen(lead)) return <span className="sw-mute">Selesai</span>;
  if (!lead.next_follow_up) return <span className="sw-mute">Belum dijadwalkan</span>;
  const late = lead.next_follow_up < today;
  return <span className={isDue(lead, today) ? late ? "sw-late" : "sw-now" : undefined}>{lead.next_follow_up === today ? "Hari ini" : late ? `Terlambat ${daysBetween(lead.next_follow_up, today)} hari` : shortDate(lead.next_follow_up, today)}</span>;
}

export const Missing = ({ what }: { what: string }) => <span className="sw-missing">{what} belum diisi</span>;

export const Err = ({ children }: { children?: string | null }) => children ? <p className="ms-error" role="alert">{children}</p> : null;

/** Pilihan sales di atas halaman, hanya untuk admin. */
export function WhoSelect() {
  const { admin, data, who, setWho } = useDesk();
  if (!admin) return null;
  return <label className="sw-who"><span className="sr-only">Lihat leads milik</span>
    <select value={who} onChange={e => setWho(e.target.value)}><option value="">Semua sales</option>
      {data.members.map(m => <option key={m.id} value={m.id}>{m.name}{m.id === data.me.id ? " (saya)" : ""}{m.active ? "" : ", nonaktif"}</option>)}</select></label>;
}
