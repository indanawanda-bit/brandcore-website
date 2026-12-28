"use client";
import LogoLoader from "./LogoLoader";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BadgeCheck, X } from "lucide-react";
import { ArrowRight, ArrowUpRight, Check } from "./Icons";
import { MediaLogo } from "./MediaCard";
import { CATALOG_API, DEWAN_PERS_URL, buyUrl, compact, place, pressLabel, rupiah, services, type CatalogMedia, type CatalogMediaDetail } from "../lib/catalog";

export type DialogState = { media: CatalogMedia; view: "buy" | "detail" };

/** Pop up pilih layanan ("Beli") dan "Detail", isinya sama dengan Media Online di CorePR. */
export default function MediaDialog({ state, onClose, onBuy }: { state: DialogState; onClose: () => void; onBuy: () => void }) {
  const { media, view } = state;
  const ref = useRef<HTMLDialogElement>(null);
  const [detail, setDetail] = useState<CatalogMediaDetail | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => { const d = ref.current; if (d && !d.open) d.showModal(); }, []);
  useEffect(() => {
    if (view !== "detail" || detail) return;
    const ctl = new AbortController();
    setFailed(false);
    fetch(`${CATALOG_API}/${media.id}`, { signal: ctl.signal })
      .then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status))))
      .then(j => setDetail(j.media))
      .catch(e => { if (e.name !== "AbortError") setFailed(true); });
    return () => ctl.abort();
  }, [view, media.id, attempt, detail]);

  const offers = services(media);
  const stats: [string, string | number | null | undefined][] = [["Traffic/bulan", media.traffic == null ? null : compact(media.traffic)], ["DA", media.da], ["DR", media.dr], ["Spam score", detail?.spamScore], ["Jangkauan", detail?.scope]];

  return createPortal(<dialog ref={ref} className={"mk-dialog mk-dialog-" + view} aria-labelledby="mk-dialog-title" onClose={onClose}
    onKeyDown={e => e.stopPropagation()} onClick={e => { if (e.target === e.currentTarget) ref.current?.close(); }}>
    <div className="mk-dialog-box">
      <header>
        <MediaLogo media={media} size={44} />
        <div>
          <h2 id="mk-dialog-title">{media.name}</h2>
          <p>{/^Tier/.test(media.tier) ? media.tier + " · " : ""}{place(media)}{view === "detail" && <> · <a href={detail?.url || "https://" + media.domain} target="_blank" rel="noopener noreferrer nofollow">{media.domain} <ArrowUpRight size={13} aria-hidden="true" /></a></>}</p>
        </div>
        <button type="button" className="mk-close" onClick={() => ref.current?.close()} aria-label="Tutup"><X size={20} aria-hidden="true" /></button>
      </header>

      {view === "buy" ? <div className="mk-dialog-body">
        <p className="mk-hint">Pilih layanan. Anda akan lanjut ke CorePR, dan pilihan ini langsung masuk Keranjang.</p>
        <ul className="mk-offers">{offers.map(o => <li key={o.key}><a href={buyUrl(media.id, o.key)}>
          <span><b>{o.label}</b><small>{o.desc}</small></span>
          <span className="mk-offer-price">{o.was != null && <s>{rupiah(o.was)}</s>}<b>{rupiah(o.price)}</b></span>
          <ArrowRight size={18} aria-hidden="true" />
        </a></li>)}</ul>
      </div> : <div className="mk-dialog-body">
        {!detail && !failed && <p className="mk-hint mk-wait" role="status"><LogoLoader size={32} />Memuat detail media…</p>}
        <dl className="mk-dstats">{stats.filter(([, v]) => v != null && v !== "").map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        {media.dp && <div className="mk-press"><BadgeCheck size={18} aria-hidden="true" /><div><b>{pressLabel(media.dp)}</b><p>{detail?.dpCertificate && <>Nomor sertifikat {detail.dpCertificate} · </>}<a href={DEWAN_PERS_URL} target="_blank" rel="noopener noreferrer">Daftar resmi Dewan Pers</a>{detail?.dpCheckedAt && <> · Dicek {new Date(detail.dpCheckedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" })}</>}</p></div></div>}
        <div className="mk-plans">{offers.filter(o => o.key !== "advertorial_umkm").map(o => {
          const plan = o.key === "press_release" ? detail?.prPlan : detail?.advPlan;
          return <section key={o.key}>
            <h3>{o.label}</h3><p>{o.desc}</p>
            <div className="mk-plan-price"><b>{rupiah(o.price)}</b>{o.was != null && <s>{rupiah(o.was)}</s>}</div>
            {o.key === "advertorial" && media.umkm != null && <p className="mk-umkm">Harga UMKM <b>{rupiah(media.umkm)}</b></p>}
            {plan ? <>
              {plan.specs.length > 0 && <dl className="mk-specs">{plan.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
              {plan.includes.length > 0 && <><h4>Termasuk</h4><ul className="mk-includes">{plan.includes.map(t => <li key={t}><Check size={15} aria-hidden="true" />{t}</li>)}</ul></>}
            </> : !failed && <div className="mk-skeleton" aria-hidden="true"><i /><i /><i /><i /></div>}
          </section>;
        })}</div>
        {failed && <div className="mk-error" role="alert"><p>Detail belum bisa dimuat. Periksa koneksi Anda, lalu coba lagi.</p><button type="button" className="btn btn-secondary btn-sm" onClick={() => setAttempt(n => n + 1)}>Coba lagi</button></div>}
        {detail && detail.extras.length > 0 && <section className="mk-more"><h3>Layanan tambahan</h3><ul>{detail.extras.map((x, i) => <li key={i}><span>{x.label}</span><b>{rupiah(x.price)}</b></li>)}</ul></section>}
        {detail?.note && <section className="mk-more"><h3>Catatan dari media</h3><p>{detail.note}</p></section>}
        {detail && detail.sensitiveTopics.length > 0 && <section className="mk-more"><h3>Topik yang tidak bisa ditayangkan</h3><p>{detail.sensitiveTopics.join(", ")}</p></section>}
      </div>}
      {view === "detail" && <footer>
        {offers.length === 1
          ? <a className="btn btn-primary" href={buyUrl(media.id, offers[0].key)}>Beli {offers[0].label}</a>
          : <button type="button" className="btn btn-primary" onClick={onBuy}>Beli di media ini</button>}
      </footer>}
    </div>
  </dialog>, document.body);
}
