"use client";
import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { compact, place, pressLabel, rupiah, type CatalogMedia } from "../lib/catalog";

/** Logo media; inisial nama tampil bila gambarnya gagal dimuat. */
export function MediaLogo({ media, size = 40, eager, token = true }: { media: CatalogMedia; size?: number; eager?: boolean; /** Ikut terbang di animasi cerita beranda. */ token?: boolean }) {
  const [failed, setFailed] = useState(false);
  return <span className="mk-logo" style={{ width: size, height: size }} aria-hidden="true">
    {failed ? media.name.slice(0, 2).toUpperCase() : <img data-token={token ? "" : undefined} src={media.logo} alt={"Logo " + media.name} width={size} height={size} loading={eager ? "eager" : "lazy"} decoding="async" ref={el => { if (el?.complete && !el.naturalWidth) setFailed(true); }} onError={() => setFailed(true)} />}
  </span>;
}

export default function MediaCard({ media: m, eager, token, onBuy, onDetail }: { media: CatalogMedia; eager?: boolean; token?: boolean; onBuy: () => void; onDetail: () => void }) {
  return <li className="mk-card">
    <div className="mk-id">
      <MediaLogo media={m} eager={eager} token={token} />
      <div><div className="mk-name"><h3 title={m.name}>{m.name}</h3>{m.dp && <span className="mk-dp" title={pressLabel(m.dp)}><BadgeCheck size={16} aria-hidden="true" /><span className="sr-only">{pressLabel(m.dp)}</span></span>}</div><p>{/^Tier/.test(m.tier) ? m.tier + " · " : ""}{place(m)}</p></div>
    </div>
    <dl className="mk-stats">
      <div className="mk-traffic"><dt>Traffic/bulan</dt><dd>{compact(m.traffic)}</dd></div>
      <div><dt>DA</dt><dd>{m.da ?? "–"}</dd></div>
      <div><dt>DR</dt><dd>{m.dr ?? "–"}</dd></div>
    </dl>
    <dl className="mk-prices">
      <div><dt>Press Release</dt><dd>{m.pr != null ? rupiah(m.pr) : <span className="mk-none">Belum tersedia</span>}</dd></div>
      <div><dt>Advertorial{m.advWas != null && <s>{rupiah(m.advWas)}</s>}</dt><dd>{m.adv != null ? rupiah(m.adv) : <span className="mk-none">Belum tersedia</span>}</dd></div>
    </dl>
    <div className="mk-actions">
      <button type="button" className="btn btn-primary btn-sm" onClick={onBuy} aria-label={"Beli publikasi di " + m.name}>Beli</button>
      <button type="button" className="btn btn-secondary btn-sm" onClick={onDetail} aria-label={"Detail " + m.name}>Detail</button>
    </div>
  </li>;
}
