import "server-only";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Pintu ke data ruang kerja sales (lihat supabase/ruang-kerja-sales.sql).
 * Datanya terpisah dari aplikasi CorePR dan hanya bisa dibuka lewat fungsi sales_api
 * dengan kunci server SALES_API_KEY ditambah token sesi sales yang sedang masuk.
 */
const PATH = "/materi-sales";
const COOKIE = "bc_sales";
const MAX_AGE = 60 * 60 * 24 * 30;

export class SalesError extends Error {
  constructor(message: string, readonly kind: "login" | "input" | "down") { super(message); }
}

export const newToken = () => randomBytes(32).toString("base64url");

export async function salesToken() {
  return (await cookies()).get(COOKIE)?.value || null;
}

export async function setSalesCookie(token: string) {
  (await cookies()).set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: PATH, maxAge: MAX_AGE });
}

export async function clearSalesCookie() {
  (await cookies()).delete({ name: COOKIE, path: PATH });
}

export async function salesApi<T>(action: string, data: Record<string, unknown> = {}, token: string | null = null): Promise<T> {
  const { SALES_SUPABASE_URL: url, SALES_SUPABASE_ANON_KEY: anon, SALES_API_KEY: key } = process.env;
  if (!url || !anon || !key) throw new SalesError("Ruang kerja sales belum aktif di alamat ini.", "down");
  let response: Response;
  try {
    response = await fetch(`${url}/rest/v1/rpc/sales_api`, {
      method: "POST",
      headers: { apikey: anon, Authorization: `Bearer ${anon}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_key: key, p_token: token, p_action: action, p_data: data }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000)
    });
  } catch {
    throw new SalesError("Server data sedang tidak bisa dihubungi. Coba lagi sebentar lagi.", "down");
  }
  const body = await response.json().catch(() => null);
  if (response.ok) {
    if (body?.error) throw new SalesError(body.error, "input");
    return body as T;
  }
  if (body?.code === "SL401") throw new SalesError(body.message, "login");
  if (body?.code === "SL001") throw new SalesError(body.message, "input");
  console.error("sales_api", action, response.status, body?.code);
  throw new SalesError("Data belum tersimpan karena ada isian yang tidak dikenali atau gangguan server. Periksa lagi, lalu coba sekali lagi.", "down");
}

/** Sesi akun sales yang masih berlaku, atau null. Akun yang dinonaktifkan langsung tertolak. */
export async function currentMember<T>(): Promise<T | null> {
  const token = await salesToken();
  if (!token) return null;
  try {
    return await salesApi<T>("me", {}, token);
  } catch (e) {
    if (e instanceof SalesError && e.kind === "login") return null;
    throw e;
  }
}
