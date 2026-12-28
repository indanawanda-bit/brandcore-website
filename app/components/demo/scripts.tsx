"use client";
import type { ReactNode } from "react";
import { Activity, Bell, CalendarDays, CheckCircle2, ChevronDown, Contact, Download, FileText, Globe, LayoutDashboard, Link2, Megaphone, Search, Send, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { rupiah } from "../../lib/catalog";

export const STAGE_W = 880;
export const STAGE_H = 520;
export type DemoState = Record<string, any>;
type Step = { at?: string; move?: number; click?: boolean; type?: { key: string; text: string }; set?: DemoState | ((s: DemoState) => DemoState); wait?: number };
type Script = { label: string; init: DemoState; poster: DemoState; steps: Step[]; render: (s: DemoState) => ReactNode };

const fav = (d: string) => `https://www.google.com/s2/favicons?domain=${d}&sz=64`;

/* Tier, DA, dan harga Press Release sama dengan katalog CorePR per 25 Desember 2026. Kalau harga di katalog berubah, samakan di sini. */
const MEDIA = [
  { n: "Kompas.com", d: "kompas.com", tier: "Tier 1", da: 93, pr: 3000000 },
  { n: "Detik.com", d: "detik.com", tier: "Tier 1", da: 93, pr: 3000000 },
  { n: "CNBC Indonesia", d: "cnbcindonesia.com", tier: "Tier 1", da: 58, pr: 2300000 },
  { n: "Bisnis.com", d: "bisnis.com", tier: "Tier 1", da: 64, pr: 1500000 },
  { n: "ANTARA", d: "antaranews.com", tier: "Tier 1", da: 76, pr: 1000000 },
  { n: "Kontan", d: "kontan.co.id", tier: "Tier 1", da: 61, pr: 1050000 },
  { n: "IDN Times", d: "idntimes.com", tier: "Tier 1", da: 77, pr: 1150000 }
];

/* ---------- Kerangka aplikasi CorePR ---------- */
const NAV: [string, typeof LayoutDashboard][] = [
  ["Overview", LayoutDashboard], ["Clients", Users], ["PR Management", Megaphone], ["PR Monitoring", Link2], ["PR Activities", Activity],
  ["PR Calendar", CalendarDays], ["Reputasi", Search], ["Publication Review", CheckCircle2], ["Media Relations", Contact], ["Social & CSR", Activity], ["Reports", FileText]
];
function Shell({ active, crumb, cart = 0, bell = 0, children }: { active: string; crumb?: string; cart?: number; bell?: number; children: ReactNode }) {
  return <div className="cp">
    <aside className="cp-side">
      <div className="cp-brand"><span className="cp-mark"><img src="https://apps.brandcore.id/brandcore-logo-transparent.png" alt="" width="138" height="155" /></span><span><b>CorePR</b><small>BY BRANDCORE</small></span></div>
      <div className="cp-ws"><span className="cp-ws-i">B</span><span><b>BrandCore Demo</b><small>Organization workspace</small></span><ChevronDown size={12} /></div>
      <div className="cp-label">WORKSPACE</div>
      {NAV.map(([l, I]) => <div key={l} data-t={"nav-" + l} className={"cp-nav" + (active === l ? " on" : "")}><I size={14} />{l}</div>)}
    </aside>
    <section className="cp-main">
      <header className="cp-top"><span>Workspace <i>/</i> <b>{crumb || active}</b></span>
        <span className="cp-top-act">
          <span className="cp-ib" data-t="cart"><ShoppingCart size={15} />{cart > 0 && <em>{cart}</em>}</span>
          <span className="cp-ib" data-t="bell"><Bell size={15} />{bell > 0 && <em>{bell}</em>}</span>
          <span className="cp-av">AS</span>
        </span>
      </header>
      <div className="cp-body">{children}</div>
    </section>
  </div>;
}
const Logo = ({ d, n }: { d: string; n: string }) => <span className="cp-logo"><span>{n.slice(0, 2).toUpperCase()}</span><img src={fav(d)} alt={"Logo " + n} width="16" height="16" /></span>;
const Pill = ({ tone, children }: { tone: "ok" | "wait" | "bad" | "info" | "muted"; children: ReactNode }) => <span className={"cp-pill " + tone}>{children}</span>;
const Toast = ({ text }: { text?: string }) => text ? <div className="cp-toast"><CheckCircle2 size={14} />{text}</div> : null;

/* ---------- Layar ---------- */
function Catalog({ s }: { s: DemoState }) {
  const rows = MEDIA.filter(m => !s.search || m.n.toLowerCase().includes(String(s.search).toLowerCase()) || s.search.length < 3);
  return <>
    <div className="cp-head"><div><div className="cp-title">Media Online</div><p>Pilih media, lihat harga, lalu pesan langsung.</p></div><span className="cp-btn ghost">Pesanan Saya</span></div>
    <div className="cp-tabs">{["Semua", "Tier 1", "Tier 2", "Tier 3"].map((t, i) => <span key={t} className={i === 0 ? "on" : ""}>{t}</span>)}</div>
    <div className="cp-tool"><span className="cp-search" data-t="search"><Search size={13} />{s.search || <i>Cari nama atau domain media…</i>}</span><span className="cp-select">Semua Wilayah <ChevronDown size={11} /></span></div>
    <table className="cp-table">
      <thead><tr><th>Media</th><th>Tier</th><th className="r">DA</th><th className="r">Press Release</th><th /></tr></thead>
      <tbody>{rows.slice(0, 6).map((m, i) => { const on = (s.picked || []).includes(i); return <tr key={m.d} className={on ? "sel" : ""}>
        <td><span className="cp-media"><Logo d={m.d} n={m.n} />{m.n}</span></td><td><span className="cp-tier">{m.tier}</span></td><td className="r">{m.da}</td><td className="r">{rupiah(m.pr)}</td>
        <td className="r"><span data-t={"pick-" + i} className={"cp-pick" + (on ? " on" : "")}>{on ? "Dipilih" : "Pilih"}</span></td>
      </tr>; })}</tbody>
    </table>
  </>;
}
function Cart({ s }: { s: DemoState }) {
  const items = (s.picked || []).map((i: number) => MEDIA[i]);
  return <>
    <div className="cp-head"><div><div className="cp-title">Keranjang Belanja</div><p>{items.length} media dipilih · layanan Press Release</p></div></div>
    <div className="cp-cart">
      <div className="cp-card">{items.map((m: typeof MEDIA[number]) => <div className="cp-line" key={m.d}><span className="cp-media"><Logo d={m.d} n={m.n} />{m.n}</span><span className="cp-muted">Press Release</span><b>{rupiah(m.pr)}</b></div>)}</div>
      <div className="cp-card cp-pay">
        <b>Pilih cara bayar</b>
        <span data-t="qris" className={"cp-opt" + (s.method === "qris" ? " on" : "")}>QRIS</span>
        <span className={"cp-opt" + (s.method === "bca" ? " on" : "")}>Transfer Bank BCA</span>
        <div className="cp-total"><span>Total pembayaran</span><b>{rupiah(items.reduce((sum: number, m: typeof MEDIA[number]) => sum + m.pr, 0))}</b></div>
        <span data-t="pay" className="cp-btn">Lanjutkan Pembayaran</span>
      </div>
    </div>
    <Toast text={s.toast} />
  </>;
}
function Orders({ s }: { s: DemoState }) {
  const items = [0, 1, 2, 3, 4].map(i => MEDIA[i]);
  return <>
    <div className="cp-head"><div><div className="cp-title">Status Publikasi</div><p>Rilis: Peluncuran layanan baru</p></div><Pill tone="ok">{s.live || 0} dari {items.length} tayang</Pill></div>
    <div className="cp-progress"><span style={{ width: ((s.live || 0) / items.length) * 100 + "%" }} /></div>
    <table className="cp-table">
      <thead><tr><th>Media</th><th>Status</th><th>Tautan</th></tr></thead>
      <tbody>{items.map((m, i) => { const ok = i < (s.live || 0); return <tr key={m.d} className={ok ? "flash" : ""}><td><span className="cp-media"><Logo d={m.d} n={m.n} />{m.n}</span></td>
        <td>{ok ? <Pill tone="ok">Tayang</Pill> : <Pill tone="wait">Proses</Pill>}</td><td className="cp-link">{ok ? m.d + "/read/2026/…" : <span className="cp-muted">Menunggu</span>}</td></tr>; })}</tbody>
    </table>
  </>;
}
function Report({ s }: { s: DemoState }) {
  const bars = [3, 5, 4, 8, 6, 9, 12];
  return <>
    <div className="cp-head"><div><div className="cp-title">Laporan Publikasi</div><p>Periode: 7 hari terakhir</p></div><span data-t="pdf" className="cp-btn"><Download size={13} /> Unduh PDF</span></div>
    <div className="cp-kpis">{[["Publikasi tayang", "47"], ["Media", "32"], ["Sentimen positif", "86%"], ["Jangkauan", "12,4 jt"]].map(([k, v]) => <div key={k} className="cp-kpi"><small>{k}</small><b>{v}</b></div>)}</div>
    <div className="cp-card cp-chart"><div className="cp-chart-h"><b>Publikasi per hari</b><span className="cp-muted">Sen – Min</span></div>
      <div className="cp-bars">{bars.map((v, i) => <span key={i} style={{ height: (s.grow ? v * 9 : 6) + "px", transitionDelay: i * 70 + "ms" }} />)}</div></div>
    <Toast text={s.toast} />
  </>;
}
function Editor({ s }: { s: DemoState }) {
  return <>
    <div className="cp-head"><div><div className="cp-title">Press Release Baru</div><p>Draf · PR Management</p></div><Pill tone={s.approved ? "ok" : "muted"}>{s.approved ? "Disetujui" : "Draf"}</Pill></div>
    <div className="cp-card cp-form">
      <label>Judul</label><div className="cp-input" data-t="title">{s.title}<i className="caret" /></div>
      <label>Isi rilis</label><div className="cp-input tall" data-t="body">{s.body}</div>
      <div className="cp-row"><span className="cp-chip">Ekonomi</span><span className="cp-chip">Bisnis</span><span className="cp-chip">Teknologi</span></div>
      <div className="cp-row end"><span className="cp-btn ghost">Simpan draf</span><span data-t="send" className="cp-btn"><Send size={13} /> Kirim untuk review</span></div>
    </div>
    <Toast text={s.toast} />
  </>;
}
const FEED = [
  { m: "Kompas.com", d: "kompas.com", t: "Brand lokal perluas pasar ke Asia Tenggara", s: "ok" },
  { m: "Detik.com", d: "detik.com", t: "Peluncuran layanan baru disambut positif pelaku UMKM", s: "ok" },
  { m: "Kontan", d: "kontan.co.id", t: "Analis menilai strategi ekspansi masih perlu diuji", s: "muted" },
  { m: "Bisnis.com", d: "bisnis.com", t: "Keluhan layanan pelanggan ramai di media sosial", s: "bad" },
  { m: "ANTARA", d: "antaranews.com", t: "Perusahaan umumkan program CSR pendidikan", s: "ok" }
] as const;
function Monitoring({ s }: { s: DemoState }) {
  const n = s.feed || 0;
  return <>
    <div className="cp-head"><div><div className="cp-title">Reputasi</div><p>Pantau pemberitaan berdasarkan kata kunci</p></div></div>
    <div className="cp-tool"><span className="cp-search wide" data-t="kw"><Search size={13} />{s.kw || <i>Tambah kata kunci…</i>}</span><span data-t="kw-add" className="cp-btn">Pantau</span></div>
    <div className="cp-split">
      <div className="cp-card cp-feed">{FEED.slice(0, n).map(f => <div className="cp-feed-i" key={f.t}><Logo d={f.d} n={f.m} /><span><b>{f.t}</b><small>{f.m} · baru saja</small></span><Pill tone={f.s === "ok" ? "ok" : f.s === "bad" ? "bad" : "muted"}>{f.s === "ok" ? "Positif" : f.s === "bad" ? "Negatif" : "Netral"}</Pill></div>)}
        {n === 0 && <p className="cp-empty">Belum ada artikel. Tambahkan kata kunci untuk mulai memantau.</p>}</div>
      <div className="cp-card cp-senti"><b>Sentimen</b>
        {[["Positif", "ok", 64], ["Netral", "muted", 22], ["Negatif", "bad", 14]].map(([l, t, v]) => <div key={l as string} className="cp-senti-r"><span>{l}</span><span className={"cp-meter " + t}><i style={{ width: (n ? v : 0) + "%" }} /></span><b>{n ? v + "%" : "–"}</b></div>)}
        <div className="cp-muted cp-small">{n} artikel ditemukan</div></div>
    </div>
  </>;
}
// Meniru menu Reputasi > Penanganan Isu di aplikasi. Kalau halaman itu berubah, ubah juga di sini.
const ISSUE = { title: "Keluhan antrean panjang saat promo", date: "Mulai 3 Feb 2027" };
function Issues({ s }: { s: DemoState }) {
  const done = s.done || 0;
  if (!s.issue) return <>
    <div className="cp-head"><div><div className="cp-title">Berita</div><p>Berita negatif yang perlu ditanggapi</p></div></div>
    <div className="cp-feed">{["Pelanggan Keluhkan Antrean Panjang saat Promo", "Antrean Promo Mengular di Sejumlah Gerai"].map((t, i) => <div key={t} className="cp-neg"><span><b>{t}</b><small>{i ? "Media Contoh B" : "Media Contoh A"} · 3 Feb 2027</small></span><Pill tone="bad">Negatif</Pill><span data-t={"make-" + i} className="cp-btn">Jadikan isu</span></div>)}</div>
  </>;
  return <>
    <div className="cp-head"><div><div className="cp-title">{ISSUE.title}</div><p>Penanganan Isu · {ISSUE.date}</p></div><Pill tone="bad">Bahaya Tinggi</Pill></div>
    <div className="cp-split">
      <div className="cp-card cp-check"><b>Langkah respons <span className="cp-muted">{done} dari 4 selesai</span></b>{["Kumpulkan fakta di lapangan", "Tunjuk satu juru bicara", "Lengkapi pernyataan singkat", "Kirim pernyataan ke media"].map((t, i) => <div key={t} data-t={"task-" + i} className={"cp-task" + (i < done ? " done" : "")}><span className="cp-box">{i < done && <CheckCircle2 size={13} />}</span>{t}</div>)}</div>
      <div className="cp-card cp-chart"><div className="cp-chart-h"><b>Sebelum dan sesudah ditanggapi</b></div>
        <div className="cp-ba"><span><small>14 hari sebelum</small><b>5</b></span><span><small>14 hari sesudah</small><b>{s.draw ? "1" : "–"}</b></span></div>
        <svg viewBox="0 0 300 90" className="cp-line-chart"><line x1="150" y1="4" x2="150" y2="86" className="cp-cut" /><path className={s.draw ? "draw" : ""} d="M0 86 L105 86 L125 16 L145 86 L210 86 L225 70 L240 86 L300 86" /></svg></div>
    </div>
    <div className="cp-card cp-say"><b>Pernyataan singkat</b><p>Kami memahami kekecewaan pelanggan yang mengantre lama. Kasir tambahan sudah dibuka di semua gerai, dan perkembangan berikutnya akan kami sampaikan secara terbuka.</p><div className="cp-row"><span className="cp-btn ghost">Salin</span><span className="cp-btn ghost">Kirim ke tim lewat WA</span><span className="cp-btn ghost">Unduh PDF</span></div></div>
  </>;
}
function Calendar({ s }: { s: DemoState }) {
  const ev: Record<number, string> = s.events || {};
  return <>
    <div className="cp-head"><div><div className="cp-title">PR Calendar</div><p>Februari 2027</p></div><span data-t="add" className="cp-btn">+ Agenda</span></div>
    <div className="cp-cal">{["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map(d => <b key={d}>{d}</b>)}
      {Array.from({ length: 28 }, (_, i) => <div key={i} data-t={"day-" + (i + 1)} className={"cp-day" + (s.pick === i + 1 ? " pick" : "")}><small>{i + 1}</small>{ev[i + 1] && <span className="cp-ev">{ev[i + 1]}</span>}</div>)}
    </div>
  </>;
}
function Overview({ s }: { s: DemoState }) {
  const long = s.range === 30;
  return <>
    <div className="cp-head"><div><div className="cp-title">Overview</div><p>Ringkasan kinerja komunikasi</p></div><span className="cp-seg"><span data-t="r7" className={!long ? "on" : ""}>7 hari</span><span data-t="r30" className={long ? "on" : ""}>30 hari</span></span></div>
    <div className="cp-kpis">{[["Publikasi tayang", long ? "128" : "47"], ["Share of voice", long ? "34%" : "29%"], ["Sentimen positif", long ? "82%" : "86%"], ["Jangkauan", long ? "41,2 jt" : "12,4 jt"]].map(([k, v]) => <div key={k} className="cp-kpi"><small>{k}</small><b>{v}</b><span className="cp-up"><TrendingUp size={11} /> naik</span></div>)}</div>
    <div className="cp-card cp-chart"><div className="cp-chart-h"><b>Tren pemberitaan</b><span className="cp-muted">{long ? "30 hari" : "7 hari"}</span></div>
      <svg viewBox="0 0 600 150" className="cp-line-chart big"><path key={s.range} className="draw" d={long ? "M0 120 L50 110 L100 115 L150 95 L200 90 L250 80 L300 85 L350 60 L400 55 L450 45 L500 40 L550 30 L600 22" : "M0 110 L100 95 L200 100 L300 70 L400 75 L500 45 L600 35"} /></svg></div>
  </>;
}
function Social({ s }: { s: DemoState }) {
  return <>
    <div className="cp-head"><div><div className="cp-title">Social & CSR</div><p>Jadwalkan konten kampanye</p></div><Pill tone={s.scheduled ? "ok" : "muted"}>{s.scheduled ? "Terjadwal" : "Draf"}</Pill></div>
    <div className="cp-split">
      <div className="cp-card cp-form"><label>Caption</label><div className="cp-input tall" data-t="cap">{s.cap}</div>
        <div className="cp-imgph">Visual kampanye</div>
        <div className="cp-row">{["Instagram", "LinkedIn", "X"].map(p => <span key={p} className={"cp-chip" + ((s.ch || []).includes(p) ? " on" : "")} data-t={"ch-" + p}>{p}</span>)}</div>
        <div className="cp-row end"><span data-t="sched" className="cp-btn">Jadwalkan</span></div></div>
      <div className="cp-card cp-senti"><b>Kinerja kampanye</b>{[["Jangkauan", s.scheduled ? "182 rb" : "–"], ["Interaksi", s.scheduled ? "9,6 rb" : "–"], ["Klik tautan", s.scheduled ? "2,1 rb" : "–"]].map(([k, v]) => <div className="cp-line" key={k}><span className="cp-muted">{k}</span><b>{v}</b></div>)}</div>
    </div>
    <Toast text={s.toast} />
  </>;
}

/* Halaman di luar CorePR: hasil pencarian Google dan percakapan WhatsApp */
function Browser({ url, children }: { url: string; children: ReactNode }) {
  return <div className="br"><div className="br-bar"><span className="br-dots"><i /><i /><i /></span><span className="br-url"><Globe size={12} /> {url}</span></div><div className="br-body">{children}</div></div>;
}
function Serp({ s }: { s: DemoState }) {
  const results = ["Kompetitor A – Layanan digital PR", "Portal Direktori Agency", "Kompetitor B – Jasa publikasi", "Forum diskusi pemasaran"];
  const pos = s.pos ?? 4;
  const list = [...results]; list.splice(pos, 0, "BRAND");
  return <Browser url="google.com/search">
    <div className="serp-q" data-t="q"><Search size={14} />{s.q}<i className="caret" /></div>
    <div className="serp-split">
      <div className="serp-list">{list.map(r => r === "BRAND" ? <div key="b" className="serp-r me"><small>www.brand-anda.example</small><b>Brand Anda – Solusi terpercaya untuk bisnis</b><p>Halaman yang dioptimasi: cepat, relevan, dan menjawab pertanyaan pencari.</p></div> : <div key={r} className="serp-r"><small>contoh-situs.com</small><b>{r}</b><p>Deskripsi hasil pencarian contoh.</p></div>)}</div>
      <div className="serp-side"><b>Posisi rata-rata</b><div className="serp-big">#{pos + 1}</div><svg viewBox="0 0 200 80" className="cp-line-chart"><path className={s.draw ? "draw" : ""} d="M0 70 L40 66 L80 58 L120 40 L160 24 L200 10" /></svg><small className="cp-muted">Klik organik naik</small></div>
    </div>
  </Browser>;
}
function Chat({ s }: { s: DemoState }) {
  return <div className="chat">
    <div className="chat-top"><span className="cp-mark"><img src="https://apps.brandcore.id/brandcore-logo-transparent.png" alt="" width="138" height="155" /></span><span><b>BrandCore Indonesia</b><small>Akun bisnis</small></span></div>
    <div className="chat-body">
      {(s.msgs || []).map((m: { me: boolean; t: string }, i: number) => <div key={i} className={"chat-b" + (m.me ? " me" : "")}>{m.t}</div>)}
      {s.typingThem && <div className="chat-b typing"><i /><i /><i /></div>}
    </div>
    <div className="chat-in" data-t="chat-in">{s.draft || <i>Ketik pesan</i>}<span data-t="chat-send" className="chat-send"><Send size={14} /></span></div>
  </div>;
}

/* ---------- Skenario ---------- */
const distribution: Script = {
  label: "Animasi ilustrasi CorePR: memilih media, membayar, memantau status tayang, dan membuka laporan",
  init: { screen: "catalog", picked: [], search: "", live: 0 },
  poster: { screen: "orders", picked: [0, 1, 2], live: 3 },
  steps: [
    { at: "search", click: true, wait: 200 }, { type: { key: "search", text: "kompas" }, wait: 500 }, { set: { search: "" }, wait: 300 },
    { at: "pick-0", click: true, set: s => ({ picked: [...s.picked, 0] }), wait: 350 },
    { at: "pick-1", click: true, set: s => ({ picked: [...s.picked, 1] }), wait: 350 },
    { at: "pick-2", click: true, set: s => ({ picked: [...s.picked, 2] }), wait: 500 },
    { at: "cart", click: true, set: { screen: "cart" }, wait: 700 },
    { at: "qris", click: true, set: { method: "qris" }, wait: 400 },
    { at: "pay", click: true, set: { toast: "Pembayaran diterima. Pesanan diproses." }, wait: 1300 },
    { at: "nav-PR Monitoring", click: true, set: { screen: "orders", toast: "" }, wait: 700 },
    { set: { live: 1 }, wait: 700 }, { set: { live: 2 }, wait: 700 }, { set: { live: 3 }, wait: 700 }, { set: { live: 4 }, wait: 700 }, { set: { live: 5 }, wait: 1000 },
    { at: "nav-Reports", click: true, set: { screen: "report", grow: false }, wait: 300 }, { set: { grow: true }, wait: 1100 },
    { at: "pdf", click: true, set: { toast: "Laporan PDF siap diunduh" }, wait: 1500 }
  ],
  render: s => {
    const map: Record<string, [string, string, ReactNode]> = {
      catalog: ["PR Management", "Marketplace Media", <Catalog s={s} />],
      cart: ["PR Management", "Keranjang", <Cart s={s} />],
      orders: ["PR Monitoring", "Status Publikasi", <Orders s={s} />],
      report: ["Reports", "Reports", <Report s={s} />]
    };
    const [a, c, body] = map[s.screen];
    return <Shell active={a} crumb={c} cart={s.screen === "catalog" || s.screen === "cart" ? (s.picked || []).length : 0}>{body}</Shell>;
  }
};
const pressRelease: Script = {
  label: "Animasi ilustrasi: menulis press release di CorePR lalu mengirimkannya ke media",
  init: { screen: "editor", title: "", body: "", approved: false, picked: [], live: 0 },
  poster: { screen: "editor", title: "BrandCore Luncurkan Layanan Monitoring Media Berbasis AI", body: "Jakarta – BrandCore Indonesia memperkenalkan layanan baru yang membantu perusahaan memantau pemberitaan secara real time…", approved: true },
  steps: [
    { at: "title", click: true, wait: 200 }, { type: { key: "title", text: "BrandCore Luncurkan Layanan Monitoring Media Berbasis AI" }, wait: 300 },
    { at: "body", click: true, wait: 200 }, { type: { key: "body", text: "Jakarta – BrandCore Indonesia memperkenalkan layanan baru yang membantu perusahaan memantau pemberitaan secara real time dan menyusun laporan dalam hitungan menit." }, wait: 400 },
    { at: "send", click: true, set: { toast: "Naskah dikirim untuk review" }, wait: 1100 }, { set: { approved: true, toast: "Naskah disetujui editor BrandCore" }, wait: 1200 },
    { at: "nav-PR Management", click: true, set: { screen: "catalog", toast: "" }, wait: 600 },
    { at: "pick-0", click: true, set: s => ({ picked: [...s.picked, 0] }), wait: 300 }, { at: "pick-3", click: true, set: s => ({ picked: [...s.picked, 3] }), wait: 300 }, { at: "pick-4", click: true, set: s => ({ picked: [...s.picked, 4] }), wait: 600 },
    { at: "nav-PR Monitoring", click: true, set: { screen: "orders" }, wait: 600 }, { set: { live: 1 }, wait: 600 }, { set: { live: 2 }, wait: 600 }, { set: { live: 3 }, wait: 1200 }
  ],
  render: s => s.screen === "editor" ? <Shell active="PR Management" crumb="Press Release Baru"><Editor s={s} /></Shell>
    : s.screen === "catalog" ? <Shell active="PR Management" crumb="Marketplace Media" cart={s.picked.length}><Catalog s={s} /></Shell>
    : <Shell active="PR Monitoring" crumb="Status Publikasi"><Orders s={s} /></Shell>
};
const monitoring: Script = {
  label: "Animasi ilustrasi: memantau pemberitaan dengan kata kunci dan membaca sentimen di CorePR",
  init: { kw: "", feed: 0 }, poster: { kw: "Brand Anda", feed: 5 },
  steps: [
    { at: "kw", click: true, wait: 200 }, { type: { key: "kw", text: "Brand Anda" }, wait: 300 }, { at: "kw-add", click: true, wait: 400 },
    { set: { feed: 1 }, wait: 600 }, { set: { feed: 2 }, wait: 600 }, { set: { feed: 3 }, wait: 600 }, { set: { feed: 4 }, wait: 600 }, { set: { feed: 5 }, wait: 1200 },
    { at: "nav-Publication Review", click: true, wait: 900 }
  ],
  render: s => <Shell active="Reputasi"><Monitoring s={s} /></Shell>
};
const reputation: Script = {
  label: "Animasi ilustrasi: berita negatif dijadikan isu, lalu langkah responsnya dikerjakan satu per satu di Penanganan Isu CorePR",
  init: { issue: false, done: 0, draw: false }, poster: { issue: true, done: 2, draw: true },
  steps: [
    { at: "make-0", click: true, set: { issue: true }, wait: 700 },
    { at: "task-0", click: true, set: { done: 1 }, wait: 500 }, { at: "task-1", click: true, set: { done: 2 }, wait: 500 }, { at: "task-2", click: true, set: { done: 3 }, wait: 500 }, { at: "task-3", click: true, set: { done: 4 }, wait: 500 }, { set: { draw: true }, wait: 1800 }
  ],
  render: s => <Shell active="Reputasi" crumb={s.issue ? "Penanganan Isu" : "Berita"}><Issues s={s} /></Shell>
};
const calendar: Script = {
  label: "Animasi ilustrasi: menyusun rencana komunikasi di PR Calendar CorePR",
  init: { events: {}, pick: 0 }, poster: { events: { 4: "Brief strategi", 10: "Rilis peluncuran", 17: "Media gathering", 26: "Laporan bulanan" } },
  steps: [
    { at: "day-4", click: true, set: s => ({ pick: 4, events: { ...s.events, 4: "Brief strategi" } }), wait: 600 },
    { at: "day-10", click: true, set: s => ({ pick: 10, events: { ...s.events, 10: "Rilis peluncuran" } }), wait: 600 },
    { at: "day-17", click: true, set: s => ({ pick: 17, events: { ...s.events, 17: "Media gathering" } }), wait: 600 },
    { at: "day-26", click: true, set: s => ({ pick: 26, events: { ...s.events, 26: "Laporan bulanan" } }), wait: 900 },
    { at: "nav-PR Activities", click: true, set: { pick: 0 }, wait: 900 }
  ],
  render: s => <Shell active="PR Calendar"><Calendar s={s} /></Shell>
};
const overview: Script = {
  label: "Animasi ilustrasi: dasbor Overview CorePR dengan tren pemberitaan",
  init: { range: 7 }, poster: { range: 30 },
  steps: [{ wait: 1400 }, { at: "r30", click: true, set: { range: 30 }, wait: 1800 }, { at: "r7", click: true, set: { range: 7 }, wait: 1600 }, { at: "nav-Reports", wait: 900 }],
  render: s => <Shell active="Overview"><Overview s={s} /></Shell>
};
const social: Script = {
  label: "Animasi ilustrasi: menjadwalkan konten kampanye dan melihat kinerjanya",
  init: { cap: "", ch: [], scheduled: false }, poster: { cap: "Hari ini kami resmi meluncurkan program beasiswa digital untuk 1.000 pelajar.", ch: ["Instagram", "LinkedIn"], scheduled: true },
  steps: [
    { at: "cap", click: true, wait: 200 }, { type: { key: "cap", text: "Hari ini kami resmi meluncurkan program beasiswa digital untuk 1.000 pelajar." }, wait: 300 },
    { at: "ch-Instagram", click: true, set: s => ({ ch: [...s.ch, "Instagram"] }), wait: 300 }, { at: "ch-LinkedIn", click: true, set: s => ({ ch: [...s.ch, "LinkedIn"] }), wait: 400 },
    { at: "sched", click: true, set: { scheduled: true, toast: "Konten dijadwalkan untuk Senin, 09.00" }, wait: 2000 }
  ],
  render: s => <Shell active="Social & CSR"><Social s={s} /></Shell>
};
const seo: Script = {
  label: "Animasi ilustrasi: posisi website naik di hasil pencarian Google",
  init: { q: "", pos: 4, draw: false }, poster: { q: "jasa layanan terpercaya", pos: 0, draw: true },
  steps: [
    { at: "q", click: true, wait: 200 }, { type: { key: "q", text: "jasa layanan terpercaya" }, wait: 700 },
    { set: { draw: true }, wait: 700 }, { set: { pos: 3 }, wait: 900 }, { set: { pos: 2 }, wait: 900 }, { set: { pos: 1 }, wait: 900 }, { set: { pos: 0 }, wait: 1600 }
  ],
  render: s => <Serp s={s} />
};
const chat: Script = {
  label: "Animasi ilustrasi: percakapan konsultasi dengan tim BrandCore lewat WhatsApp",
  init: { msgs: [], draft: "" },
  poster: { msgs: [{ me: true, t: "Halo BrandCore, kami ingin publikasi peluncuran produk di media nasional." }, { me: false, t: "Halo! Terima kasih sudah menghubungi BrandCore. Boleh kami tahu target media dan jadwal peluncurannya?" }] },
  steps: [
    { at: "chat-in", click: true, wait: 200 }, { type: { key: "draft", text: "Halo BrandCore, kami ingin publikasi peluncuran produk di media nasional." }, wait: 300 },
    { at: "chat-send", click: true, set: s => ({ msgs: [...s.msgs, { me: true, t: s.draft }], draft: "" }), wait: 500 },
    { set: { typingThem: true }, wait: 1500 },
    { set: s => ({ typingThem: false, msgs: [...s.msgs, { me: false, t: "Halo! Terima kasih sudah menghubungi BrandCore. Boleh kami tahu target media dan jadwal peluncurannya?" }] }), wait: 2000 }
  ],
  render: s => <Chat s={s} />
};

export const SCRIPTS = { distribution, pressRelease, monitoring, reputation, calendar, overview, social, seo, chat };
export type ScriptName = keyof typeof SCRIPTS;
