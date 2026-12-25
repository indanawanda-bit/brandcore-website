"use client";
import { useActionState, useState } from "react";
import { login, loginMateri } from "./actions";

export function PasswordInput({ id, name, autoComplete, describedBy }: { id: string; name: string; autoComplete: string; describedBy?: string }) {
  const [show, setShow] = useState(false);
  return <div className="ms-password">
    <input id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} autoCapitalize="none" autoCorrect="off" spellCheck={false} required maxLength={72} aria-describedby={describedBy} />
    <button type="button" onClick={() => setShow(!show)} aria-pressed={show} aria-label={show ? "Sembunyikan password" : "Tampilkan password"}>{show ? "Sembunyikan" : "Lihat"}</button>
  </div>;
}

export default function LoginForm() {
  const [old, setOld] = useState(false);
  return old ? <MateriOnly back={() => setOld(false)} /> : <Account other={() => setOld(true)} />;
}

function Account({ other }: { other: () => void }) {
  const [error, action, pending] = useActionState(login, null);
  const [email, setEmail] = useState("");
  return <form className="form ms-login" action={action}>
    <h1>Ruang kerja sales</h1>
    <p className="form-note">Khusus tim BrandCore. Masuk untuk membuka leads, target, dan materi jualan.</p>
    <label htmlFor="ms-email">Email</label>
    <input id="ms-email" name="email" type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} />
    <label htmlFor="ms-password">Password</label>
    <PasswordInput id="ms-password" name="password" autoComplete="current-password" describedBy={error ? "ms-error" : undefined} />
    {error && <p className="ms-error" id="ms-error" role="alert">{error}</p>}
    <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Memeriksa..." : "Masuk"}</button>
    <p className="form-note ms-alt">Lupa password atau belum punya akun? Minta tautan ke admin.<br /><button type="button" className="textlink" onClick={other}>Buka materi saja dengan password lama</button></p>
  </form>;
}

function MateriOnly({ back }: { back: () => void }) {
  const [error, action, pending] = useActionState(loginMateri, null);
  return <form className="form ms-login" action={action}>
    <h1>Materi sales CorePR</h1>
    <p className="form-note">Password bersama hanya membuka video, presentasi, dan panduan.</p>
    <label htmlFor="ms-shared">Password bersama</label>
    <PasswordInput id="ms-shared" name="password" autoComplete="off" describedBy={error ? "ms-error" : undefined} />
    {error && <p className="ms-error" id="ms-error" role="alert">{error}</p>}
    <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Memeriksa..." : "Buka materi"}</button>
    <p className="form-note ms-alt"><button type="button" className="textlink" onClick={back}>Masuk dengan akun</button></p>
  </form>;
}
