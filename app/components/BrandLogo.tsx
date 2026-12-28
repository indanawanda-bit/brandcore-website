"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { LOGO_URL } from "../lib/seo";
import { calmMotion, playLogo } from "../lib/logo-motion";

/**
 * Logo di header. Bergerak menjadi tanda seru sekali setelah halaman terbuka, sesekali sesudahnya, saat disentuh
 * kursor, dan terus berulang selama halaman berikutnya sedang dimuat.
 * Tanpa JavaScript atau dengan "kurangi gerakan", yang tampil hanya gambar logo biasa.
 */
const FIRST_MS = 1500;
const EVERY_MS = 20000;
/** Halaman yang terbuka lebih cepat dari ini tidak perlu tanda memuat. */
const SLOW_MS = 250;
const GIVE_UP_MS = 15000;

export default function BrandLogo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const arrived = useRef<() => void>(() => {});
  const path = usePathname();

  useEffect(() => { arrived.current(); }, [path]);

  useEffect(() => {
    const el = canvas.current, box = el?.parentElement;
    if (!el || !box) return;
    let timer = 0, slow = 0, limit = 0, playing = false, waiting = false;
    let halt = () => {};

    const next = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(play, ms); };
    const done = () => { playing = false; if (waiting) play(); else next(EVERY_MS); };
    function play() {
      if (playing) return;
      if (calmMotion() || document.hidden) { next(EVERY_MS); return; }
      clearTimeout(timer);
      playing = true;
      halt = playLogo(el!, { onEnd: done });
    }

    const settle = () => { waiting = false; clearTimeout(slow); clearTimeout(limit); };
    arrived.current = settle;
    const leave = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
      if (a.origin !== location.origin || a.pathname === location.pathname) return;
      settle();
      slow = window.setTimeout(() => { waiting = true; play(); }, SLOW_MS);
      limit = window.setTimeout(settle, GIVE_UP_MS);
    };
    const hover = (e: PointerEvent) => { if (e.pointerType === "mouse") play(); };

    box.addEventListener("pointerenter", hover);
    document.addEventListener("click", leave, true);
    next(FIRST_MS);
    return () => {
      settle(); clearTimeout(timer); halt();
      box.removeEventListener("pointerenter", hover);
      document.removeEventListener("click", leave, true);
    };
  }, []);

  return <>
    <img src={LOGO_URL} alt="Logo BrandCore Indonesia" width="138" height="155" loading="eager" fetchPriority="high" />
    <canvas ref={canvas} aria-hidden="true" />
  </>;
}
