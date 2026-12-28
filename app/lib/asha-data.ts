import "server-only";
import type { Banner } from "../components/FareBoard";
import { PLANS, PLAN_NOTE } from "./plans";
import { CATALOG_API, getCatalog, rupiah, type CatalogMedia } from "./catalog";
import { PAGE_OVERRIDES } from "./content";
import { asksPress, pressFacts } from "./dewan-pers";
import { asksScope, findMedia, mediaFacts, scopeFacts, type MediaResult, type Turn } from "./media-intent";
import { SERVICE_LINKS } from "./nav";
import { STATS } from "./proof";
import { ADDRESS, HOME_FAQ, INSTAGRAM_HANDLE, SEO } from "./seo";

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
  { title: "Fitur Reputasi di CorePR", keys: "reputasi pantau monitoring kata kunci sentimen kompetitor berita brand penanganan isu krisis berita negatif juru bicara pernyataan klarifikasi", link: LINK.harga,
    text: "Menu Reputasi memantau berita di media online berdasarkan kata kunci dan menandai sentimennya. Menu ini ada di paket Business, Professional, dan Custom, tidak ada di Starter. Perbandingan dengan Kompetitor hanya ada di Professional dan Custom. Di dalamnya ada Penanganan Isu: berita negatif bisa dijadikan isu dengan tingkat bahaya, langkah respons, juru bicara, draf pernyataan singkat dari template, tanya jawab wartawan, perbandingan berita negatif sebelum dan sesudah ditanggapi, kirim ke tim lewat WhatsApp, dan laporan PDF. Isu juga bisa bertujuan menggeser artikel lama dari halaman 1 Google ke halaman 2 atau 3: catat posisi artikel negatif dan artikel penutup yang sudah terbit, lihat kenapa artikel penutup belum naik, dan hitung berapa artikel baru yang masih dibutuhkan. Artikelnya tidak dihapus, posisinya dicatat sendiri, dan hasilnya tidak bisa dijamin karena Google yang menentukan urutannya. Media sosial tidak dipantau di menu ini, dan belum ada peringatan otomatis ke WhatsApp atau email." },
  { title: "Perangkat SEO di CorePR", keys: "seo cek seo google meta title description schema heading robots sitemap audit website halaman pratinjau pencarian backlink dofollow otoritas domain da dr redirect utm kata kunci geser artikel negatif berita negatif turunkan tekan halaman 2 hapus artikel serp", link: LINK.harga,
    text: "CorePR punya menu Perangkat SEO di semua paket. Tempel link satu halaman, lalu keluar skor, keterangan tiap masalah (misalnya Meta Description kepanjangan atau Heading 1 tidak ada), cara memperbaikinya, dan laporan PDF. Jatah cek halaman per hari: Starter 10 kali, Business 25 kali, Professional 50 kali. Ada juga Cek Otoritas Domain (peringkat Majestic Million, umur domain, dan Tier media, bukan DA atau DR), Cek Backlink Massal untuk melihat apakah berita yang tayang memuat link ke website klien, Cek Redirect, Ide Kata Kunci, Kepadatan Kata Kunci, Penghitung Kata, pratinjau Google dan media sosial, serta pembuat schema, robots.txt, redirect 301, dan link UTM. Alat Geser Artikel Negatif membantu menyusun rencana supaya berita negatif turun dari halaman 1 Google: daftar artikelnya, kata kuncinya, catatan posisi tiap minggu, dan langkah seperti merapikan website resmi serta menerbitkan berita positif. Posisinya dicatat sendiri oleh pengguna karena Google melarang pengecekan otomatis. Artikel aslinya tidak terhapus dan hasilnya tidak bisa dijamin. Skornya dihitung CorePR dari isi halaman, bukan nilai resmi Google, dan tidak menjamin peringkat." },
  { title: "Performa Website di CorePR", keys: "performa website google search console gsc klik kemunculan pencarian nama brand trafik dampak berita sebelum sesudah tayang hasil bukti", link: LINK.harga,
    text: "Menu Performa Website di CorePR menampilkan data Google Search Console milik klien: berapa kali website muncul dan diklik di Google, posisi rata-rata, kata yang dicari, dan halaman yang paling sering diklik. Untuk setiap siaran pers yang tayang, CorePR membandingkan pencarian nama brand 28 hari sebelum dan 28 hari sesudahnya, lalu hasilnya bisa diunduh sebagai laporan PDF. Laporannya memuat Executive Insight, yaitu narasi panjang berisi penjelasan angka dan langkah yang disarankan, disusun dari data tanpa AI dan bisa diedit sebelum dicetak. Ada di paket Business (10 website) dan Professional (30 website), tidak ada di Starter. Akun Google yang dihubungkan harus punya akses ke Search Console website itu. CorePR hanya meminta izin membaca, izinnya disimpan terenkripsi, bisa diputus kapan saja, dan datanya tidak dikirim ke AI. Angkanya petunjuk, bukan bukti sebab akibat, karena iklan, acara, atau musim juga bisa berpengaruh. Google Analytics belum bisa dihubungkan." },
  { title: "Fitur ESG di CorePR", keys: "esg csr lingkungan sosial tata kelola keberlanjutan tjsl sustainability aturan undang-undang", link: LINK.harga,
    text: "ESG adalah fitur tambahan di CorePR untuk mencatat program lingkungan, sosial (termasuk CSR), dan tata kelola, lengkap dengan anggaran, foto, dan dokumen. Mencatat program bisa di semua paket. Mulai paket Business ada juga daftar aturan terkait tiap program, daftar hal yang belum terpenuhi, dan laporan ESG PDF. Hasilnya panduan awal, bukan pendapat hukum dan bukan penilaian ESG resmi, jadi tetap perlu dikonfirmasi ke konsultan hukum." },
  { title: "Kirim siaran pers sendiri di CorePR", keys: "naskah unggah upload word pdf google docs tulis ai siaran pers template",
    text: "Di CorePR siaran pers bisa ditulis sendiri, dimulai dari template, dibuatkan draf dengan bantuan AI, atau diambil dari file Word, PDF, dan link Google Docs." },
  { title: "Homeless Media dan Liputan TV", keys: "homeless instagram ig akun sosmed tv televisi liputan stasiun", link: LINK.daftar,
    text: "Selain media online, di CorePR juga bisa memesan posting di akun Homeless Media (akun berita Instagram) dan mengajukan Liputan TV. Homeless Media adalah layanan posting Instagram, bukan press release. Daftar dan harganya ada di dalam aplikasi CorePR, tidak tampil di Katalog Media website." },
  { title: "Yang tidak dikerjakan BrandCore", keys: "hapus berita negatif buzzer bot like komentar followers traffic palsu hoaks jamin garansi",
    text: "BrandCore tidak menghapus berita, tidak menjual buzzer, bot, like, komentar, atau traffic palsu, tidak menjanjikan peringkat di Google, dan tidak melayani berita bohong." },
  { title: "Beda Press Release dan Advertorial", keys: "beda bedanya press release advertorial pilih mana iklan berita garansi link backlink lama tayang peluang kemungkinan persen", link: { label: "Bandingkan keduanya", href: "/press-release-atau-advertorial" },
    text: "Press Release ditulis sebagai berita, 300-400 kata, tanpa link, sekitar 5 hari kerja, dan tidak bergaransi tayang karena redaksi yang memutuskan. Advertorial boleh berisi promosi, umumnya 500-800 kata dengan 2 link dofollow, 1-2 hari kerja, dan bergaransi tayang di sebagian besar media selama isinya sesuai kebijakan redaksi. Peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%. Ketentuan tiap media ada di Detail Katalog Media." },
  { title: "Peluang tayang Press Release dan Advertorial", keys: "peluang kemungkinan persen persentase chance pasti tayang jamin garansi berhasil gagal ditolak kebijakan redaksi judi judol miras minuman keras produk terlarang", link: { label: "Bandingkan keduanya", href: "/press-release-atau-advertorial" },
    text: "Peluang tayang Press Release sekitar 50%, Advertorial sekitar 95%. Angka ini perkiraan, bukan jaminan, karena keputusan akhir ada di redaksi. Press Release dinilai redaksi sebagai berita, jadi bisa tidak dimuat. Advertorial yang ditolak biasanya karena produk atau isinya melanggar kebijakan redaksi, misalnya judi online dan minuman keras. Kalau gagal tayang, klien bisa pindah ke media lain atau dana untuk media itu kembali 100%." },
  { title: "Kalau berita tidak tayang", keys: "tidak tayang gagal ditolak media revisi refund uang kembali dana pengembalian batal", link: { label: "Baca penjelasannya", href: "/kalau-berita-tidak-tayang" },
    text: "Kalau redaksi meminta perubahan, status pesanan jadi Perlu revisi dan materinya diperbaiki. Kalau akhirnya gagal tayang, klien punya dua pilihan di Pesanan Saya. Pertama, tombol Ganti media untuk pindah ke media lain: kalau lebih mahal klien menambah selisihnya, kalau lebih murah sisanya kembali ke klien. Kedua, refund: dana untuk media itu kembali 100%. Tujuan dana mengikuti cara bayar. Pesanan yang dibayar Transfer BCA atau QRIS ditransfer ke rekening klien. Pesanan yang dibayar Kredit Layanan langsung kembali jadi Kredit Layanan, atau ke rekening kalau klien memilihnya. Data rekening diisi di aplikasi, bukan lewat chat. Lama transfernya jangan dijanjikan." },
  { title: "Mendaftarkan media ke katalog BrandCore", keys: "pemilik media daftar media portal website redaksi kerja sama mitra gabung katalog", link: { label: "Untuk pemilik media", href: "/untuk-pemilik-media" },
    text: "Pemilik media online bisa mengajukan medianya lewat WhatsApp. Kirim nama media, alamat website, kontak, layanan, dan harga. Tim BrandCore memeriksa dulu, lalu harga dan cara pembayaran disepakati bersama sebelum media ditampilkan." },
  { title: "Sejak kapan BrandCore berdiri", keys: "berdiri sejak kapan tahun sejarah kisah siapa brandcore profil pandemi umkm brand kecil", link: { label: "Siapa BrandCore", href: "/about" },
    text: "BrandCore berdiri sejak 2020, di awal pandemi, saat kegiatan dan pekerjaan PR pindah ke online. BrandCore ingin brand kecil juga punya kesempatan tampil di media: media bisa dipesan satu per satu dan harganya terlihat sejak awal." },
  { title: "Kontak BrandCore", keys: "kontak hubungi whatsapp wa telepon nomor email cs admin orang manusia sales", link: { label: "Halaman Kontak", href: "/contact" },
    text: "WhatsApp admin: +62 812-8689-7880. Email: info@brandcore.id dan business@brandcore.id. Konsultasi awal gratis. Bisa juga meninggalkan nama dan nomor WhatsApp lewat tombol Minta dihubungi di chat ini." },
  { title: "Alamat dan Instagram BrandCore", keys: "alamat kantor kantornya lokasi lokasinya letak address office location instagram ig medsos sosmed akun resmi", link: { label: "Halaman Kontak", href: "/contact" },
    text: `Alamat BrandCore: ${ADDRESS}. Instagram resmi BrandCore: ${INSTAGRAM_HANDLE}. Jam buka kantor tidak tercantum di website, jadi kalau mau datang, tanyakan dulu ke admin lewat WhatsApp.` }
];

/** Menanyakan alamat atau Instagram milik BrandCore sendiri, bukan mencari media di suatu daerah atau posting Homeless Media. */
const OWN_PLACE = /\b(?:alamat|lokasi|letak|kantor)(?:nya|mu)?\b.*\b(?:brandcore|kantor(?:nya|mu)?|kalian|kamu|mana|bogor)\b|\bbrandcore\b.*\b(?:alamat|lokasi|kantor)(?:nya)?\b|\b(?:office|address)\b/i;
const OWN_INSTAGRAM = /\b(?:instagram|ig|medsos|sosmed)(?:nya|mu)?\b.*\b(?:brandcore|kalian|kamu)\b|\bbrandcore\b.*\b(?:instagram|ig|medsos|sosmed)(?:nya)?\b|^\W*(?:ada |punya |apa )?(?:akun )?(?:instagram|ig)nya\b/i;
const asksOwnContact = (q: string) => !/\b(?:media|berita|liputan|homeless|posting|pasang|iklan|harga)\b/i.test(q) && (OWN_PLACE.test(q) || OWN_INSTAGRAM.test(q));

const PLAN_DOC: Doc = {
  title: "Harga dan isi paket langganan CorePR", keys: "beda bedanya perbedaan harga paket langganan biaya tarif starter business bisnis professional custom bulanan tahunan diskon klien pengguna isi detail dapat didapat fitur lengkap kuota termasuk", link: LINK.harga,
  text: PLANS.map(p => `${p.name} ${p.price}${p.per}: ${p.quota.map(q => q.join(" ")).join(", ")}. ${p.lead} ${p.features.map(([t]) => t).join("; ")}.${p.missing ? ` Belum termasuk: ${p.missing}.` : ""}`).join("\n")
    + `\nDibuatkan AI di Siaran Pers 10 kali per hari di semua paket. Pembayaran tahunan hemat 15%. ${PLAN_NOTE} Perbandingan lengkap ada di halaman CorePR bagian harga.`,
  short: `${PLANS.filter(p => p.per).map(p => `${p.name} ${p.price}${p.per}: ${p.quota.map(q => q.join(" ")).join(", ")}.`).join("\n")}\nReputasi, Performa Website, dan laporan ESG mulai dari Business. Kompetitor mulai dari Professional. Isi lengkap tiap paket ada di halaman harga CorePR.`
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

/** Stasiun TV dan harga liputannya, sama dengan menu Liputan TV di CorePR. */
async function getTvDoc(): Promise<Doc | null> {
  try {
    const res = await fetch(CATALOG_API.replace("public/media-catalog", "media/tv-stations"), { next: { revalidate: 3600 } });
    const list: { name: string; coverage_price: number | null }[] = res.ok ? (await res.json()).stations || [] : [];
    const prices = list.map(x => Number(x.coverage_price)).filter(n => n > 0);
    if (!list.length || !prices.length) return null;
    const range = Math.min(...prices) === Math.max(...prices) ? rupiah(prices[0]) : `${rupiah(Math.min(...prices))} sampai ${rupiah(Math.max(...prices))}`;
    const text = `Liputan di stasiun TV diajukan lewat menu Liputan TV di CorePR. Ada ${list.length} stasiun: ${list.map(x => x.name).join(", ")}. Harga liputan per stasiun ${range}. Redaksi TV yang memutuskan layak tidaknya, dan klien baru bayar setelah jadwal liputannya dikonfirmasi.`;
    return { title: "Liputan TV nasional", keys: "tv televisi stasiun liputan nasional", link: LINK.daftar, text, short: `Buat masuk TV, ada menu Liputan TV di CorePR, Kak. Pilihannya ${list.length} stasiun, misalnya ${list.slice(0, 6).map(x => x.name).join(", ")}. Harganya ${range} per stasiun, dan bayarnya baru setelah jadwal liputannya dikonfirmasi. Acara atau beritanya soal apa?` };
  } catch { return null; }
}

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

export type Knowledge = { facts: string; best: Doc | null; links: AshaLink[]; media: MediaResult<CatalogMedia> | null };

/** `search`: frasa pencarian dari AI kalau daftar media pertama belum sesuai maksud pengunjung. */
export async function gather(question: string, history: Turn[], search?: string): Promise<Knowledge> {
  const [catalog, banner] = await Promise.all([getCatalog(), getBanner()]);
  const previous = [...history].reverse().find(t => t.role === "user")?.text || "";
  const docs = [...OWN, PLAN_DOC, ...FAQ_DOCS];
  if (catalog.length) docs.push(catalogDoc(catalog));
  if (banner) docs.push({
    title: `Promo: ${banner.title}`, keys: "promo diskon murah paket hemat harga media 100",
    text: `${banner.title}: harga normal ${rupiah(Number(banner.original_price))}, harga promo ${rupiah(Number(banner.promo_price))} (${banner.discount_label}). ${banner.footnote}. Klaim lewat WhatsApp admin.`
  });
  const own = !search && asksOwnContact(question);
  const media = own ? null : search ? findMedia(catalog, search) : findMedia(catalog, question, history);
  const ranked = rank(docs, question, previous);
  if (own) {
    const doc = OWN.find(d => d.title === "Alamat dan Instagram BrandCore")!;
    const at = ranked.findIndex(r => r.doc === doc);
    if (at >= 0) ranked.splice(at, 1);
    ranked.unshift({ doc, score: 100 });
  }
  // Soal verifikasi media, penjelasan Dewan Pers selalu dibawa paling depan.
  if (asksPress(question)) ranked.unshift({ doc: { title: "Media terverifikasi Dewan Pers", text: pressFacts(catalog), link: LINK.katalog,
    short: "Media dengan centang hijau di Katalog Media tercatat di daftar resmi Dewan Pers. Administratif artinya dokumen perusahaannya sudah diperiksa, faktual artinya Dewan Pers juga mengecek langsung ke medianya. Media tanpa tanda belum ditemukan di daftar itu, tapi bukan berarti abal-abal." }, score: 99 });
  if (!media && asksScope(question) && catalog.length) ranked.unshift({ score: 98, doc: { title: "Media nasional dan media daerah", text: scopeFacts(catalog), link: LINK.katalog,
    short: "Media nasional pembacanya dari seluruh Indonesia, contohnya detik.com dan kompas.com, jadi pas buat ngenalin brand secara luas. Media daerah fokus ke satu wilayah, jadi pas kalau sasarannya warga di sana. Kakak mau jangkau seluruh Indonesia atau daerah tertentu?" } });
  // TV dan Homeless Media tidak ada di katalog media online, jadi penjelasannya dibawa paling depan.
  if (media && media.kind !== "online") {
    const doc = (media.kind === "tv" ? await getTvDoc() : null) || OWN.find(d => d.title === "Homeless Media dan Liputan TV")!;
    ranked.unshift({ doc, score: 100 });
  }
  const facts: string[] = [];
  if (media) facts.push(mediaFacts(media));
  let size = facts.join("").length;
  for (const { doc } of ranked.slice(0, media?.kind === "online" ? 3 : 7)) {
    const part = `## ${doc.title}\n${doc.text}`;
    if (size + part.length > 5200) continue;
    facts.push(part); size += part.length;
  }
  facts.push(`## BrandCore secara umum\nBrandCore adalah Digital PR Agency di Indonesia. Layanan: ${SERVICE_LINKS.map(s => s.label).join(", ")}, dan aplikasi CorePR. ${STATS[0].value} klien dilayani, jaringan 5.000+ media. WhatsApp admin +62 812-8689-7880.`);
  // Cukup yakin hanya kalau kata pentingnya ada di judul.
  const best = ranked[0] && ranked[0].score >= 6 ? ranked[0].doc : null;
  const links = [media?.kind === "online" ? LINK.katalog : null, best?.link || null].filter((l): l is AshaLink => !!l).filter((l, i, all) => all.findIndex(x => x.href === l.href) === i).slice(0, 2);
  return { facts: facts.join("\n\n"), best, links, media };
}
