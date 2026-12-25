"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SalesError, clearSalesCookie, newToken, salesApi, salesToken, setSalesCookie } from "../lib/sales-db";
import { SALES_PATH, endSession, passwordMatches, startSession } from "../lib/sales-session";
import { missingData, type Result } from "./types";

/** Pembatas sederhana per server: 10 kali salah dalam 10 menit, lalu tunggu. Akun juga dikunci sendiri di database. */
const WINDOW = 10 * 60 * 1000;
const LIMIT = 10;
const fails = new Map<string, { count: number; since: number }>();

async function limiter() {
  const h = await headers();
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  const now = Date.now();
  for (const [key, entry] of fails) if (now - entry.since > WINDOW) fails.delete(key);
  const entry = fails.get(ip) || { count: 0, since: now };
  return { blocked: entry.count >= LIMIT, fail: () => fails.set(ip, { ...entry, count: entry.count + 1 }), clear: () => fails.delete(ip) };
}
const TOO_MANY = "Terlalu banyak percobaan. Coba lagi 10 menit lagi.";
const message = (e: unknown) => e instanceof SalesError ? e.message : "Ada gangguan. Coba sekali lagi.";

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const limit = await limiter();
  if (limit.blocked) return TOO_MANY;
  const token = newToken();
  try {
    await salesApi("login", { email: String(form.get("email") || ""), password: String(form.get("password") || ""), token });
  } catch (e) {
    if (e instanceof SalesError && e.kind === "input") limit.fail();
    return message(e);
  }
  limit.clear();
  await setSalesCookie(token);
  redirect(SALES_PATH);
}

/** Password bersama yang lama: hanya membuka tab Materi. */
export async function loginMateri(_: string | null, form: FormData): Promise<string | null> {
  const limit = await limiter();
  if (limit.blocked) return TOO_MANY;
  if (!passwordMatches(String(form.get("password") || ""))) {
    limit.fail();
    await new Promise(r => setTimeout(r, 600));
    return "Password belum cocok. Periksa lagi, lalu coba sekali lagi.";
  }
  limit.clear();
  await startSession();
  redirect(`${SALES_PATH}/materi`);
}

export async function checkInvite(code: string): Promise<Result<{ name: string; email: string | null }>> {
  try {
    return { data: await salesApi<{ name: string; email: string | null }>("invite", { code }) };
  } catch (e) {
    return { error: message(e) };
  }
}

export async function activate(_: string | null, form: FormData): Promise<string | null> {
  const password = String(form.get("password") || "");
  if (password !== String(form.get("repeat") || "")) return "Kedua password belum sama.";
  const token = newToken();
  try {
    await salesApi("activate", { code: String(form.get("code") || ""), name: String(form.get("name") || ""), email: String(form.get("email") || ""), password, token });
  } catch (e) {
    return message(e);
  }
  await setSalesCookie(token);
  redirect(SALES_PATH);
}

export async function logout() {
  const token = await salesToken();
  if (token) await salesApi("logout", {}, token).catch(() => {});
  await clearSalesCookie();
  await endSession();
  redirect(SALES_PATH);
}

/** Hak akses tiap perintah diperiksa di database; daftar ini hanya menutup perintah masuk/aktivasi. */
const ALLOWED = new Set(["load", "board", "lead_get", "lead_save", "lead_status", "lead_delete", "activity_add", "activity_delete", "leads_import",
  "password", "name_save", "template_save", "member_active", "member_transfer", "target_save",
  "attendance_month", "attendance_mark", "attendance_out", "attendance_note", "attendance_limit", "attendance_fix"]);

export async function sales<T>(action: string, data: Record<string, unknown> = {}): Promise<Result<T>> {
  if (!ALLOWED.has(action)) return { error: "Perintah tidak dikenal." };
  if (action === "lead_save") {
    const missing = missingData({ name: String(data.name || ""), title: String(data.title || ""), company: String(data.company || "") });
    if (missing.length) return { error: `Lengkapi dulu ${missing.join(", ")}.` };
  }
  return run<T>(action, data);
}

/** Membuat akun baru atau tautan password baru. Kode hanya dikirim sekali ke layar admin; database menyimpan sidiknya. */
export async function invite(input: { id: string } | { name: string; email: string; role: "admin" | "sales" }): Promise<Result<{ code: string }>> {
  const code = newToken();
  const result = await run("id" in input ? "member_invite" : "member_add", { ...input, code });
  return result.error !== undefined ? result : { data: { code } };
}

async function run<T>(action: string, data: Record<string, unknown>): Promise<Result<T>> {
  try {
    return { data: await salesApi<T>(action, data, await salesToken()) };
  } catch (e) {
    return { error: message(e), signedOut: e instanceof SalesError && e.kind === "login" };
  }
}
