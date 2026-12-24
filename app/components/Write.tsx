import type { CSSProperties } from "react";

/**
 * Teks judul yang menulis dirinya kata demi kata (lihat ".write" di globals.css).
 * Teksnya tetap utuh di HTML, jadi mesin pencari dan pembaca layar membacanya seperti biasa.
 * now: ditulis begitu halaman dibuka (judul utama), tanpa menunggu digulir.
 * from / of: urutan kata bila satu judul terdiri dari beberapa bagian.
 */
export default function Write({ text, now, from = 0, of }: { text: string; now?: boolean; from?: number; of?: number }) {
  const words = text.split(" ");
  const step = Math.min(120, Math.round(950 / (of || from + words.length)));
  return <span className={"write" + (now ? " write-now" : "")} data-reveal={now ? undefined : ""} style={{ "--ws": step + "ms" } as CSSProperties}>
    {words.map((w, i) => <span key={i}>{i > 0 && " "}<span className="w" style={{ "--w": from + i } as CSSProperties}><span>{w}</span></span></span>)}
  </span>;
}
