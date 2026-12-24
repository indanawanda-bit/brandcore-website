import { MEDIA_NETWORK } from "./media";
import { COVERAGE } from "./proof";

export type TickerItem = { title: string; url: string; media: string; logo: string };

const COREPR = process.env.NEXT_PUBLIC_COREPR_URL || "https://apps.brandcore.id";
const NAMES = new Map(MEDIA_NETWORK.map(([name, domain]) => [domain, name]));

/** Artikel tayang untuk baris berita berjalan: dari CorePR (diperbarui tiap 10 menit), diselingi liputan pilihan di proof.ts. */
export async function getTickerItems(): Promise<TickerItem[]> {
  type Row = { title: string; url: string; media: string; domain: string; logo: string };
  let live: Row[] = [];
  try {
    const res = await fetch(COREPR + "/api/public/published-articles", { next: { revalidate: 600 }, signal: AbortSignal.timeout(8000) });
    if (res.ok) live = (await res.json()).articles || [];
  } catch { /* CorePR tidak terjangkau: liputan pilihan tetap tampil. */ }
  const curated: Row[] = COVERAGE.map(c => ({ ...c, logo: `${COREPR}/api/public/media-icon?d=${c.domain}` })).filter(c => !live.some(a => a.url === c.url));

  // Satu liputan pilihan setelah setiap dua artikel CorePR, supaya klien dan medianya bervariasi.
  const mixed: Row[] = [];
  while (live.length || curated.length) mixed.push(...live.splice(0, 2), ...curated.splice(0, 1));
  return mixed.slice(0, 20).filter(a => /^https:\/\//.test(a.url)).map(a => ({ title: a.title, url: a.url, media: NAMES.get(a.domain) || a.media, logo: a.logo }));
}
