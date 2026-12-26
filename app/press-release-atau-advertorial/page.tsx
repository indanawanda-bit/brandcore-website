import Closing from "../components/Closing";
import KenaliPage, { Block, waLink } from "../components/KenaliPage";
import Link from "next/link";
import { getCatalog, rupiah } from "../lib/catalog";
import { pageMetadata } from "../lib/seo";

export const revalidate = 600;
export const metadata = pageMetadata("press-release-atau-advertorial");

type Pick = "Press Release" | "Advertorial";
const NEEDS: [string, Pick, string][] = [
  ["Mengumumkan kerja sama, penghargaan, atau kegiatan", "Press Release", "Isinya kabar, jadi cocok ditulis sebagai berita."],
  ["Mempromosikan produk dengan ajakan membeli", "Advertorial", "Kalimat promosi boleh dipakai."],
  ["Harus tayang untuk momen tertentu", "Advertorial", "Waktu tayangnya lebih singkat, dan sebagian besar media memberi garansi tayang."],
  ["Ingin tampil di banyak media dengan anggaran terbatas", "Press Release", "Harga per medianya lebih rendah."],
  ["Butuh link ke website untuk SEO", "Advertorial", "Umumnya sudah termasuk 2 link dofollow."]
];

/** Angka diambil dari data katalog CorePR (dicek 26 Des 2026). Harga awal dihitung langsung dari katalog. */
const COMPARE: [string, string, string][] = [
  ["Gaya tulisan", "Berita, tanpa kalimat jualan", "Boleh berisi promosi"],
  ["Panjang naskah", "300–400 kata", "Umumnya 500–800 kata"],
  ["Link ke website", "Tidak termasuk", "Umumnya 2 link dofollow"],
  ["Perkiraan tayang", "Sekitar 5 hari kerja", "1–2 hari kerja"],
  ["Garansi tayang", "Tidak ada, redaksi yang memutuskan", "Ada di sebagian besar media"]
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
  return <KenaliPage path="press-release-atau-advertorial" title="Press Release atau Advertorial?"
    lead="Keduanya tayang di media online, tetapi tujuannya berbeda. Cocokkan dulu dengan kebutuhan Anda."
    actions={<><a className="btn btn-primary btn-lg" href="#cocokkan">Cocokkan kebutuhan</a><Link className="btn btn-secondary btn-lg" href="/katalog-media">Lihat harga tiap media</Link></>}
    face={<Sheets />}>
    <div id="cocokkan"><Block id="cocok-title" title="Kalau kebutuhan Anda ini, pilih yang ini">
      <ul className="kn-needs" data-reveal>{NEEDS.map(([need, pick, why]) => <li key={need}><b>{need}</b><span><strong className={pick === "Advertorial" ? "is-adv" : ""}>{pick}</strong>{why}</span></li>)}</ul>
    </Block></div>
    <Block tint id="banding-title" title="Bedanya, berdampingan" lead="Ketentuan tiap media bisa berbeda. Buka Detail di Katalog Media untuk melihat ketentuan media pilihan Anda.">
      <table className="kn-table kn-compare">
        <thead><tr><td /><th scope="col">Press Release</th><th scope="col">Advertorial</th></tr></thead>
        <tbody>{rows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td data-label="Press Release">{a}</td><td data-label="Advertorial">{b}</td></tr>)}</tbody>
      </table>
    </Block>
    <Block id="lain-title" title="Tidak harus berupa artikel">
      <dl className="kn-defs" data-reveal>
        <div><dt>Homeless Media</dt><dd>Posting di akun berita Instagram, untuk menjangkau pembaca media sosial. Dipesan dari dalam CorePR.</dd></div>
        <div><dt>Liputan TV</dt><dd>Ajukan kegiatan Anda untuk diliput stasiun TV. Redaksi yang memutuskan, dan Anda baru membayar setelah jadwal liputannya dikonfirmasi.</dd></div>
      </dl>
    </Block>
    <Closing title="Masih ragu memilih?" text="Kirim kabar yang ingin Anda terbitkan, kami sarankan bentuk dan medianya." href={waLink("Halo BrandCore, saya bingung memilih Press Release atau Advertorial.")} />
  </KenaliPage>;
}
