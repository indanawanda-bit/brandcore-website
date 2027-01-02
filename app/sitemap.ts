import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/seo";

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const CORE_UPDATED = new Date("2027-01-02T00:00:00.000Z");

const PATHS: [path: string, priority: number, freq: Freq][] = [
  ["", 1.0, "weekly"],
  ["jasa-press-release", 0.95, "weekly"],
  ["jasa-distribusi-media", 0.95, "weekly"],
  ["katalog-media", 0.95, "daily"],
  ["products/corepr", 0.9, "weekly"],
  ["services", 0.85, "monthly"],
  ["services/seo", 0.8, "monthly"],
  ["services/pr-consulting", 0.8, "monthly"],
  ["services/media-intelligence", 0.8, "monthly"],
  ["services/reputation-management", 0.8, "monthly"],
  ["services/digital-campaign", 0.75, "monthly"],
  ["services/digital-intelligence", 0.7, "monthly"],
  ["industries/corporate", 0.75, "monthly"],
  ["industries/government", 0.75, "monthly"],
  ["press-release-atau-advertorial", 0.8, "monthly"],
  ["perjalanan-rilis", 0.75, "monthly"],
  ["kalau-berita-tidak-tayang", 0.7, "monthly"],
  ["insights", 0.75, "weekly"],
  ["untuk-pemilik-media", 0.65, "monthly"],
  ["about", 0.65, "monthly"],
  ["portfolio", 0.65, "monthly"],
  ["contact", 0.65, "monthly"],
  ["karier", 0.55, "weekly"],
  ["legal/terms", 0.2, "yearly"],
  ["legal/privacy", 0.2, "yearly"],
  ["legal/disclaimer", 0.2, "yearly"],
  ["legal/cookies", 0.2, "yearly"]
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const base: MetadataRoute.Sitemap = PATHS.map(([path, priority, changeFrequency]) => ({
    url: path ? `${SITE_URL}/${path}` : SITE_URL,
    lastModified: path === "katalog-media" || path === "" ? now : CORE_UPDATED,
    changeFrequency,
    priority
  }));
  try {
    const response = await fetch("https://apps.brandcore.id/api/public/insights", { next: { revalidate: 3600 } });
    if (response.ok) {
      const payload = await response.json();
      for (const article of payload.articles || []) {
        base.push({
          url: `${SITE_URL}/insights/${article.slug}`,
          lastModified: new Date(article.updated_at || article.published_at || article.created_at || Date.now()),
          changeFrequency: "weekly" as const,
          priority: 0.7
        });
      }
    }
  } catch {}
  return base;
}
