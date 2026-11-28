import {notFound} from "next/navigation";
import Link from "next/link";
export const dynamic="force-dynamic";
type Article={id:string;slug:string;title:string;excerpt:string;content:string;category:string;cover_image_url:string|null;author_name:string;seo_title:string|null;seo_description:string|null;published_at:string};
async function getArticle(slug:string):Promise<Article|null>{
 try{const r=await fetch("https://apps.brandcore.id/api/public/insights?slug="+encodeURIComponent(slug),{cache:"no-store"});if(!r.ok)return null;const j=await r.json();return j.article||null;}catch{return null;}
}
function escapeHtml(value:string){return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function markdownToHtml(content:string){
 return content.split(/\\r?\\n\\s*\\r?\\n/).map(block=>{
  const t=block.trim();if(!t)return "";
  const inline=(s:string)=>escapeHtml(s).replace(/\\*\\*(.+?)\\*\\*/g,"<strong>$1</strong>").replace(/\\*(.+?)\\*/g,"<em>$1</em>");
  if(t.startsWith("### "))return "<h3>"+inline(t.slice(4))+"</h3>";
  if(t.startsWith("## "))return "<h2>"+inline(t.slice(3))+"</h2>";
  if(t.startsWith("# "))return "<h2>"+inline(t.slice(2))+"</h2>";
  const lines=t.split("\\n");
  if(lines.every(x=>/^[-*] /.test(x)))return "<ul>"+lines.map(x=>"<li>"+inline(x.replace(/^[-*] /,""))+"</li>").join("")+"</ul>";
  if(lines.every(x=>/^\\d+\\. /.test(x)))return "<ol>"+lines.map(x=>"<li>"+inline(x.replace(/^\\d+\\. /,""))+"</li>").join("")+"</ol>";
  return "<p>"+lines.map(inline).join("<br>")+"</p>";
 }).join("");
}
function safeArticleHtml(content:string){
 const source=/<\\/?(p|h[1-6]|ul|ol|li|strong|b|em|i|u|blockquote|a|img|br)\\b/i.test(content)?content:markdownToHtml(content);
 return source.replace(/<(script|style|iframe|object|embed)[^>]*>[\\s\\S]*?<\\/\\1>/gi,"")
 .replace(/\\s+on[a-z]+\\s*=\\s*("[^"]*"|'[^']*'|[^\\s>]+)/gi,"")
 .replace(/\\s+(href|src)\\s*=\\s*("|')\\s*(javascript:|data:)[\\s\\S]*?\\2/gi,"")
 .replace(/<([a-z][a-z0-9]*)\\b([^>]*)>/gi,(all,tag,attrs)=>{
  const t=tag.toLowerCase(),allowed=["p","h2","h3","h4","ul","ol","li","strong","b","em","i","u","blockquote","a","img","br"];
  if(!allowed.includes(t))return "";
  if(t==="img"){const src=attrs.match(/\\bsrc\\s*=\\s*("|')(https?:\\/\\/[^"']+)\\1/i)?.[2];const alt=attrs.match(/\\balt\\s*=\\s*("|')([^"']*)\\1/i)?.[2]||"";return src?'<img src="'+src+'" alt="'+escapeHtml(alt)+'" loading="lazy" />':"";}
  if(t==="a"){const href=attrs.match(/\\bhref\\s*=\\s*("|')(https?:\\/\\/[^"']+)\\1/i)?.[2];return href?'<a href="'+href+'" target="_blank" rel="noopener noreferrer">':"<span>";}
  return "<"+t+">";
 }).replace(/<\\/([a-z][a-z0-9]*)\\s*>/gi,(all,tag)=>{const t=tag.toLowerCase();return ["p","h2","h3","h4","ul","ol","li","strong","b","em","i","u","blockquote","a"].includes(t)?"</"+t+">":t==="a"?"</span>":"";});
}
function renderBlocks(content:string){return <div className="insight-rich-content" dangerouslySetInnerHTML={{__html:safeArticleHtml(content)}}/>;}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)return {};
 return {title:a.seo_title||a.title,description:a.seo_description||a.excerpt,alternates:{canonical:"/insights/"+a.slug},openGraph:{type:"article",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]},twitter:{card:"summary_large_image",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]}};
}
export default async function InsightArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)notFound();
 return <main>
  <section className="pagehero"><div className="shell"><div className="eyebrow"><Link href="/insights" style={{color:"inherit",textDecoration:"none"}}>Insights</Link> / {a.category}</div><h1>{a.title}</h1><p>{a.excerpt}</p><div style={{fontSize:11,color:"#8992a0",marginTop:18}}>{a.author_name} · {a.published_at?new Date(a.published_at).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):""}</div>{a.cover_image_url&&<img src={a.cover_image_url} alt={a.title} style={{display:"block",width:"100%",maxHeight:470,objectFit:"cover",borderRadius:14,marginTop:34}}/>}</div></section>
  <section className="content"><div className="shell" style={{maxWidth:900}}>
   <style>{`.insight-rich-content{color:#4c5667;font-size:17px;line-height:1.9}.insight-rich-content p{margin:0 0 22px}.insight-rich-content h2{font-size:27px;line-height:1.3;color:#202124;margin:42px 0 16px}.insight-rich-content h3{font-size:21px;color:#202124;margin:32px 0 12px}.insight-rich-content ul,.insight-rich-content ol{padding-left:26px;margin:0 0 24px}.insight-rich-content li{padding-left:5px;margin:7px 0}.insight-rich-content img{display:block;max-width:100%;height:auto;max-height:620px;object-fit:contain;border-radius:12px;margin:28px auto}.insight-rich-content blockquote{border-left:3px solid #962d42;padding:8px 20px;margin:26px 0;color:#626d7d;background:#f7f2f2}.insight-rich-content a{color:#922c40;text-decoration:underline}`}</style><article>{renderBlocks(a.content)}</article>
   <div style={{borderTop:"1px solid #e7e9ee",marginTop:48,paddingTop:22}}><Link href="/insights" style={{color:"#8d293b",fontWeight:800,textDecoration:"none",fontSize:13}}>← Kembali ke Insights</Link></div>
  </div></section>
 </main>;
}
