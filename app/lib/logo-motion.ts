/**
 * Gerak logo BrandCore: irisan dan titik maroon berdiri menjadi tanda seru, lalu logo kembali utuh.
 * Lingkaran dan batang memakai piksel PNG resmi (logo-cincin.png, logo-batang.png), jangan digambar ulang.
 */
const W = 138, H = 155, PAD = 12;
const CX = 62.5, CY = 83.2;
const MAROON = "#892633";

type Polar = [radius: number, degrees: number];
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const rad = (d: number) => d * Math.PI / 180;
const inOut = (x: number) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const easeOut = (x: number) => 1 - (1 - x) ** 4;
const easeIn = (x: number) => x ** 3;
const seg = (t: number, a: number, b: number, ease = inOut) => ease(clamp((t - a) / (b - a)));
const polar = (x: number, y: number): Polar => [Math.hypot(x, y), Math.atan2(y, x) * 180 / Math.PI];

/** Sudut irisan, diukur dari titik maroon: luar kiri, luar kanan, dalam kanan, dalam kiri. */
const WEDGE = ([[64.85, 16.7], [110, 38.3], [85.8, 62.7], [64.85, 53.3]] as const).map(([x, y]) => polar(x - CX, y - CY));
const MARK = [polar(-15.5, -100), polar(15.5, -100), polar(8, -25), polar(-8, -25)];

function stem(ctx: CanvasRenderingContext2D, q: Polar[], outline: number) {
  const p = q.map(([r, a]) => [r * Math.cos(rad(a)), r * Math.sin(rad(a))]);
  const curve = (i: number, j: number): [number, number] => {
    const r = (q[i][0] + q[j][0]) / 2, a = rad((q[i][1] + q[j][1]) / 2);
    return [2 * r * Math.cos(a) - (p[i][0] + p[j][0]) / 2, 2 * r * Math.sin(a) - (p[i][1] + p[j][1]) / 2];
  };
  ctx.beginPath();
  ctx.moveTo(p[0][0], p[0][1]);
  ctx.quadraticCurveTo(...curve(0, 1), p[1][0], p[1][1]);
  ctx.lineTo(p[2][0], p[2][1]);
  ctx.quadraticCurveTo(...curve(2, 3), p[3][0], p[3][1]);
  ctx.closePath();
  ctx.fill();
  if (outline > 0) { ctx.lineJoin = "round"; ctx.lineWidth = outline; ctx.stroke(); }
}

function draw(ctx: CanvasRenderingContext2D, t: number, rings: CanvasImageSource, bars: CanvasImageSource) {
  const p = seg(t, 1.15, 2.15) * (1 - seg(t, 3.75, 4.75));
  const dot = seg(t, 1, 1.95) * (1 - seg(t, 3.85, 4.75));

  const bar = (x: number, w: number, k: number) => {
    if (k <= 0.001) return;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, 58, w, 36); ctx.clip();
    ctx.translate(0, 91.7); ctx.scale(1, k); ctx.translate(0, -91.7);
    ctx.drawImage(bars, 0, 0, W, H);
    ctx.restore();
  };
  bar(88, 11, 1 - seg(t, 0.9, 1.25, easeIn) + seg(t, 4.5, 5, easeOut));
  bar(99, 12, 1 - seg(t, 0.97, 1.32, easeIn) + seg(t, 4.62, 5.12, easeOut));

  // Lingkaran tergulung habis searah jarum jam, lalu tertulis kembali.
  const away = seg(t, 1.1, 1.95), back = seg(t, 3.95, 4.85);
  const [a, b] = away < 1 ? [-66 + 360 * away, 294] : [-66, -66 + 360 * back];
  if (b - a > 0.5) {
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(rad(away < 1 ? 70 * away : -70 * (1 - back)));
    if (b - a < 359.5) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 120, rad(a), rad(b)); ctx.closePath(); ctx.clip(); }
    ctx.drawImage(rings, -CX, -CY, W, H);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(CX, CY + 41 * dot);
  ctx.fillStyle = ctx.strokeStyle = MAROON;
  const q = WEDGE.map((r, i): Polar => [lerp(r[0], MARK[i][0], p), lerp(r[1], MARK[i][1], p)]);
  const r = lerp(19.8, 15.5, dot);
  const circle = (size: number) => { ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI * 2); ctx.fill(); };
  // Celah bersih di sekeliling bagian maroon, seperti pada logo aslinya.
  ctx.globalCompositeOperation = "destination-out";
  stem(ctx, q, 8 * clamp(p * 6)); circle(r + 4 * clamp(dot * 6));
  ctx.globalCompositeOperation = "source-over";
  stem(ctx, q, 2.4 * p); circle(r);
  ctx.restore();
}

type Art = [rings: CanvasImageSource, bars: CanvasImageSource];
const load = (src: string) => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
let art: Promise<[HTMLImageElement, HTMLImageElement]> | undefined;

/** Garis hitam diganti terang untuk latar gelap. Bagian maroon tetap. */
function tint(img: HTMLImageElement, color: string) {
  const c = document.createElement("canvas");
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext("2d")!;
  x.drawImage(img, 0, 0);
  x.globalCompositeOperation = "source-in"; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height);
  return c;
}

/** Titik di garis waktu (detik) untuk satu putaran: menjadi tanda seru, diam, kembali utuh, jeda. */
function moment(sec: number, hold: number) {
  if (sec < 1.25) return 0.9 + sec;
  if (sec < 1.25 + hold) return 3;
  return Math.min(5.12, 3.75 + sec - 1.25 - hold);
}

/**
 * Mainkan animasi pada kanvas di atas gambar logo. `loop` untuk tanda memuat, tanpa `loop` satu putaran saja.
 * Selama bergerak, induk kanvas diberi data-playing sehingga gambar diam disembunyikan. Mengembalikan fungsi berhenti.
 */
export function playLogo(canvas: HTMLCanvasElement, { loop = false, dark = false, onEnd }: { loop?: boolean; dark?: boolean; onEnd?: () => void } = {}) {
  const box = canvas.parentElement, ctx = canvas.getContext("2d");
  const hold = loop ? 0.3 : 1.6, length = 1.25 + hold + 1.37;
  let frame = 0, over = false;
  const stop = () => { over = true; cancelAnimationFrame(frame); delete box?.dataset.playing; };
  if (!box || !ctx) return stop;
  art ??= Promise.all([load("/logo-cincin.png"), load("/logo-batang.png")]);
  art.then((plain) => {
    const height = canvas.clientHeight * Math.min(3, window.devicePixelRatio || 1);
    if (over || !height) return;
    const [rings, bars]: Art = dark ? [tint(plain[0], "#f7f7f7"), tint(plain[1], "#f7f7f7")] : plain;
    const k = height / (H + PAD * 2);
    canvas.width = Math.round((W + PAD * 2) * k); canvas.height = Math.round(height);
    ctx.imageSmoothingQuality = "high";
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const sec = (now - start) / 1000;
      if (!loop && sec >= length) { stop(); onEnd?.(); return; }
      ctx.setTransform(k, 0, 0, k, PAD * k, PAD * k);
      ctx.clearRect(-PAD, -PAD, W + PAD * 2, H + PAD * 2);
      draw(ctx, moment(loop ? sec % (length + 0.35) : sec, hold), rings, bars);
      box.dataset.playing = "";
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }).catch(() => { art = undefined; stop(); onEnd?.(); });
  return stop;
}

export const calmMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
