"use client";
import { Check, Copy as CopyIcon, Mail, Phone, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { WhatsApp } from "../../components/Icons";
import type { Channel } from "../pesan";
import { STATUS, contactsOf, daysBetween, isDue, isOpen, leadName, shortDate, type Contact, type Lead, type Result, type Status, type Workspace } from "../types";

export type Desk = {
  data: Workspace;
  admin: boolean;
  /** Pilihan admin: id sales yang sedang dilihat, atau "" untuk semua. */
  who: string;
  setWho: (id: string) => void;
  /** `write` langsung membuka pesan yang sudah terisi. */
  open: (lead: string, write?: Channel) => void;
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

export const Avatar = ({ lead }: { lead: Lead }) => <span className="sw-ava" aria-hidden="true">{leadName(lead).replace(/^(PT|CV|dr\.?)\s+/i, "").split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase()}</span>;

export const StatusPill = ({ status }: { status: Status }) => <span className={`sw-pill sw-${status}`}>{STATUS[status]}</span>;

const ICON = { wa: <WhatsApp size={18} />, telepon: <Phone size={17} aria-hidden="true" />, email: <Mail size={17} aria-hidden="true" /> };

/** Ikon kontak: WhatsApp untuk nomor HP dan amplop untuk email membuka pesan yang sudah terisi; nomor kantor langsung ditelepon. */
function ContactLink({ lead, contact: c }: { lead: Lead; contact: Contact }) {
  const { open } = useDesk();
  const kind = c.kind, common = { className: `sw-ci sw-ci-${kind}`, title: `${c.label}: ${c.text}`, "aria-label": `${c.label} ${leadName(lead)}` };
  return kind === "telepon" ? <a {...common} href={c.href} onClick={e => e.stopPropagation()}>{ICON[kind]}</a>
    : <button {...common} type="button" onClick={e => { e.stopPropagation(); open(lead.id, kind); }}>{ICON[kind]}</button>;
}

export function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 1600); return () => clearTimeout(t); }, [done]);
  return <button type="button" className={`sw-copy${done ? " sw-copied" : ""}`} title={done ? "Tersalin" : "Salin"} aria-label={done ? "Tersalin" : `Salin ${text}`}
    onClick={async e => { e.stopPropagation(); try { await navigator.clipboard.writeText(text); setDone(true); } catch { /* peramban menolak akses papan klip */ } }}>
    {done ? <Check size={16} aria-hidden="true" /> : <CopyIcon size={15} aria-hidden="true" />}</button>;
}

/** Hanya ikon, untuk kartu Papan dan daftar di Beranda. `one` = cukup kontak utama. */
export const ContactIcons = ({ lead, one }: { lead: Lead; one?: boolean }) => <span className="sw-links">{contactsOf(lead).slice(0, one ? 1 : undefined).map(c => <ContactLink key={c.kind} lead={lead} contact={c} />)}</span>;

/** Ikon, isi kontak, dan tombol salin, untuk tabel Leads. */
export function ContactLines({ lead }: { lead: Lead }) {
  const list = contactsOf(lead);
  if (!list.length) return <span className="sw-mute">Belum ada</span>;
  return <>{list.map(c => <span key={c.kind} className="sw-line"><ContactLink lead={lead} contact={c} /><span title={c.text}>{c.kind === "email" ? <>{c.text.split("@")[0]}@<wbr />{c.text.split("@")[1]}</> : c.text}</span><Copy text={c.text} /></span>)}</>;
}

/** Tombol besar di panel lead. */
export function ContactButtons({ lead }: { lead: Lead }) {
  const { open } = useDesk();
  return <div className="sw-contact">{contactsOf(lead).map(c => {
    const kind = c.kind, common = { className: kind === "wa" ? "sw-wa-full" : "btn btn-secondary btn-sm", title: c.label, "aria-label": `${c.label} ${c.text}` }, inner = <>{ICON[kind]}<span>{c.text}</span></>;
    return <span key={kind} className="sw-line">{kind === "telepon" ? <a {...common} href={c.href}>{inner}</a> : <button {...common} type="button" onClick={() => open(lead.id, kind)}>{inner}</button>}<Copy text={c.text} /></span>;
  })}</div>;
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
