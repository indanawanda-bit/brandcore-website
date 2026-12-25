"use client";
import { useState, type FormEvent } from "react";
import { Drawer, Err, useDesk } from "./parts";

export function NameForm({ onSaved }: { onSaved?: () => void }) {
  const { data: { me }, run } = useDesk();
  const [state, setState] = useState<{ busy?: boolean; error?: string; done?: boolean }>({});
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget;
    setState({ busy: true });
    const r = await run("name_save", { name: new FormData(el).get("name") });
    if (!r.error) { el.removeAttribute("data-dirty"); onSaved?.(); }
    setState(r.error ? { error: r.error } : { done: true });
  };
  return <form className="sw-form" onSubmit={submit}><label htmlFor="pw-name">Nama Anda, tampil di pesan ke klien</label>
    <div className="sw-inline"><input id="pw-name" name="name" defaultValue={me.name} maxLength={80} required autoComplete="name" /><button className="btn btn-secondary btn-sm" disabled={state.busy}>{state.busy ? "Menyimpan..." : "Simpan nama"}</button></div>
    <Err>{state.error}</Err>{state.done && <p role="status" className="sw-saved">Nama sudah disimpan.</p>}</form>;
}

export default function PasswordDrawer() {
  const { close, run } = useDesk();
  const [state, setState] = useState<{ busy?: boolean; error?: string; done?: boolean }>({});
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const el = e.currentTarget, f = new FormData(el);
    if (f.get("new") !== f.get("repeat")) return setState({ error: "Kedua password baru belum sama." });
    setState({ busy: true });
    const r = await run("password", { old: f.get("old"), new: f.get("new") });
    if (!r.error) el.removeAttribute("data-dirty");
    setState(r.error ? { error: r.error } : { done: true });
  };
  return <Drawer title="Akun saya" onClose={close}>{!state.done && <section className="sw-block"><NameForm /></section>}{state.done ? <><p>Password sudah diganti. Perangkat lain otomatis keluar.</p><div className="sw-submit"><button type="button" className="btn btn-primary" onClick={close}>Selesai</button></div></>
    : <section className="sw-block"><h3>Ganti password</h3><form className="sw-form" onSubmit={submit}>
      <label htmlFor="pw-old">Password lama</label><input id="pw-old" name="old" type="password" autoComplete="current-password" required />
      <label htmlFor="pw-new">Password baru, minimal 8 karakter</label><input id="pw-new" name="new" type="password" autoComplete="new-password" minLength={8} maxLength={72} required />
      <label htmlFor="pw-rep">Ulangi password baru</label><input id="pw-rep" name="repeat" type="password" autoComplete="new-password" required />
      <Err>{state.error}</Err><div className="sw-submit"><button className="btn btn-primary" disabled={state.busy}>{state.busy ? "Menyimpan..." : "Ganti password"}</button></div>
    </form></section>}</Drawer>;
}
