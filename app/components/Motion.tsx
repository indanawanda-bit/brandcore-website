"use client";
import { useEffect } from "react";

/**
 * Animasi ringan saat menggulir: elemen [data-reveal] muncul perlahan,
 * angka [data-count] dihitung naik. Tidak aktif bila pengguna memilih reduced motion,
 * dan konten tetap terlihat tanpa JavaScript.
 */
/** Hitung naik angka [data-count] dari 0 ke target. */
export function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count || 0);
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const step = (t: number) => {
    const p = Math.max(0, Math.min(1, (t - start) / 1400));
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString("id-ID") + suffix;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Tandai pembungkus judul (.write) dan pembungkus pemeran utama ([data-actor]) untuk globals.css. */
function markHolders() {
  const mark = (inner: string, name: string) => document.querySelectorAll(inner).forEach(el => {
    for (let up = el.parentElement; up && up !== document.body && !up.hasAttribute(name); up = up.parentElement) {
      if (up.closest(".fly")) break;
      up.setAttribute(name, "");
      if (up.matches(".fp-panel,main,#isi")) break;
    }
  });
  mark(".write", "data-holds-title"); mark("[data-actor]", "data-holds-actor");
}

export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    markHolders();
    root.classList.add("motion");
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add("is-in");
        el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
        io.unobserve(el);
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    const watch = () => document.querySelectorAll("[data-reveal]:not(.is-in)").forEach(el => io.observe(el));
    watch();
    const mo = new MutationObserver(list => {
      /* Lapisan terbang dan navigator hanya hiasan sementara: tidak perlu diperiksa. */
      if (list.every(m => (m.target as Element).closest?.(".fly,.fp-rail,.demo,.th"))) return;
      markHolders(); watch();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
