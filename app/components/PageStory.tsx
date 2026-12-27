"use client";
import { useEffect, useRef } from "react";
import { ScrollThread, type Stop } from "./StoryThread";
import { StoryFlight } from "./storyFlight";

const FLY_QUERY = "(min-width: 1180px) and (prefers-reduced-motion: no-preference)";

const headings = (): Stop[] => Array.from(document.querySelectorAll<HTMLElement>("main h1, main h2"))
  .filter(h => h.offsetWidth && !h.closest("[data-actor], [data-nostop], dialog"))
  .slice(0, 14)
  .map(el => { const t = el.textContent || ""; return { el, label: t.length > 44 ? t.slice(0, 42).replace(/\s+\S*$/, "") + "…" : t }; });

/**
 * Cerita di halaman yang digulir biasa: navigator garis lurus di sisi halaman, dan satu benda (data-actor)
 * yang ikut turun dari bagian ke bagian sambil berubah bentuk. Tempat yang ditinggalkan benda itu
 * tinggal garis jahitan (data-away). Elemen berisi informasi asli (data-real) tidak pernah dikosongkan.
 * Taruh di dalam <main>.
 */
export default function PageStory() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = layer.current, root = box?.parentElement; if (!box || !root) return;
    const mq = window.matchMedia(FLY_QUERY);
    let stop: (() => void) | undefined;
    const start = () => {
      stop?.(); stop = undefined;
      if (!mq.matches) return;
      const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-actor]")).filter(el => el.offsetWidth);
      if (stops.length < 2) return;
      const flight = new StoryFlight(box);
      let at = -1, frame = 0;
      const mark = () => stops.forEach((el, i) => el.toggleAttribute("data-away", i !== at && !el.hasAttribute("data-real")));
      const look = () => {
        frame = 0;
        const vh = window.innerHeight;
        let to = 0;
        stops.forEach((el, i) => { const r = el.getBoundingClientRect(); if (r.top + Math.min(r.height * 0.45, 170) < vh * 0.8) to = i; });
        if (to === at) return;
        const from = at; at = to;
        mark();
        /* Benda yang dituju sudah lewat dari layar (gulir cepat): tidak perlu terbang. */
        const r = stops[to].getBoundingClientRect();
        if (from < 0 || r.bottom < 0 || r.top > vh) flight.land();
        else flight.travel(stops[from], stops[to], root, to > from);
      };
      const queue = () => { frame ||= requestAnimationFrame(look); };
      const land = () => { flight.land(); queue(); };
      look();
      window.addEventListener("scroll", queue, { passive: true });
      window.addEventListener("resize", land);
      stop = () => {
        cancelAnimationFrame(frame); flight.land();
        window.removeEventListener("scroll", queue); window.removeEventListener("resize", land);
        stops.forEach(el => el.removeAttribute("data-away"));
      };
    };
    start();
    mq.addEventListener("change", start);
    return () => { mq.removeEventListener("change", start); stop?.(); };
  }, []);

  return <>
    <div ref={layer} className="fly fly-page" aria-hidden="true" />
    <ScrollThread find={headings} />
  </>;
}
