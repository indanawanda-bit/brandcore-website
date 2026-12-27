# BrandCore Indonesia — Official Website

Website company profile BrandCore Indonesia, terpisah dari aplikasi CorePR.

## Stack
- Next.js 15 App Router
- React 19
- TypeScript
- CSS custom responsive

## Local development
```bash
npm install
npm run dev
```

## Deployment target
- Website: https://brandcore.id
- CorePR application: https://apps.brandcore.id

## Before production launch
1. Confirm official company email, telephone, office hours, legal entity details and leadership.
2. Replace placeholder portfolio/team information with approved content.
3. Configure a real contact form endpoint and spam protection.
4. Review legal pages with qualified counsel and align them with actual data practices.
5. Configure analytics and cookie consent only after selecting vendors and purposes.
6. Confirm hosting plan permits commercial use.

The contact form is intentionally not connected yet; it does not collect or transmit visitor data.

## Ruang kerja sales (`/sales`)
Halaman khusus tim, tidak ditautkan dari menu dan tidak masuk mesin pencari. Isinya beranda, database leads, catatan kegiatan, papan alur, target dan peringkat, akun tim, dan tab Materi.

- Data ada di Supabase, schema `sales` yang tertutup dari API dan terpisah dari tabel aplikasi CorePR. Pintu satu-satunya fungsi `public.sales_api`; struktur dan aturan aksesnya di `supabase/ruang-kerja-sales.sql` (aman dijalankan ulang).
- Fungsi itu meminta kunci server (`SALES_API_KEY`, di database hanya disimpan SHA-256-nya di `sales.config`) dan token sesi. Sales hanya bisa membuka leads miliknya, admin semuanya. Jangan memindahkan pemeriksaan ini ke browser.
- Akun dibuat admin di menu Tim. Orangnya membuat password sendiri lewat tautan sekali pakai (`/sales/aktivasi#kode`, 7 hari). Lupa password memakai tautan yang sama.
- Absensi: jam kerja fleksibel, tidak ada jam standar atau hitungan terlambat. Sales menekan Absen masuk dan Absen pulang; jamnya dari server (WIB) dan tidak bisa diulang. Admin mencatat atau mengoreksi sekali tekan dari tabel Hari ini (jam saat ditekan; alasan boleh kosong), dan isi lamanya tersimpan di `sales.attendance_fixes`. Sengaja tanpa GPS dan foto.
- Alamat lama `/materi-sales` diarahkan permanen ke `/sales` lewat `app/materi-sales`.
- Environment variable (production): `SALES_SUPABASE_URL`, `SALES_SUPABASE_ANON_KEY`, `SALES_API_KEY`.
- Repo ini publik: jangan pernah menyimpan data leads, kunci, atau kode undangan di sini.

### Tab Materi (`/sales/materi`)
Bisa dibuka dengan akun, atau dengan password bersama yang lama (hanya tab ini).

- Berkas disimpan di Vercel Blob **privat** (terhubung ke project ini), bukan di repo karena repo ini publik.
- Daftar berkas, kategori, dan versinya: `app/lib/sales-materials.ts`. Beri `internal: true` untuk materi yang tidak boleh dikirim ke klien.
- Daftar harga dan ringkasan berisi angka per tanggal `updated`. Kalau harga di aplikasi berubah, buat ulang berkasnya. Jangan pernah memuat harga modal.
- Environment variable di Vercel: `MATERI_SALES_PASSWORD` (password halaman) dan `MATERI_SALES_SECRET` (kunci cookie). Mengganti password lalu deploy ulang akan mengeluarkan semua orang yang sedang masuk.

Mengganti versi berkas:
1. Unggah berkas baru ke Blob dengan nama versi baru, misalnya `deck/CorePR-Deck-Sales-v10.pdf`.
2. Ubah `pathname`, `version`, `updated`, dan `bytes` di `app/lib/sales-materials.ts`, lalu deploy.
3. Setelah tayang, hapus berkas versi lama dari Blob.
