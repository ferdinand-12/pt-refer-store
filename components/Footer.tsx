"use client";

import Link from "next/link";
import { Mail, MessageCircle, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { categories } from "@/data/packages";
import { CONTACT, whatsappLink } from "@/lib/contact";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const { language, t } = useLanguage();

  const pages = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.packages, href: "/paket" },
    { label: t.nav.about, href: "/tentang" },
  ];

  return (
    <footer className="border-t border-warm-white/10">
      <div className="container-max py-14 md:py-16">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-block mb-2"
              aria-label="Pt.ReFer"
            >
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm text-muted-gray">{t.footer.tagline}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-warm-white/70">
              <MapPin size={14} className="text-refer-yellow" />
              {CONTACT.city}
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-6">
            <p className="eyebrow text-muted-gray mb-4">{t.footer.pages}</p>
            <ul className="flex flex-col gap-2.5">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-muted-gray mb-4">{t.footer.whatWeSell}</p>
            <ul className="flex flex-col gap-2.5">
              {categories.map((c) => (
                <li key={c.key}>
                  <Link
                    href={`/paket?k=${c.key}`}
                    className="text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
                  >
                    {c.title[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-muted-gray mb-4">{t.footer.connect}</p>
            <ul className="flex flex-col gap-2.5">
              <li>
                <a
                  href={whatsappLink(t.messages.generalInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-sm text-warm-white/75 hover:text-refer-yellow transition-colors"
                >
                  <Mail size={15} />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-warm-white/10">
          <p className="text-xs text-muted-gray">© 2026 Pt.ReFer</p>
          <p className="text-xs text-refer-yellow/90 font-medium">{t.footer.motto}</p>
        </div>
      </div>
    </footer>
  );
}
