import "server-only";
import { PLANS, type Banner } from "../components/FareBoard";
import { CATALOG_API, getCatalog, place, rupiah, type CatalogMedia } from "./catalog";
import { PAGE_OVERRIDES } from "./content";
import { asksPress, pressFacts } from "./dewan-pers";
import { SERVICE_LINKS } from "./nav";
import { STATS } from "./proof";
import { HOME_FAQ, SEO } from "./seo";

/**
 * Data untuk Asha, asisten di website. Sumbernya isi website sendiri (FAQ, halaman layanan, paket), katalog media,
 * dan promo dari CorePR, jadi jawabannya ikut berubah saat datanya berubah.
 * Fakta yang tidak ada di sumber itu ditulis di OWN dan harus dicek dulu ke aplikasi sebelum ditambah.
 */
export type AshaLink = { label: string; href: string };
export type Doc = { title: string; text: string; keys?: string; link?: AshaLink; /** Jawaban singkat bila AI sedang tidak tersedia. */ short?: string };

const LINK = {
  katalog: { label: "Buka Katalog Media", href: "/katalog-media" },
  corepr: { label: "Lihat CorePR", href: "/products/corepr" },
  harga: { label: "Lihat harga CorePR", href: "/products/corepr#harga-corepr" },
  daftar: { label: "Daftar CorePR", href: "https://apps.brandcore.id/register" }
};

const OWN: Doc[] = [
  { title: "Apa itu CorePR", keys: "corepr aplikasi tools fitur dashboard dasbor platform", link: LINK.corepr,
    text: "CorePR adalah aplikasi manajemen PR milik BrandCore. Isinya: menulis dan mengatur siaran pers, memesan publikasi di media, memantau status tayang, mencatat berita yang sudah tayang dari link artikel, memantau pemberitaan brand di media online (menu Reputasi), mengatur klien dan tim, serta mengunduh laporan PDF. Dipakai lewat browser." },
  { title: "Pesan media seperti belanja di marketplace", keys: "marketplace belanja toko keranjang cara pesan order media", link: LINK.katalog,
    text: "Di CorePR, urusan PR jadi seperti belanja di marketplace: pilih media, lihat harganya di depan, masukkan ke keranjang, bayar, lalu pantau statusnya sampai tayang dan unduh laporannya." },
  { title: "Cara bayar di CorePR", keys: "bayar pembayaran transfer qris bca kartu kredit cicil metode payment dana ovo gopay", link: LINK.katalog,
    text: "Pesanan media di CorePR dibayar dengan Transfer BCA, QRIS, atau saldo Kredit Layanan. Untuk Transfer BCA dan QRIS, unggah bukti bayar, lalu admin memeriksanya." },
  { title: "Akun demo CorePR", keys: "demo coba trial percobaan uji akun contoh presentasi lihat dulu",
    text: "Akun demo CorePR berisi data contoh, jadi isi aplikasinya bisa dilihat dulu sebelum berlangganan. Caranya: isi nama dan nomor WhatsApp lewat tombol Minta akun demo di chat ini, lalu tim BrandCore menghubungi dan mengirim aksesnya. Pembelian dan pembayaran tidak bisa dilakukan di akun demo." },
  { title: "Fitur Reputasi di CorePR", keys: "reputasi pantau monitoring kata kunci sentimen kompetitor berita brand", link: LINK.harga,
    text: "Menu Reputasi memantau berita di media online berdasarkan kata kunci dan menandai sentimennya. Menu ini ada di paket Business, Professional, dan Custom, tidak ada di Starter. Perbandingan dengan Kompetitor hanya ada di Professional dan Custom. Media sosial tidak dipantau di menu ini." },
  { title: "Fitur ESG di CorePR", keys: "esg csr lingkungan sosial tata kelola keberlanjutan tjsl sustainability aturan undang-undang", link: LINK.harga,
    text: "ESG adalah fitur tambahan di CorePR untuk mencatat program lingkungan, sosial (termasuk CSR), dan tata kelola, lengkap dengan anggaran, foto, dan dokumen. Mencatat program bisa di semua paket. Mulai paket Business ada juga daftar aturan terkait tiap program, daftar hal yang belum terpenuhi, dan laporan ESG PDF. Hasilnya panduan awal, bukan pendapat hukum dan bukan penilaian ESG resmi, jadi tetap perlu dikonfirmasi ke konsultan hukum." },
  { title: "Kirim siaran pers sendiri di CorePR", keys: "naskah unggah upload word pdf google docs tulis ai siaran pers template",
    text: "Di CorePR siaran pers bisa ditulis sendiri, dimulai dari template, dibuatkan draf dengan bantuan AI, atau diambil dari file Word, PDF, dan link Google Docs." },
  { title: "Homeless Media dan Liputan TV", keys: "homeless instagram ig akun sosmed tv televisi liputan stasiun", link: LINK.daftar,
    text: "Selain media online, di CorePR juga bisa memesan posting di akun Homeless Media (akun berita Instagram) dan mengajukan Liputan TV. Homeless Media adalah layanan posting Instagram, bukan press release. Daftar dan harganya ada di dalam aplikasi CorePR, tidak tampil di Katalog Media website." },
  { title: "Yang tidak dikerjakan BrandCore", keys: "hapus berita negatif buzzer bot like komentar followers traffic palsu hoaks jamin garansi",
    text: "BrandCore tidak menghapus berita, tidak menjual buzzer, bot, like, komentar, atau traffic palsu, tidak menjanjikan peringkat di Google, dan tidak melayani berita bohong." },
  { title: "Beda Press Release dan Advertorial", keys: "beda bedanya press release advertorial pilih mana iklan berita garansi link backlink lama tayang", link: { label: "Bandingkan keduanya", href: "/press-release-atau-advertorial" },
    text: "Press Release ditulis sebagai berita, 300-400 kata, tanpa link, sekitar 5 hari kerja, dan tidak bergaransi tayang karena redaksi yang memutuskan. Advertorial boleh berisi promosi, umumnya 500-800 kata dengan 2 link dofollow, 1-2 hari kerja, dan bergaransi tayang di sebagian besar media. Ketentuan tiap media ada di Detail Katalog Media." },
  { title: "Kalau berita tidak tayang", keys: "tidak tayang gagal ditolak media revisi refund uang kembali dana pengembalian batal", link: { label: "Baca penjelasannya", href: "/kalau-berita-tidak-tayang" },
    text: "Kalau redaksi meminta perubahan, status pesanan jadi Perlu revisi dan materinya diperbaiki. Kalau akhirnya gagal tayang, klien punya dua pilihan di Pesanan Saya. Pertama, tombol Ganti media untuk pindah ke media lain: kalau lebih mahal klien menambah selisihnya, kalau lebih murah sisanya kembali ke klien. Kedua, refund: dana untuk media itu kembali 100%. Tujuan dana mengikuti cara bayar. Pesanan yang dibayar Transfer BCA atau QRIS ditransfer ke rekening klien. Pesanan yang dibayar Kredit Layanan langsung kembali jadi Kredit Layanan, atau ke rekening kalau klien memilihnya. Data rekening diisi di aplikasi, bukan lewat chat. Lama transfernya jangan dijanjikan." },
  { title: "Mendaftarkan media ke katalog BrandCore", keys: "pemilik media daftar media portal website redaksi kerja sama mitra gabung katalog", link: { label: "Untuk pemilik media", href: "/untuk-pemilik-media" },
    text: "Pemilik media online bisa mengajukan medianya lewat WhatsApp. Kirim nama media, alamat website, kontak, layanan, dan harga. Tim BrandCore memeriksa dulu, lalu harga dan cara pembayaran disepakati bersama sebelum media ditampilkan." },
  { title: "Sejak kapan BrandCore berdiri", keys: "berdiri sejak kapan tahun sejarah kisah siapa brandcore profil pandemi umkm brand kecil", link: { label: "Siapa BrandCore", href: "/about" },
    text: "BrandCore berdiri sejak 2020, di awal pandemi, saat kegiatan dan pekerjaan PR pindah ke online. BrandCore ingin brand kecil juga punya kesempatan tampil di media: media bisa dipesan satu per satu dan harganya terlihat sejak awal." },
  { title: "Kontak BrandCore", keys: "kontak hubungi whatsapp wa telepon nomor email alamat kantor cs admin orang manusia sales",
    text: "WhatsApp admin: +62 812-8689-7880. Email: info@brandcore.id dan business@brandcore.id. Konsultasi awal gratis. Bisa juga meninggalkan nama dan nomor WhatsApp lewat tombol Minta dihubungi di chat ini. Alamat kantor belum ada di website." }
];

const PLAN_DOC: Doc = {
  title: "Harga paket langganan CorePR", keys: "harga paket langganan biaya tarif starter business bisnis professional custom bulanan tahunan diskon klien pengguna", link: LINK.harga,
  text: PLANS.map(p => `${p.name} ${p.price}${p.per}: ${p.for}. ${p.items.map(([t]) => t).join("; ")}.`).join("\n") + "\nPembayaran tahunan hemat 15%. Paket langganan CorePR terpisah dari biaya publikasi di media."
};

const FAQ_DOCS: Doc[] = [
  ...HOME_FAQ.map(f => ({ title: f.q, text: f.a })),
  ...Object.entries(SEO).flatMap(([path, page]) => (page.faq || []).map(f => ({ title: f.q, text: f.a, link: { label: page.name, href: `/${path}` } }))),
  ...Object.entries(PAGE_OVERRIDES).filter(([path]) => /^(jasa|industries)/.test(path)).flatMap(([path, page]) => page.sections.map(s => ({
    title: s.heading, keys: SEO[path]?.name, link: { label: SEO[path]?.name || page.eyebrow, href: `/${path}` },
    text: [s.body, ...(s.items || []).map(x => `- ${x}`), ...(s.steps || []).map((x, i) => `${i + 1}. ${x}`)].join("\n")
  }))),
  ...SERVICE_LINKS.map(s => ({ title: s.label, text: SEO[s.href.slice(1)]?.description || s.desc, link: { label: s.label, href: s.href } }))
];

async function getBanner(): Promise<Banner | null> {
  try {
    const res = await fetch(CATALOG_API.replace("media-catalog", "website-banner"), { next: { revalidate: 600 } });
    return res.ok ? (await res.json()).banner || null : null;
  } catch { return null; }
}

/* ---------- Mencari isi yang cocok ---------- */
const STOP = new Set("yang dan di ke dari untuk apa apakah ada itu ini saya aku kamu kami anda kak kakak bisa dong ya sih nih kalau kalo gimana bagaimana berapa mau ingin dengan atau pada dalam juga saja aja the a an is are how what do you i tolong mohon min nggak gak tidak bukan lebih paling mana brandcore".split(" "));
const SAME: Record<string, string> = { much: "harga", pricing: "harga", pay: "bayar", biaya: "harga", tarif: "harga", price: "harga", cost: "harga", budget: "harga", rilis: "release", siaran: "release", pers: "release", press: "release", pr: "release", lama: "waktu", cepat: "waktu", terbit: "tayang", publikasi: "tayang", pesan: "order", beli: "order", memesan: "order", pesen: "order", pantau: "monitoring", memantau: "monitoring", pembayaran: "bayar", membayar: "bayar", payment: "bayar", nyoba: "coba", mencoba: "coba", nulis: "tulis", menulis: "tulis", penulisan: "tulis", bikin: "tulis" };
export const words = (s: string) => (s.toLowerCase().normalize("NFKD").match(/[a-z0-9]+/g) || []).filter(w => !STOP.has(w)).map(w => SAME[w] || w);

function rank(docs: Doc[], question: string, previous: string) {
  const bags = docs.map(d => ({ d, head: new Set(words(`${d.title} ${d.keys || ""}`)), body: new Set(words(d.text)) }));
  const weight = (w: string) => Math.log(1 + docs.length / (1 + bags.filter(b => b.head.has(w) || b.body.has(w)).length));
  const terms = new Map<string, number>();
  for (const w of words(previous)) terms.set(w, .35);
  for (const w of words(question)) terms.set(w, 1);
  return bags.map(({ d, head, body }) => {
    let score = 0;
    for (const [w, k] of terms) score += k * weight(w) * (head.has(w) ? 3 : body.has(w) ? 1 : 0);
    return { doc: d, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}

/* ---------- Katalog media ---------- */
/** Nama yang juga kata sehari-hari atau nama daerah: baru dianggap media kalau ditulis lengkap, misalnya "bisnis.com". */
const COMMON = new Set("berita media indonesia online news koran harian portal suara network group rakyat daily today post press kota publik informasi bola grid mobil warta kabar jurnal nasional teknologi ekonomi bisnis channel global viral tabloid the new and star morning live tekno sport hukum politik kesehatan wisata kuliner investor properti industri pemerintah pena swa id co dev fun express kurir center info data asia harga tayang paket daftar jakarta jatim jateng jabar nusantara aktual akurat apac benar canggih dream edisi goal kilas mengerti modest pantau paradigma pedoman rilis reportase sorot skor strategi tagar tambang telisik terkenal times topmedia ulasan jurnalis konteks sea have headline south fin opsi parenting insting institut jawa tengah esports esensi duta hallo landbank signal tribune trend orbit otorider dailyklik dream host faktual".split(" "));
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** "kompas.com" jadi "kompas"; subdomain seperti "sport.detik.com" tidak punya nama pendek. */
const stem = (domain: string) => { const p = domain.toLowerCase().split("."); return p.length === 2 || (p.length === 3 && /^(co|or|go|ac|web|my)$/.test(p[1])) ? squash(p[0]) : ""; };

function amount(text: string): number | null {
  const m = text.match(/(\d+(?:[.,]\d+)*)\s*(ribu|rb|k|juta|jt)?\b/i);
  if (!m) return null;
  const unit = /^(juta|jt)$/i.test(m[2] || "") ? 1e6 : m[2] ? 1e3 : 1;
  const value = unit > 1 ? Number(m[1].replace(",", ".")) * unit : Number(m[1].replace(/\D/g, ""));
  return Number.isFinite(value) && value >= 100_000 ? value : null;
}

export type MediaResult = { items: CatalogMedia[]; label: string; budget: number | null; named: boolean };
function searchMedia(catalog: CatalogMedia[], text: string, latest = text): MediaResult | null {
  const tokens = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const regions = [...new Set(catalog.map(m => m.region).filter((r): r is string => !!r))];
  const regionNames = new Set(regions.map(squash));
  const grams = new Set<string>();
  for (let i = 0; i < tokens.length; i++) for (let n = 1; n <= 4 && i + n <= tokens.length; n++) {
    const g = tokens.slice(i, i + n).join("");
    if (n > 1 || (g.length > 2 && !COMMON.has(g) && !STOP.has(g) && !regionNames.has(g))) grams.add(g);
  }
  const named = catalog.filter(m => [squash(m.domain), squash(m.name), stem(m.domain)].some(k => k.length > 2 && !COMMON.has(k) && !regionNames.has(k) && grams.has(k)));
  if (named.length) return { items: named.slice(0, 4), label: "media yang ditanyakan", budget: null, named: true };

  if (!/\b(media|portal|press ?release|siaran pers|rilis|advertorial|tier|publikasi|tayang|budget|bajet|anggaran|dewan ?pers|ter?verifikasi)\b/i.test(text)) return null;
  const tier = text.match(/\btier\s*([1-4])\b/i)?.[1];
  const area = text.toLowerCase();
  // Wilayah di pertanyaan terbaru didahulukan ("yang di Bali?" setelah menanyakan Bandung).
  const inText = (r: string, t: string) => new RegExp(`\\b${r.toLowerCase().replace(/[^a-z ]/g, ".")}\\b`).test(t);
  const region = regions.filter(r => inText(r, area)).sort((a, b) => Number(inText(b, latest.toLowerCase())) - Number(inText(a, latest.toLowerCase())) || b.length - a.length)[0];
  const money = text.match(/\b(?:budget|bajet|anggaran|dana|maks\w*|max|di ?bawah|kurang dari|modal|punya|cuma)\b[^\d]{0,20}(?:rp\.?\s*)?(\d[\d.,]*\s*(?:ribu|rb|k|juta|jt)?)/i)?.[1];
  const budget = money ? amount(money) : null;
  const cheap = /\b(murah|termurah|hemat|terjangkau|cheap\w*)\b/i.test(text);
  const top = /\b(traffic|trafik|terbesar|besar|populer|terkenal|ternama|top|nasional|rekomendasi|saran\w*|cocok|bagus)\b/i.test(text);
  // "Apa itu", "apa bedanya", dan "yang belum terverifikasi" bukan permintaan daftar media terverifikasi.
  const press = asksPress(text) && !/\b(apa itu|apa sih|arti(?:nya)?|maksud(?:nya)?|beda(?:nya)?|kenapa|mengapa|(?:tidak|belum|nggak|gak|ga|enggak|bukan|tanpa|non) ?-?(?:ter)?verifikasi|what is|difference|why)\b/i.test(text);
  const wanted = !press ? null : /\bfaktual\b/i.test(text) && !/\badministra/i.test(text) ? "faktual" : /\badministra/i.test(text) && !/\bfaktual\b/i.test(text) ? "administratif" : null;
  if (!tier && !region && !budget && !cheap && !top && !press) return null;
  const adv = /\badvertorial\b/i.test(text), umkm = /\bumkm\b/i.test(text);
  const cost = (m: CatalogMedia) => umkm ? m.umkm : adv ? m.adv : m.pr;
  const found = catalog.filter(m => cost(m) != null && (!tier || m.tier === `Tier ${tier}`) && (!region || m.region === region) && (!budget || cost(m)! <= budget) && (!press || (wanted ? m.dp === wanted : !!m.dp)));
  if (cheap) found.sort((a, b) => cost(a)! - cost(b)! || (b.traffic || 0) - (a.traffic || 0));
  const service = umkm ? "Advertorial UMKM" : adv ? "Advertorial" : "Press Release";
  const label = `media dengan harga ${service}${tier ? `, Tier ${tier}` : ""}${region ? `, wilayah ${region}` : ""}${budget ? `, maksimal ${rupiah(budget)} per media` : ""}${press ? `, terverifikasi Dewan Pers${wanted ? ` (${wanted})` : ""}` : ""}, diurutkan dari ${cheap ? "harga termurah" : "Traffic terbesar"}`;
  return { items: found.slice(0, 4), label: `${found.length} ${label}`, budget, named: false };
}

const mediaLine = (m: CatalogMedia) => `- ${m.name} (${m.domain}), ${m.tier}, ${place(m)}: Press Release ${m.pr != null ? rupiah(m.pr) : "belum tersedia"}; Advertorial ${m.adv != null ? rupiah(m.adv) : "belum tersedia"}${m.advWas != null ? ` (harga normal ${rupiah(m.advWas)})` : ""}${m.umkm != null ? `; Advertorial UMKM ${rupiah(m.umkm)}` : ""}${m.traffic != null ? `; Traffic ${m.traffic.toLocaleString("id-ID")} per bulan` : ""}${m.da != null ? `; DA ${m.da}` : ""}${m.dr != null ? `; DR ${m.dr}` : ""}${m.dp ? `; terverifikasi Dewan Pers (${m.dp})` : "; belum ditemukan di daftar Dewan Pers"}`;

function catalogDoc(catalog: CatalogMedia[]): Doc {
  const range = (v: number[]) => v.length ? `${rupiah(Math.min(...v))} sampai ${rupiah(Math.max(...v))}` : "belum tersedia";
  const list = (get: (m: CatalogMedia) => number | null, tier?: string) => catalog.filter(m => !tier || m.tier === tier).map(get).filter((v): v is number => v != null);
  return {
    title: "Ringkasan Katalog Media", keys: "katalog media harga release advertorial jumlah daftar tier berapa", link: LINK.katalog,
    text: `Katalog Media menampilkan ${catalog.length.toLocaleString("id-ID")} media online yang bisa langsung dipesan. Jaringan distribusi BrandCore 5.000+ media; yang belum ada di katalog bisa ditanyakan ke tim.\nHarga Press Release per media: ${range(list(m => m.pr))}. Harga Advertorial per media: ${range(list(m => m.adv))}.\n`
      + ["Tier 1", "Tier 2", "Tier 3", "Tier 4"].map(t => `${t}: ${catalog.filter(m => m.tier === t).length.toLocaleString("id-ID")} media, Press Release ${range(list(m => m.pr, t))}`).join("\n")
      + "\nTier 1 adalah kelompok media paling besar. Pesan lewat tombol Beli di Katalog Media, lalu lanjut di CorePR."
  };
}

export type Knowledge = { facts: string; best: Doc | null; links: AshaLink[]; media: MediaResult | null };

export async function gather(question: string, previous: string): Promise<Knowledge> {
  const [catalog, banner] = await Promise.all([getCatalog(), getBanner()]);
  const docs = [...OWN, PLAN_DOC, ...FAQ_DOCS];
  if (catalog.length) docs.push(catalogDoc(catalog));
  if (banner) docs.push({
    title: `Promo: ${banner.title}`, keys: "promo diskon murah paket hemat harga media 100",
    text: `${banner.title}: harga normal ${rupiah(Number(banner.original_price))}, harga promo ${rupiah(Number(banner.promo_price))} (${banner.discount_label}). ${banner.footnote}. Klaim lewat WhatsApp admin.`
  });
  // Pertanyaan lanjutan yang pendek ("yang di Bandung?") dibaca bersama pertanyaan sebelumnya.
  const media = searchMedia(catalog, question) || (previous && words(question).length <= 4 ? searchMedia(catalog, `${previous} ${question}`, question) : null);
  const ranked = rank(docs, question, previous);
  // Soal verifikasi media, penjelasan Dewan Pers selalu dibawa paling depan.
  if (asksPress(question)) ranked.unshift({ doc: { title: "Media terverifikasi Dewan Pers", text: pressFacts(catalog), link: LINK.katalog,
    short: "Media dengan centang hijau di Katalog Media tercatat di daftar resmi Dewan Pers. Administratif artinya dokumen perusahaannya sudah diperiksa, faktual artinya Dewan Pers juga mengecek langsung ke medianya. Media tanpa tanda belum ditemukan di daftar itu, tapi bukan berarti abal-abal." }, score: 99 });
  const facts: string[] = [];
  if (media) facts.push(`## Hasil pencarian katalog: ${media.label}\n${media.items.map(mediaLine).join("\n") || "Tidak ada media yang cocok di katalog."}${media.budget ? `\nAnggaran yang disebut pengunjung: ${rupiah(media.budget)}.` : ""}`);
  let size = facts.join("").length;
  for (const { doc } of ranked.slice(0, 7)) {
    const part = `## ${doc.title}\n${doc.text}`;
    if (size + part.length > 4800) continue;
    facts.push(part); size += part.length;
  }
  facts.push(`## BrandCore secara umum\nBrandCore adalah Digital PR Agency di Indonesia. Layanan: ${SERVICE_LINKS.map(s => s.label).join(", ")}, dan aplikasi CorePR. ${STATS[0].value} klien dilayani, jaringan 5.000+ media. WhatsApp admin +62 812-8689-7880.`);
  // Cukup yakin hanya kalau kata pentingnya ada di judul.
  const best = ranked[0] && ranked[0].score >= 6 ? ranked[0].doc : null;
  const links = [media ? LINK.katalog : null, best?.link || null].filter((l): l is AshaLink => !!l).filter((l, i, all) => all.findIndex(x => x.href === l.href) === i).slice(0, 2);
  return { facts: facts.join("\n\n"), best, links, media };
}
