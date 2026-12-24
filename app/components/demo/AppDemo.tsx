"use client";
import { useEffect, useRef, useState } from "react";
import { SCRIPTS, STAGE_W, STAGE_H, type ScriptName, type DemoState } from "./scripts";

/**
 * Ilustrasi bergerak: tampilan aplikasi dengan kursor yang berpindah, mengklik, dan mengetik
 * mengikuti skenario. Berjalan hanya saat terlihat di layar; untuk pengguna reduced motion
 * ditampilkan satu keadaan diam tanpa kursor.
 */
export default function AppDemo({ script, caption }: { script: ScriptName; caption?: string }) {
  const def = SCRIPTS[script];
  const [st, setSt] = useState<DemoState>(def.poster);
  const [cur, setCur] = useState({ x: STAGE_W - 120, y: STAGE_H - 80, clicks: 0, show: false });
  const [scale, setScale] = useState(0);
  const [box, setBox] = useState({ w: STAGE_W, h: STAGE_H });
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef(1);

  useEffect(() => {
    const wrap = wrapRef.current; if (!wrap) return;
    /* Bingkai berukuran tetap 880x520 (rasio). Skala dipilih supaya seluruh tampilan aplikasi
       muat utuh: tidak ada kolom atau baris yang terpotong. */
    const ro = new ResizeObserver(() => {
      const W = wrap.clientWidth; if (!W) return; // sedang disembunyikan
      const H = wrap.clientHeight || W * STAGE_H / STAGE_W;
      const s = Math.min(W / STAGE_W, H / STAGE_H);
      scaleRef.current = s; setScale(s); setBox({ w: W / s, h: H / s });
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true, visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 });
    if (wrapRef.current) io.observe(wrapRef.current);
    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
    /* Di beranda satu-bagian-per-layar, bagian yang tidak aktif tetap "terlihat" bagi observer: jeda juga di sana. */
    const idle = () => { if (wrapRef.current?.matches("[data-away],[data-flying]")) return true; const p = wrapRef.current?.closest<HTMLElement>(".fp-panel"); return !!p && (p.hasAttribute("data-flying") || p.dataset.state === "next" || p.dataset.state === "past"); };
    const ready = async () => { while (alive && (!visible || idle())) await sleep(200); };
    const moveTo = (target: string) => {
      const stage = stageRef.current; const el = stage?.querySelector(`[data-t="${target}"]`);
      if (!stage || !el) return;
      const s = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = scaleRef.current || 1;
      setCur(c => ({ ...c, show: true, x: (r.left - s.left + Math.min(r.width / 2, 40)) / k, y: (r.top - s.top + r.height / 2) / k }));
    };
    (async () => {
      await sleep(100);
      if (alive && idle()) setSt(def.init); // dimulai dari awal begitu bagiannya dibuka
      while (alive) {
        await ready();
        setSt(def.init);
        await sleep(900);
        for (const step of def.steps) {
          await ready(); if (!alive) return;
          if (step.at) { moveTo(step.at); await sleep(step.move ?? 800); }
          if (step.click) { setCur(c => ({ ...c, clicks: c.clicks + 1 })); await sleep(200); }
          if (step.type) {
            const { key, text } = step.type;
            for (let i = 1; i <= text.length && alive; i++) { setSt(s => ({ ...s, [key]: text.slice(0, i) })); await sleep(28 + Math.random() * 30); }
          }
          if (step.set) { const patch = step.set; setSt(s => ({ ...s, ...(typeof patch === "function" ? patch(s) : patch) })); }
          await sleep(step.wait ?? 650);
        }
        await sleep(2200);
        setCur(c => ({ ...c, show: false }));
        await sleep(500);
      }
    })();
    return () => { alive = false; io.disconnect(); };
  }, [def]);

  return <figure className="demo" aria-label={def.label}>
    <div className="demo-frame" ref={wrapRef} data-actor="card">
      <div className="demo-stage" ref={stageRef} style={{ width: box.w, height: box.h, transform: `scale(${scale || 1})`, opacity: scale ? 1 : 0 }} aria-hidden="true">
        {def.render(st)}
        <span className={"demo-cursor" + (cur.show ? " on" : "")} style={{ transform: `translate(${cur.x}px, ${cur.y}px)` }}>
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2.5l15.5 9.2-6.9 1.5-3.6 6.3z" fill="#1f1d1e" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
          <i key={cur.clicks} className={cur.clicks ? "ripple" : undefined} />
        </span>
      </div>
    </div>
    <figcaption>{caption || "Ilustrasi dengan data contoh."}</figcaption>
  </figure>;
}
