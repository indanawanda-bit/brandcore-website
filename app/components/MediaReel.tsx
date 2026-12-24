"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { RotateCw } from "lucide-react";
import MediaCard from "./MediaCard";
import type { CatalogMedia } from "../lib/catalog";

export const PAGE_SIZE = 6;
/** Media lain yang dilewati saat meluncur: tiga halaman, ditambah satu halaman pembuka. */
export const REEL_SIZE = PAGE_SIZE * 4;

/* Laju: melesat sebentar, meluncur kencang, lalu melambat panjang sampai berhenti (detik). */
const LAUNCH = 0.28, CRUISE = 0.35, BRAKE = 2.3;
const TOTAL = LAUNCH + CRUISE + BRAKE;
const PATH = LAUNCH / 2 + CRUISE + BRAKE / 3;

/** Bagian jarak yang sudah ditempuh (0-1) pada detik t. */
function travelled(t: number) {
  if (t < LAUNCH) return (t * t) / (2 * LAUNCH) / PATH;
  if (t < LAUNCH + CRUISE) return (LAUNCH / 2 + t - LAUNCH) / PATH;
  const left = 1 - (t - LAUNCH - CRUISE) / BRAKE;
  return 1 - ((BRAKE / 3) * left ** 3) / PATH;
}

const canMove = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const nothing = () => {};

/**
 * Deretan media pilihan yang datang seperti rol: kartu melesat ke kanan melewati media lain dari katalog,
 * melambat, lalu berhenti tepat di media pilihan.
 *
 * Kartu pilihan selalu ada di halaman (untuk mesin pencari, keyboard, dan pembaca layar). Kartu yang lewat hanya
 * dipasang selama rol bergerak, di sebelah kanan kartu pilihan, lalu seluruh rel digeser dari sana ke posisi asalnya.
 * rest = diam; armed = siap di posisi awal; spin = bergerak.
 */
export default function MediaReel({ media, passing, onBuy, onDetail, children }: {
  media: CatalogMedia[]; passing: CatalogMedia[]; onBuy: (m: CatalogMedia) => void; onDetail: (m: CatalogMedia) => void; children?: ReactNode;
}) {
  const [phase, setPhase] = useState<"rest" | "armed" | "spin">("rest");
  const [opening, setOpening] = useState<CatalogMedia[]>(media);
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);
  const inView = useRef(false);
  const played = useRef(false);
  const asked = useRef(false); // diminta lewat tombol "Putar lagi"
  const enabled = media.length === PAGE_SIZE && passing.length >= REEL_SIZE;

  /** Terlihat oleh pengunjung: di layar, dan (pada mode satu bagian per layar) babnya sedang dibuka. */
  const onStage = useCallback(() => {
    const panel = windowRef.current?.closest<HTMLElement>(".fp-panel");
    return inView.current && (!panel?.dataset.state || panel.dataset.state === "now");
  }, []);

  /* Bila kartu pilihan sudah terlihat, rol berangkat dari kartu itu juga supaya tidak ada yang meloncat. */
  const arm = useCallback(() => {
    if (!enabled || !canMove()) return;
    setOpening(onStage() || asked.current ? media : passing.slice(REEL_SIZE - PAGE_SIZE, REEL_SIZE));
    setPhase(p => p === "rest" ? "armed" : p);
  }, [enabled, media, passing, onStage]);

  /* Pasang pertama kali setelah halaman selesai dimuat dan bagian ini sudah dekat. */
  useEffect(() => {
    const el = windowRef.current;
    if (!el || !enabled || !canMove()) return;
    let timer = 0;
    const ready = () => { timer = window.setTimeout(arm, 600); };
    const near = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      near.disconnect();
      if (document.readyState === "complete") ready(); else window.addEventListener("load", ready, { once: true });
    }, { rootMargin: "1200px 0px" });
    near.observe(el);
    return () => { near.disconnect(); window.removeEventListener("load", ready); clearTimeout(timer); };
    // Hanya saat pertama; sesudahnya disiapkan ulang tiap kali bagian ini ditinggalkan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Mulai sendiri begitu bagian ini tampil (setelah kartu cerita mendarat), dan berhenti bila ditinggalkan. */
  useEffect(() => {
    const el = windowRef.current;
    if (!el) return;
    const panel = el.closest<HTMLElement>(".fp-panel");
    const check = () => {
      const flying = panel?.hasAttribute("data-flying"), shown = onStage();
      if (phase === "armed" && !flying && (shown || asked.current)) { asked.current = false; played.current = true; setPhase("spin"); }
      if (phase === "spin" && !shown && (gone || panel?.dataset.state)) anim.current?.finish();
      /* Sudah ditinggalkan: siapkan lagi, supaya rol berputar sendiri setiap kali bagian ini dibuka. */
      if (phase === "rest" && played.current && !flying && !shown && (gone || panel?.dataset.state) && !el.contains(document.activeElement)) arm();
    };
    let gone = false;
    const io = new IntersectionObserver(es => {
      const e = es[es.length - 1];
      inView.current = e.intersectionRatio >= 0.3; gone = !e.isIntersecting; check();
    }, { threshold: [0, 0.3] });
    io.observe(el);
    const mo = new MutationObserver(check);
    if (panel) mo.observe(panel, { attributes: true, attributeFilter: ["data-state", "data-flying"] });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [phase, onStage, arm]);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (phase !== "spin" || !track) return;
    const far = (track.offsetWidth + parseFloat(getComputedStyle(track).columnGap)) * (REEL_SIZE / PAGE_SIZE);
    const steps = 90;
    const frames = Array.from({ length: steps + 1 }, (_, i) => ({ transform: `translate3d(${-far * (1 - travelled((i / steps) * TOTAL))}px,0,0)` }));
    const run = anim.current = track.animate(frames, { duration: TOTAL * 1000, easing: "linear" });
    const stop = () => run.finish();
    run.onfinish = () => setPhase("rest");
    window.addEventListener("resize", stop);
    return () => { window.removeEventListener("resize", stop); run.onfinish = null; run.cancel(); anim.current = null; };
  }, [phase]);

  /** Pengunjung ingin memakai kartunya: langsung ke posisi akhir. */
  const settle = () => { if (phase === "spin") anim.current?.finish(); else if (phase === "armed") setPhase("rest"); };

  const moving = phase !== "rest";
  const pages = moving ? [0, 1, 2].map(i => passing.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE)).concat([opening]) : [];

  return <>
    <div ref={windowRef} className="mk-window" data-actor="open" data-reel={phase} onClick={settle} onFocus={settle}>
      <div ref={trackRef} className="mk-track">
        <ul className="mk-grid mk-shelf">{media.map(m => <MediaCard key={m.id} media={m} eager={moving} token={phase !== "armed"} onBuy={() => onBuy(m)} onDetail={() => onDetail(m)} />)}</ul>
        {pages.map((page, i) => <ul key={i} className="mk-grid mk-shelf mk-pass" style={{ "--at": i + 1 } as CSSProperties} aria-hidden="true" inert>
          {page.map(m => <MediaCard key={m.id} media={m} eager token={phase === "armed" && i === pages.length - 1} onBuy={nothing} onDetail={nothing} />)}
        </ul>)}
      </div>
    </div>
    {/* Kabur searah gerak untuk kartu yang lewat paling cepat. */}
    <svg className="mk-smear" width="0" height="0" aria-hidden="true">{[2, 5, 8].map((d, i) => <filter key={d} id={"mk-smear-" + (i + 1)} x="-15%" width="130%" y="0" height="100%"><feGaussianBlur stdDeviation={d + " 0"} /></filter>)}</svg>
    <div className="mk-all">{children}{enabled && <button type="button" className="mk-again" onClick={() => { if (moving) return; asked.current = true; arm(); }} aria-disabled={moving || undefined}><RotateCw size={16} aria-hidden="true" /><span>Putar lagi</span></button>}</div>
  </>;
}
