import { MEDIA_NETWORK } from "./media";
import { COVERAGE } from "./proof";

export type TickerItem = { title: string; url: string; media: string; logo: string };

const COREPR = process.env.NEXT_PUBLIC_COREPR_URL || "https://apps.brandcore.id";
const NAMES = new Map(MEDIA_NETWORK.map(([name, domain]) => [domain, name]));

/** Isi baris berita berjalan: liputan klien yang sama dengan halaman Portfolio (COVERAGE di proof.ts). */
export const TICKER_ITEMS: TickerItem[] = COVERAGE.map(c => ({ title: c.title, url: c.url, media: NAMES.get(c.domain) || c.media, logo: `${COREPR}/api/public/media-icon?d=${c.domain}` }));
