"use client";
import { BookOpen, CalendarCheck, Columns3, KeyRound, LayoutDashboard, LogOut, Menu, UserRound, Users, X } from "lucide-react";
import { useRef, useState } from "react";
import { logout } from "../actions";

export type Tab = "beranda" | "leads" | "papan" | "absensi" | "tim";
/** Saringan awal saat Leads dibuka dari angka di Beranda. */
export type Focus = "due" | "kurang";
export type Go = (tab: Tab, focus?: Focus) => void;
const TABS = [
  { id: "beranda", label: "Beranda", icon: LayoutDashboard },
  { id: "leads", label: "Leads", icon: UserRound },
  { id: "papan", label: "Papan", icon: Columns3 },
  { id: "absensi", label: "Absensi", icon: CalendarCheck },
  { id: "tim", label: "Tim", icon: Users, admin: true },
  { id: "materi", label: "Materi", icon: BookOpen }
] as const;

export const tabHref = (id: string, focus?: Focus) => id === "materi" ? "/sales/materi" : id === "beranda" ? "/sales" : `/sales?tab=${id}${focus ? `&lihat=${focus}` : ""}`;

/** Menu samping seperti CorePR; di HP dibuka dan ditutup lewat tombol menu. `name` kosong = masuk dengan password lama (hanya Materi). */
export default function SalesBar({ name, admin, active, due = 0, go, onPassword }: { name?: string; /** Follow-up yang jatuh tempo, ditulis di samping menu Leads. */ due?: number; admin?: boolean; active: Tab | "materi"; go?: Go; onPassword?: () => void }) {
  const [menu, setMenu] = useState(false);
  const [side, setSide] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => { setSide(false); toggle.current?.focus(); };
  return <header className="sw-bar" onKeyDown={e => e.key === "Escape" && side && close()}>
    {name && <button ref={toggle} type="button" className="sw-side-btn" aria-label={side ? "Tutup menu" : "Buka menu"} aria-expanded={side} aria-controls="sw-side" onClick={() => setSide(!side)}>{side ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>}
    <a className="sw-logo" href={tabHref(name ? "beranda" : "materi")} aria-label="Ruang kerja sales BrandCore"><img src="/brandcore-logo.png" alt="" width="36" height="40" /><span><b>Sales</b><small>by BrandCore</small></span></a>
    {side && <div className="sw-side-back" onClick={close} />}
    <div id="sw-side" className={`sw-side${side ? " sw-open" : ""}${name ? "" : " sw-side-plain"}`}>
    {name && <nav className="sw-tabs" aria-label="Menu ruang kerja">
      {TABS.filter(t => admin || !("admin" in t)).map(t => <a key={t.id} href={tabHref(t.id)} aria-current={active === t.id ? "page" : undefined}
        onClick={e => { if (go && t.id !== "materi" && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setSide(false); go(t.id); } }}>
        <t.icon size={18} strokeWidth={1.8} aria-hidden="true" />{t.label}{t.id === "leads" && due > 0 && <em title={`${due} perlu follow-up`}>{due}<span className="sr-only"> perlu follow-up</span></em>}
      </a>)}
    </nav>}
    <div className="sw-user" onKeyDown={e => e.key === "Escape" && setMenu(false)} onBlur={e => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}>
      {name ? <>
        <button type="button" className="sw-user-btn" aria-expanded={menu} onClick={() => setMenu(!menu)}><b aria-hidden="true">{name.slice(0, 1).toUpperCase()}</b><span>{name}<small>{admin ? "Admin" : "Sales"}</small></span></button>
        {menu && <div className="sw-menu">
          {onPassword && <button type="button" onClick={() => { setMenu(false); setSide(false); onPassword(); }}><KeyRound size={17} aria-hidden="true" /> Nama dan password</button>}
          <form action={logout}><button type="submit"><LogOut size={17} aria-hidden="true" /> Keluar</button></form>
        </div>}
      </> : <form action={logout}><button className="btn btn-secondary btn-sm" type="submit">Masuk dengan akun</button></form>}
    </div>
    </div>
  </header>;
}
