import { issueSignedToken, presignUrl } from "@vercel/blob";
import { NextResponse } from "next/server";
import { SALES_GROUPS, SALES_PROMO_VIDEOS } from "../../lib/sales-materials";

// SEMENTARA: hanya hidup di preview (di balik login Vercel), dihapus sebelum merge.
export const dynamic = "force-dynamic";
const HOUR = 3600_000;
export async function GET(request: Request) {
  if (process.env.VERCEL_ENV !== "preview") return new NextResponse(null, { status: 404 });
  const files = [...SALES_PROMO_VIDEOS.flatMap(v => [v.file, v.poster]), ...SALES_GROUPS.flatMap(g => g.docs).filter(d => d.version === "v1" && d.updated === "2026-12-24" && d.title !== "Panduan presentasi").flatMap(d => [d.cover, ...d.files])];
  const check = new URL(request.url).searchParams.has("cek");
  const token = await issueSignedToken({ operations: [check ? "get" : "put"], validUntil: Date.now() + HOUR });
  const out: unknown[] = [];
  for (const f of files) {
    if (!check) { out.push([f.pathname, (await presignUrl(token, { operation: "put", access: "private", pathname: f.pathname })).presignedUrl]); continue; }
    const { presignedUrl } = await presignUrl(token, { operation: "get", access: "private", pathname: f.pathname });
    const pick = async (u: string, init?: RequestInit) => { const r = await fetch(u, { ...init, cache: "no-store" }); const n = (await r.arrayBuffer()).byteLength; return [r.status, n, r.headers.get("content-type"), r.headers.get("content-disposition"), r.headers.get("content-range")]; };
    out.push([f.pathname, f.bytes, await pick(presignedUrl, { headers: { Range: "bytes=1000-1999" } }), await pick(presignedUrl + "&download=1"), await pick(presignedUrl.split("?")[0])]);
  }
  return NextResponse.json(out);
}
