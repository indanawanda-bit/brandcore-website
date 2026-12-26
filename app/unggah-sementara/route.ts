import { issueSignedToken, presignUrl } from "@vercel/blob";
import { NextResponse } from "next/server";
import { SALES_GROUPS } from "../lib/sales-materials";

// SEMENTARA: hanya hidup di preview (di balik login Vercel), dihapus sebelum merge.
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  if (process.env.VERCEL_ENV !== "preview") return new NextResponse(null, { status: 404 });
  const files = SALES_GROUPS.flatMap(g => g.docs).filter(d => d.updated === "2026-12-26").flatMap(d => d.cover.pathname.endsWith("tanya-v4.jpg") ? [d.cover, ...d.files] : d.files);
  const check = new URL(request.url).searchParams.has("cek");
  const operation = check ? "get" as const : "put" as const;
  const token = await issueSignedToken({ operations: [operation], validUntil: Date.now() + 3600_000 });
  const out: unknown[] = [];
  for (const f of files) {
    const { presignedUrl } = await presignUrl(token, { operation, access: "private", pathname: f.pathname });
    if (!check) { out.push([f.pathname, presignedUrl]); continue; }
    const r = await fetch(presignedUrl, { cache: "no-store" });
    out.push([f.pathname, f.bytes, r.status, (await r.arrayBuffer()).byteLength]);
  }
  return NextResponse.json(out);
}
