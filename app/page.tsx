import Link from "next/link";
import PromoPopup from "./components/PromoPopup";




const homeClientNames = ["PLN", "BRI Insurance", "Mandiri Taspen", "Pertamina", "Kementerian Pariwisata", "GoTo", "Indosat", "FLOQ"];
function HomeClientShowcase(){
 const loop=[...homeClientNames,...homeClientNames];
 return <section className="client-showcase home-client-showcase" aria-label="Klien dan organisasi yang bekerja sama dengan BrandCore">
  <div className="shell"><div className="client-showcase-head"><div><div className="eyebrow">TRUSTED BY ORGANIZATIONS</div><h2>Dipercaya berbagai<br/><em>organisasi dan brand.</em></h2></div><p>Kolaborasi bersama berbagai perusahaan, institusi, dan brand lintas sektor.</p></div></div>
  <div className="client-marquee" aria-label={homeClientNames.join(", ")}><div className="client-marquee-track">{loop.map((name,i)=><div className="client-logo-tile" key={name+"-"+i}><div className={"client-wordmark client-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-")}><span>{name}</span></div></div>)}</div></div>
  <div className="shell"><p className="client-note">Lihat pilihan kolaborasi dan portofolio BrandCore.</p><a className="textlink" href="/portfolio">Jelajahi portfolio ↗</a></div>
 </section>;
}

export default async function Home(){
 const bannerResponse = await fetch("https://apps.brandcore.id/api/public/website-banner", { cache: "no-store" }).catch(() => null);
 const bannerPayload = bannerResponse?.ok ? await bannerResponse.json().catch(() => null) : null;
 const bannerEnabled = bannerResponse?.ok ? !!bannerPayload?.banner : true;
 const banner = bannerPayload?.banner || {
  eyebrow: "PENAWARAN KHUSUS BRANDCORE", title: "Publikasi di 100+ Media",
  description: "Perluas jangkauan brand dan tingkatkan eksposur melalui publikasi di jaringan media online.",
  original_price: 4000000, promo_price: 2000000, discount_label: "DISKON 50%",
  price_caption: "Harga promo", footnote: "Untuk publikasi 100+ media",
  cta_text: "Klaim Promo via WhatsApp",
  cta_url: "https://wa.me/6281286897880?text=Halo%20BrandCore%2C%20saya%20tertarik%20dengan%20promo%20publikasi%20100%2B%20media.",
  background_start: "#751f32", background_end: "#a7354a", image_url: null
 };
 const formatPromoPrice = (value:number) => new Intl.NumberFormat("id-ID", { style:"currency", currency:"IDR", maximumFractionDigits:0 }).format(Number(value)||0);
 return <><main><section className="hero"><div className="shell hero-layout"><div className="hero-copy"><div className="eyebrow">Strategic Communication · Media · Digital Visibility</div><h1>Digital PR Agency untuk membangun <em>reputasi dan visibilitas brand.</em></h1><p className="lead">BrandCore adalah Digital PR Agency yang membantu organisasi membangun reputasi, memperkuat hubungan dengan media, mendistribusikan informasi, dan meningkatkan visibilitas digital melalui strategi komunikasi yang terukur.</p><div className="actions"><Link className="btn" href="/contact">Diskusikan kebutuhan Anda ↗</Link><Link className="btn outline" href="/services">Lihat seluruh layanan</Link></div><div className="herofoot"><div><strong>01</strong>Strategic PR</div><div><strong>02</strong>Media Relations</div><div><strong>03</strong>Digital Visibility</div></div></div><div className="agency-visual" role="img" aria-label="Ilustrasi ekosistem Digital PR Agency yang menghubungkan brand, media, audiens, dan kanal digital"><div className="agency-glow"></div><div className="agency-ring ring-outer"></div><div className="agency-ring ring-inner"></div><div className="agency-connectors"><i></i><i></i><i></i><i></i></div><div className="agency-core"><span className="core-orbit"></span><img className="agency-brand-logo" src="https://apps.brandcore.id/brandcore-logo-transparent.png" alt="BrandCore" /><small>DIGITAL PR AGENCY</small></div><div className="agency-node node-media"><span className="node-icon">M</span><b>MEDIA</b><small>Relations & Coverage</small></div><div className="agency-node node-brand"><span className="node-icon">B</span><b>BRAND</b><small>Reputation & Trust</small></div><div className="agency-node node-audience"><span className="node-icon">A</span><b>AUDIENCE</b><small>Engagement & Reach</small></div><div className="agency-node node-digital"><span className="node-icon">D</span><b>DIGITAL</b><small>Search & Visibility</small></div><div className="agency-caption"><span className="caption-pulse"></span> STRATEGY · STORY · IMPACT</div><div className="agency-float float-top"><span>↗</span><div><b>Strategic communication</b><small>From insight to action</small></div></div><div className="agency-float float-bottom"><span>◎</span><div><b>Connected ecosystem</b><small>Media · Brand · People</small></div></div></div></div></section>
 <HomeClientShowcase />
 {bannerEnabled && <section className="promo-section" aria-label="Promo publikasi media">
  <div className="shell">
   <div className="promo-banner" style={{backgroundImage: banner.image_url ? "linear-gradient(110deg, "+banner.background_start+", "+banner.background_end+"), url("+banner.image_url+")" : "linear-gradient(110deg, "+banner.background_start+", "+banner.background_end+")", backgroundSize:"cover", backgroundPosition:"center"}}>
    <div className="promo-copy">
     <div className="promo-kicker"><span className="promo-dot"></span> {banner.eyebrow}</div>
     <h2>{banner.title}</h2>
     <p>{banner.description}</p>
     <a className="promo-cta" href={banner.cta_url} target="_blank" rel="noopener noreferrer">{banner.cta_text} <span aria-hidden="true">↗</span></a>
    </div>
    <div className="promo-price">
     <span className="promo-badge">{banner.discount_label}</span>
     <span className="promo-old-price">{formatPromoPrice(banner.original_price)}</span>
     <span className="promo-price-label">{banner.price_caption}</span>
     <strong>{formatPromoPrice(banner.promo_price)}</strong>
     <small>{banner.footnote}</small>
    </div>
   </div>
  </div>
 </section>}
 <section className="section featured-solutions"><div className="shell"><div className="sectionhead"><div><div className="eyebrow">What BrandCore delivers</div><h2>Strategi PR dan digital<br/>yang saling terhubung.</h2></div><p>Mulai dari pengelolaan PR dengan CorePR, distribusi press release ke media, hingga SEO untuk memperkuat visibilitas organik. Semua dirancang untuk mendukung kebutuhan komunikasi dan pertumbuhan brand.</p></div><div className="solution-grid">
<article className="solution-card solution-corepr"><div className="solution-index">01 / DIGITAL PRODUCT</div><div className="solution-tag">PLATFORM MANAJEMEN PR</div><h3>CorePR</h3><p>Kurangi pekerjaan PR yang repetitif. Kelola publikasi, media, aktivitas, dan laporan dalam satu workspace. Tempel URL artikel untuk mengekstrak informasi publikasi secara otomatis, lalu tinjau hasilnya sebelum disimpan.</p><ul><li>Ekstraksi data artikel dari URL</li><li>Pengelolaan publikasi dan media</li><li>Analisis sentimen berbantuan AI</li><li>Workspace dan pelaporan PR</li></ul><Link className="btn light" href="/products/corepr">Jelajahi CorePR ↗</Link><a className="solution-secondary" href="https://apps.brandcore.id/register">Mulai gunakan CorePR ↗</a></article>
<article className="solution-card"><div className="solution-index">02 / MEDIA DISTRIBUTION</div><div className="solution-tag">PRESS RELEASE DISTRIBUTION</div><h3>Distribusi Press Release</h3><p>Perluas jangkauan informasi perusahaan melalui distribusi press release ke jaringan media online. BrandCore membantu menyiapkan kebutuhan publikasi, mengelola distribusi, dan menyusun rekap hasil penayangan.</p><ul><li>Review materi dan kesiapan publikasi</li><li>Rekomendasi media sesuai kebutuhan</li><li>Koordinasi dan distribusi ke media</li><li>Rekap tautan publikasi dan coverage</li></ul><Link className="textlink" href="/services/press-release-distribution">Pelajari layanan distribusi ↗</Link></article>
<article className="solution-card"><div className="solution-index">03 / SEARCH VISIBILITY</div><div className="solution-tag">SEO SERVICES</div><h3>Search Engine Optimization</h3><p>Bangun visibilitas organik yang lebih kuat melalui perbaikan teknis website, strategi konten, optimasi halaman, dan pengukuran performa pencarian secara berkelanjutan.</p><ul><li>Audit teknis dan kesehatan website</li><li>Riset keyword dan strategi konten</li><li>On-page dan technical SEO</li><li>Monitoring ranking dan performa organik</li></ul><Link className="textlink" href="/services/seo">Pelajari layanan SEO ↗</Link></article>
</div></div></section>
 <section className="section white"><div className="shell split"><div><div className="eyebrow">Our philosophy</div><div className="statement">Kami tidak memulai dari solusi. Kami memulai dari <em>core</em> permasalahan.</div><p className="copy">Setiap organisasi memiliki konteks, tantangan, dan pemangku kepentingan yang berbeda. Karena itu, pendekatan kami dimulai dari pemahaman, dilanjutkan dengan strategi, lalu dieksekusi dan dievaluasi secara terukur.</p><Link className="textlink" href="/about">Kenali BrandCore ↗</Link></div><div className="featurepanel"><div><div className="eyebrow" style={{color:"#e5b7bf"}}>The BrandCore approach</div><div className="big">CORE.</div></div><p>Context · Observation · Reasoning · Execution<br/>Kerangka kerja internal untuk memahami konteks dan merancang langkah yang relevan.</p><div><span className="pill">Insight-led</span><span className="pill">Strategic</span><span className="pill">Accountable</span></div></div></div></section>
 <section className="section"><div className="shell"><div className="sectionhead"><div><div className="eyebrow">Who we work with</div><h2>Perspektif berbeda.<br/>Standar kerja yang sama.</h2></div><p>Kami menyesuaikan pendekatan dengan karakter organisasi, kebutuhan komunikasi, serta tata kelola masing-masing sektor.</p></div><div className="industries"><article className="industry"><div className="eyebrow">01 / Private sector</div><h3>Corporate Solutions</h3><p>Untuk perusahaan, brand, BUMN, dan organisasi bisnis yang membutuhkan strategi reputasi, komunikasi, media intelligence, dan visibilitas digital.</p><Link className="textlink" href="/industries/corporate">Explore corporate ↗</Link></article><article className="industry darkcard"><div className="eyebrow" style={{color:"#e5b7bf"}}>02 / Public sector</div><h3>Government Solutions</h3><p>Untuk kementerian, lembaga, dan pemerintah daerah dengan kebutuhan komunikasi publik, pemantauan isu, dan penguatan pemahaman publik.</p><Link className="textlink" href="/industries/government" style={{color:"#e5b7bf"}}>Explore government ↗</Link></article></div></div></section>
 <section className="section white"><div className="shell"><div className="sectionhead"><div><div className="eyebrow">More capabilities</div><h2>Dukungan komunikasi<br/>yang menyeluruh.</h2></div><p>BrandCore juga menyediakan layanan pendukung sesuai kebutuhan organisasi. Lihat layanan konsultasi PR, media intelligence, kampanye digital, dan pengelolaan reputasi di halaman Services.</p></div><div className="service-more"><div><b>Strategic Communication</b><span>PR consulting, media relations, corporate communication, dan komunikasi krisis.</span></div><div><b>Media Intelligence</b><span>Media monitoring, analisis sentimen, issue tracking, dan laporan intelijen.</span></div><div><b>Digital & Reputation</b><span>Digital campaign, social media, online reputation, dan solusi teknologi.</span></div><Link className="btn" href="/services">Jelajahi semua layanan ↗</Link></div></div></section>
 <section className="section dark"><div className="shell"><div className="eyebrow" style={{color:"#e5b7bf"}}>The BrandCore principle</div><div className="quote">“Kami Bekerja dari <span>Core-nya.</span>”<br/><span style={{fontSize:14,fontWeight:400,color:"#d0c5c6"}}>We go beyond communication. We understand the core of every challenge.</span></div></div></section>
 <section className="section"><div className="shell cta"><div><div className="eyebrow">Start a conversation</div><h2>Ada tantangan yang perlu<br/>dipecahkan bersama?</h2><p className="copy">Ceritakan kebutuhan organisasi Anda. Mari mulai dari inti persoalannya.</p></div><Link className="btn" href="/contact">Hubungi BrandCore ↗</Link></div></section></main>
 </>
}
