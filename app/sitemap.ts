import type { MetadataRoute } from "next";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const paths=["","about","services","services/press-release-distribution","services/seo","services/pr-consulting","services/media-intelligence","services/digital-campaign","services/reputation-management","services/digital-intelligence","industries","industries/corporate","industries/government","products","products/corepr","portfolio","team","insights","careers","contact","legal/terms","legal/privacy","legal/disclaimer","legal/cookies"];
 const base: MetadataRoute.Sitemap=paths.map(path=>({url:`https://www.brandcore.id/${path}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:path===""?1:0.7}));
 try{
  const response=await fetch("https://apps.brandcore.id/api/public/insights",{cache:"no-store"});
  if(response.ok){const payload=await response.json();for(const article of payload.articles||[])base.push({url:`https://www.brandcore.id/insights/${article.slug}`,lastModified:new Date(article.published_at||article.created_at||Date.now()),changeFrequency:"weekly" as const,priority:0.65});}
 }catch{}
 return base;
}
