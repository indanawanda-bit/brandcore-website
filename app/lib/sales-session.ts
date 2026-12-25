import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/** Password bersama yang lama: hanya membuka tab Materi, bukan data leads (lihat sales-db.ts). Password dan kunci hanya ada di environment variable Vercel. */
export const SALES_PATH = "/materi-sales";
const COOKIE = "bc_materi_sales";
const MAX_AGE = 60 * 60 * 24 * 30;

const same = (a: string, b: string) => {
  const h = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(a), h(b));
};

/** Password ikut menjadi kunci, sehingga mengganti password otomatis mengeluarkan semua orang. */
function sign(expires: string) {
  const password = process.env.MATERI_SALES_PASSWORD;
  const secret = process.env.MATERI_SALES_SECRET;
  if (!password || !secret) return null;
  return createHmac("sha256", `${secret}:${password}`).update(expires).digest("hex");
}

export function passwordMatches(input: string) {
  const password = process.env.MATERI_SALES_PASSWORD;
  // Huruf besar/kecil dan spasi di ujung diabaikan supaya mudah diketik di HP.
  return !!password && same(input.trim().toLowerCase(), password.trim().toLowerCase());
}

export async function startSession() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  const signature = sign(expires);
  if (!signature) throw new Error("MATERI_SALES_PASSWORD / MATERI_SALES_SECRET belum diisi");
  (await cookies()).set(COOKIE, `${expires}.${signature}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: SALES_PATH, maxAge: MAX_AGE
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: SALES_PATH });
}

export async function hasSession() {
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value || "").split(".");
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  const expected = sign(expires);
  return !!expected && same(signature, expected);
}
