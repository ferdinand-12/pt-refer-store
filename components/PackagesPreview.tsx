"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { featuredPackageIds, getLocalizedPackages } from "@/data/packages";
import PackageCard from "./PackageCard";
import Reveal from "./Reveal";

export default function PackagesPreview() {
  const { language, t } = useLanguage();
  const all = getLocalizedPackages(language);
  const featured = featuredPackageIds
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="section-pad bg-dark-surface/40 border-t border-warm-white/10">
      <div className="container-max">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="eyebrow text-refer-yellow mb-4">{t.preview.eyebrow}</p>
            <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white max-w-lg">
              {t.preview.title}
            </h2>
          </div>
          <Link
            href="/paket"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-warm-white/85 hover:text-refer-yellow transition-colors"
          >
            {t.preview.viewAll}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 pt-3">
          {featured.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 0.08}>
              <PackageCard pkg={pkg} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
