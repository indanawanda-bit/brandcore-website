"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SALES_PATH, endSession, passwordMatches, startSession } from "../lib/sales-session";

/** Pembatas sederhana per server: 10 kali salah dalam 10 menit, lalu tunggu. */
const WINDOW = 10 * 60 * 1000;
const LIMIT = 10;
const fails = new Map<string, { count: number; since: number }>();

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const h = await headers();
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  const now = Date.now();
  for (const [key, entry] of fails) if (now - entry.since > WINDOW) fails.delete(key);
  const entry = fails.get(ip) || { count: 0, since: now };
  if (entry.count >= LIMIT) return "Terlalu banyak percobaan. Coba lagi 10 menit lagi.";

  if (!passwordMatches(String(form.get("password") || ""))) {
    fails.set(ip, { ...entry, count: entry.count + 1 });
    await new Promise(r => setTimeout(r, 600));
    return "Password belum cocok. Periksa lagi, lalu coba sekali lagi.";
  }
  fails.delete(ip);
  await startSession();
  redirect(SALES_PATH);
}

export async function logout() {
  await endSession();
  redirect(SALES_PATH);
}
