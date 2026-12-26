import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";

const PATHS: [string, number][] = [
  ["", 1], ["jasa-press-release", 0.95], ["jasa-distribusi-media", 0.95], ["katalog-media", 0.9], ["services", 0.85], ["products/corepr", 0.85],
  ["services/seo", 0.8], ["services/pr-consulting", 0.8], ["services/media-intelligence", 0.8], ["services/reputation-management", 0.8],
  ["services/digital-campaign", 0.75], ["services/digital-intelligence", 0.7], ["industries/corporate", 0.75], ["industries/government", 0.75],
  ["about", 0.6], ["perjalanan-rilis", 0.7], ["press-release-atau-advertorial", 0.75], ["kalau-berita-tidak-tayang", 0.5], ["untuk-pemilik-media", 0.6], ["portfolio", 0.6], ["insights", 0.7], ["contact", 0.6], ["karier", 0.5],
  ["legal/terms", 0.2], ["legal/privacy", 0.2], ["legal/disclaimer", 0.2], ["legal/cookies", 0.2]
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base: MetadataRoute.Sitemap = PATHS.map(([path, priority]) => ({ url: path ? `${SITE_URL}/${path}` : SITE_URL, changeFrequency: "monthly" as const, priority }));
  try {
    const response = await fetch("https://apps.brandcore.id/api/public/insights", { next: { revalidate: 3600 } });
    if (response.ok) {
      const payload = await response.json();
      for (const article of payload.articles || []) base.push({ url: `${SITE_URL}/insights/${article.slug}`, lastModified: new Date(article.published_at || article.created_at || Date.now()), changeFrequency: "weekly" as const, priority: 0.6 });
    }
  } catch {}
  return base;
}
