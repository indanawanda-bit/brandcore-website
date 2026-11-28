import {notFound} from "next/navigation";
import Link from "next/link";
export const dynamic="force-dynamic";
type Article={id:string;slug:string;title:string;excerpt:string;content:string;category:string;cover_image_url:string|null;author_name:string;seo_title:string|null;seo_description:string|null;published_at:string};
async function getArticle(slug:string):Promise<Article|null>{
 try{const r=await fetch("https://apps.brandcore.id/api/public/insights?slug="+encodeURIComponent(slug),{cache:"no-store"});if(!r.ok)return null;const j=await r.json();return j.article||null;}catch{return null;}
}
function renderBlocks(content:string){
 return content.split(/\r?\n\s*\r?\n/).map((block,i)=>{
  const text=block.trim();if(!text)return null;
  if(text.startsWith("### "))return <h3 key={i} style={{fontSize:20,margin:"28px 0 10px"}}>{text.slice(4)}</h3>;
  if(text.startsWith("## "))return <h2 key={i} style={{fontSize:25,margin:"34px 0 12px"}}>{text.slice(3)}</h2>;
  if(text.startsWith("# "))return <h2 key={i} style={{fontSize:30,margin:"34px 0 14px"}}>{text.slice(2)}</h2>;
  const lines=text.split("\n");
  if(lines.every(x=>/^[-*] /.test(x)))return <ul key={i} style={{paddingLeft:24,lineHeight:1.9}}>{lines.map((line,j)=><li key={j}>{line.replace(/^[-*] /,"")}</li>)}</ul>;
  return <p key={i} style={{fontSize:16,lineHeight:1.9,color:"#4c5667",whiteSpace:"pre-wrap"}}>{text}</p>;
 });
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)return {};
 return {title:a.seo_title||a.title,description:a.seo_description||a.excerpt,alternates:{canonical:"/insights/"+a.slug},openGraph:{type:"article",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]},twitter:{card:"summary_large_image",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]}};
}
export default async function InsightArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)notFound();
 return <main>
  <section className="pagehero"><div className="shell"><div className="eyebrow"><Link href="/insights" style={{color:"inherit",textDecoration:"none"}}>Insights</Link> / {a.category}</div><h1>{a.title}</h1><p>{a.excerpt}</p><div style={{fontSize:11,color:"#8992a0",marginTop:18}}>{a.author_name} · {a.published_at?new Date(a.published_at).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):""}</div></div></section>
  <section className="content"><div className="shell" style={{maxWidth:900}}>
   {a.cover_image_url&&<img src={a.cover_image_url} alt={a.title} style={{width:"100%",maxHeight:440,objectFit:"cover",borderRadius:14,marginBottom:30}}/>}
   <article>{renderBlocks(a.content)}</article>
   <div style={{borderTop:"1px solid #e7e9ee",marginTop:48,paddingTop:22}}><Link href="/insights" style={{color:"#8d293b",fontWeight:800,textDecoration:"none",fontSize:13}}>← Kembali ke Insights</Link></div>
  </div></section>
 </main>;
}
