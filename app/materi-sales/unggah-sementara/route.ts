import { issueSignedToken, presignUrl } from "@vercel/blob";
import { NextResponse } from "next/server";
import { SALES_GROUPS } from "../../lib/sales-materials";

// SEMENTARA: hanya hidup di preview (di balik login Vercel), dihapus sebelum merge.
export const dynamic = "force-dynamic";
export async function GET() {
  if (process.env.VERCEL_ENV !== "preview") return new NextResponse(null, { status: 404 });
  const files = SALES_GROUPS.flatMap(g => g.docs).filter(d => d.version === "v2").flatMap(d => [d.cover, ...d.files]).filter(f => f.pathname.includes("-v2."));
  const token = await issueSignedToken({ operations: ["put"], validUntil: Date.now() + 3600_000 });
  let delegation = "";
  const lines: string[] = [];
  for (const f of files) {
    const u = new URL((await presignUrl(token, { operation: "put", access: "private", pathname: f.pathname })).presignedUrl);
    delegation = u.searchParams.get("vercel-blob-delegation") ?? "";
    lines.push(`${f.pathname} ${u.searchParams.get("vercel-blob-signature")}`);
  }
  return new NextResponse([delegation, ...lines].join("\n"));
}
