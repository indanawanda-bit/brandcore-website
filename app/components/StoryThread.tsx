"use client";
import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

/**
 * Benang maroon: garis yang terurai dari inti (logo) dan memanjang dari bab ke bab.
 * Benangnya berayun kiri-kanan dan selalu melewati sumbunya tepat di tiap simpul bab,
 * jadi panjang antarsimpul sama dan ayunannya bisa bergetar tanpa menggeser simpul.
 */
const AXIS = 16, SWAY = 7;

function useHeight(ref: RefObject<HTMLElement | null>) {
  const [h, setH] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setH(el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return h;
}

const threadPath = (n: number, gap: number) => {
  let d = `M${AXIS} 0`;
  for (let i = 0; i < n; i++) { const x = AXIS + (i % 2 ? -SWAY : SWAY), y = i * gap; d += ` C${x} ${y + gap * 0.36} ${x} ${y + gap * 0.64} ${AXIS} ${y + gap}`; }
  return d;
};

function Strand({ n, gap, spun, pluck, lineRef }: { n: number; gap: number; spun?: number; pluck?: number; lineRef?: RefObject<SVGPathElement | null> }) {
  const d = threadPath(n, gap);
  return <svg className="th-line" width={AXIS * 2} height={n * gap} aria-hidden="true"><g className={pluck ? "th-pluck-" + (pluck % 2) : undefined}>
    <path className="th-rest" d={d} />
    <path ref={lineRef} className="th-spun" d={d} pathLength={1} style={spun == null ? undefined : { strokeDashoffset: 1 - spun }} />
  </g></svg>;
}

/** Benang beranda (satu bagian per layar): simpulnya tombol menuju tiap bab. */
export function ChapterThread({ chapters, at, onPick }: { chapters: string[]; at: number; onPick: (i: number) => void }) {
  const ref = useRef<HTMLOListElement>(null);
  const h = useHeight(ref);
  const n = chapters.length, gap = h / n;
  const moves = useRef({ at, count: 0 });
  if (moves.current.at !== at) moves.current = { at, count: moves.current.count + 1 };
  return <ol className="th" ref={ref}>
    {h > 0 && <Strand n={n} gap={gap} spun={(at + 1) / n} pluck={moves.current.count} />}
    {h > 0 && chapters.map((c, i) => <li key={c} className="th-stop" style={{ top: (i + 1) * gap }} data-lit={i <= at || undefined}>
      <button type="button" className="th-knot" style={{ height: Math.min(30, gap) }} aria-current={i === at ? "true" : undefined} aria-label={`Bab ${i + 1}: ${c}`}
        onClick={e => { if (e.detail) e.currentTarget.blur(); onPick(i); }}><span className="fp-tip">Bab {i + 1}: {c}</span></button>
      {i === at && <span className="th-name" aria-hidden="true"><b>Bab {i + 1}</b>{c}</span>}
    </li>)}
  </ol>;
}

export type Stop = { el: Element; label: string };

/** Benang untuk halaman yang digulir biasa: hiasan, memanjang mengikuti gulir. */
export function ScrollThread({ find, onReach }: { find: () => Stop[]; onReach?: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const h = useHeight(ref);
  const [labels, setLabels] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const reach = useRef(onReach); reach.current = onReach;
  const finder = useRef(find); finder.current = find;

  useEffect(() => {
    let stops = finder.current(), frame = 0, last = -1;
    setLabels(stops.map(s => s.label));
    const draw = () => {
      frame = 0;
      const n = stops.length; if (!n) return;
      const vh = window.innerHeight, y = window.scrollY, max = document.documentElement.scrollHeight - vh;
      /* Titik baca: makin ke bawah halaman makin turun, supaya bab terakhir pasti tercapai. */
      const read = vh * (0.4 + 0.55 * (max > 0 ? Math.min(1, y / max) : 1));
      const tops = stops.map((s, i) => i ? s.el.getBoundingClientRect().top : -y);
      let i = 0; while (i < n - 1 && tops[i + 1] <= read) i++;
      const part = i < n - 1 ? Math.min(1, Math.max(0, (read - Math.max(tops[i], i ? -Infinity : read - vh * 0.4 - y)) / Math.max(1, tops[i + 1] - tops[i]))) : 0;
      if (line.current) line.current.style.strokeDashoffset = String(1 - (i + 1 + (i ? part : Math.min(part, y / vh))) / n);
      if (i !== last) { last = i; setAt(i); reach.current?.(i); }
    };
    const queue = () => { frame ||= requestAnimationFrame(draw); };
    const again = () => { stops = finder.current(); queue(); };
    draw();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", again);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); window.removeEventListener("resize", again); };
  }, [h]);

  const n = labels.length, gap = n ? h / n : 0;
  return <div className="th th-scroll" ref={ref} aria-hidden="true">
    {h > 0 && n > 1 && <>
      <Strand n={n} gap={gap} lineRef={line} />
      {labels.map((c, i) => <span key={i} className="th-stop" style={{ top: (i + 1) * gap } as CSSProperties} data-lit={i <= at || undefined}>
        <i className="th-knot" data-now={i === at || undefined} />
        {i === at && i > 0 && <span className="th-name">{c}</span>}
      </span>)}
    </>}
  </div>;
}
