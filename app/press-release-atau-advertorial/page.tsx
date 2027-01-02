import Closing from "../components/Closing";
import KenaliPage, { Block, waLink } from "../components/KenaliPage";
import Link from "next/link";
import { getCatalog, rupiah } from "../lib/catalog";
import { faqLd, pageMetadata } from "../lib/seo";

export const revalidate = 600;
export const metadata = pageMetadata("press-release-atau-advertorial");

type Pick = "Press Release" | "Advertorial";
const NEEDS: [string, Pick, string][] = [
  ["Mengumumkan kerja sama, penghargaan, atau kegiatan", "Press Release", "Isinya kabar, jadi cocok ditulis sebagai berita."],
  ["Mempromosikan produk dengan ajakan membeli", "Advertorial", "Kalimat promosi boleh dipakai."],
  ["Harus tayang untuk momen tertentu", "Advertorial", "Waktu tayangnya lebih singkat, dan peluang tayangnya sekitar 95%."],
  ["Ingin tampil di banyak media dengan anggaran terbatas", "Press Release", "Harga per medianya lebih rendah."],
  ["Butuh link ke website untuk SEO", "Advertorial", "Umumnya sudah termasuk 2 link dofollow."]
];

/** Angka diambil dari data katalog CorePR (dicek 26 Des 2026). Harga awal dihitung langsung dari katalog. */
const COMPARE: [string, string, string][] = [
  ["Gaya tulisan", "Berita, tanpa kalimat jualan", "Boleh berisi promosi"],
  ["Panjang naskah", "300–400 kata", "Umumnya 500–800 kata"],
  ["Link ke website", "Tidak termasuk", "Umumnya 2 link dofollow"],
  ["Perkiraan tayang", "Sekitar 5 hari kerja", "1–2 hari kerja"],
  ["Peluang tayang", "Sekitar 50%", "Sekitar 95%"],
  ["Garansi tayang", "Tidak ada, redaksi yang memutuskan", "Ada di sebagian besar media, selama isinya sesuai kebijakan redaksi"]
];

/** Peluang tayang dari pemilik (27 Des 2026): perkiraan, bukan jaminan. Sama dengan lib/placement-chance.ts di CorePR. */
const CHANCE: [string, string][] = [
  ["Press Release, sekitar 50%", "Redaksi menilainya sebagai berita. Kalau kabarnya dianggap kurang penting untuk pembaca mereka, naskahnya bisa tidak dimuat."],
  ["Advertorial, sekitar 95%", "Yang ditolak biasanya karena produk atau isinya melanggar kebijakan redaksi, misalnya judi online dan minuman keras."],
  ["Kalau tidak tayang", "Anda bisa pindah ke media lain, atau dana untuk media itu kembali 100%."]
];

const lowest = (prices: (number | null)[]) => { const p = prices.filter((x): x is number => !!x); return p.length ? "Mulai " + rupiah(Math.min(...p)) + " per media" : null; };

function Sheets() {
  return <div className="kr-face kn-sheets" aria-hidden="true">
    <div><span className="pill pill-brand">Press Release</span><b>Perusahaan Anda resmikan pabrik baru</b><i /><i /><i /><small>Gaya berita</small></div>
    <div><span className="pill pill-wait">Advertorial</span><b>Coba produk baru kami, gratis ongkir minggu ini</b><i /><i /><u>websiteanda.com</u><small>Gaya promosi</small></div>
  </div>;
}

export default async function Page() {
  const media = await getCatalog();
  const pr = lowest(media.map(m => m.pr)), adv = lowest(media.map(m => m.adv));
  const rows: [string, string, string][] = pr && adv ? [...COMPARE, ["Harga", pr, adv]] : COMPARE;
  const compareFaq = faqLd([
    { q: "Apa perbedaan utama Press Release dan Advertorial?", a: "Press Release ditulis dengan gaya berita tanpa kalimat jualan (300–400 kata, perkiraan tayang sekitar 5 hari kerja), sedangkan Advertorial boleh berisi promosi produk (umumnya 500–800 kata, tayang 1–2 hari kerja) dan umumnya sudah termasuk 2 link dofollow ke website." },
    { q: "Mana yang lebih cocok jika butuh backlink dofollow untuk SEO?", a: "Advertorial, karena umumnya sudah termasuk 2 link dofollow ke website Anda, sedangkan Press Release biasanya tidak menyertakan link." },
    { q: "Berapa peluang tayang Press Release dan Advertorial?", a: "Sebagai perkiraan (bukan jaminan redaksi), peluang tayang Press Release sekitar 50% dan Advertorial sekitar 95%. Jika berita tidak tayang di media pilihan, Anda bisa pindah ke media lain atau dana untuk media tersebut kembali 100%." }
  ]);
  return <KenaliPage path="press-release-atau-advertorial" title="Press Release atau Advertorial?"
    lead="Keduanya tayang di media online, tetapi tujuannya berbeda. Cocokkan dulu dengan kebutuhan Anda."
    actions={<><a className="btn btn-primary btn-lg" href="#cocokkan">Cocokkan kebutuhan</a><Link className="btn btn-secondary btn-lg" href="/katalog-media">Lihat harga tiap media</Link></>}
    face={<Sheets />}
    extraLd={[compareFaq]}>
    <div id="cocokkan"><Block id="cocok-title" title="Kalau kebutuhan Anda ini, pilih yang ini">
      <ul className="kn-needs" data-reveal>{NEEDS.map(([need, pick, why]) => <li key={need}><b>{need}</b><span><strong className={pick === "Advertorial" ? "is-adv" : ""}>{pick}</strong>{why}</span></li>)}</ul>
    </Block></div>
    <Block tint id="banding-title" title="Bedanya, berdampingan" lead="Ketentuan tiap media bisa berbeda. Buka Detail di Katalog Media untuk melihat ketentuan media pilihan Anda.">
      <table className="kn-table kn-compare">
        <thead><tr><td /><th scope="col">Press Release</th><th scope="col">Advertorial</th></tr></thead>
        <tbody>{rows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td data-label="Press Release">{a}</td><td data-label="Advertorial">{b}</td></tr>)}</tbody>
      </table>
    </Block>
    <Block id="peluang-title" title="Seberapa besar peluang tayangnya?" lead="Peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%. Angka ini perkiraan, bukan jaminan, karena keputusan akhir ada di redaksi.">
      <dl className="kn-defs kn-defs-3" data-reveal>{CHANCE.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      <p className="kn-next"><Link className="btn btn-secondary" href="/kalau-berita-tidak-tayang">Lihat kalau berita tidak tayang</Link></p>
    </Block>
    <Block tint id="lain-title" title="Tidak harus berupa artikel">
      <dl className="kn-defs" data-reveal>
        <div><dt>Homeless Media</dt><dd>Posting di akun berita Instagram, untuk menjangkau pembaca media sosial. Dipesan dari dalam CorePR.</dd></div>
        <div><dt>Liputan TV</dt><dd>Ajukan kegiatan Anda untuk diliput stasiun TV. Redaksi yang memutuskan, dan Anda baru membayar setelah jadwal liputannya dikonfirmasi.</dd></div>
      </dl>
    </Block>
    <Closing title="Masih ragu memilih?" text="Kirim kabar yang ingin Anda terbitkan, kami sarankan bentuk dan medianya." href={waLink("Halo BrandCore, saya bingung memilih Press Release atau Advertorial.")} />
  </KenaliPage>;
}
