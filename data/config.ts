// Pengaturan toko. Ubah di sini, tidak perlu menyentuh komponen.

// false  => harga disembunyikan, kartu menampilkan "Hubungi untuk harga".
// true   => harga ditampilkan.
export const SHOW_PRICES = true;

// PENTING: semua harga di data/packages.ts masih PLACEHOLDER.
// Ganti dengan harga resmi Pt.ReFer sebelum dipublikasikan.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://ptrefer.com";
