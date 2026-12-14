# Pt.ReFer — Website Jualan (Store)

Website penjualan jasa Pt.ReFer: pembuatan website, aplikasi mobile, desain UI/UX, dan networking.
Dibangun dari basis kode company profile yang sama (Next.js, TypeScript, Tailwind v4, Framer Motion),
dengan tema visual, bahasa ID/EN, dan komponen dasar yang sama.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Halaman

| Route | Isi |
|---|---|
| `/` | Hero, 4 kategori jasa, paket populer, alur pemesanan, kenapa kami, FAQ, kontak |
| `/paket` | Tab per kategori (`/paket?k=web`, `mobile`, `design`, `network`), form paket custom, alur, FAQ |
| `/tentang` | Tentang kami, cara kerja, filosofi ReFer, kontak |

Tombol "Pesan" di setiap paket membuka WhatsApp dengan pesan otomatis berisi nama paket.
Form custom menyusun pesan lalu membuka WhatsApp (atau email). Tidak ada backend.

## Yang WAJIB dicek sebelum publish

1. **Harga & isi paket**: `data/packages.ts`. Semua harga, fitur, dan estimasi saat ini PLACEHOLDER.
2. **Sembunyikan harga** (tampil "Hubungi untuk harga"): set `SHOW_PRICES = false` di `data/config.ts`.
3. **URL situs**: set env `NEXT_PUBLIC_SITE_URL` (dipakai sitemap, robots, metadata).
4. **Google Search Console**: token verifikasi company profile sengaja tidak dibawa; tambahkan token baru jika domain berbeda.
5. **OG image**: `public/images/og-cover.svg` masih salinan company profile.

## Mengubah konten

- Paket & kategori: `data/packages.ts` (dua bahasa per field)
- Semua teks halaman: `translations/id.ts` (sumber) dan `translations/en.ts`
- Nomor WhatsApp & email: `lib/contact.ts`
- Warna & font: `app/globals.css`

Tidak ada klien, testimoni, atau statistik fiktif di website ini. Pertahankan begitu sampai ada data nyata.
