import Breadcrumbs from "../components/Breadcrumbs";
import FaqSection from "../components/FaqSection";
import JsonLd from "../components/JsonLd";
import MediaCatalog from "../components/MediaCatalog";
import Closing from "../components/Closing";
import PageStory from "../components/PageStory";
import { ChatFace, WallFace } from "../components/StoryFaces";
import Write from "../components/Write";
import { getCatalog } from "../lib/catalog";
import { SEO, WA_URL, pageLd, pageMetadata } from "../lib/seo";

export const revalidate = 600;
export const metadata = pageMetadata("katalog-media");

export default async function KatalogMediaPage() {
  const media = await getCatalog();
  return <main className="page-story">
    <JsonLd data={pageLd("katalog-media")} />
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
    <section className="section section-tint"><div className="shell"><FaqSection faq={SEO["katalog-media"].faq!} title="Pertanyaan seputar pemesanan media" aside={<ChatFace f={SEO["katalog-media"].faq![0]} />} /></div></section>
    <Closing title="Siap menerbitkan kabar Anda di media?" text="Ceritakan kebutuhan Anda, kami kirim rekomendasi media dan penawaran."
      href={WA_URL + "?text=" + encodeURIComponent("Halo BrandCore, saya butuh rekomendasi media untuk publikasi.")} />
    <PageStory />
  </main>;
}
