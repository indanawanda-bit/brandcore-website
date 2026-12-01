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
 return "https://www.bappenas.go.id/files/7439d28a-36e0-4361-947b-1abb7461b971/download";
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
   <style>{`.insight-hero{background:#f5eceb;text-align:center;padding:76px 0 68px}.insight-hero-inner{max-width:1100px;margin:0 auto}.insight-hero .eyebrow{justify-content:center}.insight-hero h1{max-width:1050px;margin:18px auto 16px;line-height:1.12}.insight-hero p{max-width:760px;margin:0 auto;color:#657080;font-size:17px;line-height:1.7}.insight-byline{font-size:11px;color:#8992a0;margin-top:18px}.insight-hero-image{display:block;width:100%;max-height:440px;object-fit:cover;border-radius:16px;margin:34px auto 0}.insight-article-shell{width:100%;padding-left:24px;padding-right:24px}.insight-rich-content{max-width:760px;margin:0 auto;color:#4c5667;font-size:17px;line-height:1.9}.insight-rich-content p{margin:0 0 22px}.insight-rich-content h2,.insight-rich-content h3{scroll-margin-top:110px}.insight-rich-content .article-illustration{display:block;width:100%;max-width:760px;height:auto;border-radius:14px;margin:34px auto 40px}.insight-rich-content h2{font-size:27px;line-height:1.3;color:#202124;margin:42px 0 16px}.insight-rich-content h3{font-size:21px;color:#202124;margin:32px 0 12px}.insight-rich-content ul,.insight-rich-content ol{padding-left:26px;margin:0 0 24px}.insight-rich-content li{padding-left:5px;margin:7px 0}.insight-rich-content img{display:block;max-width:100%;height:auto;max-height:620px;object-fit:contain;border-radius:12px;margin:28px auto}.insight-rich-content blockquote{border-left:3px solid #962d42;padding:8px 20px;margin:26px 0;color:#626d7d;background:#f7f2f2}.insight-rich-content a{color:#922c40;text-decoration:underline}
.insight-infographic{margin:42px auto 48px;padding:24px;border:1px solid #eadde0;border-radius:16px;background:linear-gradient(145deg,#fff 0%,#fbf4f5 100%);box-shadow:0 14px 35px rgba(60,25,35,.07);overflow:hidden}
.insight-infographic-head,.insight-info-bottom{display:flex;justify-content:space-between;gap:12px;align-items:center;color:#986c78;font:800 9px Manrope,sans-serif;letter-spacing:.13em}
.insight-infographic-head b{color:#92243a}.insight-infographic figcaption{display:grid;gap:7px;margin:24px 0}.insight-infographic figcaption strong{font:800 clamp(21px,3vw,28px) Manrope,sans-serif;color:#30262b;letter-spacing:-.03em}.insight-infographic figcaption span{font-size:13px;color:#81747a}
.insight-infographic-flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
.insight-info-step{position:relative;min-height:100px;padding:14px 10px;border:1px solid #ecdde1;border-radius:10px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:12px}
.insight-info-step i{font:800 10px Manrope,sans-serif;color:#b27a88;font-style:normal}.insight-info-step b{font:800 12px Manrope,sans-serif;color:#4a343c}.insight-info-step em{position:absolute;right:-12px;top:39px;z-index:2;color:#92243a;font-style:normal;font-weight:900}
.insight-info-bottom{border-top:1px solid #eadde0;margin-top:18px;padding-top:14px;font-size:8px}.insight-info-bottom b{color:#92243a}
@media(max-width:560px){.insight-infographic{padding:17px}.insight-infographic-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.insight-info-step em{display:none}.insight-infographic-head{font-size:7px}}
}</style><article>{renderBlocks(a.content)}<ArticleInfographic article={a}/></article>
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
