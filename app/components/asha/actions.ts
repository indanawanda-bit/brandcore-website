"use server";

export type ContactForm = { name: string; phone: string; company: string; need: "Dihubungi tim" | "Akun demo CorePR"; question: string; page: string };

/** Menyimpan kontak pengunjung ke Leads di ruang kerja sales (supabase/asha-lead.sql). Data ini tidak pernah dikirim ke AI. */
export async function sendContact(form: ContactForm): Promise<{ ok?: true; error?: string }> {
  const line = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);
  const down = "Belum tersimpan karena ada gangguan. Coba lagi, atau langsung chat admin lewat WhatsApp ya, Kak.";
  const { SALES_SUPABASE_URL: url, SALES_SUPABASE_ANON_KEY: anon, SALES_API_KEY: key } = process.env;
  if (!url || !anon || !key) return { error: down };
  const question = line(form.question, 300);
  const note = `Dari Asha di website. Minta: ${form.need === "Akun demo CorePR" ? form.need : "Dihubungi tim"}. Nama: ${line(form.name, 120)}.${question ? ` Pertanyaan terakhir: "${question}".` : ""} Halaman: ${line(form.page, 80)}`;
  try {
    const res = await fetch(`${url}/rest/v1/rpc/site_lead`, {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(15_000),
      headers: { apikey: anon, Authorization: `Bearer ${anon}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_key: key, p_name: line(form.name, 120), p_phone: line(form.phone, 40), p_company: line(form.company, 160), p_note: note })
    });
    const body = await res.json().catch(() => null);
    if (res.ok && body?.ok) return { ok: true };
    if (!res.ok) console.error("site_lead", res.status, body?.code);
    return { error: body?.error || down };
  } catch (e) {
    console.error("site_lead", e instanceof Error ? e.message : e);
    return { error: down };
  }
}
