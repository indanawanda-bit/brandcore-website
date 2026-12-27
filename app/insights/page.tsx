import Link from "next/link";
import { insightPhoto } from "../lib/insight-photos";
import JsonLd from "../components/JsonLd";
import { pageLd, pageMetadata } from "../lib/seo";
export const revalidate=600;
type Article={id:string;slug:string;title:string;excerpt:string;category:string;cover_image_url:string|null;author_name:string;published_at:string};
async function getArticles():Promise<Article[]>{
 try{const r=await fetch("https://apps.brandcore.id/api/public/insights",{next:{revalidate:600}});if(!r.ok)return [];const j=await r.json();return j.articles||[];}catch{return [];}
}
export const metadata=pageMetadata("insights");
const date=(d:string)=>new Date(d).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
export default async function InsightsPage(){
 const articles=await getArticles();
 return <main>
  <JsonLd data={pageLd("insights")} />
  <section className="page-hero"><div className="shell">
   <h1>Artikel PR, media relations &amp; SEO</h1>
   <p className="lead">Perspektif dan analisis tentang komunikasi strategis, reputasi, media intelligence, SEO, GEO, dan perkembangan ekosistem digital.</p>
  </div></section>
  <section className="doc"><div className="shell">
   {articles.length===0?<div className="empty"><h2>Insight terbaru sedang disiapkan.</h2><p>Tim editorial BrandCore sedang menyiapkan artikel terbaru. Silakan kunjungi kembali dalam waktu dekat.</p></div>:
    <ul className="articles">{articles.map(a=><li key={a.id}><Link href={"/insights/"+a.slug}>
     <img src={insightPhoto(a).src} srcSet={insightPhoto(a).srcSet} sizes="(max-width: 700px) 92vw, 400px" alt={insightPhoto(a).alt} loading="lazy" decoding="async" width={800} height={500}/>
     <div><h2>{a.title}</h2><p>{a.excerpt}</p><div className="article-meta"><span>{a.category}</span><span>{date(a.published_at)}</span><span>{a.author_name}</span></div></div>
    </Link></li>)}</ul>}
  </div></section>
 </main>;
}
