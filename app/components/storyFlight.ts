/**
 * Pemeran utama beranda: satu benda yang terbang dari bagian ke bagian dan berubah bentuk
 * (dasbor, rak media, panggung rilis, laporan, dan seterusnya), supaya beranda terbaca sebagai satu cerita.
 *
 * Halaman lain memakai penerbangan yang sama saat digulir (lihat PageStory.tsx).
 *
 * Tiap bagian menandai satu elemen dengan data-actor ("card", "maroon", atau "open" = tanpa latar)
 * dan boleh menandai logo dengan data-token. Saat pindah bagian, salinan elemen lama dan baru
 * dilebur di dalam satu kotak yang bergerak; elemen aslinya disembunyikan sampai kotak itu mendarat.
 */
const TIME = 1100;
const GLIDE = "cubic-bezier(.65,0,.2,1)";
const MAX_TOKENS = 12;

type Box = { x: number; y: number; w: number; h: number };
type Skin = { bg: string; shadow: string; radius: string };

const LIFT = "0 2px 4px rgba(31,29,30,.05),0 30px 60px -24px rgba(31,29,30,.34)";
const FLAT = "0 0 0 rgba(31,29,30,0),0 0 0 0 rgba(31,29,30,0)";

/** Posisi elemen terhadap bagiannya, tanpa terpengaruh geseran transisi bagian itu. */
function measure(el: Element, panel: HTMLElement): Box | null {
  const p = panel.getBoundingClientRect(), r = el.getBoundingClientRect();
  if (!r.width || !r.height || !panel.offsetWidth) return null;
  const k = p.width / panel.offsetWidth;
  return { x: (r.left - p.left) / k, y: (r.top - p.top) / k, w: r.width / k, h: r.height / k };
}

function skin(el: HTMLElement): Skin {
  const kind = el.dataset.actor;
  return {
    bg: kind === "maroon" ? "rgb(134,37,53)" : kind === "open" ? "rgba(255,255,255,0)" : "rgb(255,255,255)",
    shadow: kind === "open" ? FLAT : LIFT,
    radius: getComputedStyle(el).borderTopLeftRadius || "14px"
  };
}

/** Salinan elemen beserta kerangka induknya, supaya gaya CSS yang bergantung pada induk tetap berlaku. */
function copy(el: HTMLElement, panel: HTMLElement, size: { w: number; h: number }): HTMLElement {
  const face = el.cloneNode(true) as HTMLElement;
  const fields = el.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input,select");
  face.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input,select").forEach((f, i) => { f.value = fields[i].value; });
  Object.assign(face.style, { position: "absolute", left: "0", top: "0", margin: "0", width: size.w + "px", height: size.h + "px", maxWidth: "none", transform: "none", transition: "none", opacity: "1" });
  let node = face;
  for (let up = el.parentElement; up && up !== panel; up = up.parentElement) {
    const shell = up.cloneNode(false) as HTMLElement;
    shell.style.display = "contents";
    shell.append(node); node = shell;
  }
  const wrap = document.createElement("div");
  wrap.className = "fly-face";
  wrap.append(node);
  wrap.querySelectorAll("[id]").forEach(n => n.removeAttribute("id"));
  wrap.querySelectorAll("[name]").forEach(n => n.removeAttribute("name"));
  wrap.querySelectorAll("[data-reveal]").forEach(n => { n.removeAttribute("data-reveal"); n.classList.remove("stagger"); });
  wrap.querySelectorAll("img").forEach(n => { n.loading = "eager"; });
  return wrap;
}

export class StoryFlight {
  private running: { anims: Animation[]; unhide: () => void; box: HTMLElement; target: HTMLElement } | null = null;
  constructor(private layer: HTMLElement) {}

  /** Selesaikan penerbangan sekarang juga dan tampilkan elemen aslinya. */
  land() {
    const r = this.running; if (!r) return;
    this.running = null;
    r.unhide();
    r.anims.forEach(a => a.cancel());
    this.layer.replaceChildren();
  }

  /** Beranda: terbang dari bagian lama ke bagian baru, masing-masing seukuran panggung. */
  fly(from: HTMLElement, to: HTMLElement, down: boolean) {
    const a = from.querySelector<HTMLElement>("[data-actor]"), b = to.querySelector<HTMLElement>("[data-actor]");
    this.run(a, from, b, to, down, { top: 0, height: this.layer.clientHeight }, from, to);
  }

  /** Halaman yang digulir: terbang dari satu tempat ke tempat lain di halaman yang sama (root = induk lapisan terbang). */
  travel(a: HTMLElement, b: HTMLElement, root: HTMLElement, down: boolean) {
    this.run(a, root, b, root, down, { top: -root.getBoundingClientRect().top, height: window.innerHeight }, a, b);
  }

  private run(a: HTMLElement | null, from: HTMLElement, b: HTMLElement | null, to: HTMLElement, down: boolean, view: { top: number; height: number }, hideA: HTMLElement, hideB: HTMLElement) {
    /* Bila penerbangan sebelumnya belum selesai, lanjutkan dari posisi benda saat ini. */
    let start: Box | null = null;
    if (this.running && this.running.target === a) {
      const l = this.layer.getBoundingClientRect(), c = this.running.box.getBoundingClientRect();
      start = { x: c.left - l.left, y: c.top - l.top, w: c.width, h: c.height };
    }
    const rest = a && measure(a, from), end = b && measure(b, to);
    const tokens = (p: HTMLElement) => Array.from(p.querySelectorAll<HTMLImageElement>("[data-token]")).slice(0, MAX_TOKENS)
      .map(el => ({ el, box: measure(el, p === from || p === hideA ? from : to) })).filter((t): t is { el: HTMLImageElement; box: Box } => !!t.box);
    const ta = tokens(hideA), tb = tokens(hideB);
    this.land();
    if (!a || !b || !rest || !end) return;
    start ||= rest;
    /* Asalnya sudah jauh di luar layar: mulai dari tepi layar terdekat. */
    start = { ...start, y: Math.max(view.top - start.h - 20, Math.min(view.top + view.height + 20, start.y)) };

    const anims: Animation[] = [];
    const play = (el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions = {}) => { anims.push(el.animate(frames, { duration: TIME, easing: GLIDE, fill: "both", ...opts })); };
    const div = (cls: string, parent: Element) => { const d = document.createElement("div"); d.className = cls; parent.append(d); return d; };

    /* Lintasan melengkung: turun dulu lalu ke samping (atau naik dulu saat kembali ke atas). */
    const dip = view.height * 0.1;
    const cy = (y: number, h: number) => y + h / 2;
    const arc = down ? Math.max(cy(start.y, start.h), cy(end.y, end.h)) + dip : Math.min(cy(start.y, start.h), cy(end.y, end.h)) - dip;
    const midY = view.top + Math.max(view.height * 0.3, Math.min(view.height * 0.78, arc - view.top)); // tetap terlihat walau bagian asalnya sedang tergulir
    const lean = Math.sign(end.x + end.w / 2 - start.x - start.w / 2) * (down ? 4 : -4);

    const xEl = div("fly-x", this.layer), yEl = div("fly-y", xEl), box = div("fly-box", yEl), clip = div("fly-clip", box);
    const sa = skin(a), sb = skin(b);
    const midH = (start.h + end.h) / 2;
    play(xEl, [{ transform: `translateX(${start.x + start.w / 2}px)` }, { transform: `translateX(${end.x + end.w / 2}px)` }]);
    play(yEl, [
      { transform: `translateY(${start.y}px)`, easing: "cubic-bezier(.4,0,.6,1)" },
      { transform: `translateY(${midY - midH / 2}px)`, offset: 0.46, easing: "cubic-bezier(.4,0,.25,1)" },
      { transform: `translateY(${end.y}px)` }
    ], { easing: "linear" });
    play(box, [
      { width: start.w + "px", height: start.h + "px", marginLeft: -start.w / 2 + "px", backgroundColor: sa.bg, boxShadow: sa.shadow, borderRadius: sa.radius },
      { width: end.w + "px", height: end.h + "px", marginLeft: -end.w / 2 + "px", backgroundColor: sb.bg, boxShadow: sb.shadow, borderRadius: sb.radius }
    ]);
    play(box, [{ rotate: "0deg", scale: 1 }, { rotate: lean + "deg", scale: 0.88, offset: 0.46 }, { rotate: "0deg", scale: 1 }], { easing: "ease-in-out" });
    play(clip, [{ borderRadius: sa.radius }, { borderRadius: sb.radius }]);

    const fa = copy(a, from, rest), fb = copy(b, to, end);
    fa.classList.add("fly-from"); fb.classList.add("fly-to");
    clip.append(fa, fb);
    play(fa, [{ transform: `scale(${start.w / rest.w})` }, { transform: `scale(${end.w / rest.w})` }]);
    play(fb, [{ transform: `scale(${start.w / end.w})` }, { transform: "scale(1)" }]);
    play(fa, [{ opacity: 1 }, { opacity: 1, offset: 0.22 }, { opacity: 0, offset: 0.6 }, { opacity: 0 }], { easing: "linear" });
    play(fb, [{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1, offset: 0.68 }, { opacity: 1 }], { easing: "linear" });

    /* Logo media: keluar dari benda utama menuju tempatnya, atau berkumpul kembali ke benda utama. */
    const centre = (r: Box): Box => ({ x: r.x + r.w / 2 - 14, y: r.y + r.h / 2 - 14, w: 28, h: 28 });
    /* Penutup (data-gather): logo datang dari segala arah layar, bukan dari benda sebelumnya. */
    const gather = b.hasAttribute("data-gather"), wide = this.layer.clientWidth;
    const around = (i: number, n: number): Box => {
      const t = (i / n) * Math.PI * 2 + 0.4;
      return { x: wide / 2 + Math.cos(t) * wide * 0.46 - 20, y: view.top + view.height * (0.5 + Math.sin(t) * 0.44) - 20, w: 40, h: 40 };
    };
    for (let i = 0, n = tb.length || ta.length; i < n; i++) {
      const s = gather ? around(i, n) : ta[i]?.box || centre(start), e = tb[i]?.box || centre(end), src = (tb[i] || ta[i]).el;
      const img = document.createElement("img");
      img.src = src.currentSrc || src.src; img.alt = ""; img.className = "fly-token";
      img.style.width = e.w + "px"; img.style.height = e.h + "px";
      this.layer.append(img);
      const at = (r: Box) => `translate(${r.x}px,${r.y}px) scale(${r.w / e.w})`;
      const mx = (s.x + e.x) / 2 + (i % 2 ? 26 : -26), my = down ? Math.max(s.y, e.y) + 24 + (i % 3) * 16 : Math.min(s.y, e.y) - 24 - (i % 3) * 16;
      const delay = 60 + i * 24;
      if (gather) {
        play(img, [
          { transform: at(s), opacity: 0, easing: "ease-out" },
          { transform: at({ ...s, x: s.x + (e.x - s.x) * 0.08, y: s.y + (e.y - s.y) * 0.08 }), opacity: 1, offset: 0.24, easing: "cubic-bezier(.6,0,.2,1)" },
          { transform: at(e), opacity: 1 }
        ], { duration: TIME - delay, delay, easing: "linear" });
        continue;
      }
      play(img, [
        { transform: at(s), opacity: ta[i] ? 1 : 0, easing: "cubic-bezier(.4,0,.6,1)" },
        { transform: `translate(${mx}px,${my}px) scale(1.15)`, opacity: 1, offset: 0.48, easing: "cubic-bezier(.3,0,.2,1)" },
        { transform: at(e), opacity: tb[i] ? 1 : 0 }
      ], { duration: TIME - delay, delay, easing: "linear" });
    }

    hideA.setAttribute("data-flying", ""); hideB.setAttribute("data-flying", "");
    const run = this.running = { anims, unhide: () => { hideA.removeAttribute("data-flying"); hideB.removeAttribute("data-flying"); }, box, target: b };
    anims[0].finished.then(() => { if (this.running === run) this.land(); }).catch(() => {});
  }
}
