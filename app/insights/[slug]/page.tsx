import {notFound} from "next/navigation";
import Link from "next/link";
export const dynamic="force-dynamic";
type Article={id:string;slug:string;title:string;excerpt:string;content:string;category:string;cover_image_url:string|null;author_name:string;seo_title:string|null;seo_description:string|null;published_at:string};
async function getArticle(slug:string):Promise<Article|null>{
 try{const r=await fetch("https://apps.brandcore.id/api/public/insights?slug="+encodeURIComponent(slug),{cache:"no-store"});if(!r.ok)return null;const j=await r.json();return j.article||null;}catch{return null;}
}
function editorialPhoto(a:Article){
 const text=(a.category+" "+a.title).toLowerCase();
 if(text.includes("media")||text.includes("press")||text.includes("relations")) return "https://img.idxchannel.com/images/idx/2024/07/11/MRT_Jakarta_konpers.jpg";
 if(text.includes("digital")||text.includes("seo")||text.includes("visibility")) return "https://pelindo.co.id/uploads/rI1mLbW9rRoKKjUAIm9MFTQNwvKGGeDRKtJzkBPI.jpg";
 return "https://www.telkom.co.id/minio/show/data/image_upload/news/1575437742794_compress_YLKI%20Dukung%20Telkom%20Prioritaskan%20Pemulihan%20Layanan%20Pelanggan%20Satelit%20Telkom%201.jpeg";
}
function ArticleInfographic({article}:{article:Article}){
 const text=(article.category+" "+article.title).toLowerCase();
 const media=text.includes("media")||text.includes("press")||text.includes("relations");
 const digital=text.includes("digital")||text.includes("seo")||text.includes("visibility");
 const steps=media?["Riset media","Pesan relevan","Distribusi","Relasi berkelanjutan"]:digital?["Temukan","Optimalkan","Publikasikan","Evaluasi"]:["Pemetaan isu","Analisis risiko","Strategi respons","Evaluasi reputasi"];
 const title=media?"Siklus Media Relations":digital?"Kerangka Digital Visibility":"Kerangka Strategic PR";
 const sub=media?"Membangun hubungan media yang kredibel dan berkelanjutan":digital?"Membuat brand mudah ditemukan, dipahami, dan dipercaya": "Menghubungkan insight, keputusan, dan komunikasi yang konsisten";
 return <figure className="insight-infographic">
  <div className="insight-infographic-head"><span>BRANDCORE / VISUAL BRIEF</span><b>INSIGHT FRAMEWORK</b></div>
  <figcaption><strong>{title}</strong><span>{sub}</span></figcaption>
  <div className="insight-infographic-flow">{steps.map((step,i)=><div className="insight-info-step" key={step}><i>{String(i+1).padStart(2,"0")}</i><b>{step}</b>{i<steps.length-1&&<em>→</em>}</div>)}</div>
  <div className="insight-info-bottom"><span>{media?"TRUST · RELEVANCE · CONSISTENCY":digital?"DISCOVERABILITY · RELEVANCE · TRUST":"CONTEXT · CLARITY · READINESS"}</span><b>BRANDCORE</b></div>
 </figure>;
}
function escapeHtml(value:string){return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function markdownToHtml(content:string){
 return content.split(/\r?\n\s*\r?\n/).map(block=>{
  const t=block.trim();if(!t)return "";
  const inline=(s:string)=>escapeHtml(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>");
  if(t.startsWith("### "))return "<h3>"+inline(t.slice(4))+"</h3>";
  if(t.startsWith("## "))return "<h2>"+inline(t.slice(3))+"</h2>";
  if(t.startsWith("# "))return "<h2>"+inline(t.slice(2))+"</h2>";
  const lines=t.split("\n");
  if(lines.every(x=>/^[-*] /.test(x)))return "<ul>"+lines.map(x=>"<li>"+inline(x.replace(/^[-*] /,""))+"</li>").join("")+"</ul>";
  if(lines.every(x=>/^\d+\. /.test(x)))return "<ol>"+lines.map(x=>"<li>"+inline(x.replace(/^\d+\. /,""))+"</li>").join("")+"</ol>";
  return "<p>"+lines.map(inline).join("<br>")+"</p>";
 }).join("");
}
function safeArticleHtml(content:string){
 const source=/<\/?(p|h[1-6]|ul|ol|li|strong|b|em|i|u|blockquote|a|img|br)\b/i.test(content)?content:markdownToHtml(content);
 return source.replace(/<(script|style|iframe|object|embed)[^>]*>[\s\S]*?<\/\1>/gi,"")
 .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,"")
 .replace(/\s+(href|src)\s*=\s*("|')\s*(javascript:|data:)[\s\S]*?\2/gi,"")
 .replace(/<([a-z][a-z0-9]*)\b([^>]*)>/gi,(all,tag,attrs)=>{
  const t=tag.toLowerCase(),allowed=["p","h2","h3","h4","ul","ol","li","strong","b","em","i","u","blockquote","a","img","br"];
  if(!allowed.includes(t))return "";
  if(t==="img"){const src=attrs.match(/\bsrc\s*=\s*("|')(https?:\/\/[^"']+)\1/i)?.[2];const alt=attrs.match(/\balt\s*=\s*("|')([^"']*)\1/i)?.[2]||"";return src?'<img src="'+src+'" alt="'+escapeHtml(alt)+'" loading="lazy" />':"";}
  if(t==="a"){const href=attrs.match(/\bhref\s*=\s*("|')(https?:\/\/[^"']+)\1/i)?.[2];return href?'<a href="'+href+'" target="_blank" rel="noopener noreferrer">':"<span>";}
  return "<"+t+">";
 }).replace(/<\/([a-z][a-z0-9]*)\s*>/gi,(all,tag)=>{const t=tag.toLowerCase();return ["p","h2","h3","h4","ul","ol","li","strong","b","em","i","u","blockquote","a"].includes(t)?"</"+t+">":t==="a"?"</span>":"";});
}
function renderBlocks(content:string){return <div className="insight-rich-content" dangerouslySetInnerHTML={{__html:safeArticleHtml(content)}}/>;}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)return {};
 return {title:a.seo_title||a.title,description:a.seo_description||a.excerpt,alternates:{canonical:"/insights/"+a.slug},openGraph:{type:"article",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]},twitter:{card:"summary_large_image",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]}};
}
export default async function InsightArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)notFound();
 return <main>
  <section className="pagehero insight-hero"><div className="shell insight-hero-inner"><div className="eyebrow"><Link href="/insights" style={{color:"inherit",textDecoration:"none"}}>Insights</Link> / {a.category}</div><h1>{a.title}</h1><p>{a.excerpt}</p><div className="insight-byline">{a.author_name} · {a.published_at?new Date(a.published_at).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):""}</div><img className="insight-hero-image" src={editorialPhoto(a)} alt={a.title+" — fotografi editorial profesional untuk komunikasi strategis dan media"} /></div></section>
  <section className="content"><div className="shell insight-article-shell" style={{maxWidth:820,margin:"0 auto"}}>
   <article>{renderBlocks(a.content)}<ArticleInfographic article={a}/></article>
   <section aria-label="CTA BrandCore" style={{marginTop:54,padding:"34px 36px",borderRadius:16,background:"linear-gradient(120deg,#241f22 0%,#49232d 58%,#8f293f 100%)",color:"#fff",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:24}}>
    <div style={{maxWidth:560}}>
     <div style={{fontSize:10,fontWeight:800,letterSpacing:2,color:"#edc5cc",marginBottom:10}}>LANGKAH BERIKUTNYA · BRANDCORE</div>
     <h2 style={{fontSize:27,lineHeight:1.25,margin:"0 0 12px",color:"#fff"}}>Saatnya mengubah insight menjadi aksi komunikasi.</h2>
     <p style={{fontSize:14,lineHeight:1.7,margin:0,color:"#f1e6e8"}}>Kelola pekerjaan PR dengan CorePR, perluas jangkauan melalui distribusi media, atau perkuat visibilitas organik bersama BrandCore.</p>
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:10,minWidth:190}}>
     <a href="https://apps.brandcore.id/register" style={{display:"inline-block",textAlign:"center",padding:"13px 18px",borderRadius:8,background:"#fff",color:"#82283b",fontWeight:800,fontSize:13,textDecoration:"none"}}>Mulai Gunakan CorePR ↗</a>
     <a href="https://www.brandcore.id/contact" style={{display:"inline-block",textAlign:"center",padding:"12px 18px",borderRadius:8,border:"1px solid rgba(255,255,255,.55)",color:"#fff",fontWeight:700,fontSize:13,textDecoration:"none"}}>Konsultasi dengan BrandCore ↗</a>
    </div>
    <div style={{width:"100%",borderTop:"1px solid rgba(255,255,255,.2)",paddingTop:14,display:"flex",gap:18,flexWrap:"wrap",fontSize:12}}>
     <a href="https://www.brandcore.id/services/press-release-distribution" style={{color:"#fff",textDecoration:"underline"}}>Distribusi Press Release</a>
     <a href="https://www.brandcore.id/services/seo" style={{color:"#fff",textDecoration:"underline"}}>SEO Services</a>
     <a href="https://www.brandcore.id/services/media-intelligence" style={{color:"#fff",textDecoration:"underline"}}>Media Intelligence</a>
    </div>
   </section>
   <div style={{borderTop:"1px solid #e7e9ee",marginTop:48,paddingTop:22}}><Link href="/insights" style={{color:"#8d293b",fontWeight:800,textDecoration:"none",fontSize:13}}>← Kembali ke Insights</Link></div>
  </div></section>
 </main>;
}
