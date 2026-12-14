import type { Language, Localized } from "@/types/language";

export type CategoryKey = "web" | "mobile" | "design" | "network";

export interface RawPackage {
  id: string;
  category: CategoryKey;
  name: Localized<string>;
  tagline: Localized<string>;
  /** Harga mulai dari (IDR). null = hubungi kami. PLACEHOLDER, ganti dengan harga resmi. */
  price: number | null;
  /** Satuan harga, mis. "/ bulan". */
  priceSuffix?: Localized<string>;
  duration: Localized<string>;
  features: Localized<string[]>;
  note?: Localized<string>;
  popular?: boolean;
}

export interface Category {
  key: CategoryKey;
  index: string;
  title: Localized<string>;
  description: Localized<string>;
}

export const categories: Category[] = [
  {
    key: "web",
    index: "01",
    title: { id: "Pembuatan Website", en: "Website Development" },
    description: {
      id: "Landing page, company profile, hingga toko online dan sistem khusus.",
      en: "Landing pages, company profiles, online stores and custom systems.",
    },
  },
  {
    key: "mobile",
    index: "02",
    title: { id: "Aplikasi Mobile", en: "Mobile Apps" },
    description: {
      id: "Aplikasi Android dan iOS untuk karyawan, pelanggan, atau operasional Anda.",
      en: "Android and iOS apps for your team, customers or operations.",
    },
  },
  {
    key: "design",
    index: "03",
    title: { id: "Desain UI/UX", en: "UI/UX Design" },
    description: {
      id: "Desain antarmuka website dan aplikasi, lengkap dengan prototipe.",
      en: "Website and app interface design, complete with prototypes.",
    },
  },
  {
    key: "network",
    index: "04",
    title: { id: "Networking", en: "Networking" },
    description: {
      id: "Instalasi, konfigurasi, dan perawatan jaringan kantor atau usaha.",
      en: "Installation, configuration and maintenance for office or business networks.",
    },
  },
];

export const rawPackages: RawPackage[] = [
  // ---------- WEBSITE ----------
  {
    id: "web-starter",
    category: "web",
    name: { id: "Web Starter", en: "Web Starter" },
    tagline: {
      id: "Landing page cepat untuk mulai tampil online.",
      en: "A fast landing page to get you online.",
    },
    price: 2500000,
    duration: { id: "± 1–2 minggu", en: "± 1–2 weeks" },
    features: {
      id: [
        "1–3 halaman, tampilan responsif",
        "Tombol WhatsApp & form kontak",
        "SEO dasar",
        "Bantuan setup domain & hosting",
        "1 kali revisi desain",
      ],
      en: [
        "1–3 pages, fully responsive",
        "WhatsApp button & contact form",
        "Basic SEO",
        "Domain & hosting setup help",
        "1 design revision round",
      ],
    },
    note: {
      id: "Biaya domain & hosting terpisah.",
      en: "Domain & hosting fees are separate.",
    },
  },
  {
    id: "web-business",
    category: "web",
    name: { id: "Web Business", en: "Web Business" },
    tagline: {
      id: "Company profile lengkap yang mudah Anda kelola sendiri.",
      en: "A full company profile you can manage yourself.",
    },
    price: 7500000,
    duration: { id: "± 3–4 minggu", en: "± 3–4 weeks" },
    features: {
      id: [
        "Hingga 8 halaman",
        "Panel admin untuk ubah konten (CMS)",
        "Blog / berita & galeri",
        "SEO on-page & integrasi analytics",
        "Dukungan 30 hari setelah peluncuran",
        "2 kali revisi desain",
      ],
      en: [
        "Up to 8 pages",
        "Admin panel to edit content (CMS)",
        "Blog / news & gallery",
        "On-page SEO & analytics integration",
        "30 days support after launch",
        "2 design revision rounds",
      ],
    },
    note: {
      id: "Biaya domain & hosting terpisah.",
      en: "Domain & hosting fees are separate.",
    },
    popular: true,
  },
  {
    id: "web-store",
    category: "web",
    name: { id: "Web Toko Online", en: "Web Online Store" },
    tagline: {
      id: "Katalog dan penjualan online dengan dashboard admin.",
      en: "Online catalog and sales with an admin dashboard.",
    },
    price: 15000000,
    duration: { id: "± 5–8 minggu", en: "± 5–8 weeks" },
    features: {
      id: [
        "Katalog produk & keranjang belanja",
        "Integrasi payment gateway",
        "Dashboard admin: produk, pesanan, stok",
        "Perhitungan ongkir (sesuai ketersediaan layanan)",
        "Dukungan 60 hari setelah peluncuran",
      ],
      en: [
        "Product catalog & shopping cart",
        "Payment gateway integration",
        "Admin dashboard: products, orders, stock",
        "Shipping cost calculation (subject to provider availability)",
        "60 days support after launch",
      ],
    },
    note: {
      id: "Biaya payment gateway mengikuti penyedia.",
      en: "Payment gateway fees follow the provider.",
    },
  },

  // ---------- MOBILE ----------
  {
    id: "mobile-mvp",
    category: "mobile",
    name: { id: "App MVP", en: "App MVP" },
    tagline: {
      id: "Versi pertama aplikasi untuk menguji ide Anda.",
      en: "A first version of your app to validate your idea.",
    },
    price: 15000000,
    duration: { id: "± 6–8 minggu", en: "± 6–8 weeks" },
    features: {
      id: [
        "Hingga 5 fitur inti",
        "Android (iOS dapat ditambahkan)",
        "Login & manajemen pengguna",
        "Backend & database dasar",
        "Bantuan publikasi ke store",
      ],
      en: [
        "Up to 5 core features",
        "Android (iOS can be added)",
        "Login & user management",
        "Basic backend & database",
        "Store publishing help",
      ],
    },
    note: {
      id: "Biaya akun developer store ditanggung klien.",
      en: "Store developer account fees are paid by the client.",
    },
  },
  {
    id: "mobile-standard",
    category: "mobile",
    name: { id: "App Standard", en: "App Standard" },
    tagline: {
      id: "Aplikasi lintas platform dengan panel admin.",
      en: "A cross-platform app with an admin panel.",
    },
    price: 35000000,
    duration: { id: "± 10–14 minggu", en: "± 10–14 weeks" },
    features: {
      id: [
        "Android & iOS dari satu basis kode",
        "Hingga 12 fitur, termasuk notifikasi",
        "Panel admin berbasis web",
        "Desain UI/UX khusus",
        "Pengujian & dukungan 60 hari",
      ],
      en: [
        "Android & iOS from one codebase",
        "Up to 12 features, including notifications",
        "Web-based admin panel",
        "Custom UI/UX design",
        "Testing & 60 days support",
      ],
    },
    popular: true,
  },
  {
    id: "mobile-custom",
    category: "mobile",
    name: { id: "App Custom", en: "Custom App" },
    tagline: {
      id: "Sistem skala besar atau alur kerja yang kompleks.",
      en: "Large-scale systems or complex workflows.",
    },
    price: null,
    duration: { id: "Sesuai lingkup", en: "Depends on scope" },
    features: {
      id: [
        "Integrasi perangkat atau sistem lain",
        "Arsitektur sesuai kebutuhan",
        "Tim & jadwal ditentukan bersama",
        "Pemeliharaan berkelanjutan",
      ],
      en: [
        "Device or third-party integrations",
        "Architecture tailored to your needs",
        "Team & timeline agreed together",
        "Ongoing maintenance",
      ],
    },
  },

  // ---------- DESIGN ----------
  {
    id: "design-starter",
    category: "design",
    name: { id: "UI Starter", en: "UI Starter" },
    tagline: {
      id: "Desain tampilan untuk halaman-halaman utama.",
      en: "Visual design for your key screens.",
    },
    price: 1500000,
    duration: { id: "± 1 minggu", en: "± 1 week" },
    features: {
      id: [
        "Hingga 5 layar / halaman",
        "Desain responsif (desktop & mobile)",
        "File Figma siap serah-terima",
        "1 kali revisi",
      ],
      en: [
        "Up to 5 screens / pages",
        "Responsive design (desktop & mobile)",
        "Developer-ready Figma file",
        "1 revision round",
      ],
    },
  },
  {
    id: "design-pro",
    category: "design",
    name: { id: "UI/UX Pro", en: "UI/UX Pro" },
    tagline: {
      id: "Alur pengguna, desain, dan prototipe interaktif.",
      en: "User flows, design and an interactive prototype.",
    },
    price: 5000000,
    duration: { id: "± 2–3 minggu", en: "± 2–3 weeks" },
    features: {
      id: [
        "Hingga 15 layar",
        "User flow & wireframe",
        "Prototipe interaktif",
        "Design system dasar (warna, tipografi, komponen)",
        "2 kali revisi",
      ],
      en: [
        "Up to 15 screens",
        "User flows & wireframes",
        "Interactive prototype",
        "Basic design system (colors, type, components)",
        "2 revision rounds",
      ],
    },
    popular: true,
  },
  {
    id: "design-full",
    category: "design",
    name: { id: "Full Product Design", en: "Full Product Design" },
    tagline: {
      id: "Desain produk menyeluruh dari riset hingga serah-terima.",
      en: "End-to-end product design from research to handoff.",
    },
    price: 12000000,
    duration: { id: "± 4–6 minggu", en: "± 4–6 weeks" },
    features: {
      id: [
        "Riset kebutuhan & alur bisnis",
        "30+ layar dengan design system lengkap",
        "Prototipe & uji kegunaan sederhana",
        "Dokumentasi untuk developer",
        "3 kali revisi",
      ],
      en: [
        "Requirements & business flow research",
        "30+ screens with a full design system",
        "Prototype & simple usability test",
        "Developer documentation",
        "3 revision rounds",
      ],
    },
  },

  // ---------- NETWORK ----------
  {
    id: "network-small",
    category: "network",
    name: { id: "Setup Kantor Kecil", en: "Small Office Setup" },
    tagline: {
      id: "Jaringan rapi dan aman untuk usaha kecil.",
      en: "A tidy, secure network for a small business.",
    },
    price: 2500000,
    duration: { id: "1–3 hari kerja", en: "1–3 working days" },
    features: {
      id: [
        "Survei lokasi & rencana jaringan",
        "Konfigurasi router, WiFi, dan pembagian bandwidth",
        "Pengaturan keamanan dasar",
        "Dokumentasi konfigurasi",
      ],
      en: [
        "Site survey & network plan",
        "Router, WiFi and bandwidth configuration",
        "Basic security setup",
        "Configuration documentation",
      ],
    },
    note: {
      id: "Perangkat keras & kabel tidak termasuk.",
      en: "Hardware & cabling not included.",
    },
  },
  {
    id: "network-business",
    category: "network",
    name: { id: "Jaringan Bisnis", en: "Business Network" },
    tagline: {
      id: "Jaringan terstruktur untuk kantor dengan banyak pengguna.",
      en: "A structured network for multi-user offices.",
    },
    price: 7500000,
    duration: { id: "± 1–2 minggu", en: "± 1–2 weeks" },
    features: {
      id: [
        "Desain topologi & segmentasi (VLAN)",
        "Konfigurasi firewall & akses tamu",
        "Penataan kabel & rak perangkat",
        "Pengujian & pelatihan singkat",
      ],
      en: [
        "Topology design & segmentation (VLAN)",
        "Firewall & guest access configuration",
        "Cabling & rack organization",
        "Testing & short handover training",
      ],
    },
    note: {
      id: "Perangkat keras tidak termasuk.",
      en: "Hardware not included.",
    },
    popular: true,
  },
  {
    id: "network-care",
    category: "network",
    name: { id: "Perawatan Bulanan", en: "Monthly Care" },
    tagline: {
      id: "Pemantauan dan dukungan berkala untuk jaringan Anda.",
      en: "Regular monitoring and support for your network.",
    },
    price: 1500000,
    priceSuffix: { id: "/ bulan", en: "/ month" },
    duration: { id: "Berlangganan", en: "Subscription" },
    features: {
      id: [
        "Pemeriksaan dan pembaruan berkala",
        "Dukungan troubleshooting jarak jauh",
        "Laporan kondisi jaringan bulanan",
        "Kunjungan on-site sesuai kesepakatan",
      ],
      en: [
        "Regular checks and updates",
        "Remote troubleshooting support",
        "Monthly network health report",
        "On-site visits as agreed",
      ],
    },
  },
];

export interface Package {
  id: string;
  category: CategoryKey;
  name: string;
  tagline: string;
  price: number | null;
  priceSuffix?: string;
  duration: string;
  features: string[];
  note?: string;
  popular?: boolean;
}

export function getLocalizedPackages(lang: Language): Package[] {
  return rawPackages.map((p) => ({
    id: p.id,
    category: p.category,
    name: p.name[lang],
    tagline: p.tagline[lang],
    price: p.price,
    priceSuffix: p.priceSuffix?.[lang],
    duration: p.duration[lang],
    features: p.features[lang],
    note: p.note?.[lang],
    popular: p.popular,
  }));
}

export function formatRupiah(value: number): string {
  return "Rp " + new Intl.NumberFormat("id-ID").format(value);
}

export const featuredPackageIds = [
  "web-business",
  "mobile-standard",
  "design-pro",
  "network-business",
];
