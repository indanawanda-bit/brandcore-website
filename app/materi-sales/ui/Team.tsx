"use client";
import { ChevronLeft, ChevronRight, Copy, Plus } from "lucide-react";
import { useState, type FormEvent } from "react";
import { WhatsApp } from "../../components/Icons";
import { invite } from "../actions";
import { METRICS, addDays, dayOf, isOpen, monthName, relativeDay, rupiah, type BoardRow, type Member } from "../types";
import { Progress } from "./Home";
import Templates from "./Templates";
import { Drawer, Err, useDesk } from "./parts";

const hasScore = (b: BoardRow) => b.leads + b.contacted + b.demos + b.deals > 0;
type Link = { name: string; url: string };

export default function Team() {
  const { data, run, refresh } = useDesk();
  const [past, setPast] = useState<{ month: string; board: BoardRow[] } | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [panel, setPanel] = useState<"baru" | Member | null>(null);
  const [error, setError] = useState("");
  const month = past?.month || data.month;
  const board = past?.board || data.board;
  const move = async (dir: 1 | -1) => {
    const to = `${addDays(month, dir > 0 ? 32 : -1).slice(0, 7)}-01`;
    setError(""); setEditing(null);
    if (to === data.month) return setPast(null);
    const r = await run<{ month: string; board: BoardRow[] }>("board", { month: to });
    if (r.data) setPast(r.data); else setError(r.error || "");
  };
  return <>
    <div className="sw-head"><h1>Tim sales</h1><div className="sw-head-actions"><button type="button" className="btn btn-primary btn-sm" onClick={() => setPanel("baru")}><Plus size={18} aria-hidden="true" /> Tambah akun</button></div></div>

    <section className="sw-card" aria-labelledby="tm-target"><div className="sw-card-head"><h2 id="tm-target">Peringkat dan target</h2>
      <div className="sw-month"><button type="button" className="sw-icon" onClick={() => move(-1)} aria-label="Bulan sebelumnya"><ChevronLeft size={19} aria-hidden="true" /></button><b aria-live="polite">{monthName(month)}</b><button type="button" className="sw-icon" onClick={() => move(1)} aria-label="Bulan berikutnya"><ChevronRight size={19} aria-hidden="true" /></button></div></div>
      <Err>{error}</Err>
      {board.length === 0 ? <p className="sw-empty">Belum ada akun sales. Tambahkan akun dulu, lalu atur targetnya di sini.</p>
        : <ul className="sw-board">{board.map(b => <li key={b.member_id}><div className="sw-board-head">{b.active && board.filter(x => x.active).length > 1 && hasScore(b) && <span className={`sw-rank${b.rank === 1 ? " sw-first" : ""}`} aria-label={`Peringkat ${b.rank}`}>{b.rank}</span>}<h3>{b.name}{!b.active && <small> nonaktif</small>}</h3><p>{b.activities} kegiatan{b.deal_value > 0 && `, deal ${rupiah(b.deal_value)}`}</p>
          {editing !== b.member_id && <button type="button" className="textlink" onClick={() => setEditing(b.member_id)}>Atur target</button>}</div>
          {editing === b.member_id ? <TargetForm row={b} month={month} onClose={() => setEditing(null)} onSaved={r => { if (past) setPast(r); setEditing(null); }} />
            : <div className="sw-progresses">{METRICS.map(m => <Progress key={m.key} label={m.label} done={b[m.key]} target={b.target[m.key]} />)}</div>}</li>)}</ul>}
      <p className="sw-hint">Peringkat diurutkan dari Deal terbanyak. Kalau sama, dilihat Demo, lalu Dihubungi, lalu Leads baru. Target berlaku terus ke bulan berikutnya sampai diubah.</p>
    </section>

    <section className="sw-card" aria-labelledby="tm-akun"><div className="sw-card-head"><h2 id="tm-akun">Akun</h2></div>
      <ul className="sw-rows">{data.members.map(m => <li key={m.id}><button type="button" className="sw-row" onClick={() => setPanel(m)}>
        <span className="sw-row-main"><b>{m.name}{m.id === data.me.id && " (saya)"}</b><small>{m.email}</small></span>
        <span className={`sw-pill ${!m.active ? "sw-gagal" : m.ready ? "sw-deal" : "sw-penawaran"}`}>{!m.active ? "Nonaktif" : !m.ready ? "Belum buat password" : m.role === "admin" ? "Admin" : "Aktif"}</span>
        <span className="sw-row-side">{m.last_login_at ? `Masuk ${relativeDay(dayOf(m.last_login_at), data.today)}` : "Belum pernah masuk"}</span></button></li>)}</ul></section>

    <Templates />

    {panel === "baru" && <NewMember onClose={() => setPanel(null)} refresh={refresh} />}
    {panel && panel !== "baru" && <MemberPanel member={data.members.find(m => m.id === panel.id) || panel} onClose={() => setPanel(null)} />}
  </>;
}

function TargetForm({ row, month, onClose, onSaved }: { row: BoardRow; month: string; onClose: () => void; onSaved: (r: { month: string; board: BoardRow[] }) => void }) {
  const { run } = useDesk();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const r = await run<{ month: string; board: BoardRow[] }>("target_save", { member_id: row.member_id, month, ...Object.fromEntries(METRICS.map(m => [m.key, Number(f.get(m.key) || 0)])) });
    setBusy(false);
    if (r.data) onSaved(r.data); else setError(r.error || "");
  };
  return <form className="sw-form sw-target" onSubmit={submit}>{METRICS.map((m, i) => <div key={m.key}><label htmlFor={`tg-${m.key}`}>{m.label}</label><input id={`tg-${m.key}`} name={m.key} type="number" inputMode="numeric" min={0} max={100000} step={1} defaultValue={row.target[m.key] || ""} placeholder="0" autoFocus={!i} /></div>)}
    <div className="sw-submit"><button className="btn btn-primary btn-sm" disabled={busy}>{busy ? "Menyimpan..." : "Simpan target"}</button><button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button></div><Err>{error}</Err></form>;
}

const linkOf = (code: string) => `${location.origin}/materi-sales/aktivasi#${code}`;

function ShareLink({ link }: { link: Link }) {
  const [copied, setCopied] = useState(false);
  const text = `Halo ${link.name}, ini tautan untuk membuat password ruang kerja sales BrandCore. Berlaku 7 hari dan hanya untuk kamu:\n${link.url}`;
  return <div className="sw-link"><h3>Kirim tautan ini ke {link.name}</h3><p>Lewat tautan ini, {link.name} membuat password sendiri. Berlaku 7 hari dan sekali pakai.</p>
    <input readOnly value={link.url} aria-label="Tautan aktivasi" onFocus={e => e.target.select()} />
    <div className="sw-submit"><a className="sw-wa-full" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer"><WhatsApp size={18} /> Kirim lewat WhatsApp</a>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => {})}><Copy size={16} aria-hidden="true" /> {copied ? "Tersalin" : "Salin pesan"}</button></div></div>;
}

function NewMember({ onClose, refresh }: { onClose: () => void; refresh: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [link, setLink] = useState<Link | null>(null);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget, f = new FormData(el), name = String(f.get("name")).trim();
    setBusy(true); setError("");
    const r = await invite({ name, email: String(f.get("email")), role: f.get("role") as "admin" | "sales" });
    setBusy(false);
    if (!r.data) return setError(r.error || "");
    el.removeAttribute("data-dirty");
    setLink({ name, url: linkOf(r.data.code) });
    void refresh();
  };
  return <Drawer title="Tambah akun" onClose={onClose}>{link ? <ShareLink link={link} /> : <form className="sw-form" onSubmit={submit}>
    <label htmlFor="nm-name">Nama</label><input id="nm-name" name="name" maxLength={80} required autoFocus autoComplete="off" />
    <label htmlFor="nm-email">Email untuk masuk</label><input id="nm-email" name="email" type="email" required autoComplete="off" />
    <label htmlFor="nm-role">Peran</label><select id="nm-role" name="role" defaultValue="sales"><option value="sales">Sales, hanya melihat leads miliknya</option><option value="admin">Admin, melihat dan mengatur semuanya</option></select>
    <Err>{error}</Err><div className="sw-submit"><button className="btn btn-primary" disabled={busy}>{busy ? "Membuat akun..." : "Buat akun"}</button></div></form>}</Drawer>;
}

function MemberPanel({ member, onClose }: { member: Member; onClose: () => void }) {
  const { data, run } = useDesk();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [link, setLink] = useState<Link | null>(null);
  const [to, setTo] = useState("");
  const self = member.id === data.me.id;
  const openLeads = data.leads.filter(l => l.owner_id === member.id && isOpen(l)).length;
  const others = data.members.filter(m => m.active && m.id !== member.id);
  const act = async (fn: () => Promise<{ error?: string }>, ok: string) => { setBusy(true); setError(""); setDone(""); const r = await fn(); setBusy(false); if (r.error) setError(r.error); else setDone(ok); };
  return <Drawer title={member.name} sub={member.email} onClose={onClose}>
    {link ? <ShareLink link={link} /> : <>
      {self ? <p>Ini akun Anda. Nama dan password bisa diganti dari menu nama Anda di kiri bawah.</p> : member.active && <section className="sw-block"><h3>{member.ready ? "Lupa password" : "Belum membuat password"}</h3>
        <p>{member.ready ? "Buat tautan baru supaya bisa mengganti password sendiri. Password lama tetap berlaku sampai tautannya dipakai." : "Tautan sebelumnya hilang atau kedaluwarsa? Buat yang baru."}</p>
        <button type="button" className="btn btn-secondary btn-sm" disabled={busy} onClick={async () => { setBusy(true); setError(""); const r = await invite({ id: member.id }); setBusy(false); if (r.data) setLink({ name: member.name, url: linkOf(r.data.code) }); else setError(r.error || ""); }}>Buat tautan password</button></section>}
      <section className="sw-block"><h3>Leads yang masih berjalan: {openLeads}</h3>
        {openLeads > 0 && others.length > 0 ? <div className="sw-form"><label htmlFor="mp-to">Pindahkan semuanya ke</label><div className="sw-inline"><select id="mp-to" value={to} onChange={e => setTo(e.target.value)}><option value="">Pilih sales</option>{others.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
          <button type="button" className="btn btn-secondary btn-sm" disabled={busy || !to} onClick={() => act(() => run("member_transfer", { from: member.id, to }), `${openLeads} leads sudah dipindahkan.`)}>Pindahkan</button></div></div>
          : <p>Leads yang sudah Deal atau Gagal tetap tercatat atas nama {member.name}.</p>}</section>
      {!self && <section className="sw-block"><h3>{member.active ? "Nonaktifkan akun" : "Akun nonaktif"}</h3>
        <p>{member.active ? "Langsung keluar dari semua perangkat dan tidak bisa masuk lagi. Leads dan riwayatnya tetap tersimpan." : "Aktifkan lagi supaya bisa masuk dengan password yang sama."}</p>
        <button type="button" className="btn btn-secondary btn-sm" disabled={busy} onClick={() => act(() => run("member_active", { id: member.id, active: !member.active }), member.active ? "Akun sudah dinonaktifkan." : "Akun sudah aktif lagi.")}>{member.active ? "Nonaktifkan" : "Aktifkan lagi"}</button></section>}
      <Err>{error}</Err><p role="status" className="sw-saved">{done}</p></>}
  </Drawer>;
}
