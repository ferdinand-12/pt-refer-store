"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { whatsappLink } from "@/lib/contact";
import LanguageSwitcher from "./LanguageSwitcher";
import BrandLogo from "./BrandLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const pathname = usePathname();

  const links = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.packages, href: "/paket" },
    { label: t.nav.about, href: "/tentang" },
  ];
  const cta = whatsappLink(t.messages.generalInquiry);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-deep-black/85 backdrop-blur-md border-b border-warm-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-max flex items-center justify-between h-[72px] md:h-[84px]">
        <Link
          href="/"
          className="inline-flex items-center shrink-0"
          aria-label="Pt.ReFer"
        >
          <BrandLogo size="navbar" eager />
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`text-sm transition-colors hover:text-refer-yellow ${
                isActive(link.href) ? "text-refer-yellow" : "text-warm-white/75"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <a
            href={cta}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-[12px] bg-refer-yellow px-5 py-2.5 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors"
          >
            {t.nav.cta}
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2.5">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-[12px] border border-warm-white/15 text-warm-white"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-deep-black border-b border-warm-white/10"
          >
            <div className="container-max flex flex-col py-6 gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`py-3 text-base border-b border-warm-white/5 last:border-none ${
                    isActive(link.href) ? "text-refer-yellow" : "text-warm-white/85"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={cta}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-[12px] bg-refer-yellow px-5 py-3 text-sm font-medium text-deep-black"
              >
                {t.nav.cta}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
