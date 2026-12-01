import Link from "next/link";
export const dynamic="force-dynamic";
type Article={id:string;slug:string;title:string;excerpt:string;category:string;cover_image_url:string|null;author_name:string;published_at:string};
async function getArticles():Promise<Article[]>{
 try{const r=await fetch("https://apps.brandcore.id/api/public/insights",{cache:"no-store"});if(!r.ok)return [];const j=await r.json();return j.articles||[];}catch{return [];}
}
function editorialPhoto(a:Article){
 const text=(a.category+" "+a.title).toLowerCase();
 if(text.includes("media")||text.includes("press")||text.includes("relations")) return "https://img.idxchannel.com/images/idx/2024/07/11/MRT_Jakarta_konpers.jpg";
 if(text.includes("digital")||text.includes("seo")||text.includes("visibility")) return "https://pelindo.co.id/uploads/rI1mLbW9rRoKKjUAIm9MFTQNwvKGGeDRKtJzkBPI.jpg";
 return "https://www.telkom.co.id/minio/show/data/image_upload/news/1575437742794_compress_YLKI%20Dukung%20Telkom%20Prioritaskan%20Pemulihan%20Layanan%20Pelanggan%20Satelit%20Telkom%201.jpeg";
}
export const metadata={title:"Insights | BrandCore Indonesia",description:"Perspektif BrandCore tentang komunikasi strategis, reputasi, media intelligence, SEO, GEO, dan transformasi digital.",alternates:{canonical:"/insights"}};
export default async function InsightsPage(){
 const articles=await getArticles();
 return <main>
  <section className="pagehero"><div className="shell"><div className="eyebrow">Insights / BrandCore Editorial</div><h1>Ideas, perspectives, and intelligence.</h1><p>Perspektif, analisis, dan wawasan tentang komunikasi strategis, reputasi, media intelligence, SEO, GEO, dan perkembangan ekosistem digital.</p></div></section>
  <section className="content"><div className="shell">
   {articles.length===0?<div className="contactbox"><h2>Insight terbaru sedang disiapkan.</h2><p className="copy">Tim editorial BrandCore sedang menyiapkan artikel dan perspektif terbaru. Silakan kunjungi kembali dalam waktu dekat.</p></div>:
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(270px,1fr))",gap:22}}>
     {articles.map(a=><article key={a.id} style={{border:"1px solid #e8eaf0",borderRadius:14,overflow:"hidden",background:"#fff",display:"flex",flexDirection:"column"}}>
      <img src={editorialPhoto(a)} alt={a.title+" — fotografi editorial tim komunikasi dan media"} style={{width:"100%",height:220,objectFit:"cover"}}/>
      <div style={{padding:20,display:"flex",flexDirection:"column",flex:1}}><div style={{fontSize:10,fontWeight:800,letterSpacing:1,color:"#9a3042",textTransform:"uppercase"}}>{a.category}</div><h2 style={{fontSize:20,lineHeight:1.3,margin:"10px 0"}}>{a.title}</h2><p style={{fontSize:13,lineHeight:1.7,color:"#687386",margin:"0 0 16px"}}>{a.excerpt}</p><div style={{fontSize:10,color:"#9299a5",marginTop:"auto"}}>{a.author_name} · {new Date(a.published_at).toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"})}</div><Link href={"/insights/"+a.slug} style={{marginTop:16,color:"#8d293b",fontSize:12,fontWeight:800,textDecoration:"none"}}>Baca selengkapnya ↗</Link></div>
     </article>)}
    </div>}
  </div></section>
 </main>;
}
