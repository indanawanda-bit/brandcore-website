"use client";
import LogoLoader from "./LogoLoader";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import MediaCard from "./MediaCard";
import MediaReel from "./MediaReel";
import MediaDialog, { type DialogState } from "./MediaDialog";
import { NETWORK_SIZE } from "../lib/media";
import { CATALOG_API, buyUrl, services, type CatalogMedia } from "../lib/catalog";

const PAGE = 24;
const SORTS = { traffic: "Traffic tertinggi", da: "DA tertinggi", cheap: "Harga termurah", name: "Nama A–Z" } as const;
type Sort = keyof typeof SORTS;
const lowest = (m: CatalogMedia) => Math.min(m.pr ?? Infinity, m.adv ?? Infinity);

function useMediaDialog() {
  const [open, setOpen] = useState<DialogState | null>(null);
  const buy = (media: CatalogMedia) => {
    const offers = services(media);
    if (offers.length === 1) window.location.assign(buyUrl(media.id, offers[0].key));
    else setOpen({ media, view: "buy" });
  };
  return {
    buy, detail: (media: CatalogMedia) => setOpen({ media, view: "detail" }),
    dialog: open && <MediaDialog key={open.media.id} state={open} onClose={() => setOpen(null)} onBuy={() => setOpen({ media: open.media, view: "buy" })} />
  };
}

/** Deretan media pilihan di beranda; `passing` = media lain yang dilewati saat kartunya meluncur. */
export function MediaShelf({ media, passing, children }: { media: CatalogMedia[]; passing: CatalogMedia[]; children?: ReactNode }) {
  const { buy, detail, dialog } = useMediaDialog();
  return <><MediaReel media={media} passing={passing} onBuy={buy} onDetail={detail}>{children}</MediaReel>{dialog}</>;
}

/** Katalog lengkap dengan pencarian dan saringan. `initial` dirender di server, sisanya dimuat di browser. */
export default function MediaCatalog({ initial, total }: { initial: CatalogMedia[]; total: number }) {
  const [all, setAll] = useState<CatalogMedia[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("");
  const [region, setRegion] = useState("");
  const [press, setPress] = useState(false);
  const [sort, setSort] = useState<Sort>("traffic");
  const [limit, setLimit] = useState(PAGE);
  const { buy, detail, dialog } = useMediaDialog();

  useEffect(() => {
    const qParam = new URLSearchParams(window.location.search).get("q");
    if (qParam) setQuery(qParam);
  }, []);

  useEffect(() => {
    const ctl = new AbortController();
    setFailed(false);
    fetch(CATALOG_API, { signal: ctl.signal })
      .then(r => r.ok ? r.json() : Promise.reject(new Error(String(r.status))))
      .then(j => setAll(j.media || []))
      .catch(e => { if (e.name !== "AbortError") setFailed(true); });
    return () => ctl.abort();
  }, [attempt]);

  const source = all || initial;
  const tiers = useMemo(() => ["Tier 1", "Tier 2", "Tier 3", "Tier 4"].filter(t => !all || all.some(m => m.tier === t)), [all]);
  const regions = useMemo(() => Array.from(new Set((all || []).map(m => m.region).filter((r): r is string => !!r))).sort((a, b) => a.localeCompare(b, "id")), [all]);
  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = source.filter(m => (!q || m.name.toLowerCase().includes(q) || m.domain.toLowerCase().includes(q)) && (!tier || m.tier === tier) && (!region || m.region === region) && (!press || !!m.dp));
    if (sort === "da") rows.sort((a, b) => (b.da ?? -1) - (a.da ?? -1));
    if (sort === "cheap") rows.sort((a, b) => lowest(a) - lowest(b));
    if (sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name, "id"));
    return rows;
  }, [source, query, tier, region, press, sort]);
  const filtering = !!(query.trim() || tier || region || press);
  const count = all ? found.length : filtering ? null : total;
  const change = <T,>(set: (v: T) => void) => (v: T) => { set(v); setLimit(PAGE); };
  const reset = () => { setQuery(""); setTier(""); setRegion(""); setPress(false); setLimit(PAGE); };

  return <>
    <div className="mk-tools" role="search">
      <label className="mk-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Cari media</span>
        <input type="search" value={query} onChange={e => change(setQuery)(e.target.value)} placeholder="Cari nama media, misalnya Kompas" autoComplete="off" enterKeyHint="search" /></label>
      <label><span className="sr-only">Wilayah</span><select value={region} onChange={e => change(setRegion)(e.target.value)}><option value="">Semua wilayah</option>{regions.map(r => <option key={r}>{r}</option>)}</select></label>
      <label><span className="sr-only">Urutkan</span><select value={sort} onChange={e => change(setSort)(e.target.value as Sort)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <div className="mk-tiers" role="group" aria-label="Tier">{["", ...tiers].map(t => <button key={t || "semua"} type="button" aria-pressed={tier === t} onClick={() => change(setTier)(t)}>{t || "Semua Tier"}</button>)}<button type="button" aria-pressed={press} onClick={() => change(setPress)(!press)}>Terverifikasi Dewan Pers</button></div>
    </div>
    <p className={"mk-count" + (!failed && count == null ? " mk-wait" : "")} role="status">{failed ? "" : count == null ? <><LogoLoader size={36} />Memuat daftar media…</> : filtering ? `${count.toLocaleString("id-ID")} media ditemukan` : `Menampilkan ${count.toLocaleString("id-ID")} media dari jaringan ${NETWORK_SIZE} media`}</p>
    {failed && <div className="mk-error" role="alert"><p>Daftar lengkap belum bisa dimuat. Periksa koneksi Anda, lalu coba lagi.</p><button type="button" className="btn btn-secondary btn-sm" onClick={() => setAttempt(n => n + 1)}>Coba lagi</button></div>}
    {found.length > 0
      ? <ul className="mk-grid">{found.slice(0, limit).map(m => <MediaCard key={m.id} media={m} onBuy={() => buy(m)} onDetail={() => detail(m)} />)}</ul>
      : all && <div className="empty"><h2>Media tidak ditemukan</h2><p>Coba kata lain, atau hapus saringan untuk melihat semua media.</p><div className="actions"><button type="button" className="btn btn-secondary" onClick={reset}>Hapus saringan</button></div></div>}
    {all && found.length > limit && <div className="mk-load"><button type="button" className="btn btn-secondary" onClick={() => setLimit(n => n + PAGE)}>Tampilkan lebih banyak</button><span>{limit} dari {found.length.toLocaleString("id-ID")}</span></div>}
    {dialog}
  </>;
}
