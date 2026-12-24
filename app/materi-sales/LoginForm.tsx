"use client";
import { useActionState, useState } from "react";
import { login } from "./actions";

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  const [show, setShow] = useState(false);
  return <form className="form ms-login" action={action}>
    <h1>Materi sales CorePR</h1>
    <p className="form-note">Halaman ini khusus tim BrandCore. Masukkan password untuk membuka video, presentasi, dan panduan.</p>
    <label htmlFor="ms-password">Password</label>
    <div className="ms-password">
      <input id="ms-password" name="password" type={show ? "text" : "password"} autoComplete="current-password" autoCapitalize="none" autoCorrect="off" spellCheck={false} required aria-invalid={!!error} aria-describedby={error ? "ms-error" : undefined} />
      <button type="button" onClick={() => setShow(!show)} aria-pressed={show} aria-label={show ? "Sembunyikan password" : "Tampilkan password"}>{show ? "Sembunyikan" : "Lihat"}</button>
    </div>
    {error && <p className="ms-error" id="ms-error" role="alert">{error}</p>}
    <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Memeriksa..." : "Buka materi"}</button>
  </form>;
}
