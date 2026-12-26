/* Uji Asha memahami maksud soal media. Jalankan: node scripts/asha-maksud.test.cjs
   Dua percakapan pertama diambil dari laporan pengguna 26 Desember 2026: "media nasional" dijawab dengan media bernama Media Nasional. */
const test = require("node:test"), assert = require("node:assert"), fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
const lib = [path.join(root, "app/lib"), path.join(root, "lib")].find(d => fs.existsSync(path.join(d, "media-intent.ts")));
const out = fs.mkdtempSync(path.join(os.tmpdir(), "asha-"));
for (const f of ["media-intent", "dewan-pers"]) fs.writeFileSync(path.join(out, f + ".js"), ts.transpileModule(fs.readFileSync(path.join(lib, f + ".ts"), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText);
const { findMedia, isNational, mediaFacts, mediaReply, cardsFor } = require(path.join(out, "media-intent.js"));

const KEYS = ["name", "domain", "tier", "category", "region", "traffic", "pr", "adv", "umkm", "dp"];
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "asha-maksud.json"), "utf8")).map((r, i) => ({ id: String(i), da: null, dr: null, advWas: null, ...Object.fromEntries(KEYS.map((k, n) => [k, r[n]])) }));
const user = text => ({ role: "user", text }), asha = (...media) => ({ role: "assistant", text: "Ini datanya dari katalog, Kak:", media });
const names = r => r.items.map(m => m.name);
/** Menjalankan percakapan utuh dan mengembalikan hasil tiap giliran. */
function talk(...lines) { const h = []; return lines.map(q => { const r = findMedia(catalog, q, h); h.push(user(q), { role: "assistant", text: r ? mediaReply(r) || "x" : "x", media: r ? names(r) : [] }); return r; }); }
const national = r => { assert.ok(r && r.kind === "online" && !r.named, "harus berupa daftar"); assert.ok(r.items.length >= 4); assert.ok(r.items.every(isNational)); assert.ok(!names(r).includes("Media Nasional")); assert.ok(names(r).includes("kompas.com")); };

test("percakapan di screenshot", () => {
  const h = [];
  for (const q of ["media nasional bukan daerah", "itu nama media, maksudnya media nasional berskala nasional", "bukan begitu, media nasional loh"]) {
    const r = findMedia(catalog, q, h);
    national(r);
    assert.equal(r.correction, h.length > 0);
    assert.equal(/salah tangkap/.test(mediaReply(r)), h.length > 0);
    assert.match(mediaFacts(r), /berskala nasional/);
    h.push(user(q), asha("Media Nasional"));
  }
});
test("kumparan ikut disebut saat minta media nasional", () => assert.match(mediaReply(findMedia(catalog, "media nasional")), /kumparan\.com/));
for (const q of ["media nasional", "ada media nasional apa aja?", "mau tayang di media nasional", "media skala nasional", "bukan media daerah ya, yang nasional", "jangan media lokal", "bukan, media nasional", "nggak, yang nasional", "berita nasional", "national media please", "media nasional kayak kompas, kumparan dll"])
  test(`nasional: ${q}`, () => national(findMedia(catalog, q)));
test("contoh yang disebut tampil paling depan", () => assert.deepEqual(names(findMedia(catalog, "media nasional kayak kompas, kumparan dll")).slice(0, 2), ["kompas.com", "kumparan.com"]));
for (const q of ["media daerah", "media lokal", "bukan media nasional, yang daerah aja", "media kabar daerah"])
  test(`daerah: ${q}`, () => { const r = findMedia(catalog, q); assert.ok(!r.named && r.items.length); assert.ok(r.items.every(m => !isNational(m))); });
for (const [q, region] of [["media bandung", "Bandung"], ["media lokal di bali", "Bali"], ["media Kendari", "Kendari"], ["media di surabaya", "Jawa Timur"]])
  test(`wilayah: ${q}`, () => { const r = findMedia(catalog, q); assert.ok(!r.named); assert.ok(r.items.length && r.items.every(m => m.region === region)); });
test("murah diurutkan dari harga terendah", () => { const p = findMedia(catalog, "media murah").items.map(m => m.pr); assert.deepEqual(p, [...p].sort((a, b) => a - b)); assert.equal(p[0], Math.min(...catalog.filter(m => m.pr).map(m => m.pr))); });
test("terverifikasi Dewan Pers", () => { assert.ok(findMedia(catalog, "media terverifikasi dewan pers").items.every(m => m.dp)); const r = findMedia(catalog, "media nasional terverifikasi faktual"); national(r); assert.ok(r.items.every(m => m.dp === "faktual")); });
test("budget dan skala bersamaan", () => { const r = findMedia(catalog, "usaha kopi di Bandung, budget 2 juta, mau masuk media nasional"); assert.ok(r.items.every(m => isNational(m) && m.pr <= 2e6)); });
for (const q of ["TV nasional", "mau masuk tv nasional", "liputan di televisi"]) test(`tv: ${q}`, () => { const r = findMedia(catalog, q); assert.equal(r.kind, "tv"); assert.equal(r.items.length, 0); });
for (const [q, name] of [["berapa harga detik", "detik.com"], ["Berapa harga Press Release di detik.com?", "detik.com"], ["harga di Media Indonesia", "mediaindonesia.com"], ["harga medianasional.id", "Media Nasional"], ["media bernama Media Nasional", "Media Nasional"], ['harga "Media Nasional" berapa', "Media Nasional"]])
  test(`nama media sungguhan: ${q}`, () => { const r = findMedia(catalog, q); assert.ok(r.named); assert.deepEqual(names(r), [name]); });
test("selain detik", () => { const r = findMedia(catalog, "selain detik, media nasional apa?"); national(r); assert.ok(!names(r).includes("detik.com")); });
test("lebih murah dari detik", () => { const [, r] = talk("harga detik berapa", "kemahalan, ada yang lebih murah?"); assert.ok(r.items.length && r.items.every(m => m.pr < 3e6 && isNational(m))); });
test("percakapan berlanjut", () => {
  const [, murah, bandung, balik, bingung] = talk("media nasional", "yang murah", "kalau di bandung?", "bukan, maksudnya nasional", "bukan begitu");
  assert.ok(murah.filter.sort === "murah" && murah.items.every(isNational));
  assert.ok(bandung.items.every(m => m.region === "Bandung"));
  assert.ok(balik.correction && balik.items.every(isNational));
  assert.ok(bingung.unclear && !bingung.items.length); assert.match(mediaReply(bingung), /\?$/);
});
test("maksud yang ditegaskan lagi dijawab dengan pilihan baru", () => { const [a, b] = talk("media nasional", "bukan begitu, media nasional loh"); assert.ok(!b.unclear && b.items.length && b.items.every(isNational) && !names(b).some(n => names(a).includes(n))); });
test("koreksi skala melepas urutan murah", () => { const [, , c] = talk("media nasional bukan daerah", "yang lebih murah ada?", "bukan begitu, media nasional loh"); national(c); });
test("yang kedua menunjuk kartu", () => { const [a, b] = talk("media nasional", "yang kedua berapa?"); assert.deepEqual(names(b), [names(a)[1]]); });
test("minta pilihan lain tidak mengulang kartu", () => { const [a, b] = talk("media nasional", "ada lagi?"); assert.ok(b.items.length && !names(b).some(n => names(a).includes(n))); });
for (const q of ["apa itu media nasional", "Apa bedanya paket CorePR?", "paket termurah", "Berapa lama sampai berita tayang?", "cara bayarnya gimana", "apakah berita pasti tayang"]) test(`bukan pencarian media: ${q}`, () => assert.equal(findMedia(catalog, q), null));
test("koreksi ke topik lain bukan pencarian media", () => assert.equal(talk("media nasional", "bukan itu, aku mau tanya cara bayar")[1], null));
test("kartu mengikuti media yang disebut AI", () => { const r = findMedia(catalog, "media nasional"); assert.equal(cardsFor(r, "Aku pilih tempo.co karena pas.")[0].name, "tempo.co"); const many = cardsFor(r, "Pilih detik.com atau viva.co.id. Ada juga kompas.com, liputan6.com, tribunnews.com, cnnindonesia.com, dan sindonews.com."); assert.deepEqual(many.slice(0, 2).map(m => m.name), ["detik.com", "viva.co.id"]); });
