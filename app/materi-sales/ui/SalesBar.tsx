"use client";
import { BookOpen, Columns3, House, KeyRound, LogOut, UserRound, Users } from "lucide-react";
import { useState } from "react";
import { logout } from "../actions";

export type Tab = "beranda" | "leads" | "papan" | "tim";
const TABS = [
  { id: "beranda", label: "Beranda", icon: House },
  { id: "leads", label: "Leads", icon: UserRound },
  { id: "papan", label: "Papan", icon: Columns3 },
  { id: "tim", label: "Tim", icon: Users, admin: true },
  { id: "materi", label: "Materi", icon: BookOpen }
] as const;

export const tabHref = (id: string) => id === "materi" ? "/materi-sales/materi" : id === "beranda" ? "/materi-sales" : `/materi-sales?tab=${id}`;

/** Menu ruang kerja: baris atas di laptop, baris bawah di HP. `name` kosong = masuk dengan password lama (hanya Materi). */
export default function SalesBar({ name, admin, active, go, onPassword }: { name?: string; admin?: boolean; active: Tab | "materi"; go?: (tab: Tab) => void; onPassword?: () => void }) {
  const [menu, setMenu] = useState(false);
  return <header className="sw-bar"><div className="sw-wrap">
    <a className="sw-logo" href={tabHref(name ? "beranda" : "materi")} aria-label="Ruang kerja sales BrandCore"><img src="/brandcore-logo.png" alt="" width="36" height="40" /><span>Sales</span></a>
    {name && <nav className="sw-tabs" aria-label="Menu ruang kerja">
      {TABS.filter(t => admin || !("admin" in t)).map(t => <a key={t.id} href={tabHref(t.id)} aria-current={active === t.id ? "page" : undefined}
        onClick={e => { if (go && t.id !== "materi" && !e.metaKey && !e.ctrlKey) { e.preventDefault(); go(t.id); } }}>
        <t.icon size={19} strokeWidth={1.9} aria-hidden="true" />{t.label}
      </a>)}
    </nav>}
    <div className="sw-user" onKeyDown={e => e.key === "Escape" && setMenu(false)} onBlur={e => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}>
      {name ? <>
        <button type="button" className="sw-user-btn" aria-expanded={menu} onClick={() => setMenu(!menu)}><b aria-hidden="true">{name.slice(0, 1).toUpperCase()}</b><span>{name}</span></button>
        {menu && <div className="sw-menu">
          {onPassword && <button type="button" onClick={() => { setMenu(false); onPassword(); }}><KeyRound size={17} aria-hidden="true" /> Ganti password</button>}
          <form action={logout}><button type="submit"><LogOut size={17} aria-hidden="true" /> Keluar</button></form>
        </div>}
      </> : <form action={logout}><button className="btn btn-secondary btn-sm" type="submit">Masuk dengan akun</button></form>}
    </div>
  </div></header>;
}
