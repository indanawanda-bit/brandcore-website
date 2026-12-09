import Link from "next/link";
import PromoCarousel from "./components/PromoCarousel";
import FaqSection from "./components/FaqSection";
import JsonLd from "./components/JsonLd";
import { HOME_FAQ, LOGO_URL, SEO, SITE_URL, WA_URL, faqLd, pageMetadata } from "./lib/seo";
import { SERVICE_LINKS } from "./lib/nav";

export const revalidate = 600;
export const metadata = { ...pageMetadata(""), title: { absolute: SEO[""].title + " | BrandCore" } };




const homeClientAssets = [{"name":"PLN","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/Logo%20PLN.svg"},{"name":"BRI Insurance","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/BRI%20Insurance%202025.svg"},{"name":"Mandiri Taspen","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/Mandiri%20Taspen.svg"},{"name":"Pertamina","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/Pertamina%20Logo.svg"},{"name":"Kementerian Pariwisata","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/Lambang%20Kementerian%20Pariwisata%20Republik%20Indonesia%20%282024%29.svg"},{"name":"GoTo","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/GoTo%20logo.svg"},{"name":"Indosat","src":"https://commons.wikimedia.org/wiki/Special:Redirect/file/Indosat%20Ooredoo%20Hutchison.svg"},{"name":"Fastron","src":"https://vectorseek.com/wp-content/uploads/2023/08/Fastron-Oil-Logo-Vector.svg-.png"}];
const homeMediaPartners = [["Detik.com","detik.com"],["Kompas.com","kompas.com"],["Tribunnews","tribunnews.com"],["CNN Indonesia","cnnindonesia.com"],["CNBC Indonesia","cnbcindonesia.com"],["Liputan6","liputan6.com"],["Tempo","tempo.co"],["ANTARA","antaranews.com"],["Kumparan","kumparan.com"],["IDN Times","idntimes.com"],["Okezone","okezone.com"],["tvOne","tvonenews.com"],["Metro TV","metrotvnews.com"],["Kompas TV","kompas.tv"],["iNews","inews.id"],["Republika","republika.co.id"],["VIVA","viva.co.id"],["SINDOnews","sindonews.com"],["Jawa Pos","jawapos.com"],["Bisnis.com","bisnis.com"],["Kontan","kontan.co.id"],["Investor Daily","investor.id"],["Media Indonesia","mediaindonesia.com"],["BeritaSatu","beritasatu.com"],["The Jakarta Post","thejakartapost.com"],["Katadata","katadata.co.id"],["Suara.com","suara.com"],["JPNN","jpnn.com"],["Tirto","tirto.id"],["Pikiran Rakyat","pikiran-rakyat.com"],["Solopos","solopos.com"],["Fajar","fajar.co.id"]].map(([name,domain])=>({name,src:"https://www.google.com/s2/favicons?domain="+domain+"&sz=128"}));
function HomeMediaPartners(){
 const loop=[...homeMediaPartners,...homeMediaPartners];
 return <section className="media-partners" aria-label="Media partners BrandCore">
  <div className="shell">
   <div className="media-partners-heading"><div><div className="eyebrow">JARINGAN MEDIA</div><h2>300+ media <em>online</em></h2></div><p>Sebagian media dalam jaringan distribusi BrandCore. Lihat semua pilihan di <a className="textlink" href="/jasa-distribusi-media">jasa distribusi media</a>.</p></div>
  </div>
  <div className="media-partners-marquee"><div className="media-partners-track">{loop.map((media,i)=><div className="media-partner-item" key={media.name+"-"+i} aria-hidden={i>=homeMediaPartners.length||undefined}><img src={media.src} alt={"Logo "+media.name} width="32" height="32" loading="lazy"/><span>{media.name}</span></div>)}</div></div>
 </section>;
}

function HomeClientShowcase(){
 const loop=[...homeClientAssets,...homeClientAssets];
 return <section className="client-showcase home-client-showcase" aria-label="Klien dan organisasi yang bekerja sama dengan BrandCore">
  <div className="shell"><div className="client-showcase-head"><div><div className="eyebrow">KLIEN KAMI</div><h2>Dipercaya berbagai<br/><em>organisasi dan brand.</em></h2></div><p>Kolaborasi bersama berbagai perusahaan, institusi, dan brand lintas sektor.</p></div></div>
  <div className="client-marquee" aria-label={homeClientAssets.map(x=>x.name).join(", ")}><div className="client-marquee-track">{loop.map((client,i)=><div className="client-logo-tile" key={client.name+"-"+i} aria-hidden={i>=homeClientAssets.length||undefined}><img className="client-logo-image" src={client.src} alt={"Logo resmi "+client.name} loading="lazy"/></div>)}</div></div>
  <div className="shell"><p className="client-note">Lihat pilihan kolaborasi dan portofolio BrandCore.</p><a className="textlink" href="/portfolio">Jelajahi portfolio ↗</a></div>
 </section>;
}

export default async function Home(){
 const bannerResponse = await fetch("https://apps.brandcore.id/api/public/website-banner", { next: { revalidate: 600 } }).catch(() => null);
 const bannerPayload = bannerResponse?.ok ? await bannerResponse.json().catch(() => null) : null;
 const bannerEnabled = bannerResponse?.ok ? !!bannerPayload?.banner : true;
 const banner = bannerPayload?.banner || {
  eyebrow: "PENAWARAN KHUSUS BRANDCORE", title: "Publikasi di 100+ Media",
  description: "Perluas jangkauan brand dan tingkatkan eksposur melalui publikasi di jaringan media online.",
  original_price: 4000000, promo_price: 2000000, discount_label: "DISKON 50%",
  price_caption: "Harga promo", footnote: "Untuk publikasi 100+ media",
  cta_text: "Klaim Promo via WhatsApp",
  cta_url: WA_URL+"?text=Halo%20BrandCore%2C%20saya%20tertarik%20dengan%20promo%20publikasi%20100%2B%20media.",
  background_start: "#751f32", background_end: "#a7354a", image_url: null
 };
 const homeLd = { "@context":"https://schema.org", "@graph":[ { "@type":"WebPage", "@id":SITE_URL+"/#webpage", url:SITE_URL, name:SEO[""].title, description:SEO[""].description, inLanguage:"id-ID", about:{ "@id":SITE_URL+"/#organization" } }, faqLd(HOME_FAQ) ] };
 const services=[...SERVICE_LINKS.slice(0,2),{href:"/products/corepr",label:"Aplikasi CorePR",desc:"Pesan media & buat laporan PR sendiri"},...SERVICE_LINKS.slice(2)];
 return <main>
 <JsonLd data={homeLd} />
 <section className="hero"><div className="shell hero-layout"><div className="hero-copy"><div className="eyebrow">Digital PR Agency · Agency PR Indonesia</div><h1>Digital PR Agency untuk membangun <em>reputasi dan visibilitas brand.</em></h1><p className="lead">BrandCore adalah agency PR di Indonesia yang membantu perusahaan, brand, dan instansi tampil di media, dipercaya publik, dan mudah ditemukan di Google. Dari jasa press release dan distribusi media sampai media monitoring dan SEO, semuanya terukur.</p><div className="actions"><Link className="btn" href="/contact">Konsultasi gratis ↗</Link><Link className="btn outline" href="/services">Lihat layanan</Link></div><div className="herofoot"><div><strong>300+</strong>Media online</div><div><strong>01</strong>Press release</div><div><strong>02</strong>Media & reputasi</div><div><strong>03</strong>SEO & digital</div></div></div><div className="agency-visual" role="img" aria-label="Ilustrasi ekosistem Digital PR Agency yang menghubungkan brand, media, audiens, dan kanal digital"><div className="agency-glow"></div><div className="agency-ring ring-outer"></div><div className="agency-ring ring-inner"></div><div className="agency-connectors"><i></i><i></i><i></i><i></i></div><div className="agency-core"><span className="core-orbit"></span><img className="agency-brand-logo" src={LOGO_URL} alt="" width="138" height="155" /><small>DIGITAL PR AGENCY</small></div><div className="agency-node node-media"><span className="node-icon">M</span><b>MEDIA</b><small>Relations & Coverage</small></div><div className="agency-node node-brand"><span className="node-icon">B</span><b>BRAND</b><small>Reputation & Trust</small></div><div className="agency-node node-audience"><span className="node-icon">A</span><b>AUDIENCE</b><small>Engagement & Reach</small></div><div className="agency-node node-digital"><span className="node-icon">D</span><b>DIGITAL</b><small>Search & Visibility</small></div><div className="agency-caption"><span className="caption-pulse"></span> STRATEGY · STORY · IMPACT</div></div></div></section>
 <HomeClientShowcase />
 <section className="section home-services"><div className="shell"><div className="sectionhead"><div><div className="eyebrow">Layanan agency PR</div><h2>Satu tim untuk publikasi,<br/>reputasi, dan visibilitas.</h2></div><p>Pilih layanan yang Anda butuhkan sekarang. Semuanya saling terhubung, jadi mudah dikembangkan menjadi program PR yang utuh.</p></div>
  <div className="service-hub">{services.map((x,i)=><Link className={i<3?"main":""} key={x.href} href={x.href}><small>{i<3?"Layanan utama":"Layanan"}</small><b>{x.label}</b><span>{x.desc}</span><i>Lihat detail →</i></Link>)}</div>
 </div></section>
 {bannerEnabled && <PromoCarousel banner={banner} />}
 <HomeMediaPartners />
 <section className="section white"><div className="shell"><div className="sectionhead"><div><div className="eyebrow">Kenapa memilih BrandCore</div><h2>Agency PR yang kerjanya<br/>jelas dan terukur.</h2></div><p>Kami memulai dari inti persoalan Anda, bukan dari paket yang sudah jadi. Prinsip kami: <b>Kami Bekerja dari Core-nya.</b></p></div>
  <div className="home-why"><div><strong>01</strong><b>Harga terbuka</b><p>Daftar media dan biaya disepakati sebelum pekerjaan berjalan. Tidak ada biaya tersembunyi.</p></div><div><strong>02</strong><b>Pesan sendiri lewat CorePR</b><p>Pilih media, bayar, kirim materi, dan pantau tautan tayang dari satu dasbor.</p></div><div><strong>03</strong><b>Strategi, bukan sekadar sebar</b><p>Sudut berita, pilihan media, dan waktu terbit disusun sesuai tujuan bisnis Anda.</p></div><div><strong>04</strong><b>Laporan yang bisa dicek</b><p>Setiap publikasi tercatat dengan tautan dan tanggal, siap dilaporkan ke atasan atau klien.</p></div></div>
 </div></section>
 <section className="section"><div className="shell"><div className="sectionhead"><div><div className="eyebrow">Siapa yang kami bantu</div><h2>Untuk perusahaan dan<br/>instansi pemerintah.</h2></div><p>Pendekatan kami menyesuaikan karakter organisasi, kebutuhan komunikasi, dan tata kelola masing-masing sektor.</p></div><div className="industries"><article className="industry"><div className="eyebrow">01 / Swasta</div><h3>Perusahaan, Brand & BUMN</h3><p>Strategi reputasi, publikasi media, media monitoring, dan SEO untuk perusahaan yang ingin lebih dikenal dan dipercaya.</p><Link className="textlink" href="/industries/corporate">Jasa PR perusahaan ↗</Link></article><article className="industry darkcard"><div className="eyebrow" style={{color:"#e5b7bf"}}>02 / Publik</div><h3>Instansi Pemerintah</h3><p>Komunikasi publik, sosialisasi program, pemantauan isu, dan laporan untuk kementerian, lembaga, dan pemerintah daerah.</p><Link className="textlink" href="/industries/government" style={{color:"#e5b7bf"}}>Jasa komunikasi publik ↗</Link></article></div></div></section>
 <section className="section white home-faq"><div className="shell"><FaqSection faq={HOME_FAQ} title="Pertanyaan seputar Digital PR Agency" /></div></section>
 <section className="section"><div className="shell cta"><div><div className="eyebrow">Mulai sekarang</div><h2>Ada kabar yang ingin<br/>diketahui publik?</h2><p className="copy">Ceritakan kebutuhan Anda. Konsultasi awal gratis.</p></div><Link className="btn" href="/contact">Hubungi BrandCore ↗</Link></div></section>
 </main>;
}
