import { issueSignedToken, presignUrl } from "@vercel/blob";
import { NextResponse } from "next/server";

// SEMENTARA: hanya hidup di preview (di balik login Vercel), dihapus sebelum merge.
export const dynamic = "force-dynamic";
const FILES = ["deck/CorePR-Deck-Sales-v11.pdf", "deck/CorePR-Deck-Sales-v11.pptx", "panduan/Panduan-Presentasi-CorePR-v4.docx", "panduan/Panduan-Presentasi-CorePR-v4.pdf", "panduan/Skrip-WhatsApp-v3.docx", "panduan/Skrip-WhatsApp-v3.pdf", "ringkas/Ringkasan-CorePR-v4.jpg", "ringkas/Ringkasan-CorePR-v4.pdf", "sampul/ringkasan-v4.jpg", "sampul/whatsapp-v3.jpg"];
export async function GET(request: Request) {
  if (process.env.VERCEL_ENV !== "preview") return new NextResponse(null, { status: 404 });
  const check = new URL(request.url).searchParams.has("cek");
  const token = await issueSignedToken({ operations: [check ? "get" : "put"], validUntil: Date.now() + 3600_000 });
  const out: unknown[] = [];
  for (const pathname of FILES) {
    const { presignedUrl } = await presignUrl(token, { operation: check ? "get" : "put", access: "private", pathname });
    if (!check) { out.push([pathname, presignedUrl]); continue; }
    const r = await fetch(presignedUrl, { cache: "no-store" });
    out.push([pathname, r.status, (await r.arrayBuffer()).byteLength]);
  }
  return NextResponse.json(out);
}
