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
1. Confirm official company address, email, telephone, office hours, legal entity details and leadership.
2. Replace placeholder portfolio/team information with approved content.
3. Configure a real contact form endpoint and spam protection.
4. Review legal pages with qualified counsel and align them with actual data practices.
5. Configure analytics and cookie consent only after selecting vendors and purposes.
6. Confirm hosting plan permits commercial use.

The contact form is intentionally not connected yet; it does not collect or transmit visitor data.

## Materi sales (`/materi-sales`)
Halaman berpassword untuk tim, tidak ditautkan dari menu dan tidak masuk mesin pencari.

- Berkas disimpan di Vercel Blob **privat** (terhubung ke project ini), bukan di repo karena repo ini publik.
- Daftar berkas, kategori, dan versinya: `app/lib/sales-materials.ts`. Beri `internal: true` untuk materi yang tidak boleh dikirim ke klien.
- Daftar harga dan ringkasan berisi angka per tanggal `updated`. Kalau harga di aplikasi berubah, buat ulang berkasnya. Jangan pernah memuat harga modal.
- Environment variable di Vercel: `MATERI_SALES_PASSWORD` (password halaman) dan `MATERI_SALES_SECRET` (kunci cookie). Mengganti password lalu deploy ulang akan mengeluarkan semua orang yang sedang masuk.

Mengganti versi berkas:
1. Unggah berkas baru ke Blob dengan nama versi baru, misalnya `deck/CorePR-Deck-Sales-v10.pdf`.
2. Ubah `pathname`, `version`, `updated`, dan `bytes` di `app/lib/sales-materials.ts`, lalu deploy.
3. Setelah tayang, hapus berkas versi lama dari Blob.
