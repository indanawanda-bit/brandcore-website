import Write from "../components/Write";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Instagram, Mail, MapPin, ServiceIcon, WhatsApp, X } from "../components/Icons";
import AppDemo from "../components/demo/AppDemo";
import { CoverageSection, TeamSection } from "../components/ProofSections";
import type { ScriptName } from "../components/demo/scripts";

const DEMOS: Record<string, [ScriptName, string]> = {
 "jasa-press-release": ["pressRelease", "Ilustrasi CorePR dengan data contoh: tulis naskah, review, lalu distribusikan ke media."],
 "jasa-distribusi-media": ["distribution", "Ilustrasi CorePR dengan data contoh: pilih media, bayar, pantau status tayang."],
 "services/pr-consulting": ["calendar", "Ilustrasi CorePR: menyusun rencana komunikasi di PR Calendar."],
 "services/media-intelligence": ["monitoring", "Ilustrasi CorePR dengan data contoh: pantau kata kunci dan sentimen pemberitaan."],
 "services/seo": ["seo", "Ilustrasi: posisi website naik di hasil pencarian Google. Data contoh."],
 "services/reputation-management": ["reputation", "Ilustrasi CorePR dengan data contoh: berita negatif dijadikan isu, lalu ditangani langkah demi langkah."],
 "services/digital-campaign": ["social", "Ilustrasi dengan data contoh: jadwalkan konten dan pantau kinerja kampanye."],
 "services/digital-intelligence": ["overview", "Ilustrasi dasbor CorePR dengan data contoh."],
 "industries/corporate": ["overview", "Ilustrasi dasbor CorePR dengan data contoh."],
 "industries/government": ["monitoring", "Ilustrasi CorePR dengan data contoh: pantau isu dan pemberitaan program."],
 "services": ["distribution", "Ilustrasi CorePR dengan data contoh."],
 "about": ["calendar", "Ilustrasi CorePR: rencana kerja komunikasi yang tersusun."],
 "portfolio": ["overview", "Ilustrasi dasbor laporan CorePR dengan data contoh."],
 "contact": ["chat", "Ilustrasi percakapan konsultasi lewat WhatsApp."]
};
import { CLIENTS, MEDIA_NETWORK, mediaFavicon } from "../lib/media";
import { CASE_STUDIES, TESTIMONIALS } from "../lib/proof";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGE_OVERRIDES, REMOVED_PAGES, RELATED, type PageContent } from "../lib/content";
import { ADDRESS, INSTAGRAM_HANDLE, INSTAGRAM_URL, SEO, canonical, pageLd, pageMetadata, WA_URL } from "../lib/seo";
import { SERVICE_LINKS, SECTOR_LINKS } from "../lib/nav";
import Breadcrumbs from "../components/Breadcrumbs";
import FaqSection from "../components/FaqSection";
import JsonLd from "../components/JsonLd";
import ContactForm from "../components/ContactForm";
import Closing from "../components/Closing";
import PageStory from "../components/PageStory";
import { ArticleFace, ChatFace, CoverFace, DeliveryFace, ReportFace, ReviewFace, Split, WallFace } from "../components/StoryFaces";

/** Bagian yang disinggahi benda cerita di tiap halaman: nomor bagian, sisi, dan bentuknya (lihat PageStory). Benda turun lurus di kanan dulu, lalu pindah ke kiri satu kali, dan berakhir di tengah. */
type Visit = { side: "left" | "right"; face: React.ReactNode };
const SERVICE_VISITS: Record<number, Visit> = { 0: { side: "right", face: <ReviewFace /> }, 2: { side: "left", face: <ReportFace /> } };
const VISITS: Record<string, Record<number, Visit>> = {
 "about": { 0: { side: "right", face: <ArticleFace /> }, 4: { side: "left", face: <ReportFace /> } },
 "portfolio": { 0: { side: "right", face: <ReviewFace /> } },
 "jasa-press-release": { 1: { side: "right", face: <ReviewFace /> }, 4: { side: "left", face: <ReportFace /> } },
 "jasa-distribusi-media": { 1: { side: "right", face: <WallFace /> }, 4: { side: "left", face: <DeliveryFace /> } },
 "industries/corporate": { 0: { side: "right", face: <ArticleFace /> }, 1: { side: "left", face: <ReportFace /> } },
 "industries/government": { 0: { side: "right", face: <ArticleFace /> }, 1: { side: "left", face: <ReportFace /> } }
};

const pages: Record<string,PageContent> = {
"about":{title:"Komunikasi yang kuat dimulai dari pemahaman yang tepat.",eyebrow:"Tentang BrandCore",intro:"BrandCore adalah mitra strategic communication, public relations, dan digital intelligence untuk organisasi yang ingin membangun kepercayaan melalui komunikasi yang terarah. Kami menghubungkan pemahaman isu, strategi pesan, relasi media, reputasi, dan visibilitas digital dalam pendekatan yang kontekstual serta dapat dievaluasi.",sections:[{heading:"Kami melihat lebih dari sekadar publikasi",body:"Komunikasi bukan hanya tentang seberapa sering sebuah brand muncul. Yang lebih penting adalah apakah pesannya relevan, informasinya akurat, kanalnya tepat, dan dampaknya dapat dipahami. Karena itu, kami memulai pekerjaan dengan memahami tujuan organisasi, audiens, konteks industri, serta tantangan yang sedang dihadapi."},{heading:"Strategi sebelum eksekusi",body:"Setiap organisasi memiliki kebutuhan dan tingkat kesiapan yang berbeda. Kami membantu menyusun prioritas berdasarkan konteks, bukan memakai satu formula untuk semua. Rekomendasi, ruang lingkup, timeline, dan indikator evaluasi dibahas sejak awal agar ekspektasi dan tanggung jawab tetap jelas."},{heading:"Dari insight menjadi tindakan",body:"Kami memadukan perspektif public relations, media intelligence, reputation management, dan digital visibility untuk membantu tim melihat situasi secara lebih utuh. Insight diterjemahkan menjadi pesan, rencana kanal, aktivitas, serta bahan evaluasi yang dapat digunakan dalam pengambilan keputusan."},{heading:"Cara kami menjaga kepercayaan",body:"Kami mengutamakan kejelasan ruang lingkup, komunikasi yang terbuka, penggunaan informasi yang dapat dipertanggungjawabkan, dan pelaporan sesuai pekerjaan yang disepakati. Kami tidak menjanjikan keputusan redaksi, viralitas, posisi mesin pencari tertentu, atau hasil yang berada di luar kendali proyek."}]},
"services":{title:"Layanan BrandCore untuk kebutuhan PR dan digital.",eyebrow:"Services",intro:"Tiga fokus utama BrandCore adalah CorePR, distribusi press release, dan SEO. Di luar itu, kami menyediakan layanan komunikasi strategis, media intelligence, kampanye digital, serta pengelolaan reputasi yang dapat disesuaikan dengan kebutuhan organisasi.",sections:[{heading:"Tiga fokus utama BrandCore",body:"Mulai dari mengotomatisasi pekerjaan operasional PR, memperluas jangkauan informasi melalui media, hingga membangun visibilitas organik di mesin pencari.",items:["CorePR — Tools Manajemen PR dan Platform Manajemen PR untuk mengelola publikasi, media, aktivitas, dan laporan dalam satu workspace.","Press Release Distribution — layanan penyiapan dan distribusi materi berita ke media online sesuai kebutuhan komunikasi.","SEO Services — optimasi teknis, konten, dan performa website untuk meningkatkan visibilitas organik."]},{heading:"Layanan komunikasi dan digital lainnya",body:"Layanan berikut tersedia sebagai dukungan tambahan atau proyek tersendiri. Ruang lingkup disusun berdasarkan tujuan, kondisi, dan kebutuhan organisasi.",items:["Public Relations & Strategic Communication","Media Intelligence & Monitoring","Digital Marketing & Campaign","Reputation & Issue Management","Digital Intelligence & Technology"]}]},
"services/press-release-distribution":{title:"Jasa Press Release & Sebar Press Release ke Media Online Indonesia",eyebrow:"Jasa Press Release / Distribusi Media Online",intro:"Butuh jasa press release untuk perusahaan, brand, atau institusi? BrandCore menyediakan layanan penulisan, review, dan sebar press release ke jaringan media online Indonesia. Pilih media berdasarkan topik, target audiens, cakupan, dan anggaran—dengan daftar media, biaya, serta ruang lingkup distribusi yang disepakati sebelum publikasi.",sections:[{heading:"Jasa sebar press release ke media online",body:"Layanan distribusi press release membantu informasi perusahaan menjangkau pembaca melalui media online yang relevan. BrandCore mengoordinasikan materi dan distribusi ke media dalam jaringan kerja sama sesuai kebutuhan kampanye. Ketersediaan media, kategori publikasi, jadwal, dan biaya dikonfirmasi terlebih dahulu untuk setiap proyek."},{heading:"Pilihan media untuk publikasi press release Indonesia",body:"Jaringan distribusi mencakup berbagai kategori media nasional dan digital, mulai dari portal berita umum, bisnis dan ekonomi, teknologi, gaya hidup, hingga media penyiaran yang memiliki kanal digital. Rekomendasi media disesuaikan dengan relevansi topik dan audiens, bukan sekadar jumlah tautan.",items:["Media berita nasional dan portal berita online untuk jangkauan pembaca yang luas.","Media bisnis dan ekonomi untuk pengumuman korporat, investasi, dan pencapaian perusahaan.","Media teknologi, industri, gaya hidup, dan komunitas sesuai karakter berita.","Permintaan media tertentu, termasuk media seperti Kompas, dapat dibahas saat konsultasi; penempatan tidak dijamin dan mengikuti ketersediaan serta ketentuan publikasi media."]},{heading:"Jasa press release dengan biaya yang jelas dan terjangkau",body:"Jika Anda mencari jasa press release murah, BrandCore membantu menyesuaikan pilihan media dan cakupan distribusi dengan anggaran. Penawaran disusun secara transparan berdasarkan jumlah dan jenis media, kebutuhan penulisan atau editing, serta layanan pelaporan. Tidak ada biaya atau jumlah tayang yang diasumsikan sebelum disepakati."},{heading:"Apa saja yang termasuk dalam layanan?",body:"Layanan dapat disesuaikan dari penyiapan materi hingga laporan hasil publikasi.",items:["Penulisan atau review press release: struktur berita, judul, kutipan, data, dan kelengkapan informasi.","Penyuntingan bahasa dan penyelarasan sudut pandang berita dengan kebutuhan komunikasi.","Rekomendasi daftar media online berdasarkan topik, audiens, wilayah, dan anggaran.","Koordinasi sebar press release kepada media yang termasuk dalam paket atau kesepakatan proyek.","Pemantauan tautan artikel yang berhasil tayang dan rekap tanggal publikasi."]},{heading:"Apakah tersedia jasa press release gratis?",body:"Konsultasi awal dan pembahasan kebutuhan dapat dilakukan sebelum penawaran dibuat. Namun, distribusi berbayar ke media bukan layanan gratis secara otomatis. Biaya publikasi bergantung pada media, jenis penempatan, dan ruang lingkup pekerjaan; rincian akan disampaikan sebelum Anda menyetujui proyek."},{heading:"Cara memesan jasa press release di BrandCore",body:"Sampaikan topik berita, target audiens, media pilihan bila ada, tenggat publikasi, dan kisaran anggaran melalui halaman kontak. Tim akan membantu menilai kebutuhan, merekomendasikan media, menyampaikan penawaran, lalu menjalankan distribusi setelah materi dan daftar media disetujui."},{heading:"Pertanyaan umum tentang jasa press release",body:"Bagaimana memilih jasa sebar press release? Pilih penyedia yang menjelaskan daftar media, biaya, ruang lingkup, dan bukti tautan publikasi sejak awal. Apakah publikasi di Kompas pasti? Tidak; permintaan media tertentu dapat diajukan, tetapi keputusan dan ketersediaan tayang mengikuti kebijakan media. Apakah ada paket murah? Pilihan distribusi dapat disesuaikan dengan anggaran dan daftar media yang disepakati. Apakah semua press release pasti tayang? Tidak, karena setiap media memiliki proses dan ketentuan publikasi masing-masing."},{heading:"Catatan publikasi",body:"BrandCore tidak mengendalikan keputusan redaksi, waktu tayang, perubahan judul, atau keberlangsungan artikel di website media. Daftar media, jumlah publikasi, biaya, dan ketentuan layanan harus tercantum dalam penawaran atau kesepakatan proyek."}]},
"services/seo":{title:"SEO Services untuk Pertumbuhan Visibilitas Organik",eyebrow:"Services / Search Visibility",intro:"BrandCore membantu meningkatkan kemampuan website ditemukan melalui mesin pencari dengan pendekatan SEO yang menggabungkan audit teknis, strategi keyword, optimasi konten, dan pengukuran performa.",sections:[{heading:"Tujuan layanan SEO",body:"SEO diarahkan untuk memperbaiki fondasi website, meningkatkan relevansi halaman terhadap kebutuhan pencarian, dan membangun pertumbuhan trafik organik yang berkelanjutan. Prioritas ditetapkan berdasarkan kondisi website, kompetisi, sumber daya, dan sasaran bisnis."},{heading:"Ruang lingkup pekerjaan",body:"Paket dan prioritas pekerjaan disesuaikan berdasarkan hasil audit dan kebutuhan proyek.",items:["Technical SEO: crawling, indexing, robots.txt, sitemap, canonical, redirect, struktur URL, dan pemeriksaan error teknis.","Website health & Core Web Vitals: identifikasi hambatan performa, pengalaman halaman, dan rekomendasi perbaikan bersama tim pengembang.","Keyword research: pemetaan kata kunci berdasarkan intent, relevansi bisnis, tingkat persaingan, dan peluang konten.","On-page SEO: title tag, meta description, heading, internal linking, struktur konten, image alt, dan schema markup yang relevan.","Content strategy: topical mapping, content brief, optimasi artikel, dan pengembangan struktur informasi.","Measurement: pemantauan Google Search Console, GA4, posisi keyword, klik, impresi, dan tren trafik organik."]},{heading:"Alur kerja",body:"SEO dimulai dengan discovery dan audit baseline, penyusunan prioritas, implementasi teknis dan konten, pemantauan, lalu evaluasi berkala. Temuan dan rekomendasi disusun agar dapat ditindaklanjuti oleh tim konten maupun developer."},{heading:"Deliverables",body:"Output dapat meliputi audit dan rekomendasi teknis, keyword map, content plan, daftar optimasi halaman, laporan performa, serta backlog prioritas implementasi sesuai ruang lingkup yang disepakati."},{heading:"Pengukuran dan ekspektasi",body:"Perubahan ranking dan trafik dipengaruhi algoritma mesin pencari, kompetisi, kondisi teknis, kualitas konten, dan faktor eksternal. BrandCore tidak menjanjikan posisi tertentu atau hasil instan; target dan indikator kinerja ditetapkan berdasarkan baseline dan periode evaluasi."}]},
"services/pr-consulting":{title:"Public Relations & Strategic Communication",eyebrow:"Services / Strategic Communication",intro:"BrandCore membantu organisasi merancang komunikasi yang terarah melalui pemetaan konteks, audiens, pesan, kanal, dan pemangku kepentingan.",sections:[{heading:"Ruang lingkup layanan",body:"Layanan dapat mencakup perencanaan komunikasi korporat, konsultasi PR, strategi pesan, media relations, stakeholder engagement, dan dukungan komunikasi isu.",items:["Communication audit dan pemetaan situasi.","Penyusunan communication strategy, key messages, dan message house.","Media relations planning dan koordinasi hubungan media.","Corporate communication dan stakeholder engagement.","Crisis communication planning dan penyusunan respons awal."]},{heading:"Proses kerja",body:"Kami memulai dengan memahami tujuan dan konteks organisasi, mengidentifikasi audiens serta risiko, menyusun strategi dan rencana kanal, lalu mendukung implementasi serta evaluasi."},{heading:"Deliverables",body:"Output disesuaikan dengan proyek, misalnya communication plan, key messages, stakeholder map, media engagement plan, issue response guideline, dan evaluasi pelaksanaan."}]},
"services/media-intelligence":{title:"Media Intelligence & Monitoring",eyebrow:"Services / Media Intelligence",intro:"Mengubah pemberitaan dan percakapan publik menjadi informasi yang membantu organisasi memahami eksposur, sentimen, isu, dan dinamika reputasi.",sections:[{heading:"Cakupan monitoring",body:"Cakupan sumber ditetapkan berdasarkan kebutuhan proyek, ketersediaan data, dan kanal yang disepakati.",items:["Online news dan portal media.","Media cetak dan televisi apabila termasuk dalam cakupan penyedia data.","Media sosial dan kanal digital sesuai platform serta akses data yang tersedia.","Keyword, brand, produk, tokoh, kompetitor, dan isu prioritas."]},{heading:"Analisis dan insight",body:"Data dapat diklasifikasikan dan dianalisis untuk melihat volume publikasi, media sumber, tema pemberitaan, sentimen, tren waktu, serta isu yang memerlukan perhatian. Metode, cakupan, dan keterbatasan data dijelaskan dalam laporan."},{heading:"Deliverables",body:"Output dapat berupa dashboard monitoring, alert isu, rekap publikasi, analisis sentimen, analisis kompetitor, laporan harian/mingguan, dan media intelligence report sesuai ruang lingkup."}]},
"services/digital-campaign":{title:"Digital Marketing & Campaign",eyebrow:"Services / Digital Campaign",intro:"BrandCore merancang kampanye digital yang menyatukan pesan, konten, kanal, dan pengukuran agar aktivitas komunikasi berjalan konsisten dengan tujuan organisasi.",sections:[{heading:"Ruang lingkup layanan",body:"Strategi dan eksekusi kampanye disesuaikan dengan audiens, objektif, platform, dan anggaran.",items:["Campaign strategy dan perencanaan kanal.","Content planning dan content production.","Social media management dan kalender editorial.","KOL serta creator engagement.","Advertising strategy dan koordinasi kampanye berbayar.","Evaluasi performa dan rekomendasi optimasi."]},{heading:"Proses kerja",body:"Pekerjaan meliputi discovery, penetapan objektif dan KPI, pengembangan konsep, perencanaan konten dan kanal, produksi serta publikasi, kemudian evaluasi."},{heading:"Deliverables",body:"Deliverables dapat mencakup campaign brief, content calendar, materi kreatif, daftar KOL/creator, media plan, laporan publikasi, dan evaluasi performa."}]},
"services/reputation-management":{title:"Reputation & Issue Management",eyebrow:"Services / Reputation",intro:"BrandCore mendukung organisasi mengenali risiko reputasi, memantau perkembangan isu, dan menyiapkan respons komunikasi yang terukur.",sections:[{heading:"Ruang lingkup layanan",body:"Pendekatan menggabungkan pemantauan, pemetaan risiko, analisis narasi, dan perencanaan respons.",items:["Reputation baseline dan issue mapping.","Monitoring pemberitaan media online terkait isu prioritas.","Analisis narasi, aktor, kanal, dan perkembangan isu.","Penyusunan holding statement, Q&A, dan panduan respons.","Koordinasi komunikasi pemangku kepentingan dan evaluasi pasca-isu."]},{heading:"Proses kerja",body:"Kami menyepakati isu dan protokol eskalasi, mengumpulkan serta memverifikasi informasi, menyusun opsi respons, dan membantu evaluasi dampak komunikasi. Respons harus berdasarkan fakta yang dapat diverifikasi."},{heading:"Deliverables",body:"Output dapat berupa issue map, risk register komunikasi, rekap pemberitaan, response playbook, key messages, Q&A, dan laporan evaluasi."},{heading:"Dikerjakan bersama di CorePR",body:"Pelanggan CorePR paket Business ke atas dapat memakai Penanganan Isu di menu Reputasi. Berita negatif dari media online bisa dijadikan isu, lalu ditangani bersama tim. Media sosial belum dipantau di menu ini.",items:["Tingkat bahaya Rendah, Sedang, atau Tinggi.","Langkah respons: apa, siapa, dan kapan.","Draf pernyataan singkat dan tanya jawab wartawan.","Perbandingan berita negatif sebelum dan sesudah ditanggapi.","Kirim ke tim lewat WhatsApp dan unduh laporan PDF."]}]},
"services/digital-intelligence":{title:"Digital Intelligence & Technology",eyebrow:"Services / Digital Intelligence",intro:"BrandCore membantu organisasi mengubah kebutuhan data dan proses kerja menjadi dashboard, otomasi, dan solusi digital yang mendukung pengambilan keputusan.",sections:[{heading:"Ruang lingkup layanan",body:"Solusi disusun berdasarkan proses bisnis dan kebutuhan pengguna, bukan sekadar tampilan dashboard.",items:["Discovery kebutuhan dan pemetaan alur data.","Dashboard dan reporting automation.","Data integration serta analitik sesuai sumber yang tersedia.","Workflow tools dan aplikasi internal.","Dokumentasi, pengujian, dan pendampingan implementasi."]},{heading:"Proses kerja",body:"Dimulai dari kebutuhan dan spesifikasi, rancangan solusi, pengembangan bertahap, validasi bersama pengguna, hingga serah terima dan dukungan sesuai perjanjian."},{heading:"Deliverables",body:"Output dapat berupa requirement document, dashboard, workflow automation, aplikasi, dokumentasi penggunaan, dan sesi handover."}]},
"industries":{title:"Solutions for different operating environments.",eyebrow:"Industries",intro:"Kami memahami bahwa kebutuhan komunikasi sektor bisnis dan publik memiliki karakteristik serta tata kelola yang berbeda.",sections:[{heading:"Corporate",body:"Untuk perusahaan swasta, BUMN, brand, dan organisasi bisnis.",items:["Corporate reputation & communication","Media intelligence","Brand visibility & SEO","Crisis and issue management","Campaign strategy"]},{heading:"Government & Public Institutions",body:"Untuk kementerian, lembaga, pemerintah daerah, dan institusi publik. Pendekatan disusun dengan memperhatikan mandat, akuntabilitas, dan kepentingan publik.",items:["Public communication strategy","Media and issue monitoring","Public sentiment intelligence","Public awareness campaign","Institutional reporting"]}]},
"industries/corporate":{title:"Corporate Solutions",eyebrow:"Industries / Corporate",intro:"Mendukung perusahaan dan brand membangun kepercayaan, mengelola reputasi, dan memperkuat visibilitas.",sections:[{heading:"Strategic corporate communication",body:"Perencanaan komunikasi korporat, media relations, stakeholder engagement, dan reputasi."},{heading:"Digital visibility",body:"SEO, GEO, content strategy, dan penguatan kehadiran digital."},{heading:"Intelligence & measurement",body:"Monitoring, analisis sentimen, issue tracking, serta laporan yang mendukung keputusan."}]},
"industries/government":{title:"Government & Public Sector",eyebrow:"Industries / Government",intro:"Mendukung komunikasi institusi publik dengan pendekatan yang terukur, transparan, dan berorientasi pada kebutuhan masyarakat.",sections:[{heading:"Public information & communication",body:"Strategi penyampaian informasi publik dan pengelolaan kanal komunikasi."},{heading:"Media intelligence",body:"Pemantauan pemberitaan, isu, dan sentimen untuk membantu pemahaman lingkungan komunikasi."},{heading:"Campaign & evaluation",body:"Pengembangan kampanye publik dan evaluasi jangkauan serta respons audiens."}]},
"products":{title:"Technology that supports better communication.",eyebrow:"Digital Products",intro:"BrandCore mengembangkan solusi digital untuk membantu tim komunikasi bekerja lebih terstruktur dan berbasis data.",sections:[{heading:"CorePR — PR Intelligence Platform",body:"Workspace untuk mengelola publikasi media, memantau coverage, mencatat aktivitas PR, dan menyiapkan laporan.",items:["PR Monitoring","Publication Tracking","PR Activity & Reports","Coverage dashboard","Reporting workflow"]},{heading:"Access CorePR",body:"Aplikasi CorePR tersedia melalui subdomain khusus.",items:["Akses aplikasi: apps.brandcore.id"]}]},
"portfolio":{title:"Strategi Komunikasi yang Menghasilkan Dampak.",eyebrow:"PORTFOLIO BRANDCORE / STRATEGIC WORK",intro:"Jelajahi pendekatan BrandCore dalam membangun reputasi, memperkuat hubungan media, membaca percakapan publik, dan mengembangkan visibilitas digital. Setiap solusi dirancang berdasarkan tantangan, audiens, dan tujuan organisasi.",sections:[{heading:"Dari tantangan komunikasi menjadi langkah strategis",body:"Kami menggabungkan pemahaman konteks, kecerdasan media, strategi komunikasi, dan teknologi untuk membantu organisasi mengambil keputusan yang lebih terarah."},{heading:"Kapabilitas yang terintegrasi",body:"Mulai dari perencanaan hingga pengukuran, BrandCore menyatukan strategi, eksekusi, dan insight dalam satu pendekatan yang saling terhubung."}]},
"team":{title:"People behind the perspective.",eyebrow:"Our Team",intro:"Tim BrandCore dibangun dari kolaborasi lintas keahlian komunikasi, media, riset, konten, dan teknologi.",sections:[{heading:"Leadership & specialists",body:"Profil anggota tim, jabatan, pengalaman, dan foto resmi akan ditambahkan setelah data serta persetujuan masing-masing anggota dikonfirmasi."},{heading:"Collaborative model",body:"Tim proyek disusun berdasarkan kebutuhan dan ruang lingkup pekerjaan, dengan penanggung jawab dan alur koordinasi yang jelas."}]},
"careers":{title:"Build meaningful work with us.",eyebrow:"Careers",intro:"Kami terbuka untuk terhubung dengan talenta yang memiliki rasa ingin tahu, integritas, dan semangat kolaborasi.",sections:[{heading:"Work with BrandCore",body:"Informasi posisi yang tersedia, kualifikasi, dan mekanisme pengiriman lamaran akan diumumkan melalui kanal resmi setelah dikonfirmasi."},{heading:"Talent enquiries",body:"Untuk saat ini, gunakan halaman Contact Us dan pilih kategori Career untuk menyampaikan ketertarikan."}]},
"contact":{title:"Let's start from the core.",eyebrow:"Contact Us",intro:"Ceritakan tantangan komunikasi atau kebutuhan digital organisasi Anda. Tim BrandCore akan meninjau informasi awal dan menghubungi Anda melalui kanal yang disepakati.",sections:[{heading:"Get in touch",body:"Email, nomor telepon, alamat kantor, dan jam operasional resmi akan ditampilkan setelah dikonfirmasi oleh perusahaan."},{heading:"What to include",body:"Nama organisasi, nama kontak, kebutuhan utama, perkiraan ruang lingkup, serta waktu yang diharapkan."}]},
"legal/terms":{title:"Terms & Conditions",eyebrow:"Legal",intro:"Ketentuan umum penggunaan website BrandCore Indonesia. Ketentuan ini mengatur akses dan penggunaan website resmi BrandCore Indonesia.",sections:[{heading:"Website use",body:"Pengunjung dapat menggunakan website untuk memperoleh informasi umum tentang BrandCore. Penggunaan tidak boleh melanggar hukum, mengganggu keamanan, atau merusak layanan."},{heading:"Intellectual property",body:"Materi, identitas, teks, desain, dan aset yang dimiliki BrandCore dilindungi oleh ketentuan kekayaan intelektual yang berlaku. Penggunaan ulang memerlukan izin tertulis, kecuali ditentukan lain oleh hukum."},{heading:"Service engagement",body:"Informasi di website bukan penawaran kontraktual yang mengikat. Ruang lingkup, biaya, jadwal, deliverables, hak dan kewajiban para pihak akan diatur dalam proposal, quotation, perjanjian, atau dokumen kerja sama terpisah."},{heading:"Third-party links",body:"Tautan ke layanan pihak ketiga disediakan untuk kemudahan. BrandCore tidak mengendalikan dan tidak menjamin konten atau ketersediaan layanan tersebut."},{heading:"Changes & contact",body:"BrandCore dapat memperbarui website dan ketentuan ini. Pertanyaan mengenai ketentuan dapat disampaikan melalui kanal Contact Us setelah detail kontak resmi dipublikasikan."}]},
"legal/privacy":{title:"Privacy Policy",eyebrow:"Legal",intro:"Kebijakan ini menjelaskan bagaimana PT Brand Core Indonesia mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi pengunjung website, sesuai ketentuan perlindungan data pribadi yang berlaku di Indonesia.",sections:[{heading:"Information we may receive",body:"Informasi yang secara sukarela dikirim melalui formulir, seperti nama, organisasi, alamat email, nomor telepon, dan isi pesan. Data teknis dasar dapat diproses untuk keamanan dan pengoperasian website."},{heading:"Asisten chat Asha",body:"Pertanyaan yang ditulis di chat Asha diproses oleh layanan AI pihak ketiga (Groq) untuk menyusun jawaban. Alamat email dan nomor telepon yang tertulis di chat tidak dikirim ke layanan itu. Isi percakapan tidak kami simpan di server, hanya sementara di browser Anda sampai tab ditutup. Nama, nomor WhatsApp, dan nama perusahaan yang Anda isi di formulir Minta dihubungi, beserta pertanyaan terakhir Anda, disimpan supaya tim BrandCore bisa menghubungi Anda."},{heading:"Purpose",body:"Informasi digunakan untuk menanggapi pertanyaan, menindaklanjuti permintaan, mengelola hubungan profesional, menjaga keamanan, dan memenuhi kewajiban hukum yang berlaku."},{heading:"Sharing & retention",body:"Informasi tidak diperjualbelikan. Akses dapat diberikan kepada personel atau penyedia layanan yang memerlukan data untuk menjalankan fungsi terkait, dengan pengamanan yang sesuai. Masa simpan ditetapkan berdasarkan tujuan dan kewajiban hukum."},{heading:"Your choices",body:"Permintaan akses, koreksi, atau penghapusan data dapat diajukan melalui kontak privasi resmi yang akan dicantumkan setelah dikonfirmasi."},{heading:"Data subject rights",body:"Subjek data dapat mengajukan permintaan akses, perbaikan, pembaruan, penghentian pemrosesan, penghapusan, atau penarikan persetujuan sepanjang sesuai hak dan ketentuan hukum yang berlaku. Permintaan akan diverifikasi sebelum ditindaklanjuti."}]},
"legal/disclaimer":{title:"Disclaimer",eyebrow:"Legal",intro:"Informasi pada website disediakan untuk tujuan informasi umum dan tidak dengan sendirinya membentuk hubungan profesional atau perjanjian layanan.",sections:[{heading:"General information",body:"BrandCore berupaya menjaga informasi tetap relevan dan akurat, namun tidak menjamin seluruh konten selalu lengkap, mutakhir, atau bebas kesalahan."},{heading:"Results & estimates",body:"Hasil PR, media coverage, SEO, GEO, kampanye, sentimen, dan visibilitas digital dipengaruhi banyak faktor di luar kendali penyedia jasa. Contoh, proyeksi, atau estimasi bukan jaminan hasil."},{heading:"Analysis & third-party data",body:"Analisis dan laporan bergantung pada sumber, metode, cakupan, serta waktu pengumpulan data. Data pihak ketiga dapat berubah dan memiliki batasan."},{heading:"No professional advice",body:"Konten website bukan nasihat hukum, keuangan, investasi, atau bentuk nasihat profesional lain. Keputusan harus mempertimbangkan konteks dan konsultasi yang sesuai."}]},
"legal/cookies":{title:"Cookie Policy",eyebrow:"Legal",intro:"Kebijakan ini menjelaskan penggunaan cookies dan teknologi serupa pada website BrandCore Indonesia.",sections:[{heading:"What are cookies",body:"Cookies adalah file kecil yang disimpan pada perangkat untuk membantu fungsi website, preferensi, keamanan, dan pengukuran penggunaan."},{heading:"Categories",body:"Website dapat menggunakan cookies yang diperlukan untuk fungsi inti serta cookies analitik atau preferensi apabila fitur tersebut diaktifkan."},{heading:"Managing preferences",body:"Pengunjung dapat mengelola cookies melalui pengaturan browser. Jika kelak digunakan, kontrol preferensi cookies akan disediakan sesuai kebutuhan dan ketentuan yang berlaku."},{heading:"Cookie controls",body:"Pengunjung dapat mengatur atau menghapus cookies melalui pengaturan browser. Menonaktifkan cookies tertentu dapat memengaruhi fungsi website. Cookies non-esensial hanya akan digunakan apabila fitur terkait diaktifkan dan persetujuan yang diwajibkan telah diperoleh."}]}
};


for (const key of REMOVED_PAGES) delete pages[key];
Object.assign(pages, PAGE_OVERRIDES);
const H1: Record<string,string> = {
 "services/seo":"Jasa SEO untuk Menaikkan Trafik Organik Website",
 "services/pr-consulting":"Konsultan PR & Strategi Komunikasi Perusahaan",
 "services/media-intelligence":"Jasa Media Monitoring & Analisis Pemberitaan",
 "services/digital-campaign":"Jasa Kampanye Digital yang Terukur",
 "services/reputation-management":"Jasa Manajemen Reputasi & Penanganan Isu",
 "services/digital-intelligence":"Dashboard Data & Otomasi Laporan Komunikasi",
 "about":"Agency PR yang juga membuat aplikasinya sendiri"
};
for (const [k,v] of Object.entries(H1)) if (pages[k]) pages[k].title = v;

/** Deskripsi untuk Google bila kalimat pembuka halamannya terlalu panjang atau pendek. */
const LEGAL_DESCRIPTION: Record<string, string> = {
 "legal/privacy": "Privacy Policy BrandCore: cara PT Brand Core Indonesia mengumpulkan, menggunakan, menyimpan, dan melindungi data pribadi pengunjung website.",
 "legal/cookies": "Cookie Policy BrandCore: penggunaan cookies dan teknologi serupa pada website BrandCore Indonesia, serta cara mengaturnya di browser."
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.join("/");
  const page = pages[key];
  if (!page) return {};
  if (SEO[key]) return pageMetadata(key);
  // Halaman legal: judul apa adanya, tidak perlu diprioritaskan di pencarian.
  return { title: `${page.title} BrandCore Indonesia`, description: LEGAL_DESCRIPTION[key] || page.intro, alternates: { canonical: canonical(key) }, robots: { index: true, follow: true } };
}



const SERVICE_SCOPE: Record<string,{items:string[];cta:string}> = {
 "services/seo":{items:["Technical SEO Audit","Keyword & Search Intent","On-page Content Optimization","Performance Tracking"],cta:"Konsultasikan SEO"},
 "services/pr-consulting":{items:["Communication Audit","Key Messages & Message House","Media Relations Planning","Stakeholder Engagement"],cta:"Diskusikan Strategi PR"},
 "services/media-intelligence":{items:["News & Media Monitoring","Sentiment & Topic Analysis","Competitor Coverage","Issue Alerts & Reporting"],cta:"Konsultasikan Monitoring"},
 "services/digital-campaign":{items:["Campaign Strategy","Content & Social Planning","KOL / Creator Engagement","Performance Evaluation"],cta:"Rencanakan Kampanye"},
 "services/reputation-management":{items:["Reputation Baseline","Issue & Risk Mapping","Narrative Monitoring","Response Playbook"],cta:"Bicarakan Reputasi"},
 "services/digital-intelligence":{items:["Data & Process Discovery","Dashboard & Reporting","Data Integration","Workflow Automation"],cta:"Diskusikan Solusi Digital"}
};
const waText = (t: string) => WA_URL + "?text=" + encodeURIComponent(t);

function PageHero({ page, path, icon, children }: { page: PageContent; path: string; icon?: string; children?: React.ReactNode }) {
 const demo = DEMOS[path];
 return <section className={"page-hero" + (demo ? " has-demo" : "")}><div className="shell">
  {SEO[path] && <Breadcrumbs path={path} />}
  <div className="page-hero-copy">
   {icon && <span className="icon-badge icon-badge-lg"><ServiceIcon href={icon} size={26} /></span>}
   <h1><Write now text={page.title} /></h1><p className="lead">{page.intro}</p>{children}
  </div>
  {demo && <AppDemo script={demo[0]} caption={demo[1]} />}
 </div></section>;
}

function Scope({ items }: { items: string[] }) {
 return <div className="scope"><span className="scope-label">Cakupan layanan</span><ul>{items.map(x => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul></div>;
}

/** Satu bagian isi. Bila disinggahi benda cerita, isinya di satu sisi dan bendanya di sisi lain. */
function DocSection({ title, visit, children }: { title: string; visit?: Visit; children: React.ReactNode }) {
 const body = <><h2><Write text={title} /></h2><div className="doc-body">{children}</div></>;
 return <section className={"doc-section" + (visit ? " doc-visit" : "")} data-reveal>{visit ? <Split side={visit.side} actor={visit.face}>{body}</Split> : body}</section>;
}

function SectionBlock({ s, visit }: { s: PageContent["sections"][number]; visit?: Visit }) {
 return <DocSection title={s.heading} visit={visit}>
  <p>{s.body}</p>
  {s.items && <ul className="checklist">{s.items.map(x => <li key={x}>{s.deny ? <X size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}{x}</li>)}</ul>}
  {s.steps && <ol className="steps">{s.steps.map(x => <li key={x}>{x}</li>)}</ol>}
 </DocSection>;
}

type Item = { href: string; label: string; desc: string };
function ServiceCards({ items, rows }: { items: Item[]; rows?: boolean }) {
 return <div className={"cards cards-3 stagger" + (rows ? " cards-sector" : "")} data-reveal>{items.map(x => <Link className="card card-feature" key={x.href} href={x.href}>
  <span className="icon-badge"><ServiceIcon href={x.href} /></span><h3>{x.label}</h3><p>{x.desc}</p>
  <span className="card-link">Lihat detail <ArrowRight size={16} aria-hidden="true" /></span>
 </Link>)}</div>;
}

function RelatedLinks({ keys }: { keys: string[] }) {
 const items = keys.filter(k => SEO[k]).map(k => ({ href: "/" + k, label: SEO[k].name, desc: SEO[k].description.slice(0, 120) + "…" }));
 return <section className="related" aria-labelledby="related-title"><h2 id="related-title" className="section-title"><Write text="Layanan terkait" /></h2><ServiceCards items={items} /></section>;
}

function ServicesHub() {
 const corepr = { href: "/products/corepr", label: "Aplikasi CorePR", desc: "Pesan distribusi media, pantau berita, dan buat laporan PR sendiri dalam satu dasbor." };
 const desc = (href: string, fallback: string) => SEO[href.slice(1)]?.description || fallback;
 const main = [SERVICE_LINKS[0], SERVICE_LINKS[1]].map(x => ({ ...x, desc: desc(x.href, x.desc) })).concat(corepr);
 const support = SERVICE_LINKS.slice(2).map(x => ({ ...x, desc: desc(x.href, x.desc) }));
 const sectors = SECTOR_LINKS.map(x => ({ ...x, desc: desc(x.href, "") }));
 return <div className="hub">
  <section><Split side="right" actor={<ArticleFace />}><h2 className="section-title"><Write text="Layanan utama" /></h2><ServiceCards rows items={main} /></Split></section>
  <section><h2 className="section-title"><Write text="Layanan pendukung" /></h2><ServiceCards items={support} /></section>
  <section><Split side="left" actor={<CoverFace />}><h2 className="section-title"><Write text="Per sektor" /></h2><ServiceCards rows items={sectors} /></Split></section>
 </div>;
}

function DistributionNetwork() {
 return <section className="section section-tint" aria-labelledby="network-title"><div className="shell">
  <div className="section-head center" data-reveal><h2 className="section-title" id="network-title"><Write text="Pilih media sendiri di CorePR" /></h2><p>Sebagian media dalam jaringan CorePR. Harga tiap media terlihat sebelum Anda membayar, dan tautan tayang tercatat di dasbor.</p></div>
  <ul className="media-grid stagger" data-reveal>{MEDIA_NETWORK.map(([name, domain]) => <li key={domain}><img src={mediaFavicon(domain)} alt={"Logo " + name} width="20" height="20" loading="lazy" /><span>{name}</span></li>)}</ul>
  <div className="actions center"><a className="btn btn-primary btn-lg" href="https://apps.brandcore.id/register">Pilih media di CorePR <ArrowUpRight size={18} aria-hidden="true" /></a><a className="btn btn-secondary btn-lg" href={waText("Halo BrandCore, saya butuh rekomendasi media untuk distribusi rilis.")} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> Minta rekomendasi media</a></div>
 </div></section>;
}

const ABOUT_EXPECT = [["Jelas sejak awal", "Hasil kerja, jadwal, biaya, dan pembagian tugas dibahas sebelum pekerjaan berjalan."], ["Saran sesuai keadaan Anda", "Rekomendasi disusun dari tujuan, pembaca yang dituju, dan anggaran Anda."], ["Laporan yang bisa dicek", "Setiap berita yang tayang tercatat dengan tautan dan tanggalnya."], ["Jujur soal batasnya", "Kami memberi tahu mana yang bisa kami atur dan mana yang menjadi keputusan redaksi."]];
function AboutExtra() {
 return <>
  <section className="doc-section" data-reveal><h2><Write text="Yang bisa Anda harapkan" /></h2><div className="doc-body"><ul className="mini-cards">{ABOUT_EXPECT.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul></div></section>
  <section className="doc-section" data-reveal><h2><Write text="Nama resmi dan kontak" /></h2><div className="doc-body"><dl className="kn-id"><div><dt>Badan usaha</dt><dd>PT Brand Core Indonesia</dd></div><div><dt>Berdiri sejak</dt><dd>2020</dd></div><div><dt>Produk</dt><dd><Link className="textlink" href="/products/corepr">CorePR</Link></dd></div><div><dt>WhatsApp</dt><dd>+62 812-8689-7880</dd></div><div><dt>Email</dt><dd>info@brandcore.id</dd></div><div><dt>Instagram</dt><dd><a className="textlink" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{INSTAGRAM_HANDLE}</a></dd></div><div><dt>Alamat</dt><dd>{ADDRESS}</dd></div></dl></div></section>
 </>;
}

const CAPABILITIES = [["Strategi komunikasi", "Merancang pesan, memetakan pemangku kepentingan, dan menyelaraskan komunikasi dengan tujuan organisasi."], ["Intelijen media & reputasi", "Membaca eksposur media, memahami sentimen, mendeteksi isu, dan menyiapkan respons berbasis fakta."], ["Visibilitas digital & kampanye", "Memperluas jangkauan melalui distribusi media, SEO, konten, dan kampanye digital yang terukur."]];
function PortfolioExtra() {
 return <>
  <section className="doc-section" data-reveal><h2><Write text="Yang kami kerjakan" /></h2><div className="doc-body"><ul className="mini-cards">{CAPABILITIES.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}</ul></div></section>
  <section className="doc-section" data-reveal><h2><Write text="Klien" /></h2><div className="doc-body"><p>Sebagian organisasi dan brand dalam portofolio BrandCore.</p><ul className="logo-grid">{CLIENTS.map(c => <li key={c.name}><img src={c.src} width={c.w} height={c.h} alt={"Logo " + c.name} loading="lazy" /></li>)}</ul></div></section>
  {CASE_STUDIES.length === 0 && <section className="doc-section" data-reveal><h2><Write text="Studi kasus" /></h2><div className="doc-body"><div className="note"><p>Studi kasus lengkap sedang kami siapkan bersama klien yang bersangkutan.</p><p>Ingin melihat contoh pekerjaan yang mirip dengan kebutuhan Anda? <Link className="textlink" href="/contact">Hubungi kami</Link> dan kami kirimkan contoh yang relevan.</p></div></div></section>}
  {CASE_STUDIES.length > 0 && <section className="doc-section" data-reveal><h2><Write text="Studi kasus" /></h2><div className="doc-body">{CASE_STUDIES.map(c => <article className="card" key={c.title}><small className="muted">{c.client} · {c.sector}</small><h3>{c.title}</h3><p>{c.challenge}</p><p><b>Hasil:</b> {c.result}</p>{c.figures && <dl className="figures">{c.figures.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>}{c.href && <a className="textlink" href={c.href} target="_blank" rel="noopener noreferrer">Lihat bukti</a>}</article>)}</div></section>}
  {TESTIMONIALS.length > 0 && <section className="doc-section" data-reveal><h2><Write text="Kata klien" /></h2><div className="doc-body">{TESTIMONIALS.map(t => <figure className="card quote" key={t.name}><blockquote>{t.quote}</blockquote><figcaption><b>{t.name}</b>{[t.role, t.organization].filter(Boolean).join(", ")}</figcaption></figure>)}</div></section>}
 </>;
}

function ContactBlock() {
 return <div className="contact">
  <ul className="contact-list">
   <li><a href={WA_URL} target="_blank" rel="noopener noreferrer"><span className="icon-badge"><WhatsApp size={20} /></span><span><small>WhatsApp, paling cepat</small><b>+62 812-8689-7880</b></span></a></li>
   <li><a href="mailto:business@brandcore.id"><span className="icon-badge"><Mail size={20} aria-hidden="true" /></span><span><small>Kerja sama & penawaran</small><b>business@brandcore.id</b></span></a></li>
   <li><a href="mailto:info@brandcore.id"><span className="icon-badge"><Mail size={20} aria-hidden="true" /></span><span><small>Informasi umum</small><b>info@brandcore.id</b></span></a></li>
   <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><span className="icon-badge"><Instagram size={20} aria-hidden="true" /></span><span><small>Instagram</small><b>{INSTAGRAM_HANDLE}</b></span></a></li>
   <li><address className="contact-place"><span className="icon-badge"><MapPin size={20} aria-hidden="true" /></span><span><small>Alamat</small><b>{ADDRESS}</b></span></address></li>
   <li><a href="https://apps.brandcore.id/login"><span className="icon-badge"><ServiceIcon href="/products/corepr" size={20} /></span><span><small>Sudah punya akun CorePR?</small><b>Masuk ke CorePR</b></span></a></li>
  </ul>
  <ContactForm />
 </div>;
}

export function generateStaticParams(){return Object.keys(pages).map(key=>({slug:key.split("/")}));}

export default async function ContentPage({params}:{params:Promise<{slug:string[]}>}){
 const {slug}=await params; const key=slug.join("/"); const page=pages[key]; if(!page) notFound();
 const seo=SEO[key];
 const isLanding=key==="jasa-press-release"||key==="jasa-distribusi-media";
 const isService=key.startsWith("services/");
 const isSector=key.startsWith("industries/");
 const isLegal=key.startsWith("legal/");
 const visits=VISITS[key]||(isService?SERVICE_VISITS:undefined);
 const scope=SERVICE_SCOPE[key];
 const iconKey=(isLanding||isService||isSector)?"/"+key:undefined;
 const consult=waText("Halo BrandCore, saya ingin konsultasi "+(seo?.name||page.title).toLowerCase()+".");
 const actions = isLanding ? <div className="actions">
   <a className="btn btn-primary btn-lg" href="https://apps.brandcore.id/register">{key==="jasa-distribusi-media"?"Pilih media di CorePR":"Pesan lewat CorePR"} <ArrowUpRight size={18} aria-hidden="true" /></a>
   <a className="btn btn-secondary btn-lg" href={consult} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> Konsultasi gratis</a>
  </div>
  : (isService||isSector) ? <div className="actions">
   <a className="btn btn-primary btn-lg" href={consult} target="_blank" rel="noopener noreferrer"><WhatsApp size={19} /> {scope?.cta||"Konsultasi gratis"}</a>
   <Link className="btn btn-secondary btn-lg" href="/contact">Kirim kebutuhan</Link>
  </div> : null;
 return <main className={isLegal?"legal":"page-story"}>
  {seo&&<JsonLd data={pageLd(key)} />}
  <PageHero page={page} path={key} icon={iconKey}>{actions}{scope&&<Scope items={scope.items} />}</PageHero>
  {key==="jasa-distribusi-media"&&<DistributionNetwork />}
  <div className="doc"><div className={"shell"+(isLegal?" narrow":"")}>
   {key==="services"?<ServicesHub/>
    :key==="contact"?<ContactBlock/>
    :<>
      {page.sections.map((s,i)=><SectionBlock key={i} s={s} visit={visits?.[i]}/>)}
      {key==="about"&&<AboutExtra/>}
      {key==="portfolio"&&<PortfolioExtra/>}
    </>}
   {seo?.faq&&<div className="doc-faq"><FaqSection faq={seo.faq} aside={isLegal?undefined:<ChatFace f={seo.faq[0]} />} /></div>}
   {RELATED[key]&&<RelatedLinks keys={RELATED[key]} />}
  </div></div>
  {key==="about"&&<TeamSection actor={<ReviewFace />} />}
  {key==="portfolio"&&<CoverageSection actor={<ArticleFace />} />}
  {key!=="contact"&&!isLegal&&<Closing title="Siap menerbitkan kabar Anda di media?" text="Ceritakan kebutuhan Anda, kami kirim rekomendasi media dan penawaran." href={consult} />}
  {!isLegal&&<PageStory />}
 </main>;
}
