import Link from "next/link";
import FaqSection from "./components/FaqSection";
import JsonLd from "./components/JsonLd";
import AppDemo from "./components/demo/AppDemo";
import ReleaseStory from "./components/ReleaseStory";
import ServiceVignette from "./components/ServiceVignette";
import FareBoard, { type Banner } from "./components/FareBoard";
import { ArrowRight, ArrowUpRight, Check, Eye, FileText, Receipt, ServiceIcon, Target, Users, WhatsApp } from "./components/Icons";
import { HOME_FAQ, OG_IMAGE_URL, SEO, SITE_URL, WA_URL, faqLd, pageMetadata } from "./lib/seo";
import { SERVICE_LINKS } from "./lib/nav";
import { CLIENTS, MEDIA_NETWORK, mediaFavicon } from "./lib/media";
import { StatsBand, ProofSection, CoverageSection, TeamSection, LatestInsights } from "./components/ProofSections";
import { MediaShelf } from "./components/MediaCatalog";
import { getCatalog } from "./lib/catalog";
import { TICKER_ITEMS } from "./lib/articles";
import NewsTicker from "./components/NewsTicker";
import FreeCheck from "./components/FreeCheck";
import FullPage, { type FullPagePanel } from "./components/FullPage";
import { ArticleFace, ChatFace, CoverFace, DeliveryFace, ReportFace, ReviewFace, Split, WallFace } from "./components/StoryFaces";
import Closing from "./components/Closing";
import Write from "./components/Write";
import { SiteFooter } from "./components/SiteLayout";

export const revalidate = 600;
export const metadata = { ...pageMetadata(""), title: { absolute: `BrandCore: ${SEO[""].title}` } };

const WA_CONSULT = WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya ingin konsultasi kebutuhan PR / publikasi.");

const FALLBACK_BANNER: Banner = {
  eyebrow: "PENAWARAN KHUSUS BRANDCORE", title: "Publikasi di 100+ Media",
  description: "Perluas jangkauan brand dan tingkatkan eksposur melalui publikasi di jaringan media online.",
  original_price: 4000000, promo_price: 2000000, discount_label: "DISKON 50%",
  price_caption: "Harga promo", footnote: "Untuk publikasi 100+ media",
  cta_text: "Klaim Promo via WhatsApp",
  cta_url: WA_URL + "?text=Halo%20BrandCore%2C%20saya%20tertarik%20dengan%20promo%20publikasi%20100%2B%20media."
};

const PRINCIPLES = [
  { icon: Receipt, t: "Harga terbuka", d: "Anda tahu daftar media dan rincian biayanya sebelum pekerjaan berjalan." },
  { icon: Eye, t: "Pesan sendiri lewat CorePR", d: "Pilih media, bayar, kirim materi, dan pantau tautan tayang dari satu dasbor." },
  { icon: Target, t: "Strategi, bukan sekadar sebar", d: "Sudut berita, pilihan media, dan waktu terbit disusun sesuai tujuan bisnis Anda." },
  { icon: FileText, t: "Laporan yang bisa dicek", d: "Setiap publikasi tercatat dengan tautan dan tanggal, siap dilaporkan ke atasan atau klien." }
];

export default async function Home() {
  const [bannerResponse, catalog] = await Promise.all([fetch("https://apps.brandcore.id/api/public/website-banner", { next: { revalidate: 600 } }).catch(() => null), getCatalog()]);
  const offered = catalog.filter(m => m.pr != null && m.adv != null);
  const topMedia = offered.slice(0, 6), passingMedia = offered.slice(6, 30);
  const bannerPayload = bannerResponse?.ok ? await bannerResponse.json().catch(() => null) : null;
  const bannerEnabled = bannerResponse?.ok ? !!bannerPayload?.banner : true;
  const banner: Banner | null = bannerEnabled ? (bannerPayload?.banner || FALLBACK_BANNER) : null;
  const homeLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": SITE_URL + "/#webpage",
        url: SITE_URL,
        name: `BrandCore: ${SEO[""].title}`,
        description: SEO[""].description,
        inLanguage: "id-ID",
        isPartOf: { "@id": SITE_URL + "/#website" },
        about: { "@id": SITE_URL + "/#organization" },
        primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE_URL, width: 1200, height: 630 }
      },
      faqLd(HOME_FAQ)
    ]
  };
  const main = [SERVICE_LINKS[0], SERVICE_LINKS[1], { href: "/products/corepr", label: "Aplikasi CorePR", desc: "Pesan media & buat laporan PR sendiri" }];
  const support = SERVICE_LINKS.slice(2);

  /* Jalur benda cerita mengalir seperti gelombang: kanan, tengah, kiri, tengah, kanan. Dua bab berurutan
     tidak pernah melompat dari sisi ke sisi; selalu lewat tengah atau tetap di tempat.
     beranda R, layanan C, katalog C, alur L, prinsip L, harga C, media R, klien R, liputan C, sektor L,
     tim C, rekomendasi R, insight C, faq C, kontak C. */
  const panels: FullPagePanel[] = [
    { id: "beranda", label: "Beranda", chapter: "Kabar Anda", tone: "hero", content: <>
    <NewsTicker items={TICKER_ITEMS} />
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true"><span className="orb orb-1" /><span className="orb orb-2" /></div>
      <div className="shell hero-grid has-demo">
        <div className="hero-copy">
          <h1 id="hero-title"><Write now text="BrandCore, Digital PR Agency untuk" of={9} /> <span className="accent"><Write now text="reputasi dan visibilitas brand." from={5} of={9} /></span></h1>
          <p className="lead"><strong className="lead-line">Urusan PR, seperti belanja di marketplace.</strong> Pilih media, lihat harganya, bayar, lalu pantau sampai tayang. Butuh dibantu? Tim BrandCore mengerjakan press release, media monitoring, sampai SEO.</p>
          <div className="actions">
            <a className="btn btn-primary btn-lg" href={WA_CONSULT} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> Konsultasi gratis</a>
            <a className="btn btn-secondary btn-lg" href="https://apps.brandcore.id/register">Pesan lewat CorePR <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <ul className="hero-points">
            <li><Check size={16} aria-hidden="true" /> 5.000+ media online</li>
            <li><Check size={16} aria-hidden="true" /> Harga disepakati di depan</li>
            <li><Check size={16} aria-hidden="true" /> Laporan tautan tayang</li>
          </ul>
        </div>
        <AppDemo script="distribution" caption="Ilustrasi CorePR dengan data contoh: pilih media, bayar, pantau status tayang, lalu unduh laporan." />
      </div>
    </section>
    <section className="logos" aria-labelledby="clients-title">
      <div className="shell">
        <h2 id="clients-title">Dipercaya berbagai organisasi dan brand</h2>
        <div className="marquee"><ul className="marquee-track">{[...CLIENTS, ...CLIENTS].map((c, i) => <li key={c.name + i} aria-hidden={i >= CLIENTS.length || undefined}><img src={c.src} width={c.w} height={c.h} alt={i < CLIENTS.length ? "Logo " + c.name : ""} loading="lazy" /></li>)}</ul></div>
      </div>
    </section>
    </> },
    { id: "layanan", label: "Layanan", chapter: "Susun cerita", tone: "plain", content: <>
    <section className="section" aria-labelledby="layanan-title">
      <div className="shell"><Split side="center" className="ss-services" actor={<AppDemo script="pressRelease" caption="Ilustrasi CorePR dengan data contoh." />}>
        <div className="section-head center" data-reveal>
          <h2 id="layanan-title" className="section-title"><Write text="Satu tim untuk publikasi, reputasi, dan visibilitas" /></h2>
          <p>Pilih layanan yang Anda butuhkan sekarang. Semuanya saling terhubung, jadi mudah dikembangkan menjadi program PR yang utuh.</p>
        </div>
        <div className="cards cards-3 cards-live stagger" data-reveal>{main.map(s => <Link className="card card-feature" key={s.href} href={s.href}>
          <span className="card-top"><span className="icon-badge"><ServiceIcon href={s.href} /></span><ServiceVignette href={s.href} /></span>
          <h3>{s.label}</h3><p>{SEO[s.href.slice(1)]?.description || s.desc}</p>
          <span className="card-link">Lihat detail <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>)}</div>
        <div className="cards cards-3 cards-compact cards-live stagger" data-reveal>{support.map(s => <Link className="card card-row" key={s.href} href={s.href}>
          <span className="icon-badge icon-badge-sm"><ServiceIcon href={s.href} size={19} /></span>
          <span><b>{s.label}</b><small>{s.desc}</small></span>
          <ArrowRight className="card-row-arrow" size={16} aria-hidden="true" />
        </Link>)}</div>
        </Split>
      </div>
    </section>
    </> },
    { id: "katalog", label: "Katalog media", chapter: "Pilih media", fall: true, tone: "tint", content: topMedia.length > 0 && <>
    <section className="section section-tint" aria-labelledby="katalog-title">
      <div className="shell">
        <div className="section-head center" data-reveal>
          <h2 id="katalog-title" className="section-title"><Write text="Pilih media, bandingkan, lalu beli" /></h2>
          <p>Seperti di marketplace: Traffic, DA, dan harga terlihat di depan. Masukkan ke keranjang CorePR, bayar, lalu pantau sampai tayang.</p>
        </div>
        <MediaShelf media={topMedia} passing={passingMedia}><Link className="btn btn-secondary" href="/katalog-media">Lihat semua {catalog.length.toLocaleString("id-ID")} media <ArrowRight size={17} aria-hidden="true" /></Link></MediaShelf>
      </div>
    </section>
    </> },
    { id: "alur", label: "Alur kerja", chapter: "Kirim ke media", tone: "plain", content: <>
    <section className="section" aria-labelledby="alur-title">
      <div className="shell">
        <ReleaseStory />
      </div>
    </section>
    </> },
    { id: "prinsip", label: "Cara kami bekerja", chapter: "Terima laporan", tone: "plain", content: <>
    <section className="section" aria-labelledby="prinsip-title">
      <div className="shell"><Split side="left" phone actor={<ReportFace />}>
        <div className="section-head center" data-reveal>
          <h2 id="prinsip-title" className="section-title"><Write text="Agency PR yang kerjanya jelas dan terukur" /></h2>
          <p>Kami memulai dari inti persoalan Anda, bukan dari paket yang sudah jadi. Prinsip kami: Kami Bekerja dari Core-nya.</p>
        </div>
        <ul className="features stagger" data-reveal>{PRINCIPLES.map(({ icon: I, t, d }) => <li key={t}><span className="icon-badge"><I size={22} strokeWidth={1.75} aria-hidden="true" /></span><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </Split>
      </div>
    </section>
    <StatsBand />
    </> },
    { id: "harga", label: "Harga", chapter: "Harga di depan", tone: "tint", content: <>
    <section className="section section-tint" aria-labelledby="harga-title" id="harga">
      <div className="shell">
        <div className="section-head center" data-reveal>
          <h2 id="harga-title" className="section-title"><Write text="Harga yang jelas sejak awal" /></h2>
          <p>Pilih promo publikasi, atau langganan CorePR. Bayar tahunan hemat 15%.</p>
        </div>
        <div data-reveal className="rise"><FareBoard banner={banner} /></div>
      </div>
    </section>
    </> },
    { id: "media", label: "Jaringan media", chapter: "Menyebar ke jaringan", tone: "plain", content: <>
    <section className="section" aria-labelledby="media-title">
      <div className="shell"><Split side="right" phone className="ss-even" actor={<WallFace />}>
        <div className="section-head center" data-reveal>
          <p className="big-stat"><span data-count="5000" data-suffix="+">5.000+</span></p>
          <h2 id="media-title" className="section-title"><Write text="Media online dalam jaringan distribusi BrandCore" /></h2>
          <p>Dari portal berita nasional sampai media bisnis dan daerah. Berikut sebagian di antaranya.</p>
        </div>
        <p className="center-link"><Link className="textlink" href="/jasa-distribusi-media">Lihat jasa distribusi media <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </Split>
        <ul className="sr-only">{MEDIA_NETWORK.map(([name]) => <li key={name}>{name}</li>)}</ul>
        <div className="media-marquee" aria-hidden="true">{[0, 1].map(row => { const list = row ? MEDIA_NETWORK.slice(16) : MEDIA_NETWORK.slice(0, 16); return <div className={"marquee" + (row ? " marquee-reverse" : "")} key={row}><ul className="marquee-track">{[...list, ...list].map(([name, domain], i) => <li className="media-chip" key={domain + i}><img src={mediaFavicon(domain)} alt={i < list.length ? "Logo " + name : ""} width="20" height="20" loading="lazy" /><span>{name}</span></li>)}</ul></div>; })}</div>
      </div>
    </section>
    </> },
    { id: "klien", label: "Kata klien", chapter: "Kata klien", tone: "plain", content: <ProofSection actor={<DeliveryFace />} /> },
    { id: "liputan", label: "Liputan klien", chapter: "Sudah tayang", tone: "tint", content: <CoverageSection actor={<ArticleFace />} /> },
    { id: "sektor", label: "Sektor", chapter: "Untuk siapa", tone: "tint", content: <>
    <section className="section section-tint" aria-labelledby="sektor-title">
      <div className="shell"><Split side="left" phone actor={<CoverFace />}>
        <div className="section-head center" data-reveal>
          <h2 id="sektor-title" className="section-title"><Write text="Untuk perusahaan, instansi pemerintah, dan agensi" /></h2>
          <p>Pendekatan kami menyesuaikan karakter organisasi, kebutuhan komunikasi, dan cara kerja masing-masing.</p>
        </div>
        <div className="cards cards-3 cards-sector stagger" data-reveal>
          <Link className="card card-feature" href="/industries/corporate"><span className="icon-badge"><ServiceIcon href="/industries/corporate" /></span><h3>Perusahaan, Brand & BUMN</h3><p>Strategi reputasi, publikasi media, media monitoring, dan SEO untuk perusahaan yang ingin lebih dikenal dan dipercaya.</p><span className="card-link">Jasa PR perusahaan <ArrowRight size={16} aria-hidden="true" /></span></Link>
          <Link className="card card-feature" href="/industries/government"><span className="icon-badge"><ServiceIcon href="/industries/government" /></span><h3>Instansi Pemerintah</h3><p>Komunikasi publik, sosialisasi program, pemantauan isu, dan laporan untuk kementerian, lembaga, dan pemerintah daerah.</p><span className="card-link">Jasa komunikasi publik <ArrowRight size={16} aria-hidden="true" /></span></Link>
          <Link className="card card-feature" href="/products/corepr"><span className="icon-badge"><Users size={22} strokeWidth={1.75} aria-hidden="true" /></span><h3>Agensi PR & Konsultan</h3><p>Kelola banyak klien di aplikasi CorePR: pesan media, pantau berita tiap klien, dan kirim laporan PDF dengan logo dan warna agensi Anda.</p><span className="card-link">CorePR untuk agensi <ArrowRight size={16} aria-hidden="true" /></span></Link>
        </div>
        </Split>
      </div>
    </section>
    </> },
    { id: "tim", label: "Tim", chapter: "Tim di baliknya", tone: "plain", content: <TeamSection actor={<ReviewFace />} /> },
    { id: "rekomendasi", label: "Rekomendasi gratis", chapter: "Rekomendasi gratis", tone: "plain", content: <FreeCheck /> },
    { id: "insight", label: "Insight", chapter: "Bahan bacaan", tone: "plain", content: <LatestInsights /> },
    { id: "faq", label: "FAQ", chapter: "Tanya jawab", fall: true, tone: "tint", content: <>
    <section className="section section-tint"><div className="shell"><FaqSection faq={HOME_FAQ} title="Pertanyaan seputar Digital PR Agency" aside={<ChatFace />} /></div></section>
    </> },
    { id: "kontak", label: "Kontak", chapter: "Mulai cerita Anda", fall: true, tone: "plain", content: <>
    <Closing title="Urusan PR, seperti belanja di marketplace." text="Pilih medianya sendiri lewat CorePR, atau ceritakan kebutuhan Anda ke tim kami. Konsultasi awal gratis, biasanya kami balas di hari kerja yang sama." href={WA_CONSULT} />
    <SiteFooter />
    </> },
  ];

  return <main className="home-fp">
    <JsonLd data={homeLd} />
    <FullPage panels={panels} />
  </main>;
}
