import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import FaqSection from "../components/FaqSection";
import JsonLd from "../components/JsonLd";
import MediaCatalog from "../components/MediaCatalog";
import Closing from "../components/Closing";
import PageStory from "../components/PageStory";
import { ChatFace, WallFace } from "../components/StoryFaces";
import Write from "../components/Write";
import { buyUrl, getCatalog, services } from "../lib/catalog";
import { SEO, SITE_URL, WA_URL, pageLd, pageMetadata } from "../lib/seo";

export const revalidate = 600;
export const metadata = pageMetadata("katalog-media");

export default async function KatalogMediaPage() {
  const media = await getCatalog();
  const baseLd = pageLd("katalog-media");
  const featured = media.filter(m => m.pr != null || m.adv != null || m.umkm != null).slice(0, 20);
  const catalogLd = {
    ...baseLd,
    "@graph": [
      ...baseLd["@graph"],
      ...(featured.length > 0 ? [{
        "@type": "ItemList",
        name: "Daftar Harga Press Release & Advertorial Media Online Indonesia",
        url: `${SITE_URL}/katalog-media`,
        numberOfItems: media.length,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        itemListElement: featured.map((m, idx) => {
          const offers = services(m);
          const prices = offers.map(o => o.price);
          const lowPrice = Math.min(...prices);
          const highPrice = Math.max(...prices);
          return {
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Service",
              name: `Publikasi Media ${m.name} (${m.domain})`,
              serviceType: "Publikasi Press Release & Advertorial",
              provider: { "@id": `${SITE_URL}/#organization` },
              url: buyUrl(m.id, offers[0].key),
              offers: prices.length > 1
                ? { "@type": "AggregateOffer", priceCurrency: "IDR", lowPrice, highPrice, offerCount: prices.length }
                : { "@type": "Offer", priceCurrency: "IDR", price: lowPrice }
            }
          };
        })
      }] : [])
    ]
  };

  return <main className="page-story">
    <JsonLd data={catalogLd} />
    <section className="page-hero mk-hero"><div className="shell">
      <Breadcrumbs path="katalog-media" />
      <div><h1><Write now text="Katalog media dan harga publikasi" /></h1>
      <p className="lead"><strong className="lead-line">Urusan PR, seperti belanja di marketplace.</strong> Bandingkan Traffic, DA/DR, dan harga Press Release atau Advertorial. Klik Beli, lalu bayar dan pantau pesanannya di CorePR.</p></div>
      <div className="ss-actor"><WallFace /></div>
    </div></section>
    <section className="section mk-section" aria-labelledby="daftar-media"><div className="shell">
      <h2 id="daftar-media" className="sr-only">Daftar media online dan harganya</h2>
      <MediaCatalog initial={media.slice(0, 24)} total={media.length} />
    </div></section>
    <section className="section section-tint"><div className="shell">
      <FaqSection faq={SEO["katalog-media"].faq!} title="Pertanyaan seputar pemesanan media" aside={<ChatFace f={SEO["katalog-media"].faq![0]} />} />
      <p className="center-link" style={{ marginTop: 28, display: "flex", flexWrap: "wrap", gap: "12px 24px", justifyContent: "center" }}>
        <Link className="textlink" href="/press-release-atau-advertorial">Beda Press Release &amp; Advertorial</Link>
        <Link className="textlink" href="/kalau-berita-tidak-tayang">Garansi &amp; Refund 100%</Link>
        <Link className="textlink" href="/perjalanan-rilis">Alur Penerbitan Rilis</Link>
        <Link className="textlink" href="/jasa-press-release">Jasa Penulisan Press Release</Link>
      </p>
    </div></section>
    <Closing title="Siap menerbitkan kabar Anda di media?" text="Ceritakan kebutuhan Anda, kami kirim rekomendasi media dan penawaran."
      href={WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya butuh rekomendasi media untuk publikasi.")} />
    <PageStory />
  </main>;
}
