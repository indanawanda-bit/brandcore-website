"use client";
import { useState, type FormEvent } from "react";
import { Drawer, Err, useDesk } from "./parts";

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
  return <Drawer title="Ganti password" onClose={close}>{state.done ? <><p>Password sudah diganti. Perangkat lain otomatis keluar.</p><div className="sw-submit"><button type="button" className="btn btn-primary" onClick={close}>Selesai</button></div></>
    : <form className="sw-form" onSubmit={submit}>
      <label htmlFor="pw-old">Password lama</label><input id="pw-old" name="old" type="password" autoComplete="current-password" required />
      <label htmlFor="pw-new">Password baru, minimal 8 karakter</label><input id="pw-new" name="new" type="password" autoComplete="new-password" minLength={8} maxLength={72} required />
      <label htmlFor="pw-rep">Ulangi password baru</label><input id="pw-rep" name="repeat" type="password" autoComplete="new-password" required />
      <Err>{state.error}</Err><div className="sw-submit"><button className="btn btn-primary" disabled={state.busy}>{state.busy ? "Menyimpan..." : "Ganti password"}</button></div>
    </form>}</Drawer>;
}
