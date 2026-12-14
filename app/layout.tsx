import type { Metadata } from "next";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import { LanguageProvider } from "@/context/LanguageContext";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE_URL } from "@/data/config";
import "./globals.css";

const title = "Pt.ReFer — Jasa Website, Aplikasi, Desain & Networking";
const description =
  "Pesan pembuatan website, aplikasi mobile, desain UI/UX, dan jasa networking dari Pt.ReFer. Pilih paket dengan harga jelas atau ajukan kebutuhan custom.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s — Pt.ReFer" },
  description,
  keywords: [
    "jasa pembuatan website",
    "jasa pembuatan aplikasi",
    "jasa desain UI/UX",
    "jasa networking",
    "Pt.ReFer",
    "Jakarta",
  ],
  openGraph: {
    title,
    description,
    siteName: "Pt.ReFer",
    type: "website",
    locale: "id_ID",
    images: [
      { url: "/images/og-cover.svg", width: 1200, height: 630, alt: title },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-cover.svg"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="bg-deep-black text-warm-white antialiased">
        <LanguageProvider>
          {children}
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
