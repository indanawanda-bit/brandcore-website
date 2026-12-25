"use client";
import { useActionState, useEffect, useState } from "react";
import { activate, checkInvite } from "../actions";
import { PasswordInput } from "../LoginForm";

/** Kode ada di belakang tanda # supaya tidak ikut tercatat di log server atau pratinjau tautan WhatsApp. */
export default function ActivateForm() {
  const [error, action, pending] = useActionState(activate, null);
  const [code, setCode] = useState("");
  const [who, setWho] = useState<{ name: string; email: string | null } | null>(null);
  const [problem, setProblem] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const c = location.hash.slice(1);
    if (!c) { setProblem("Tautannya tidak lengkap. Buka lagi dari pesan yang dikirim admin."); return; }
    setCode(c);
    checkInvite(c).then(r => { if (r.data) { setWho(r.data); setName(r.data.name); setEmail(r.data.email || ""); } else setProblem(r.error || ""); })
      .catch(() => setProblem("Koneksi terputus. Muat ulang halaman ini."));
  }, []);

  if (problem) return <div className="form ms-login"><h1>Tautan tidak bisa dipakai</h1><p>{problem}</p><a className="btn btn-primary" href="/materi-sales">Ke halaman masuk</a></div>;
  if (!who) return <div className="form ms-login"><h1>Memeriksa tautan...</h1></div>;
  return <form className="form ms-login" action={action}>
    <h1>Buat password</h1>
    <p className="form-note">{who.email ? `Halo ${who.name}. Setelah ini, masuk memakai ${who.email} dan password yang Anda buat.` : "Isi nama, email, dan password untuk akun admin ruang kerja sales."}</p>
    <input type="hidden" name="code" value={code} />
    {who.email ? <input type="hidden" name="username" autoComplete="username" value={who.email} readOnly /> : <>
      <label htmlFor="ak-name">Nama</label><input id="ak-name" name="name" required maxLength={80} autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
      <label htmlFor="ak-email">Email untuk masuk</label><input id="ak-email" name="email" type="email" required autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} /></>}
    <label htmlFor="ak-pass">Password, minimal 8 karakter</label><PasswordInput id="ak-pass" name="password" autoComplete="new-password" />
    <label htmlFor="ak-rep">Ulangi password</label><PasswordInput id="ak-rep" name="repeat" autoComplete="new-password" />
    {error && <p className="ms-error" role="alert">{error}</p>}
    <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Menyimpan..." : "Simpan dan masuk"}</button>
  </form>;
}
