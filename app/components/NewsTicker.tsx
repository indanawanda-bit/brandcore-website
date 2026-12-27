"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { TickerItem } from "../lib/articles";
import { Pause, Play } from "./Icons";

const SPEED = 48; // px per detik, cukup pelan untuk dibaca

function Logo({ item, copy }: { item: TickerItem; copy: boolean }) {
  const [failed, setFailed] = useState(false);
  // Tidak lazy: gambar di luar kotak berjalan baru akan dimuat saat sudah terlihat, jadi tampak berkedip.
  return <span className="ticker-logo">{failed ? item.media.slice(0, 1).toUpperCase()
    : <img src={item.logo} alt={copy ? "" : "Logo " + item.media} width="22" height="22" decoding="async" fetchPriority="low" ref={el => { if (el?.complete && !el.naturalWidth) setFailed(true); }} onError={() => setFailed(true)} />}</span>;
}

/** Baris berita berjalan (kanan ke kiri) berisi artikel yang sudah tayang. Berhenti saat disorot, difokus, disentuh, atau dijeda. */
export default function NewsTicker({ items }: { items: TickerItem[] }) {
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const release = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(release.current), []);
  if (!items.length) return null;

  const hold = () => { clearTimeout(release.current); setHeld(true); };
  const letGo = () => { clearTimeout(release.current); release.current = setTimeout(() => setHeld(false), 2000); };
  // Perkiraan lebar isi, supaya kecepatannya sama berapa pun jumlah artikelnya.
  const seconds = Math.round(items.reduce((w, a) => w + (a.title.length + a.media.length) * 7.4 + 78, 0) / SPEED);

  const list = (copy: boolean) => <ul aria-hidden={copy || undefined}>{items.map(a => <li key={a.url}>
    <a href={a.url} target="_blank" rel="noopener noreferrer" tabIndex={copy ? -1 : undefined} draggable={false}><Logo item={a} copy={copy} /><b>{a.media}</b><span>{a.title}</span></a>
  </li>)}</ul>;

  return <section className="ticker" aria-label="Artikel yang sudah tayang" data-paused={paused || held || undefined}>
    <div className="ticker-inner">
      <p className="ticker-label">Sudah tayang</p>
      <div className="ticker-view" onTouchStart={hold} onTouchEnd={letGo} onTouchCancel={letGo}>
        <div className="ticker-track" style={{ "--ticker-time": seconds + "s" } as CSSProperties}>{list(false)}{list(true)}</div>
      </div>
      <button type="button" className="ticker-toggle" onClick={() => setPaused(p => !p)} aria-label={paused ? "Jalankan berita" : "Jeda berita"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>
    </div>
  </section>;
}
