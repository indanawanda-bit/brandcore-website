// Memahami maksud pertanyaan soal media, dipakai Asha di website, aplikasi klien, dan admin.
// Isinya SAMA di dua repo: app/lib/media-intent.ts (brandcore-website) dan lib/media-intent.ts (pr-intelligence-platform).
// Aturan utama:
// 1. Kategori dibaca lebih dulu daripada nama. "Media nasional" = berskala nasional, walaupun ada media bernama Media Nasional.
//    Nama yang seluruhnya kata umum baru dianggap nama kalau ditulis sebagai alamat situs, dalam tanda kutip, atau setelah "bernama".
// 2. Percakapan sebelumnya ikut dibaca: "yang di Bandung?" melanjutkan pencarian sebelumnya, "bukan begitu" mengoreksinya.
// 3. Jawaban yang baru saja dikoreksi tidak diulang. Kalau hasilnya tetap sama, Asha bertanya balik.
import { asksPress } from "./dewan-pers";

export type MediaRow = {
  id: string; name: string; domain: string; tier: string; category: string; region: string | null;
  da: number | null; dr: number | null; traffic: number | null;
  pr: number | null; adv: number | null; advWas: number | null; umkm: number | null;
  dp?: "faktual" | "administratif" | null;
};
/** `media`: nama media di kartu yang tampil bersama jawaban itu. */
export type Turn = { role: "user" | "assistant"; text: string; media?: string[] };
type Service = "pr" | "adv" | "umkm";
type Filter = {
  scope?: "nasional" | "daerah"; regions?: string[]; place?: string; tier?: string; budget?: number; below?: { name: string; price: number };
  sort?: "murah" | "besar"; service?: Service; dp?: "any" | "faktual" | "administratif"; topic?: string;
};
type Kind = "online" | "tv" | "homeless";
export type MediaResult<M extends MediaRow = MediaRow> = {
  kind: Kind;
  /** Kartu yang ditampilkan. */
  items: M[];
  /** Pilihan untuk AI, lebih banyak daripada kartunya. */
  more: M[];
  /** Nama dan harga pilihan berikutnya, cukup disebut singkat. */
  others: M[];
  total: number;
  named: boolean;
  /** Hasil pencarian dalam kalimat, misalnya "media berskala nasional, Tier 1". */
  label: string;
  filter: Filter;
  /** Pengguna sedang mengoreksi jawaban sebelumnya. */
  correction: boolean;
  /** Tidak ada hal baru untuk ditunjukkan: tanya balik, jangan mengulang. */
  unclear: boolean;
};

export const rupiah = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");
const count = (n: number) => n.toLocaleString("id-ID");
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** "kompas.com" jadi "kompas"; subdomain seperti "sport.detik.com" tidak punya nama pendek. */
const stem = (domain: string) => { const p = domain.toLowerCase().split("."); return p.length === 2 || (p.length === 3 && /^(co|or|go|ac|web|my)$/.test(p[1])) ? squash(p[0]) : ""; };

/** Media daerah tercatat di wilayah tertentu. Media nasional berbasis di Jakarta atau tanpa wilayah khusus. */
export const isNational = (m: Pick<MediaRow, "category" | "region">) => !/regional|daerah|lokal/i.test(m.category || "") && (!m.region || m.region === "Jakarta");
const placeOf = (m: MediaRow) => isNational(m) ? "Nasional" : m.region || "Daerah";

/* ---------- Kata ---------- */
const STOP = new Set("yang dan di ke dari untuk apa apakah ada itu ini saya aku kamu kami anda kak kakak bisa dong ya sih nih kalau kalo gimana bagaimana berapa mau ingin dengan atau pada dalam juga saja aja the a an is are how what do you i tolong mohon min nggak gak tidak bukan lebih paling mana brandcore".split(" "));
/** Kata sehari-hari yang sendirian tidak dianggap nama media; "bisnis.com" yang ditulis lengkap tetap dikenali. */
const COMMON = new Set("berita media indonesia online news koran harian portal suara network group rakyat daily today post press kota publik informasi bola grid mobil warta kabar jurnal nasional teknologi ekonomi bisnis channel global viral tabloid the new and star morning live tekno sport hukum politik kesehatan wisata kuliner investor properti industri pemerintah pena swa id co dev fun express kurir center info data asia harga tayang paket daftar jakarta jatim jateng jabar nusantara aktual akurat apac benar canggih dream edisi goal kilas mengerti modest pantau paradigma pedoman rilis reportase sorot skor strategi tagar tambang telisik terkenal times topmedia ulasan jurnalis konteks sea have headline south fin opsi parenting insting institut jawa tengah esports esensi duta hallo landbank signal tribune trend orbit otorider dailyklik host faktual".split(" "));
/** Kata kategori. Gabungan yang seluruhnya kata seperti ini ("media nasional", "kabar daerah", "media Bali") dibaca sebagai kategori. */
const CATEGORY = new Set("media portal berita kabar info koran surat situs website online daring digital siber news nasional national daerah lokal regional kota provinsi wilayah skala berskala terkini terbaru harian populer terkenal besar kecil murah mahal bagus cocok resmi terpercaya terverifikasi verifikasi tv televisi radio ekonomi bisnis politik hukum olahraga teknologi otomotif kesehatan pendidikan wisata kuliner properti gaya hidup umkm bumn publik harga paket tayang rilis pers press release advertorial tier".split(" "));
const NEGATE = /^(bukan|bukannya|jangan|selain|kecuali|tanpa|hindari|not|except|without|non|nggak|gak|ga|enggak|tidak)$/;
const FILLER = /^(yang|yg|mau|cuma|hanya|media|portal|dari|di|skala|berskala|level|tingkat|namanya|nama|pakai|pake|perlu|butuh|the|a|si)$/;

/* ---------- Wilayah ---------- */
const GROUPS: [RegExp, string, string[]][] = [
  [/\b(?:jawa barat|jabar)\b/, "Jawa Barat", ["Jawa Barat", "Bandung", "Bogor", "Bekasi"]],
  [/\b(?:jawa timur|jatim|surabaya|sidoarjo)\b/, "Jawa Timur", ["Jawa Timur", "Malang", "Madura", "Jombang", "Jember", "Banyuwangi", "Mojokerto", "Tulungagung"]],
  [/\b(?:jawa tengah|jateng|semarang)\b/, "Jawa Tengah", ["Jawa Tengah", "Solo", "Kudus"]],
  [/\b(?:jogja|jogjakarta|yogya|diy)\b/, "Yogyakarta", ["Yogyakarta"]],
  [/\bbanten\b/, "Banten", ["Banten", "Tangerang", "Tangerang Selatan", "Tangerang, Banten"]],
  [/\bjabodetabek\b/, "Jabodetabek", ["Jakarta", "Bogor", "Bekasi", "Tangerang", "Tangerang Selatan", "Tangerang, Banten"]],
  [/\b(?:tangsel)\b/, "Tangerang Selatan", ["Tangerang Selatan"]],
  [/\b(?:sumatera utara|sumatra utara|sumut)\b/, "Sumatera Utara", ["Medan"]],
  [/\b(?:sumatera barat|sumatra barat|sumbar)\b/, "Sumatera Barat", ["Padang"]],
  [/\b(?:sumatera selatan|sumatra selatan|sumsel)\b/, "Sumatera Selatan", ["Palembang"]],
  [/\b(?:kepulauan riau|kepri)\b/, "Kepulauan Riau", ["Kepulauan Riau", "Batam", "Karimun"]],
  [/\b(?:sulawesi selatan|sulsel)\b/, "Sulawesi Selatan", ["Makassar", "Bulukumba"]],
  [/\b(?:sulawesi tengah|sulteng)\b/, "Sulawesi Tengah", ["Palu"]],
  [/\b(?:sulawesi tenggara|sultra)\b/, "Sulawesi Tenggara", ["Sulawesi Tenggara", "Kendari"]],
  [/\b(?:sulawesi utara|sulut)\b/, "Sulawesi Utara", ["Sulawesi Utara", "Manado"]],
  [/\b(?:kalimantan barat|kalbar)\b/, "Kalimantan Barat", ["Kalimantan Barat", "Pontianak"]],
  [/\b(?:kalimantan selatan|kalsel)\b/, "Kalimantan Selatan", ["Banjarmasin"]],
  [/\b(?:kalimantan timur|kaltim|samarinda)\b/, "Kalimantan Timur", ["Kalimantan Timur", "Balikpapan"]],
  [/\b(?:nusa tenggara barat|ntb)\b/, "Nusa Tenggara Barat", ["Nusa Tenggara Barat", "Lombok"]],
  [/\b(?:nusa tenggara timur|ntt)\b/, "Nusa Tenggara Timur", ["Nusa Tenggara Timur", "Flores"]],
  [/\b(?:sumatera|sumatra)\b/, "Sumatera", ["Sumatera", "Medan", "Padang", "Palembang", "Riau", "Kepulauan Riau", "Batam", "Karimun", "Jambi", "Lampung", "Aceh", "Bengkulu", "Bangka Belitung"]],
  [/\bkalimantan\b/, "Kalimantan", ["Kalimantan", "Kalimantan Barat", "Kalimantan Timur", "Kalimantan Tengah", "Kalimantan Utara", "Pontianak", "Banjarmasin", "Balikpapan"]],
  [/\bsulawesi\b/, "Sulawesi", ["Sulawesi Utara", "Sulawesi Barat", "Sulawesi Tenggara", "Makassar", "Bulukumba", "Palu", "Kendari", "Manado"]],
];
const plainText = (s: string) => ` ${s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;

/* ---------- Indeks katalog ---------- */
type Index = { keys: Map<string, MediaRow[]>; regions: string[]; regionWords: Set<string>; regionNames: Set<string> };
const indexes = new WeakMap<object, Index>();
function indexOf(catalog: MediaRow[]): Index {
  const old = indexes.get(catalog);
  if (old) return old;
  const regions = [...new Set(catalog.map(m => m.region).filter((r): r is string => !!r))].sort((a, b) => b.length - a.length);
  const keys = new Map<string, MediaRow[]>();
  for (const m of catalog) for (const k of new Set([squash(m.domain), squash(m.name), stem(m.domain)])) if (k.length > 2) keys.set(k, [...(keys.get(k) || []), m]);
  const index = { keys, regions, regionNames: new Set([...regions, ...GROUPS.map(g => g[1])].map(squash)), regionWords: new Set([...regions, ...GROUPS.map(g => g[1])].flatMap(r => r.toLowerCase().match(/[a-z]+/g) || [])) };
  indexes.set(catalog, index);
  return index;
}

/** Kata di posisi `at` didahului penolakan? "bukan yang daerah", "selain detik". */
function negated(tokens: string[], at: number): boolean {
  for (let i = at - 1; i >= 0 && i >= at - 4; i--) { if (NEGATE.test(tokens[i])) return true; if (!FILLER.test(tokens[i])) return false; }
  return false;
}

function namesIn(index: Index, text: string): { named: MediaRow[]; rejected: MediaRow[] } {
  const named = new Set<MediaRow>(), rejected = new Set<MediaRow>();
  const quoted = new Set([...text.matchAll(/["“”']([^"“”']{3,60})["“”']/g)].map(m => squash(m[1])));
  // Nama tidak menyeberangi koma atau titik akhir kalimat.
  for (const part of text.toLowerCase().split(/[,;:!?()\n]|\.(?=\s|$)/)) {
    const t = part.match(/[a-z0-9]+/g) || [];
    const taken = new Set<number>();
    for (let n = 4; n >= 1; n--) for (let i = 0; i + n <= t.length; i++) {
      const words = t.slice(i, i + n), gram = words.join(""), hit = index.keys.get(gram);
      if (!hit || words.some((_, k) => taken.has(i + k))) continue;
      const sure = quoted.has(gram) || /^(bernama|namanya)$/.test(t[i - 1] || "");
      if (!sure && (n > 1 ? words.every(w => CATEGORY.has(w) || STOP.has(w) || index.regionWords.has(w)) : COMMON.has(gram) || CATEGORY.has(gram) || STOP.has(gram) || index.regionNames.has(gram))) continue;
      words.forEach((_, k) => taken.add(i + k));
      for (const m of hit) (negated(t, i) ? rejected : named).add(m);
    }
  }
  for (const m of rejected) named.delete(m);
  return { named: [...named], rejected: [...rejected] };
}

function amount(text: string): number | null {
  const m = text.match(/(\d+(?:[.,]\d+)*)\s*(ribu|rb|k|juta|jt)?\b/i);
  if (!m) return null;
  const unit = /^(juta|jt)$/i.test(m[2] || "") ? 1e6 : m[2] ? 1e3 : 1;
  const value = unit > 1 ? Number(m[1].replace(",", ".")) * unit : Number(m[1].replace(/\D/g, ""));
  return Number.isFinite(value) && value >= 100_000 ? value : null;
}

/* ---------- Satu kalimat ---------- */
const CORRECT = /^\s*(?:(?:eh|lho|loh|lah|ih|duh|aduh|kak|asha|ya)[\s,]+)*(?:bukan|salah|keliru|nggak|gak|ga|enggak|tidak|no|nope|wrong)\b|\b(?:bukan (?:begitu|gitu|itu|yang itu|nama)|maksud(?:nya|ku| aku| saya| gue)|salah (?:paham|tangkap|ngerti)|itu (?:kan |cuma |hanya )?nama|(?:nggak|gak|ga|tidak|enggak) (?:nyambung|sesuai|paham|ngerti)|kok (?:itu|malah|masih|gitu)|i mean|not (?:that|what))\b/i;
const MORE = /\b(yang lain(?:nya)?|media lain(?:nya)?|lainnya|ada lagi|apa lagi|selain (?:itu|ini)|(?:opsi|pilihan|alternatif) lain|lagi dong|others?|more options)\b/i;
/** Menanyakan arti atau alasannya, bukan minta daftar. "Maksudnya media nasional" adalah koreksi, bukan pertanyaan arti. */
const EXPLAIN = /\b(apa itu|apa sih|arti(?:nya)?|apa maksud(?:nya)?|maksud(?:nya)? apa|(?:apa )?(?:beda|bedanya|perbedaan)|kenapa|mengapa|what is|difference|why)\b/i;
const SUBJECT = /\b(media|portal|koran|press ?release|siaran pers|rilis|advertorial|tier|publikasi\w*|tayang\w*|budget|bajet|anggaran|dewan ?pers|ter?verifikasi|skala nasional|berskala)\b/i;
/** Kata "murah" atau "cocok" di sini soal paket atau menu, bukan soal media. */
const OTHER = /\b(paket\w*|langganan|starter|business|professional|corepr|demo|invoice|quotation|klien\w*|laporan\w*|esg|reputasi|kata kunci|kompetitor|pesanan\w*|saldo|kredit)\b/i;
const START = /^\s*(?:(?:oke?|ya|eh|hmm|nah|kak)[\s,]+)*(?:yang|kalau|kalo|klo|terus|trus|tapi|cuma|khusus|selain|bukan|jangan|ada|di|what about|how about)\b/i;
const CHEAP = /\b(murah|termurah|murahan|hemat|terjangkau|ekonomis|kemahalan|terlalu mahal|mahal banget|cheap\w*)\b/i;
const TOP = /\b(traffic|trafik|terbesar|besar|gede|populer|terkenal|ternama|top|rekomendasi\w*|saran\w*|cocok|bagus|terbaik|kredibel|terpercaya|media (?:apa|mana)|daftar media|pilihan media|recommend\w*|best)\b/i;
const TOPIC = /\b(ekonomi|bisnis|keuangan|politik|hukum|olahraga|teknologi|otomotif|kesehatan|pendidikan|wisata|travel|kuliner|properti|lifestyle|gaya hidup|wanita|parenting|hiburan|musik|game|gaming)\b/i;
const LIKE = /\b(?:kayak|kaya|seperti|mirip|setara|sekelas|selevel|dll|dsb|sejenis(?:nya)?|semacam|similar|such as)\b/i;
const CHEAPER = /\b(?:lebih murah|kemahalan|terlalu mahal|mahal banget|di ?bawahnya|di ?bawah (?:itu|harga)|cheaper|too expensive)\b/i;

type Read = { kind?: Kind; filter: Filter; named: MediaRow[]; rejected: MediaRow[]; correction: boolean; more: boolean; explain: boolean; subject: boolean; list: boolean; short: boolean; start: boolean; cheaper: boolean; other: boolean; pins: MediaRow[] };

/** Media yang disebut dijadikan patokan: lebih murah darinya, atau sekelas dengannya. */
function near(ref: MediaRow, f: Filter, cheaper: boolean): Filter {
  const out = { ...f }, price = f.service === "adv" ? ref.adv ?? ref.pr : ref.pr ?? ref.adv;
  if (cheaper && price != null) out.below = { name: ref.name, price };
  else if (!out.tier && /^Tier/.test(ref.tier)) out.tier = ref.tier.slice(5);
  if (!out.regions && !out.scope) { if (isNational(ref)) out.scope = "nasional"; else if (ref.region) { out.regions = [ref.region]; out.place = ref.region; } }
  out.sort = "besar";
  return out;
}

function read(index: Index, text: string): Read {
  // Tanda baca tetap jadi pemisah: "bukan, media nasional" itu koreksi, bukan menolak media nasional.
  const low = plainText(text), t = text.replace(/[,;:!?()\n]|\.(?=\s|$)/g, " | ").toLowerCase().match(/[a-z0-9]+|\|/g) || [], size = t.filter(w => w !== "|").length;
  const f: Filter = {};
  let { named, rejected } = namesIn(index, text);
  const at = (re: RegExp) => t.map((w, i) => re.test(w) ? i : -1).filter(i => i >= 0);
  const yes = (re: RegExp) => at(re).some(i => !negated(t, i)), no = (re: RegExp) => at(re).some(i => negated(t, i));

  // Skala: nasional atau daerah, termasuk bentuk penolakannya.
  const NAS = /^(nasional|national|nationwide|seindonesia)$/, DAE = /^(daerah|lokal|regional|local|kedaerahan)$/;
  const national = yes(NAS) || no(DAE) || / (?:se|seluruh) indonesia /.test(low), local = yes(DAE) || no(NAS) || / (?:selain|bukan|di luar|luar) (?:di )?jakarta /.test(low);
  if (national && !local) f.scope = "nasional";
  else if (local && !national) f.scope = "daerah";
  else if (national && local && yes(NAS) !== yes(DAE)) f.scope = yes(NAS) ? "nasional" : "daerah";

  // Wilayah: yang paling panjang dulu, jadi "Kepulauan Riau" tidak terbaca "Riau".
  if (f.scope !== "nasional") {
    const exact = index.regions.map(r => ({ r, re: new RegExp(` ${plainText(r).trim()} `) })).find(x => x.re.test(low) && !/ (?:selain|bukan|luar) (?:di )?$/.test(low.slice(0, low.search(x.re) + 1)));
    const group = GROUPS.find(([re]) => re.test(low));
    if (group && (!exact || group[2].includes(exact.r) && group[1].length >= exact.r.length || exact.r.length < group[1].length)) { f.regions = group[2]; f.place = group[1]; }
    else if (exact) { f.regions = [exact.r]; f.place = exact.r; }
    if (f.regions) delete f.scope;
  }

  f.tier = low.match(/ tier ?([1-4]) /)?.[1];
  const money = text.match(/\b(?:budget|bajet|anggaran|dana|maks\w*|max|di ?bawah|kurang dari|modal|punya|cuma|harga\w*|sekitar|under)\b[^\d]{0,20}(?:rp\.?\s*)?(\d[\d.,]*\s*(?:ribu|rb|k|juta|jt)?)/i)?.[1] || text.match(/\b(\d[\d.,]*\s*(?:ribu|rb|juta|jt))\b/i)?.[1];
  f.budget = (money && amount(money)) || undefined;
  if (/\badvertorial\b/i.test(text)) f.service = "adv"; else if (/\b(press ?release|siaran pers|rilis)\b/i.test(text)) f.service = "pr";
  if (/\bumkm\b/i.test(text)) f.service = "umkm";
  f.topic = text.match(TOPIC)?.[1].toLowerCase();

  const explain = EXPLAIN.test(text);
  if (asksPress(text) && !explain && !/\b(?:tidak|belum|nggak|gak|ga|enggak|bukan|tanpa|non) ?-?(?:ter)?verifikasi\b/i.test(text))
    f.dp = /\bfaktual\b/i.test(text) && !/\badministra/i.test(text) ? "faktual" : /\badministra/i.test(text) && !/\bfaktual\b/i.test(text) ? "administratif" : "any";

  // "Kayak detik tapi lebih murah": medianya jadi patokan, bukan yang dicari.
  const cheaper = CHEAPER.test(text), pins: MediaRow[] = [];
  if (named.length && !f.budget && (cheaper || LIKE.test(text))) {
    Object.assign(f, near(named[0], f, cheaper));
    if (cheaper) rejected = [...rejected, ...named]; else pins.push(...named);
    named = [];
  } else if (CHEAP.test(text) && !/\b(?:jangan|bukan) (?:yang )?murah/i.test(text)) f.sort = "murah";
  if (!f.sort && TOP.test(text)) f.sort = "besar";

  const tv = yes(/^(tv|televisi|television)$/) || / stasiun tv /.test(low), homeless = yes(/^(homeless|instagram|ig)$/);
  const kind: Kind | undefined = homeless ? "homeless" : tv && (!named.length || / (liputan|stasiun|siaran) /.test(low)) ? "tv" : yes(/^online$/) || no(/^(tv|televisi|homeless|instagram|ig)$/) ? "online" : undefined;
  for (const k of Object.keys(f) as (keyof Filter)[]) if (f[k] === undefined) delete f[k];
  return {
    kind, filter: f, named, rejected, explain, cheaper, pins, correction: CORRECT.test(text), more: MORE.test(text), subject: SUBJECT.test(text) || size <= 3 && !!(f.scope || f.dp),
    other: OTHER.test(text) && !/\b(media|portal|koran)\b/i.test(text),
    list: !!(f.scope || f.regions || f.tier || f.budget || f.below || f.sort || f.dp || rejected.length), short: t.filter(w => w !== "|" && !STOP.has(w)).length <= 5, start: START.test(text),
  };
}

/* ---------- Percakapan ---------- */
type State = { kind: Kind; filter: Filter; named: MediaRow[]; rejected: MediaRow[]; pins?: MediaRow[] };
function merge(old: Filter, now: Filter): Filter {
  const out = { ...old, ...now };
  // Skala dan wilayah saling menggantikan, begitu juga patokan harga.
  if (now.scope) { delete out.regions; delete out.place; }
  if (now.regions) delete out.scope;
  if (now.budget) delete out.below;
  return out;
}
/** null = kalimat ini bukan soal mencari media. */
function step(prev: State | null, r: Read): State | null {
  if ((r.explain || r.other) && !r.named.length) return null;
  if (r.named.length) return { kind: r.kind || "online", filter: r.filter, named: r.named, rejected: r.rejected };
  if (r.kind === "tv" || r.kind === "homeless") return { kind: r.kind, filter: r.filter, named: [], rejected: [] };
  const attributes = !r.filter.scope && !r.filter.regions;
  const follows = !!prev && (r.correction || r.more || r.start || r.short && (!r.subject || attributes));
  if (prev?.named.length && r.cheaper && !r.filter.budget && !r.pins.length) return { kind: "online", filter: near(prev.named[0], { ...prev.filter, ...r.filter }, true), named: [], rejected: prev.named };
  if (prev && follows && !r.pins.length) {
    const own = r.list || r.more || !!r.kind;
    if (!own && prev.named.length && (r.filter.service || r.short)) return { ...prev, filter: merge(prev.filter, r.filter) };
    // "Bukan begitu, media nasional loh": urutan murah dari pencarian lama tidak ikut terbawa.
    if (r.correction && (r.filter.scope || r.filter.regions) && !r.filter.sort) prev = { ...prev, filter: { ...prev.filter, sort: undefined } };
    if (own || r.filter.service || r.correction) return { kind: r.kind || prev.kind, filter: merge(prev.filter, r.filter), named: own ? [] : prev.named, rejected: [...prev.rejected, ...r.rejected] };
    return null;
  }
  return r.list && r.subject || r.rejected.length ? { kind: "online", filter: r.filter, named: [], rejected: r.rejected, pins: r.pins } : null;
}

const LIMIT = 5;
const CORRECT_WORD = /^(begitu|begini|gitu|maksud\w*|salah|keliru|paham|tangkap|ngerti|nyambung|loh|lho|lah|deh|kok|kan|masih|malah|nama\w*|cari\w*|lagi|sama|cuma|hanya|asha|yg|eh|jawab\w*|sesuai|no|nope|not|that|wrong|mean)$/;
/** Kalimat ini mengoreksi jawaban sebelumnya? */
export const isCorrection = (question: string) => CORRECT.test(question);
export function findMedia<M extends MediaRow>(catalog: M[], question: string, history: Turn[] = []): MediaResult<M> | null {
  const index = indexOf(catalog);
  let state: State | null = null;
  for (const t of history) if (t.role === "user") state = step(state, read(index, t.text)) || state;
  const now = read(index, question);
  const before = [...history].reverse().find(t => t.role === "assistant");
  const correction = now.correction && !!before, shown = new Set((before?.media || []).map(squash));
  // "Yang kedua berapa?" menunjuk kartu yang baru tampil.
  const nth = question.toLowerCase().match(/\b(?:yang|nomor|no|kartu) (?:ke-? ?)?(pertama|kedua|ketiga|keempat|kelima|terakhir|[1-5])\b(?! ?(?:juta|jt|ribu|rb))/)?.[1];
  if (nth && before?.media?.length && !now.list && !now.named.length) {
    const at = nth === "terakhir" ? before.media.length - 1 : /\d/.test(nth) ? Number(nth) - 1 : ["pertama", "kedua", "ketiga", "keempat", "kelima"].indexOf(nth);
    const pick = catalog.find(m => squash(m.name) === squash(before.media![at] || ""));
    if (pick) return { kind: "online", items: [pick], more: [pick], others: [], total: 1, named: true, label: "media yang ditanyakan", filter: now.filter, correction: false, unclear: false };
  }
  // Koreksi tanpa petunjuk media ("bukan itu, aku tanya cara bayar") bukan urusan pencarian media.
  if (correction && !now.list && !now.named.length && !now.kind && !now.filter.service
    && (!shown.size || plainText(question).trim().split(" ").some(w => !STOP.has(w) && !CATEGORY.has(w) && !CORRECT_WORD.test(w)))) return null;
  const next = step(state, now);
  if (!next) return null;
  const f = next.filter, base = { kind: next.kind, filter: f, correction, named: false, unclear: false, others: [] as M[] };
  if (next.kind !== "online") return { ...base, items: [], more: [], total: 0, label: next.kind === "tv" ? "liputan di stasiun TV" : "akun Homeless Media" };
  const same = (items: MediaRow[]) => shown.size > 0 && items.length > 0 && items.every(m => shown.has(squash(m.name)));

  if (next.named.length) {
    const items = next.named.slice(0, LIMIT) as M[];
    if (correction && same(items)) return { ...base, items: [], more: [], total: 0, label: "media yang ditanyakan", unclear: true };
    return { ...base, items, more: items, total: next.named.length, named: true, label: "media yang ditanyakan" };
  }

  const cost = (m: MediaRow) => f.service === "umkm" ? m.umkm : f.service === "adv" ? m.adv : m.pr;
  const rejected = new Set(next.rejected);
  const all = catalog.filter(m => cost(m) != null && !rejected.has(m) && (!f.scope || isNational(m) === (f.scope === "nasional")) && (!f.regions || !!m.region && f.regions.includes(m.region))
    && (!f.tier || m.tier === `Tier ${f.tier}`) && (!f.budget || cost(m)! <= f.budget) && (!f.below || cost(m)! < f.below.price) && (!f.dp || (f.dp === "any" ? !!m.dp : m.dp === f.dp)));
  const byTraffic = (a: MediaRow, b: MediaRow) => (b.traffic || 0) - (a.traffic || 0);
  const order = f.sort === "murah" ? (a: MediaRow, b: MediaRow) => cost(a)! - cost(b)! || byTraffic(a, b) : byTraffic;
  // Skala atau wilayahnya disebut lagi dan pilihan teratasnya sudah tampil: tunjukkan pilihan lain, bukan kartu yang sama.
  const past = new Set(history.flatMap(t => t.media || []).map(squash)), first = [...all].sort(order).slice(0, LIMIT - 1);
  const stated = correction && !!(now.filter.scope || now.filter.regions) && (state?.filter.sort === "murah") === (f.sort === "murah") && first.every(m => past.has(squash(m.name)));
  const seen = now.more || stated ? past : new Set<string>();
  const found = seen.size ? all.filter(m => !seen.has(squash(m.name))) : all;
  found.sort(order);
  // Media yang disebut sebagai contoh ("kayak Kompas, Kumparan") tampil paling depan.
  const pins = (next.pins || []).filter(m => found.includes(m as M) && (stem(m.domain) === "" || !next.pins!.some(x => x !== m && stem(x.domain) === stem(m.domain) && byTraffic(x, m) < 0))) as M[];
  if (pins.length) found.sort((a, b) => Number(pins.includes(b)) - Number(pins.includes(a)));
  const top = found.slice(0, 8), items = found.slice(0, LIMIT);
  // Satu kartu untuk pilihan hemat, supaya yang tampil tidak mahal semua.
  if (f.sort !== "murah" && found.length > LIMIT) {
    const value = found.slice(0, 25).reduce((a, b) => cost(b)! < cost(a)! ? b : a);
    if (!pins.includes(items[LIMIT - 1]) && cost(value)! < Math.min(...items.map(m => cost(m)!))) { items[LIMIT - 1] = value; if (!top.includes(value)) top[top.length - 1] = value; }
  }
  const others = found.filter(m => !top.includes(m)).slice(0, 10);
  const service = f.service === "umkm" ? "Advertorial UMKM" : f.service === "adv" ? "Advertorial" : "Press Release";
  const label = `media online${f.scope === "nasional" ? " berskala nasional (bukan media daerah)" : f.scope === "daerah" ? " daerah" : ""}${f.place ? ` di wilayah ${f.place}` : ""}${f.tier ? `, Tier ${f.tier}` : ""}${f.dp ? `, terverifikasi Dewan Pers${f.dp === "any" ? "" : ` (${f.dp})`}` : ""}${f.budget ? `, maksimal ${rupiah(f.budget)} per media` : ""}${f.below ? `, lebih murah dari ${f.below.name} (${rupiah(f.below.price)})` : ""}, dengan harga ${service}`;
  if (correction && same(items)) return { ...base, items: [], more: top, others, total: found.length, label, unclear: true };
  return { ...base, items, more: top, others, total: found.length, label };
}

/* ---------- Bahan dan jawaban ---------- */
export const mediaLine = (m: MediaRow) => `- ${m.name} (${m.domain}), ${m.tier}, ${placeOf(m)}: Press Release ${m.pr != null ? rupiah(m.pr) : "belum tersedia"}; Advertorial ${m.adv != null ? rupiah(m.adv) : "belum tersedia"}${m.advWas != null ? ` (harga normal ${rupiah(m.advWas)})` : ""}${m.umkm != null ? `; Advertorial UMKM ${rupiah(m.umkm)}` : ""}${m.traffic != null ? `; Traffic ${count(m.traffic)} per bulan` : ""}${m.da != null ? `; DA ${m.da}` : ""}${m.dr != null ? `; DR ${m.dr}` : ""}${m.dp ? `; terverifikasi Dewan Pers (${m.dp})` : "; belum ditemukan di daftar Dewan Pers"}`;
const priceOf = (m: MediaRow, f: Filter) => f.service === "umkm" ? m.umkm : f.service === "adv" ? m.adv : m.pr;
const cheapest = (r: MediaResult) => (r.items.length ? r.items : r.more).reduce<MediaRow | null>((a, b) => !a || (priceOf(b, r.filter) ?? Infinity) < (priceOf(a, r.filter) ?? Infinity) ? b : a, null);

/** Hasil pencarian untuk DATA yang dibaca AI. */
export function mediaFacts(r: MediaResult): string {
  if (r.kind !== "online") return `## Yang dicari: ${r.label}\nIni BUKAN media online di katalog, jadi jangan menawarkan media online kecuali diminta.`;
  if (r.named) return `## Hasil pencarian katalog: ${r.label}\n${r.items.map(mediaLine).join("\n")}`;
  const low = cheapest(r), big = [...r.more].sort((a, b) => (b.traffic || 0) - (a.traffic || 0))[0];
  return [
    `## Hasil pencarian katalog: ${count(r.total)} ${r.label}`,
    r.more.length ? `Pilihan teratas, urut ${r.filter.sort === "murah" ? "harga termurah" : "Traffic terbesar"}:\n${r.more.map(mediaLine).join("\n")}` : "Tidak ada media yang cocok di katalog. Tawarkan syarat yang dilonggarkan.",
    r.others.length ? `Pilihan berikutnya: ${r.others.map(m => `${m.name} ${rupiah(priceOf(m, r.filter) || 0)}`).join(", ")}.` : "",
    low && big ? `Traffic terbesar di daftar ini: ${big.name}. Harga termurah di daftar ini: ${low.name}, ${rupiah(priceOf(low, r.filter) || 0)}.` : "",
    r.filter.topic ? `Katalog belum punya pembagian topik, jadi daftar ini TIDAK khusus media ${r.filter.topic}. Katakan itu dengan jujur.` : "",
    r.correction ? "CATATAN: orang ini sedang mengoreksi jawabanmu sebelumnya. Akui singkat, sebut maksudnya yang benar, lalu jawab dengan daftar ini. Jangan mengulang jawaban lama." : "",
    r.unclear ? "CATATAN: daftar ini SAMA dengan yang baru saja ditolak. Jangan ditampilkan lagi. Akui salah tangkap, lalu ajukan SATU pertanyaan supaya jelas." : "",
    r.items.length ? "CARA MENJAWAB: nama dan harganya sudah tampil di kartu, jadi JANGAN menyalin daftarnya dan jangan menyebut jumlah kartu. Rekomendasikan satu atau dua media beserta alasannya (Traffic, harga, atau Dewan Pers), sebut 3 sampai 5 nama lain dalam satu kalimat, lalu tutup dengan SATU pertanyaan yang membantu memilih, misalnya anggaran atau tujuannya." : "",
  ].filter(Boolean).join("\n");
}

/** Penjelasan media nasional dan daerah, jumlahnya dihitung dari katalog. */
export const asksScope = (q: string) => /\b(nasional|daerah|lokal|regional|national|local)\b/i.test(q) && /\bmedia\b/i.test(q);
export function scopeFacts(catalog: MediaRow[]): string {
  const national = catalog.filter(isNational).length;
  return `Media nasional: pembacanya dari seluruh Indonesia, cocok untuk membangun nama brand secara luas. Media daerah: fokus ke satu wilayah, cocok kalau sasarannya warga di wilayah itu. Di katalog ada ${count(national)} media nasional dan ${count(catalog.length - national)} media daerah. "Media nasional" adalah kategori, bukan nama satu media.`;
}

/** Jawaban siap pakai kalau AI sedang tidak bisa menjawab. Tetap memakai maksud yang sudah dipahami. */
export function mediaReply(r: MediaResult, english = false): string {
  const f = r.filter;
  if (english) {
    if (r.kind !== "online") return "";
    const sorry = r.correction ? "Sorry, I got that wrong. " : "";
    if (r.unclear) return `${sorry}Which one do you mean: national media, media in a certain region, or one outlet you already know by name?`;
    if (r.named) return `${sorry}Here it is from the catalog:`;
    const what = `${f.scope === "nasional" ? "national " : f.scope === "daerah" ? "regional " : ""}online media${f.place ? ` in ${f.place}` : ""}${f.tier ? `, Tier ${f.tier}` : ""}${f.dp ? ", verified by Dewan Pers" : ""}${f.budget ? `, up to ${rupiah(f.budget)}` : ""}${f.below ? `, cheaper than ${f.below.name}` : ""}`;
    return r.items.length ? `${sorry}Here are ${what}, sorted by ${f.sort === "murah" ? "lowest price" : "highest Traffic"}.${f.topic ? " The catalog isn't grouped by topic yet, so this list isn't topic specific." : ""}` : `${sorry}I couldn't find ${what} in the catalog. Shall I loosen the filters?`;
  }
  const sorry = r.correction ? "Maaf, Kak, aku tadi salah tangkap. " : "", kak = r.correction ? "" : ", Kak";
  if (r.kind !== "online") return "";
  if (r.unclear) return `${sorry}Biar pas, yang Kakak cari yang mana: media berskala nasional, media di daerah tertentu, atau satu media yang namanya Kakak udah tahu?`;
  if (r.named) return `${sorry}Ini ${r.items.length > 1 ? "media yang Kakak sebut" : "datanya"} dari katalog${kak}:`;
  const what = `media ${f.scope === "nasional" ? "berskala nasional" : f.scope === "daerah" ? "daerah" : "online"}${f.place ? ` di ${f.place}` : ""}${f.tier ? ` Tier ${f.tier}` : ""}${f.dp ? ` yang terverifikasi Dewan Pers${f.dp === "any" ? "" : ` (${f.dp})`}` : ""}${f.budget ? ` dengan harga maksimal ${rupiah(f.budget)}` : ""}${f.below ? ` yang lebih murah dari ${f.below.name}` : ""}`;
  if (!r.items.length) return `${sorry}Aku belum ketemu ${what} di katalog${kak}. Mau aku longgarin syaratnya, misalnya wilayah atau harganya?`;
  const big = [...r.items].sort((a, b) => (b.traffic || 0) - (a.traffic || 0))[0], low = cheapest(r)!, price = priceOf(low, f);
  const reason = f.sort === "murah" ? (big.traffic ? `Aku urutin dari yang paling hemat, mulai ${rupiah(price || 0)}. Di antara kartu ini, ${big.name} Traffic-nya paling besar.` : `Aku urutin dari yang paling hemat, mulai ${rupiah(price || 0)}.`)
    : `${big.traffic ? `Traffic paling besar ada di ${big.name}.` : ""}${low !== big && price != null ? ` Kalau mau hemat, ambil ${low.name}, ${rupiah(price)}.` : ""}`.trim();
  const names = f.sort === "murah" ? [] : [...r.more, ...r.others].filter(m => !r.items.includes(m)).slice(0, 9).map(m => m.name);
  const also = names.length > 2 ? ` Ada juga ${names.slice(0, -1).join(", ")}, dan ${names[names.length - 1]}.` : "";
  const ask = f.topic ? `Katalognya belum dibagi per topik, jadi ini belum khusus media ${f.topic}.`
    : f.scope === "daerah" ? "Kakak butuhnya di wilayah mana?" : !f.budget && !f.below && f.sort !== "murah" ? "Budget per medianya kira-kira berapa?" : "";
  return `${sorry}Ini pilihan ${what}${kak}. ${reason}${also}${ask ? ` ${ask}` : ""}`.trim();
}

/** Kartu mengikuti media yang disebut AI, supaya jawaban dan kartunya cocok. */
export function cardsFor<M extends MediaRow>(r: MediaResult<M> | null, answer: string): M[] {
  if (!r || r.unclear) return [];
  const low = plainText(answer), said = (m: MediaRow) => low.includes(plainText(m.domain)) || low.includes(plainText(m.name));
  // Yang paling dulu disebut tampil paling atas.
  const at = (m: MediaRow) => Math.min(...[m.domain, m.name].map(x => low.indexOf(plainText(x))).filter(i => i >= 0));
  const picked = [...r.more, ...r.others].filter(said).sort((a, b) => at(a) - at(b));
  return picked.length ? [...picked, ...r.items.filter(m => !picked.includes(m))].slice(0, LIMIT) : r.items;
}

/** Aturan memahami maksud untuk prompt AI, sama di website, aplikasi, dan admin. */
export const INTENT_RULES = `MEMAHAMI MAKSUD (kerjakan dulu sebelum menjawab)
- Baca seluruh percakapan, lalu pikirkan apa yang sebenarnya dibutuhkan orang ini. Jangan mencocokkan kata mentah-mentah.
- Bedakan kategori dan nama. "Media nasional" = media berskala nasional, "media daerah" atau "lokal" = media di satu wilayah, "TV nasional" = stasiun TV, "media terverifikasi" = tercatat di Dewan Pers. Itu bukan nama media, walaupun ada media yang namanya mirip.
- "Itu", "yang tadi", "yang kedua", atau "yang lebih murah" merujuk ke percakapan sebelumnya dan kartu yang sudah tampil.
- Kalau dikoreksi ("bukan begitu", "maksudnya..."), akui dalam beberapa kata, lalu ganti jawabannya sesuai maksud yang benar. Jangan mengulang jawaban atau media yang sama, jangan berdebat.
- Kalau maksudnya punya dua arti yang jawabannya beda jauh, ajukan SATU pertanyaan singkat dengan dua atau tiga pilihan. Kalau cukup jelas, langsung jawab.`;
/** Aturan kolom "cari": AI meminta pencarian ulang kalau data yang diberikan tidak sesuai maksudnya. */
export const SEARCH_RULES = `MENCARI ULANG DI KATALOG
- Kalau orang ini mencari media tapi daftar media di DATA tidak ada atau tidak sesuai maksudnya, isi "cari" dengan frasa pendek dan "answer" dengan "". Hasilnya akan diberikan kepadamu.
- Kata yang bisa dipakai di "cari": media nasional, media daerah, nama wilayah, Tier 1 sampai Tier 4, murah, traffic terbesar, budget + angka, press release, advertorial, UMKM, terverifikasi Dewan Pers, TV, Homeless Media, atau nama media. Contoh: "media nasional tier 1 budget 1 juta".
- Jangan menawarkan "mau aku carikan?". Langsung cari lewat "cari".
- Selain itu "cari" selalu "".`;
