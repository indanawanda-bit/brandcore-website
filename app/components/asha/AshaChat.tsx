"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SendHorizontal, X } from "lucide-react";
import "./asha.css";
import Asha, { type AshaMood } from "./Asha";
import { sendContact, type ContactForm } from "./actions";
import { ArrowRight, WhatsApp } from "../Icons";
import { MediaLogo } from "../MediaCard";
import MediaDialog, { type DialogState } from "../MediaDialog";
import { place, rupiah, type CatalogMedia } from "../../lib/catalog";
import { WA_URL } from "../../lib/seo";

type Message = { role: "user" | "assistant"; text: string; links?: { label: string; href: string }[]; media?: CatalogMedia[]; contact?: boolean };
type Need = ContactForm["need"];

const EXAMPLES = ["Berapa harga Press Release di detik.com?", "Media apa yang cocok untuk budget Rp1 juta?", "Apa bedanya paket CorePR?", "Berapa lama sampai berita tayang?"];
const STORE = "asha-chat";

/* Basa-basi dijawab langsung di browser: cepat dan tidak memakai jatah AI. */
const CALL = "(?:\\s+(?:kakak|kak|ka|min|admin|asha|semua|juga|ya|dong|there|banyak|sekali|so much))*";
const CHAT: [string, string, AshaMood][] = [
  ["(?:ha+l+o+w?|ha+i+|he+y+|hello|hi|p|ping|tes|test|permisi|asha|assalamu ?'?alaikum(?: wr ?wb)?|(?:selamat )?(?:pagi|siang|sore|malam)|good (?:morning|afternoon|evening))", "Halo juga, Kak! Lagi butuh apa nih: publikasi di media, harga, atau mau kenalan sama CorePR?", "hello"],
  ["(?:(?:ha+l+o+|ha+i+)\\s+)?(?:(?:kamu|ini) siapa|siapa (?:kamu|ini|nama\\w*|asha)|(?:kamu )?bisa apa(?: aja| saja)?|who are you)", "Aku Asha, asisten AI BrandCore. Aku bisa bantu soal layanan, harga, pilihan media, dan aplikasi CorePR. Kalau butuh ngobrol sama tim, tinggal tekan Minta dihubungi.", "hello"],
  ["(?:oke?\\s+|sip\\s+)?(?:makasih|makasi|terima ?kasih|thanks?|thank you|thx|mantap|keren|bagus)", "Sama-sama, Kak! Panggil aku lagi kapan aja.", "happy"],
  ["(?:ok(?:e|ay)?|sip|siap|baik)", "Siap, Kak! Ada lagi yang mau ditanyakan?", "happy"]
];
const smallTalk = (text: string) => { const t = text.replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim(); return CHAT.find(([re]) => new RegExp(`^${re}${CALL}$`, "i").test(t)); };

/** Asha, asisten AI untuk pengunjung website. Jawabannya disusun di /api/asha dari data website dan katalog. */
export default function AshaChat() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mood, setMood] = useState<AshaMood>("idle");
  const [form, setForm] = useState<Need | null>(null);
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  /* Percakapan bertahan selama tab terbuka, supaya tidak hilang saat pindah halaman. */
  useEffect(() => { try { const m = JSON.parse(sessionStorage.getItem(STORE) || "[]"); if (Array.isArray(m)) setMessages(m); } catch { /* mulai kosong */ } }, []);
  useEffect(() => { if (messages.length) try { sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-20))); } catch { /* penyimpanan penuh atau dimatikan */ } }, [messages]);
  /* Di HP papan ketik tidak langsung dibuka supaya contoh pertanyaan tetap terlihat. */
  useEffect(() => { if (open && window.matchMedia("(min-width: 701px)").matches) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    const list = listRef.current;
    if (!list || !open) return;
    // Pesan yang tidak menjawab pertanyaan (konfirmasi formulir) ditampilkan sendiri; selain itu mulai dari pertanyaannya.
    const alone = messages.length > 1 && messages.slice(-2).every(m => m.role === "assistant");
    const target = form ? list.querySelector<HTMLElement>(".as-form") : [...list.querySelectorAll<HTMLElement>(alone ? ".as-bot" : ".as-me")].pop();
    if (target) list.scrollTo({ top: target.offsetTop - 12, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [messages, busy, open, form]);
  useEffect(() => { if (mood === "idle") return; const t = setTimeout(() => setMood("idle"), 4000); return () => clearTimeout(t); }, [mood, messages]);

  const say = (...m: Message[]) => setMessages(all => [...all, ...m]);
  function close() { setOpen(false); setTimeout(() => openRef.current?.focus()); }

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    setInput(""); setForm(null);
    const chat = smallTalk(text);
    if (chat) { setMood(chat[2]); say({ role: "user", text }, { role: "assistant", text: chat[1] }); return; }
    const history = messages.slice(-6).map(m => ({ role: m.role, text: m.text, media: m.media?.map(x => x.name) }));
    say({ role: "user", text });
    setBusy(true);
    try {
      const res = await fetch("/api/asha", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: text, history }), signal: AbortSignal.timeout(48_000) });
      const json = await res.json().catch(() => ({}));
      say({ role: "assistant", text: json.answer || json.error || "Aduh, aku lagi ada gangguan. Coba lagi sebentar ya, Kak.", links: json.links, media: json.media, contact: json.contact || !res.ok });
      if (res.ok) setMood("happy");
    } catch {
      say({ role: "assistant", text: "Aku nggak bisa nyambung, Kak. Cek internetnya dulu, terus coba lagi ya.", contact: true });
    }
    setBusy(false);
  }
  const submit = (e: FormEvent) => { e.preventDefault(); void ask(input); };
  const lastQuestion = [...messages].reverse().find(m => m.role === "user")?.text || "";
  const wa = `${WA_URL}?text=${encodeURIComponent(`Halo BrandCore, saya dari website.${lastQuestion && !smallTalk(lastQuestion) ? ` Saya mau tanya: ${lastQuestion}` : ""}`)}`;
  const contacts = <>
    <button type="button" className="as-chip" onClick={() => setForm("Dihubungi tim")}>Minta dihubungi</button>
    <a className="as-chip" href={wa} target="_blank" rel="noopener noreferrer"><WhatsApp size={16} /> WhatsApp</a>
  </>;

  return <>
    <button ref={openRef} type="button" className="as-open" hidden={open} aria-expanded={open} aria-controls="asha" onClick={() => { setMood("hello"); setOpen(true); }}><Asha size={44} /><span className="fp-tip">Tanya Asha</span></button>
    {open && <section className="as" id="asha" role="dialog" aria-label="Asha, asisten BrandCore" onKeyDown={e => { if (e.key === "Escape" && !dialog) close(); }}>
      <header className="as-head"><Asha size={46} mood={busy ? "think" : mood} /><div><h2>Asha</h2><p>Asisten AI BrandCore</p></div><button type="button" className="as-close" aria-label="Tutup chat" onClick={close}><X size={20} /></button></header>
      <div className="as-list" ref={listRef} aria-live="polite">
        {!messages.length && <div className="as-start">
          <div className="as-hero"><Asha size={92} mood="hello" /><div><b>Halo Kak, aku Asha!</b><p>Tanya aja soal harga, pilihan media, layanan, atau CorePR.</p></div></div>
          {EXAMPLES.map(x => <button type="button" key={x} onClick={() => void ask(x)}>{x}<ArrowRight size={15} aria-hidden="true" /></button>)}
        </div>}
        {messages.map((m, i) => m.role === "user" ? <div className="as-me" key={i}>{m.text}</div> : <div className="as-bot" key={i}>
          <div className="as-text">{m.text.split("\n").filter(l => l.trim()).map((l, n) => /^\s*- /.test(l) ? <p className="as-li" key={n}>{l.replace(/^\s*- /, "")}</p> : <p key={n}>{l}</p>)}</div>
          {!!m.media?.length && <ul className="as-media">{m.media.map(x => <li key={x.id}>
            <MediaLogo media={x} size={36} token={false} />
            <div><b title={x.name}>{x.name}</b><small>{/^Tier/.test(x.tier) ? `${x.tier} · ` : ""}{place(x)}</small></div>
            <button type="button" className="as-chip" onClick={() => setDialog({ media: x, view: "buy" })} aria-label={`Beli publikasi di ${x.name}`}>Beli</button>
            <dl><div><dt>Press Release</dt><dd>{x.pr != null ? rupiah(x.pr) : "–"}</dd></div><div><dt>Advertorial</dt><dd>{x.adv != null ? rupiah(x.adv) : "–"}</dd></div>{x.umkm != null && <div><dt>UMKM</dt><dd>{rupiah(x.umkm)}</dd></div>}</dl>
          </li>)}</ul>}
          {(!!m.links?.length || m.contact) && <div className="as-links">
            {m.links?.map(l => l.href.startsWith("/") ? <Link className="as-chip" key={l.href} href={l.href}>{l.label}</Link> : <a className="as-chip" key={l.href} href={l.href}>{l.label}</a>)}
            {m.contact && contacts}
          </div>}
        </div>)}
        {busy && <div className="as-wait" role="status"><Asha size={50} mood="think" /><span>Bentar ya, aku cek dulu…</span></div>}
        {form && <Contact need={form} question={lastQuestion} page={path} onCancel={() => setForm(null)} onDone={text => { setForm(null); setMood("happy"); say({ role: "assistant", text }); }} />}
      </div>
      <div className="as-foot">
        <div className="as-links"><button type="button" className="as-chip" onClick={() => setForm("Akun demo CorePR")}>Minta akun demo</button>{contacts}</div>
        <form className="as-ask" onSubmit={submit}><input ref={inputRef} value={input} maxLength={400} onChange={e => setInput(e.target.value)} placeholder="Mau tanya apa, Kak?" aria-label="Pertanyaan untuk Asha" /><button type="submit" aria-label="Kirim" disabled={busy || !input.trim()}><SendHorizontal size={17} /></button></form>
        <small>Asha pakai AI (Groq) dan bisa keliru. Jangan tulis data rahasia di chat. <Link href="/legal/privacy">Kebijakan Privasi</Link></small>
      </div>
    </section>}
    {dialog && <MediaDialog state={dialog} onClose={() => setDialog(null)} onBuy={() => setDialog({ ...dialog, view: "buy" })} />}
  </>;
}

function Contact({ need, question, page, onCancel, onDone }: { need: Need; question: string; page: string; onCancel: () => void; onDone: (text: string) => void }) {
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => { first.current?.focus({ preventScroll: true }); }, [need]);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget), get = (k: string) => String(data.get(k) || "");
    if (get("phone").replace(/\D/g, "").length < 9) { setError("Nomor WhatsApp belum lengkap. Contoh: 0812 3456 7890."); return; }
    setSending(true); setError("");
    const res = await sendContact({ name: get("name"), phone: get("phone"), company: get("company"), need, question, page }).catch(() => ({ error: "Belum terkirim. Cek internetnya, terus coba lagi ya, Kak." }) as { ok?: true; error?: string });
    if (res.ok) onDone(need === "Akun demo CorePR" ? "Udah aku catat, Kak! Tim BrandCore bakal menghubungi lewat WhatsApp buat kirim akses akun demonya." : "Udah aku catat, Kak! Tim BrandCore bakal menghubungi lewat WhatsApp.");
    else { setError(res.error || "Belum terkirim. Coba lagi ya, Kak."); setSending(false); }
  }
  return <form className="as-form" onSubmit={send}>
    <h3>{need === "Akun demo CorePR" ? "Minta akun demo CorePR" : "Minta dihubungi tim BrandCore"}</h3>
    <label htmlFor="as-name">Nama</label><input ref={first} id="as-name" name="name" maxLength={120} autoComplete="name" required />
    <label htmlFor="as-phone">Nomor WhatsApp</label><input id="as-phone" name="phone" type="tel" inputMode="tel" maxLength={30} autoComplete="tel" placeholder="0812 3456 7890" required />
    <label htmlFor="as-company">Perusahaan (opsional)</label><input id="as-company" name="company" maxLength={160} autoComplete="organization" />
    {error && <p className="as-error" role="alert">{error}</p>}
    <div className="as-links"><button type="submit" className="as-chip is-main" disabled={sending}>{sending ? "Mengirim…" : "Kirim"}</button><button type="button" className="as-chip" onClick={onCancel}>Batal</button></div>
    <small>Dengan mengirim, Kakak setuju dihubungi tim BrandCore lewat WhatsApp. Pertanyaan terakhir ikut dikirim supaya tim paham kebutuhannya.</small>
  </form>;
}
