"use client";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { sales } from "../actions";
import type { Channel } from "../pesan";
import { GROUPS, isDue, type AttendanceToday, type LeadDetail, type Result, type Workspace as Data } from "../types";
import Attendance from "./Attendance";
import Board from "./Board";
import Home from "./Home";
import ImportDrawer from "./ImportDrawer";
import LeadDrawer from "./LeadDrawer";
import Leads from "./Leads";
import PasswordDrawer from "./PasswordDrawer";
import SalesBar, { tabHref, type Focus, type Go, type Tab } from "./SalesBar";
import SendQueue from "./SendQueue";
import Team from "./Team";
import { DeskProvider, type Desk } from "./parts";

export default function Workspace({ initial }: { initial: Data }) {
  const [data, setData] = useState(initial);
  const [who, setWho] = useState("");
  const params = useSearchParams();
  const admin = data.me.role === "admin";
  const wanted = params.get("tab");
  const tab: Tab = wanted === "leads" || wanted === "papan" || wanted === "absensi" || (wanted === "tim" && admin) ? wanted as Tab : "beranda";
  const panel = params.get("panel");
  const queue = GROUPS.find(g => panel === `kirim-${g}`);
  const wantsText = params.get("tulis");
  const write: Channel | null = wantsText === "wa" || wantsText === "email" ? wantsText : null;
  const seen = params.get("lihat");
  const focus: Focus | undefined = tab === "leads" && (seen === "due" || seen === "kurang") ? seen : undefined;
  const here = tabHref(tab, focus);
  const pushed = useRef(false);
  const loadedAt = useRef(Date.now());

  const refresh = useCallback(async () => {
    const r = await sales<Data>("load");
    if (r.signedOut) return location.reload();
    if (r.data) { setData(r.data); loadedAt.current = Date.now(); }
  }, []);

  // Kembali ke tab ini setelah lama: ambil data terbaru.
  useEffect(() => {
    const back = () => { if (document.visibilityState === "visible" && Date.now() - loadedAt.current > 60_000) refresh(); };
    document.addEventListener("visibilitychange", back);
    return () => document.removeEventListener("visibilitychange", back);
  }, [refresh]);

  const run = useCallback(async <T,>(action: string, input: Record<string, unknown> = {}): Promise<Result<T>> => {
    const r = await sales<T>(action, input).catch((): Result<T> => ({ error: "Koneksi terputus. Periksa internet, lalu coba lagi." }));
    if (r.signedOut) { location.reload(); return r; }
    const lead = (r.data as Partial<LeadDetail> | undefined)?.lead;
    if (lead) setData(d => ({ ...d, leads: d.leads.some(l => l.id === lead.id) ? d.leads.map(l => l.id === lead.id ? lead : l) : [lead, ...d.leads] }));
    if (r.data && action.startsWith("attendance_") && action !== "attendance_month") setData(d => ({ ...d, attendance: r.data as unknown as AttendanceToday }));
    if (!r.error && action !== "lead_get" && action !== "board" && action !== "attendance_month") void refresh();
    return r;
  }, [refresh]);

  const go: Go = (t, focus) => { history.pushState(null, "", tabHref(t, focus)); pushed.current = false; scrollTo(0, 0); };
  const open = (id: string, write?: Channel) => {
    const q = new URLSearchParams(here.split("?")[1]);
    q.set("panel", id);
    if (write) q.set("tulis", write);
    if (panel) history.replaceState(null, "", `?${q}`);
    else { history.pushState(null, "", `?${q}`); pushed.current = true; }
  };
  const close = () => {
    if (pushed.current) { pushed.current = false; history.back(); }
    else history.replaceState(null, "", here);
  };

  const desk = useMemo<Desk>(() => ({ data, admin, who, setWho, open, close, run, refresh }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, admin, who, run, refresh, here, panel]);

  return <DeskProvider value={desk}>
    <div className="sw">
      <SalesBar name={data.me.name} admin={admin} active={tab} due={data.leads.filter(l => isDue(l, data.today)).length} go={go} onPassword={() => open("password")} />
      <main className="sw-wrap sw-main" key={here}>
        {tab === "beranda" && <Home go={go} />}
        {tab === "leads" && <Leads focus={focus || null} />}
        {tab === "papan" && <Board />}
        {tab === "absensi" && <Attendance />}
        {tab === "tim" && <Team />}
      </main>
      {panel === "impor" ? <ImportDrawer /> : panel === "password" ? <PasswordDrawer /> : queue ? <SendQueue first={queue} /> : panel ? <LeadDrawer key={panel} id={panel} write={write} /> : null}
    </div>
  </DeskProvider>;
}
