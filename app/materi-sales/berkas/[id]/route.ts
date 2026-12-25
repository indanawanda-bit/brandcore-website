import { issueSignedToken, presignUrl, type IssuedSignedToken } from "@vercel/blob";
import { NextResponse, type NextRequest } from "next/server";
import { findSalesFile } from "../../../lib/sales-materials";
import { currentMember } from "../../../lib/sales-db";
import { SALES_PATH, hasSession } from "../../../lib/sales-session";

export const dynamic = "force-dynamic";

const HOUR = 60 * 60 * 1000;
let cached: IssuedSignedToken | undefined;

/** Kunci penandatangan tetap di server; yang sampai ke browser hanya tautan sementara untuk satu berkas. */
async function signer() {
  if (!cached || cached.validUntil < Date.now() + 2 * HOUR) cached = await issueSignedToken({ operations: ["get"], validUntil: Date.now() + 12 * HOUR });
  return cached;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
  if (!(await hasSession()) && !(await currentMember().catch(() => null))) return new NextResponse(null, { status: 303, headers: { ...headers, Location: SALES_PATH } });

  const file = findSalesFile((await params).id);
  if (!file) return new NextResponse("Berkas tidak ditemukan", { status: 404, headers });

  const { presignedUrl } = await presignUrl(await signer(), { operation: "get", access: "private", pathname: file.pathname, validUntil: Date.now() + HOUR });
  const target = new URL(presignedUrl);
  const download = request.nextUrl.searchParams.has("unduh");
  if (download) target.searchParams.set("download", "1");

  // Blob privat selalu mengirim "attachment". Supaya PDF terbuka di tab browser, isinya diteruskan sebagai "inline".
  if (!download && file.pathname.endsWith(".pdf")) {
    const pdf = await fetch(target, { cache: "no-store" });
    if (!pdf.ok || !pdf.body) return new NextResponse("Berkas sedang tidak bisa dibuka", { status: 502, headers });
    return new NextResponse(pdf.body, { headers: { ...headers, "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${file.pathname.split("/").pop()}"`, "X-Content-Type-Options": "nosniff" } });
  }
  return new NextResponse(null, { status: 307, headers: { ...headers, Location: target.toString() } });
}
