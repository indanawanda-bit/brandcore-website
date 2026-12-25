import { redirect } from "next/navigation";
import { SalesError, salesApi, salesToken } from "../lib/sales-db";
import { hasSession } from "../lib/sales-session";
import LoginForm from "./LoginForm";
import type { Workspace as Data } from "./types";
import Workspace from "./ui/Workspace";

export const dynamic = "force-dynamic";

export default async function RuangKerjaPage() {
  const token = await salesToken();
  if (token) {
    let data: Data | null = null;
    try {
      data = await salesApi<Data>("load", {}, token);
    } catch (e) {
      if (!(e instanceof SalesError)) throw e;
      if (e.kind !== "login") return <main className="ms-gate"><div className="form ms-login"><h1>Data belum bisa dibuka</h1><p>{e.message}</p><a className="btn btn-primary" href="/materi-sales">Coba lagi</a></div></main>;
    }
    if (data) return <Workspace initial={data} />;
  }
  if (await hasSession()) redirect("/materi-sales/materi");
  return <main className="ms-gate"><LoginForm /></main>;
}
