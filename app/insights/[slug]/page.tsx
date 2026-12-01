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
 const title=media?"Dari brief hingga publikasi yang relevan":digital?"Bagaimana brand ditemukan di ruang digital":"Peta kesiapan komunikasi saat isu berkembang";
 const intro=media?"Alur kerja media relations yang menghubungkan kebutuhan organisasi dengan kebutuhan redaksi.":digital?"Perjalanan audiens dari kebutuhan informasi hingga menemukan dan mempercayai brand.":"Kerangka pengelolaan isu: mengenali sinyal, memverifikasi fakta, lalu merespons secara terukur.";
 const stages=media?[
  ["01","Pahami cerita","Brief, tujuan komunikasi, dan fakta terverifikasi"],
  ["02","Petakan media","Beat redaksi, audiens, dan relevansi topik"],
  ["03","Bangun pendekatan","Angle berita, materi, dan narasumber"],
  ["04","Tindak lanjuti","Distribusi, follow-up, dan hubungan jangka panjang"]
 ]:digital?[
  ["01","Search intent","Pahami pertanyaan dan kebutuhan audiens"],
  ["02","Fondasi teknis","Pastikan halaman mudah dirayapi dan diakses"],
  ["03","Konten tepercaya","Jawab kebutuhan dengan informasi yang jelas"],
  ["04","Ukur & perbaiki","Pantau impresi, klik, dan kualitas kunjungan"]
 ]:[
  ["01","Deteksi sinyal","Pantau isu, percakapan, dan perubahan sentimen"],
  ["02","Verifikasi fakta","Pisahkan fakta, asumsi, dan informasi yang belum pasti"],
  ["03","Tentukan respons","Selaraskan pemilik isu, pesan, dan juru bicara"],
  ["04","Evaluasi dampak","Pantau perkembangan dan perbarui informasi"]
 ];
 const metrics=media?["Relevansi angle","Kualitas media","Respons redaksi"]:digital?["Impresi pencarian","CTR organik","Engagement konten"]:["Kecepatan verifikasi","Konsistensi pesan","Perkembangan isu"];
 return <figure className="insight-topic-visual" style={{margin:"34px 0",padding:"26px",border:"1px solid #eadde0",borderRadius:16,background:"#fbf7f7"}}>
  <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",fontSize:10,fontWeight:800,letterSpacing:1.4,color:"#922c40"}}><span>BRANDCORE · {media?"MEDIA RELATIONS":digital?"DIGITAL VISIBILITY":"STRATEGIC PR"}</span><span>ALUR KERJA</span></div>
  <figcaption style={{margin:"18px 0 7px",fontSize:23,lineHeight:1.25,fontWeight:800,color:"#2b2528"}}>{title}</figcaption>
  <p style={{margin:"0 0 22px",fontSize:13,lineHeight:1.7,color:"#756970"}}>{intro}</p>
  <div className="insight-topic-flow" style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:9}}>
   {stages.map(([n,t,d],i)=><div key={n} style={{position:"relative",minHeight:145,padding:"14px 12px",border:"1px solid #eadde0",borderRadius:11,background:"#fff",display:"flex",flexDirection:"column",gap:10}}>
    <span style={{fontSize:11,fontWeight:900,color:"#b46c7b"}}>{n}</span><b style={{fontSize:13,lineHeight:1.35,color:"#482e37"}}>{t}</b><span style={{fontSize:11,lineHeight:1.55,color:"#756970"}}>{d}</span>
    {i<3&&<span className="insight-topic-arrow" style={{position:"absolute",right:-10,top:55,zIndex:1,color:"#922c40",fontSize:18,fontWeight:900}}>›</span>}
   </div>)}
  </div>
  <div style={{marginTop:18,paddingTop:15,borderTop:"1px solid #eadde0"}}>
   <b style={{display:"block",fontSize:10,letterSpacing:1,color:"#922c40",marginBottom:10}}>INDIKATOR YANG DAPAT DIEVALUASI</b>
   <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{metrics.map(m=><span key={m} style={{padding:"7px 10px",borderRadius:30,background:"#f2e6e9",color:"#633846",fontSize:11,fontWeight:700}}>{m}</span>)}</div>
  </div>
  <div style={{marginTop:14,fontSize:10,color:"#897b80"}}>Kerangka ilustratif untuk membantu memahami proses; bukan data hasil proyek atau jaminan capaian.</div>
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
function renderBlocks(content:string,article:Article){
 const html=safeArticleHtml(content);
 const first=html.indexOf("</p>");
 const second=first>=0?html.indexOf("</p>",first+4):-1;
 const splitAt=second>=0?second+4:first>=0?first+4:Math.floor(html.length/2);
 const before=html.slice(0,splitAt);
 const after=html.slice(splitAt);
 return <div className="insight-rich-content"><div dangerouslySetInnerHTML={{__html:before}}/><ArticleInfographic article={article}/><div dangerouslySetInnerHTML={{__html:after}}/></div>;
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)return {};
 return {title:a.seo_title||a.title,description:a.seo_description||a.excerpt,alternates:{canonical:"/insights/"+a.slug},openGraph:{type:"article",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]},twitter:{card:"summary_large_image",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:a.cover_image_url?[a.cover_image_url]:[]}};
}
export default async function InsightArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)notFound();
 return <main>
  <section className="pagehero insight-hero"><div className="shell insight-hero-inner"><div className="eyebrow"><Link href="/insights" style={{color:"inherit",textDecoration:"none"}}>Insights</Link> / {a.category}</div><h1>{a.title}</h1><p>{a.excerpt}</p><div className="insight-byline">{a.author_name} · {a.published_at?new Date(a.published_at).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):""}</div><img className="insight-hero-image" src={editorialPhoto(a)} alt={a.title+" — fotografi editorial profesional untuk komunikasi strategis dan media"} /></div></section>
  <section className="content"><div className="shell insight-article-shell" style={{maxWidth:820,margin:"0 auto"}}>
   <article>{renderBlocks(a.content,a)}</article>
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
