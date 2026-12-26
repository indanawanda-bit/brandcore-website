/** Katalog media dari CorePR (harga jual, sama dengan menu Media Online di aplikasi). */
export const CATALOG_API = (process.env.NEXT_PUBLIC_COREPR_URL || "https://apps.brandcore.id") + "/api/public/media-catalog";
const BUY_URL = "https://apps.brandcore.id/beli";

export type CatalogMedia = {
  id: string; name: string; domain: string; tier: string; category: string; region: string | null; logo: string;
  da: number | null; dr: number | null; traffic: number | null;
  pr: number | null; adv: number | null; advWas: number | null; umkm: number | null;
  /** Verifikasi Dewan Pers; kosong = tidak ditemukan atau belum pasti. */
  dp?: "faktual" | "administratif" | null;
};
type Plan = { specs: [string, string][]; includes: string[] };
export type CatalogMediaDetail = CatalogMedia & {
  url: string; scope: string | null; spamScore: string | null; prPlan: Plan; advPlan: Plan;
  extras: { label: string; price: number }[]; note: string | null; sensitiveTopics: string[];
  dpCertificate?: string | null; dpCheckedAt?: string | null;
};
export type Service = "press_release" | "advertorial" | "advertorial_umkm";

export const DEWAN_PERS_URL = "https://dewanpers.or.id/data";
export const pressLabel = (dp: "faktual" | "administratif") => `Terverifikasi Dewan Pers (${dp})`;
export const buyUrl = (id: string, service: Service) => `${BUY_URL}?media=${id}&layanan=${service}`;
export const rupiah = (v: number) => "Rp" + v.toLocaleString("id-ID");
export const compact = (v: number | null) => v == null ? "–" : new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(v);
/** Wilayah lebih berguna daripada kategori untuk media daerah. */
export const place = (m: CatalogMedia) => m.region && m.region !== "Jakarta" ? m.region : m.category;

export function services(m: CatalogMedia): { key: Service; label: string; desc: string; price: number; was?: number | null }[] {
  return [
    ...(m.pr != null ? [{ key: "press_release" as const, label: "Press Release", desc: "Berita sesuai kebijakan redaksi", price: m.pr }] : []),
    ...(m.adv != null ? [{ key: "advertorial" as const, label: "Advertorial", desc: "Artikel promosi dengan fasilitas advertorial", price: m.adv, was: m.advWas }] : []),
    ...(m.umkm != null ? [{ key: "advertorial_umkm" as const, label: "Advertorial UMKM", desc: "Harga khusus untuk usaha kecil dan menengah", price: m.umkm }] : [])
  ];
}

/** Diambil saat halaman dibuat dan diperbarui tiap 10 menit. Kosong bila CorePR sedang tidak terjangkau. */
export async function getCatalog(): Promise<CatalogMedia[]> {
  try {
    const res = await fetch(CATALOG_API, { next: { revalidate: 600 } });
    return res.ok ? (await res.json()).media || [] : [];
  } catch { return []; }
}
