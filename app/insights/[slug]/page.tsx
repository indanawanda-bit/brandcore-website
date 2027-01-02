import {notFound} from "next/navigation";
import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import { insightPhoto } from "../../lib/insight-photos";
import { SITE_URL, canonical } from "../../lib/seo";
export const revalidate=600;
type Article={id:string;slug:string;title:string;excerpt:string;content:string;category:string;cover_image_url:string|null;author_name:string;seo_title:string|null;seo_description:string|null;published_at:string;updated_at?:string|null};
async function getArticle(slug:string):Promise<Article|null>{
 try{const r=await fetch("https://apps.brandcore.id/api/public/insights?slug="+encodeURIComponent(slug),{next:{revalidate:600}});if(!r.ok)return null;const j=await r.json();return j.article||null;}catch{return null;}
}
function ArticleInfographic({article}:{article:Article}){
 const text=(article.category+" "+article.title).toLowerCase();
 const media=text.includes("media")||text.includes("press")||text.includes("relations");
 const digital=text.includes("digital")||text.includes("seo")||text.includes("visibility");
 const title=media?"Dari brief hingga publikasi yang relevan":digital?"Bagaimana brand ditemukan di ruang digital":"Peta kesiapan komunikasi saat isu berkembang";
 const intro=media?"Alur kerja media relations yang menghubungkan kebutuhan organisasi dengan kebutuhan redaksi.":digital?"Perjalanan audiens dari kebutuhan informasi hingga menemukan dan mempercayai brand.":"Kerangka pengelolaan isu: mengenali sinyal, memverifikasi fakta, lalu merespons secara terukur.";
 const stages=media?[["Pahami cerita","Brief, tujuan komunikasi, dan fakta terverifikasi"],["Petakan media","Beat redaksi, audiens, dan relevansi topik"],["Bangun pendekatan","Angle berita, materi, dan narasumber"],["Tindak lanjuti","Distribusi, follow-up, dan hubungan jangka panjang"]]
  :digital?[["Search intent","Pahami pertanyaan dan kebutuhan audiens"],["Fondasi teknis","Pastikan halaman mudah dirayapi dan diakses"],["Konten tepercaya","Jawab kebutuhan dengan informasi yang jelas"],["Ukur & perbaiki","Pantau impresi, klik, dan kualitas kunjungan"]]
  :[["Deteksi sinyal","Pantau isu, percakapan, dan perubahan sentimen"],["Verifikasi fakta","Pisahkan fakta, asumsi, dan informasi yang belum pasti"],["Tentukan respons","Selaraskan pemilik isu, pesan, dan juru bicara"],["Evaluasi dampak","Pantau perkembangan dan perbarui informasi"]];
 return <figure className="flowchart">
  <figcaption>{title}</figcaption>
  <p>{intro}</p>
  <ol>{stages.map(([t,d],i)=><li key={t}><span>{i+1}</span><b>{t}</b><span>{d}</span></li>)}</ol>
  <div className="flowchart-foot">Kerangka ilustratif untuk membantu memahami proses; bukan data hasil proyek atau jaminan capaian.</div>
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
  if(t==="a"){
   const href=attrs.match(/\bhref\s*=\s*("|')((?:https?:\/\/|\/)[^"']+)\1/i)?.[2];
   if(!href)return "<span>";
   const isInternal=href.startsWith("/")||/^https?:\/\/(www\.)?brandcore\.id(\/|$)/i.test(href);
   return isInternal?'<a href="'+href+'">':'<a href="'+href+'" target="_blank" rel="noopener noreferrer">';
  }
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
function articleLd(a:Article){
 const url=canonical("insights/"+a.slug),org={"@id":SITE_URL+"/#organization"};
 // Penulis bernama BrandCore = organisasi, bukan orang.
 const author=!a.author_name||/brandcore/i.test(a.author_name)?org:{"@type":"Person",name:a.author_name};
 return {"@context":"https://schema.org","@graph":[
  {"@type":"BlogPosting","@id":url+"#article",headline:a.title,description:a.seo_description||a.excerpt,image:insightPhoto(a).src,articleSection:a.category||undefined,datePublished:a.published_at||undefined,dateModified:a.updated_at||a.published_at||undefined,author,publisher:org,mainEntityOfPage:{"@type":"WebPage","@id":url},inLanguage:"id-ID"},
  {"@type":"BreadcrumbList",itemListElement:[["Beranda",SITE_URL],["Insights",canonical("insights")],[a.title,url]].map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))}
 ]};
}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)return {};
 const name=a.seo_title||a.title,url=canonical("insights/"+a.slug);
 // Judul panjang tampil tanpa akhiran "| BrandCore" supaya tidak terpotong di Google.
 return {title:name.length>48?{absolute:name}:name,description:a.seo_description||a.excerpt,alternates:{canonical:url},openGraph:{type:"article",locale:"id_ID",siteName:"BrandCore Indonesia",url,publishedTime:a.published_at||undefined,modifiedTime:a.updated_at||a.published_at||undefined,section:a.category||undefined,title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:[insightPhoto(a).src]},twitter:{card:"summary_large_image",title:a.seo_title||a.title,description:a.seo_description||a.excerpt,images:[insightPhoto(a).src]}};
}
export default async function InsightArticlePage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const a=await getArticle(slug);if(!a)notFound();
 const date=a.published_at?new Date(a.published_at).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"}):"";
 return <main>
  <JsonLd data={articleLd(a)}/>
  <section className="page-hero"><div className="shell">
   <nav className="crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Beranda</Link></li><li><Link href="/insights">Insights</Link></li><li><span aria-current="page">{a.category}</span></li></ol></nav>
   <h1>{a.title}</h1>
   <p className="lead">{a.excerpt}</p>
   <div className="article-meta"><span>{a.author_name}</span>{date&&<time dateTime={a.published_at}>{date}</time>}</div>
   <img className="article-hero-img" src={insightPhoto(a).src} srcSet={insightPhoto(a).srcSet} sizes="(max-width: 1248px) 94vw, 1200px" alt={insightPhoto(a).alt} width={1600} height={900} fetchPriority="high"/>
  </div></section>
  <section className="doc"><div className="shell">
   <article className="prose">{renderBlocks(a.content,a)}
    <aside className="next-step" aria-label="Langkah berikutnya">
     <h2>Ubah insight menjadi aksi komunikasi.</h2>
     <p>Kelola pekerjaan PR dengan CorePR, perluas jangkauan lewat distribusi media, atau perkuat visibilitas organik bersama BrandCore.</p>
     <div className="actions"><a className="btn btn-light" href="https://apps.brandcore.id/register">Mulai gunakan CorePR</a><Link className="btn btn-outline-light" href="/contact">Konsultasi dengan BrandCore</Link></div>
    </aside>
    <p><Link className="textlink" href="/insights">Kembali ke semua Insights</Link></p>
   </article>
  </div></section>
 </main>;
}
