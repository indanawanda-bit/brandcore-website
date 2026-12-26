import { answer, type Turn } from "../../lib/asha";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 45;

/** Rem per server supaya satu alamat tidak membanjiri chat. Batas AI per hari dihitung di database. */
const WINDOW = 60_000, LIMIT = 12;
const hits = new Map<string, { n: number; since: number }>();
function busy(ip: string) {
  const now = Date.now();
  for (const [key, h] of hits) if (now - h.since > WINDOW) hits.delete(key);
  const h = hits.get(ip) || { n: 0, since: now };
  hits.set(ip, { ...h, n: h.n + 1 });
  return h.n >= LIMIT;
}
const json = (body: object, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin.replace(/^https?:\/\//, "") !== request.headers.get("host")) return json({ error: "Tidak diizinkan." }, 403);
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  if (busy(ip)) return json({ error: "Pelan-pelan ya, Kak. Tunggu sebentar, terus tanya lagi." }, 429);
  const body = await request.json().catch(() => null) as { question?: unknown; history?: unknown } | null;
  const clean = (v: unknown, n: number) => typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, n) : "";
  const question = clean(body?.question, 400);
  if (question.length < 2) return json({ error: "Tulis dulu pertanyaannya ya, Kak." }, 400);
  const history: Turn[] = (Array.isArray(body?.history) ? body.history : []).slice(-6)
    .map((t: { role?: unknown; text?: unknown; media?: unknown }) => ({
      role: t?.role === "assistant" ? "assistant" as const : "user" as const, text: clean(t?.text, 450),
      media: Array.isArray(t?.media) ? t.media.slice(0, 5).map(x => clean(x, 60)).filter(Boolean) : undefined
    })).filter((t: Turn) => t.text);
  try {
    return json(await answer(question, history, ip));
  } catch (e) {
    console.error("Asha gagal:", e instanceof Error ? e.message : e);
    return json({ error: "Aduh, aku lagi ada gangguan. Coba lagi sebentar, atau langsung chat admin lewat WhatsApp ya." }, 500);
  }
}
