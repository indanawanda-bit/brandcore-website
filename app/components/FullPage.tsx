"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { countUp } from "./Motion";
import { ChapterThread, ScrollThread } from "./StoryThread";
import { StoryFlight } from "./storyFlight";

/** Langit satu bab: warna dasar, lalu dua cahaya [x%, y%, kekuatan 0-1]: marun lembut dan terang hangat. */
type Sky = [base: string, rose: [number, number, number], light: [number, number, number]];
/* Cerita warnanya: kabar yang belum terdengar (redup), makin terang sampai laporan di tangan, lalu hangat di penutup. */
const SKIES: Record<string, Sky> = {
  beranda: ["#f1e8e9", [88, 4, 1], [18, 88, .35]],
  layanan: ["#f4eced", [6, 30, .95], [80, 96, .5]],
  katalog: ["#f7f0f0", [20, 100, .85], [92, 20, .6]],
  alur: ["#faf4f3", [62, 104, .75], [26, 4, .8]],
  prinsip: ["#fffcfa", [104, 92, .5], [28, 26, 1]],
  harga: ["#fdf7f5", [96, 40, .6], [8, 10, .9]],
  media: ["#fffbf9", [84, 0, .6], [30, 80, 1]],
  klien: ["#fffcfa", [30, -6, .5], [80, 60, 1]],
  liputan: ["#fdf6f4", [0, 30, .6], [76, 20, 1]],
  sektor: ["#fcf5f3", [4, 88, .65], [70, 8, 1]],
  tim: ["#fffbf9", [50, 108, .5], [30, 18, 1]],
  rekomendasi: ["#fdf7f5", [98, 96, .6], [40, 20, 1]],
  insight: ["#fffcfa", [104, 20, .5], [20, 50, 1]],
  faq: ["#fdf5f4", [80, -4, .65], [16, 70, 1]],
  kontak: ["#fbeeef", [66, 34, 1], [16, 20, 1]]
};
const DAY = SKIES.prinsip;

export type FullPagePanel = { id: string; label: string; /** Nama bab di benang cerita. */ chapter: string; /** Benda cerita jatuh lurus dari bab sebelumnya ke bab ini. */ fall?: boolean; tone?: "hero" | "tint" | "plain"; content: ReactNode };

/* Mode satu bagian per layar hanya untuk layar yang cukup lebar dan tinggi.
   HP dan layar pendek memakai gulir biasa (lebih aman untuk sentuhan dan keyboard virtual). */
const FP_QUERY = "(min-width: 1180px) and (min-height: 680px)";
const DURATION = 560;

const glow = ([x, y, k]: [number, number, number]) => ({ transform: `translate(${x}vw, ${y}vh) scale(3)`, opacity: k });

/**
 * Dijalankan browser sebelum bagian pertama digambar, jauh sebelum React siap: menyalakan mode layar penuh dan
 * hanya menampilkan bagian yang dituju alamat (#id). Tanpa ini halaman sempat tergambar sebagai gulir biasa,
 * lalu semua bagian bertumpuk sebentar (yang terlihat paling atas adalah bagian terakhir).
 */
const bootScript = (ids: string[]) => {
  const skies = ids.map(id => { const [base, rose, light] = SKIES[id] || DAY; return [base, glow(rose), glow(light)]; });
  return `(function(){var s=document.currentScript,r=s&&s.parentNode;if(!r||!matchMedia(${JSON.stringify(FP_QUERY)}).matches)return;`
    + `var d=document.documentElement,n=document.querySelector("header.nav"),h="";try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}`
    + `var i=Math.max(0,${JSON.stringify(ids)}.indexOf(h.replace(/^bagian-/,""))),k=${JSON.stringify(skies)}[i],y=r.querySelector(".sky");`
    + `if(n)d.style.setProperty("--fp-top",n.offsetHeight+"px");d.classList.add("fp-lock");r.classList.add("fp-on");`
    + `if(y){y.style.backgroundColor=k[0];Object.assign(y.children[0].style,k[1]);Object.assign(y.children[1].style,k[2])}`
    + `var c=document.createElement("style");c.textContent='.fp-on>.fp-panel:not([data-state]):not([data-index="'+i+'"]){visibility:hidden;opacity:0}';document.head.appendChild(c)})()`;
};

const isTyping = (el: EventTarget | null) => {
  const t = el as HTMLElement | null;
  return !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
};

/**
 * Beranda bergaya "satu bagian per layar": halaman tidak bergulir panjang, tetapi berpindah
 * antarbagian dengan transisi halus. Navigasi di kanan: logo BrandCore (ke bagian berikutnya)
 * dan benang maroon dengan satu simpul per bab. Latar ikut berubah pelan di tiap bab. Mendukung roda mouse/trackpad, tombol panah/PageUp/PageDown/Spasi/Home/End,
 * usapan di layar sentuh lebar, tautan #id, dan prefers-reduced-motion.
 * Bagian yang isinya lebih tinggi dari layar bisa digulir di dalamnya dulu sebelum pindah.
 */
export default function FullPage({ panels }: { panels: FullPagePanel[] }) {
  const [on, setOn] = useState<boolean>();
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(0); // bab yang sedang dibaca saat gulir biasa
  const activeRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const lockUntil = useRef(0);
  const layerRef = useRef<HTMLDivElement>(null);
  const flight = useRef<StoryFlight | null>(null);
  const seen = useRef(new Set<number>([0]));
  const count = panels.length;
  const [order, setOrder] = useState<number[]>(() => panels.map((_, i) => i));
  const orderRef = useRef(order);
  /* Index panel ke-n dari yang tampil (bagian kosong, mis. Insight gagal dimuat, dilewati). */
  const step = (from: number, dir: number) => { const o = orderRef.current; const k = o.indexOf(from); return o[Math.max(0, Math.min(o.length - 1, k + dir))]; };

  const panelEl = (i: number) => rootRef.current?.querySelectorAll<HTMLElement>(":scope > .fp-panel")[i];

  /* Index bagian yang memuat #id, atau -1. */
  const panelAt = (hash: string) => {
    let id = ""; try { id = decodeURIComponent(hash.slice(1)); } catch { /* alamat rusak: abaikan */ }
    const p = id ? (document.getElementById(id) || document.getElementById("bagian-" + id))?.closest<HTMLElement>(".fp-panel") : null;
    return p && rootRef.current?.contains(p) ? Number(p.dataset.index) : -1;
  };

  /* Judul menulis dirinya setiap kali babnya dibuka. */
  const write = (i: number) => {
    const titles = Array.from(panelEl(i)?.querySelectorAll<HTMLElement>(".write") || []);
    panelEl(i)?.removeAttribute("data-boot");
    titles.forEach(t => t.classList.remove("is-in", "write-now"));
    void rootRef.current?.offsetHeight;
    titles.forEach(t => t.classList.add("is-in"));
  };

  /* Putar ulang animasi masuk isi bagian saat pertama kali dibuka. */
  const replay = (i: number) => {
    if (seen.current.has(i)) return;
    seen.current.add(i);
    const p = panelEl(i);
    if (!p || !document.documentElement.classList.contains("motion")) return;
    /* Pemeran utama (data-actor) datang lewat penerbangan, jadi pembungkusnya tidak ikut animasi masuk. */
    const items = Array.from(p.querySelectorAll<HTMLElement>("[data-reveal]:not(.write)")).filter(el => el.classList.contains("stagger") || !(el.matches("[data-actor]") || el.querySelector("[data-actor]")));
    items.forEach(el => el.classList.remove("is-in"));
    void p.offsetHeight;
    setTimeout(() => items.forEach(el => { el.classList.add("is-in"); el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp); }), 220);
  };

  const go = useCallback((target: number, opts: { fromHash?: boolean; still?: boolean } = {}) => {
    const next = Math.max(0, Math.min(count - 1, target));
    const prev = activeRef.current;
    if (next === prev) return;
    activeRef.current = next;
    setActive(next);
    lockUntil.current = performance.now() + DURATION;
    const p = panelEl(next);
    if (p) p.scrollTop = 0;
    if (rootRef.current) rootRef.current.scrollTop = 0;
    if (rootRef.current?.classList.contains("fp-on")) {
      const old = panelEl(prev);
      if (opts.still || reduced() || !layerRef.current || !old || !p) flight.current?.land();
      else (flight.current ||= new StoryFlight(layerRef.current)).fly(old, p, next > prev);
      write(next); replay(next);
    }
    if (!opts.fromHash) {
      const id = panels[next].id;
      history.replaceState(null, "", next === 0 ? location.pathname + location.search : "#" + id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, panels]);

  useLayoutEffect(() => {
    const els = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(":scope > .fp-panel") || []);
    const o = els.map((el, i) => (el.querySelector(".fp-inner")?.childElementCount ? i : -1)).filter(i => i >= 0);
    orderRef.current = o; setOrder(o);
  }, []);

  /* Aktifkan mode layar penuh sesuai ukuran layar, sebelum layar digambar, langsung di bagian yang dituju. */
  useLayoutEffect(() => {
    const mq = window.matchMedia(FP_QUERY);
    const i = mq.matches ? panelAt(location.hash) : -1;
    if (i > 0) {
      activeRef.current = i; seen.current.add(i); setActive(i);
      /* Bagian ini sudah terbaca sejak awal: isinya tidak disembunyikan lagi untuk animasi masuk. */
      const p = panelEl(i)!;
      p.setAttribute("data-boot", ""); p.scrollTop = 0;
      p.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-in"));
    }
    const apply = () => {
      /* Pergantian mode tidak dianimasikan; kalau tidak, semua bagian memudar bertumpuk. */
      const root = rootRef.current;
      root?.setAttribute("data-still", "");
      requestAnimationFrame(() => requestAnimationFrame(() => root?.removeAttribute("data-still")));
      setOn(mq.matches);
      document.documentElement.classList.toggle("fp-lock", mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => { mq.removeEventListener("change", apply); document.documentElement.classList.remove("fp-lock"); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Ukuran layar berubah di tengah penerbangan: langsung mendarat. */
  useEffect(() => {
    const land = () => flight.current?.land();
    window.addEventListener("resize", land);
    return () => { window.removeEventListener("resize", land); land(); };
  }, [on]);

  /* Tinggi header untuk posisi panggung. */
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("header.nav");
    if (!nav) return;
    const set = () => document.documentElement.style.setProperty("--fp-top", nav.offsetHeight + "px");
    set();
    const ro = new ResizeObserver(set); ro.observe(nav);
    return () => ro.disconnect();
  }, []);

  /* Tautan #id (saat dibuka atau berubah). */
  useEffect(() => {
    if (on === undefined) return;
    const fromHash = (e?: Event) => {
      const i = panelAt(location.hash);
      if (i < 0) return;
      if (on) { rootRef.current!.scrollTop = 0; go(i, { fromHash: true, still: !e }); }
      else panelEl(i)?.scrollIntoView();
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [on, go]);

  /* Klik logo/tautan beranda saat sudah di beranda: kembali ke bagian pertama. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href");
      if (href === "/" && location.pathname === "/") {
        e.preventDefault();
        if (on) go(0); else window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [on, go]);

  /* Roda mouse, trackpad, keyboard, dan usapan (mode layar penuh saja). */
  useEffect(() => {
    if (!on) return;
    const root = rootRef.current; if (!root) return;
    let lastWheel = 0, lastPush = 0, gestureFlipped = false, gestureScrolled = false, acc = 0;

    const canScroll = (dir: 1 | -1) => {
      const p = panelEl(activeRef.current);
      if (!p) return false;
      return dir > 0 ? p.scrollTop + p.clientHeight < p.scrollHeight - 2 : p.scrollTop > 2;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // zoom
      const now = performance.now();
      if (now - lastWheel > 180) { gestureFlipped = false; gestureScrolled = false; acc = 0; }
      lastWheel = now;
      const dy = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0;
      /* Sisa luncuran trackpad selalu melemah. Bila mendadak menguat lagi, itu usapan baru: jangan ditahan. */
      const push = Math.abs(dy);
      if (gestureFlipped && now > lockUntil.current && push > 12 && push > lastPush * 2) { gestureFlipped = false; acc = 0; }
      lastPush = push;
      if (!dy) return;
      const dir = dy > 0 ? 1 : -1;
      // Elemen lain yang bisa digulir (mis. daftar) di dalam bagian: biarkan.
      let n = e.target as HTMLElement | null;
      const panel = panelEl(activeRef.current);
      while (n && n !== panel && n !== root) {
        if (n.scrollHeight > n.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) {
          if (dir > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 2 : n.scrollTop > 2) return;
        }
        n = n.parentElement;
      }
      if (canScroll(dir as 1 | -1)) { gestureScrolled = true; return; }
      e.preventDefault();
      if (gestureFlipped || gestureScrolled || now < lockUntil.current) return;
      acc += dy;
      if (Math.abs(acc) < 24) return;
      gestureFlipped = true; acc = 0;
      go(step(activeRef.current, dir));
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTyping(e.target)) return;
      const t = e.target as HTMLElement;
      if ((e.key === " " || e.key === "Enter") && t.closest("a,button,summary,[role=button]")) return;
      if (t.closest("details") && /Arrow/.test(e.key) && t.tagName === "SUMMARY") return;
      const p = panelEl(activeRef.current);
      const page = p ? p.clientHeight * 0.85 : 600;
      let dir = 0, amt = 0;
      switch (e.key) {
        case "ArrowDown": dir = 1; amt = 90; break;
        case "ArrowUp": dir = -1; amt = 90; break;
        case "PageDown": dir = 1; amt = page; break;
        case "PageUp": dir = -1; amt = page; break;
        case " ": dir = e.shiftKey ? -1 : 1; amt = page; break;
        case "Home": e.preventDefault(); go(0); return;
        case "End": e.preventDefault(); go(orderRef.current[orderRef.current.length - 1]); return;
        default: return;
      }
      e.preventDefault();
      if (canScroll(dir as 1 | -1)) { p?.scrollBy({ top: dir * amt, behavior: reduced() ? "auto" : "smooth" }); return; }
      if (performance.now() < lockUntil.current) return;
      go(step(activeRef.current, dir));
    };

    let ty = 0, tTop = false, tBottom = false;
    const onTouchStart = (e: TouchEvent) => {
      ty = e.touches[0].clientY;
      tTop = !canScroll(-1); tBottom = !canScroll(1);
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = ty - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 60 || performance.now() < lockUntil.current) return;
      if (dy > 0 && tBottom) go(step(activeRef.current, 1));
      if (dy < 0 && tTop) go(step(activeRef.current, -1));
    };

    /* Fokus keyboard (Tab) masuk ke bagian lain: tampilkan bagian itu. */
    const onFocus = (e: FocusEvent) => {
      const p = (e.target as HTMLElement).closest?.<HTMLElement>(".fp-panel");
      if (p && root.contains(p)) { const i = Number(p.dataset.index); if (i !== activeRef.current) go(i); }
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchend", onTouchEnd, { passive: true });
    root.addEventListener("focusin", onFocus);
    return () => {
      root.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchend", onTouchEnd);
      root.removeEventListener("focusin", onFocus);
    };
  }, [on, go, count]);

  /* Tanda halus di bawah bila isi bagian aktif masih berlanjut (layar pendek). */
  useEffect(() => {
    if (!on) return;
    const p = panelEl(active); if (!p) return;
    const mark = () => p.toggleAttribute("data-more", p.scrollTop + p.clientHeight < p.scrollHeight - 8);
    mark();
    p.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => { p.removeEventListener("scroll", mark); window.removeEventListener("resize", mark); p.removeAttribute("data-more"); };
  }, [on, active]);

  const last = active === order[order.length - 1];
  const upcoming = panels[step(active, 1)];
  const next = () => {
    const target = last ? 0 : step(active, 1);
    go(target);
  };

  const [base, rose, light] = (!on && reduced() ? DAY : SKIES[panels[on ? active : order[reading] ?? 0]?.id]) || DAY;

  return <>
    <div ref={rootRef} className={"fp" + (on ? " fp-on" : "")} suppressHydrationWarning>
      <div className="sky" aria-hidden="true" style={{ backgroundColor: base }} suppressHydrationWarning><i className="sky-rose" style={glow(rose)} suppressHydrationWarning /><i className="sky-light" style={glow(light)} suppressHydrationWarning /></div>
      <script dangerouslySetInnerHTML={{ __html: bootScript(panels.map(p => p.id)) }} />
      {panels.map((p, i) => {
        const state = i === active ? "now" : i < active ? "past" : "next";
        return <div key={p.id} id={"bagian-" + p.id} data-index={i} data-fall={p.fall ? "" : undefined} data-label={p.label}
          className={"fp-panel fp-" + (p.tone || "plain")} style={{ "--panel-bg": (SKIES[p.id] || DAY)[0] } as CSSProperties} data-state={on ? state : undefined} hidden={!order.includes(i) || undefined}
          aria-hidden={on && i !== active ? true : undefined}>
          <div className="fp-inner">{p.content}</div>
        </div>;
      })}
      {on && <div ref={layerRef} className="fly" aria-hidden="true" />}
    </div>

    {on && <nav className="fp-rail" aria-label="Bab halaman">
      <button type="button" className={"fp-logo" + (last ? " is-last" : "")} onClick={e => { if (e.detail) e.currentTarget.blur(); next(); }}
        aria-label={last ? "Kembali ke bagian pertama" : "Ke bagian berikutnya: " + upcoming?.label}>
        <img src="/brandcore-logo.png" alt="" width="138" height="155" />
        <svg className="fp-logo-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        <span className="fp-tip">{last ? "Kembali ke atas" : "Berikutnya: " + upcoming?.label}</span>
      </button>
      <ChapterThread chapters={order.map(i => panels[i].chapter)} at={Math.max(0, order.indexOf(active))} onPick={k => go(order[k])} />
    </nav>}
    {on === false && <ScrollThread onReach={setReading} find={() => order.map(i => ({ el: panelEl(i)!, label: panels[i].chapter })).filter(x => x.el)} />}
  </>;
}

function reduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
