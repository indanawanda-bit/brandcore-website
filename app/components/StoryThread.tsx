"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Navigator di sisi kanan: garis lurus tipis, satu titik kecil per bab, dan penanda marun di bab yang aktif.
 * Nama bab muncul saat titiknya diarahkan atau difokuskan.
 */
export function ChapterThread({ chapters, at, onPick }: { chapters: string[]; at: number; onPick: (i: number) => void }) {
  return <ol className="th" style={{ "--n": chapters.length, "--at": at } as CSSProperties}>
    {chapters.map((c, i) => <li key={i}>
      <button type="button" className="th-dot" aria-current={i === at ? "true" : undefined} aria-label={`Bab ${i + 1}: ${c}`}
        onClick={e => { if (e.detail) e.currentTarget.blur(); onPick(i); }}><span className="fp-tip">{c}</span></button>
    </li>)}
  </ol>;
}

export type Stop = { el: Element; label: string };

/** Navigator yang sama untuk halaman yang digulir biasa. Hanya tampil di layar lebar; HP dan tablet cukup bergulir. */
export function ScrollThread({ find, onReach }: { find: () => Stop[]; onReach?: (i: number) => void }) {
  const [labels, setLabels] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const reach = useRef(onReach); reach.current = onReach;
  const finder = useRef(find); finder.current = find;
  const picked = useRef(-1); // titik yang baru diklik: tetap menyala sampai pembaca menggulir sendiri

  useEffect(() => {
    let stops = finder.current(), frame = 0, last = -1;
    setLabels(stops.map(s => s.label));
    const draw = () => {
      frame = 0;
      const n = stops.length; if (!n) return;
      const vh = window.innerHeight, y = window.scrollY, max = document.documentElement.scrollHeight - vh;
      /* Titik baca: makin ke bawah halaman makin turun, supaya bab terakhir pasti tercapai. */
      const read = vh * (0.4 + 0.55 * (max > 0 ? Math.min(1, y / max) : 1));
      let i = 0; while (i < n - 1 && stops[i + 1].el.getBoundingClientRect().top <= read) i++;
      if (picked.current >= 0) i = picked.current;
      if (i !== last) { last = i; setAt(i); reach.current?.(i); }
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    const again = () => { stops = finder.current(); setLabels(stops.map(s => s.label)); queue(); };
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", again);
    const free = () => { picked.current = -1; };
    const moves = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    moves.forEach(m => window.addEventListener(m, free, { passive: true }));
    return () => { moves.forEach(m => window.removeEventListener(m, free)); cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", again); };
  }, []);

  const pick = (i: number) => {
    const el = finder.current()[i]?.el; if (!el) return;
    picked.current = i; setAt(i);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (i) el.scrollIntoView({ behavior }); else window.scrollTo({ top: 0, behavior });
  };

  return labels.length > 1 ? <nav className="th-scroll" aria-label="Bagian halaman"><ChapterThread chapters={labels} at={at} onPick={pick} /></nav> : null;
}
