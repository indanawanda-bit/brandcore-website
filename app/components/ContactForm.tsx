"use client";
import { useState } from "react";
import { WA_URL } from "../lib/seo";
import { WhatsApp } from "./Icons";

const NEEDS = ["Jasa press release", "Distribusi media", "Konsultan PR", "Media monitoring", "SEO", "Manajemen reputasi", "Kampanye digital", "CorePR", "Lainnya"];

/** Formulir ini tidak menyimpan data: isinya dibuka sebagai pesan WhatsApp yang bisa diperiksa dulu sebelum dikirim. */
export default function ContactForm() {
  const [f, setF] = useState({ nama: "", organisasi: "", kebutuhan: NEEDS[0], pesan: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Halo BrandCore, saya ${f.nama || "-"}${f.organisasi ? " dari " + f.organisasi : ""}.\nKebutuhan: ${f.kebutuhan}\n${f.pesan}`;
    window.open(`${WA_URL}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }
  return <form className="form" onSubmit={submit} aria-labelledby="cf-title">
    <h2 id="cf-title">Kirim pesan</h2>
    <label htmlFor="cf-nama">Nama</label><input id="cf-nama" value={f.nama} onChange={set("nama")} placeholder="Nama Anda" required />
    <label htmlFor="cf-org">Perusahaan / instansi</label><input id="cf-org" value={f.organisasi} onChange={set("organisasi")} placeholder="Opsional" />
    <label htmlFor="cf-need">Kebutuhan</label><select id="cf-need" value={f.kebutuhan} onChange={set("kebutuhan")}>{NEEDS.map(n => <option key={n}>{n}</option>)}</select>
    <label htmlFor="cf-msg">Pesan</label><textarea id="cf-msg" value={f.pesan} onChange={set("pesan")} placeholder="Ceritakan singkat kebutuhan Anda" required />
    <button className="btn btn-primary" type="submit"><WhatsApp /> Kirim lewat WhatsApp</button>
    <p className="form-note">Pesan dibuka di WhatsApp dan baru terkirim setelah Anda menekan kirim di sana. Website ini tidak menyimpan data Anda.</p>
  </form>;
}
