import Breadcrumbs from "../components/Breadcrumbs";
import FaqSection from "../components/FaqSection";
import JsonLd from "../components/JsonLd";
import MediaCatalog from "../components/MediaCatalog";
import { getCatalog } from "../lib/catalog";
import { SEO, pageLd, pageMetadata } from "../lib/seo";

export const revalidate = 600;
export const metadata = pageMetadata("katalog-media");

export default async function KatalogMediaPage() {
  const media = await getCatalog();
  return <main>
    <JsonLd data={pageLd("katalog-media")} />
    <section className="page-hero mk-hero"><div className="shell">
      <Breadcrumbs path="katalog-media" />
      <h1>Katalog media dan harga publikasi</h1>
      <p className="lead">Bandingkan Traffic, DA/DR, dan harga Press Release atau Advertorial. Klik Beli, lalu selesaikan pesanan di CorePR.</p>
    </div></section>
    <section className="section mk-section" aria-label="Daftar media"><div className="shell">
      <MediaCatalog initial={media.slice(0, 24)} total={media.length} />
    </div></section>
    <section className="section section-tint"><div className="shell"><FaqSection faq={SEO["katalog-media"].faq!} title="Pertanyaan seputar pemesanan media" /></div></section>
  </main>;
}
