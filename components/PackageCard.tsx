"use client";

import { Check, Clock, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SHOW_PRICES } from "@/data/config";
import { categories, formatRupiah, type Package } from "@/data/packages";
import { whatsappLink } from "@/lib/contact";

export default function PackageCard({ pkg }: { pkg: Package }) {
  const { language, t } = useLanguage();
  const category = categories.find((c) => c.key === pkg.category)!;
  const showPrice = SHOW_PRICES && pkg.price !== null;

  const message = t.messages.order
    .replace("{package}", pkg.name)
    .replace("{category}", category.title[language]);

  return (
    <article
      className={`@container relative flex h-full flex-col rounded-[16px] border p-7 md:p-8 ${
        pkg.popular
          ? "border-refer-yellow/60 bg-dark-surface"
          : "border-warm-white/10 bg-dark-surface/60"
      }`}
    >
      {pkg.popular && (
        <span className="absolute -top-3 left-7 rounded-full bg-refer-yellow px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-deep-black">
          {t.packages.popular}
        </span>
      )}

      <h3 className="font-heading text-xl text-warm-white">{pkg.name}</h3>
      <p className="mt-2 text-sm text-muted-gray min-h-[40px]">{pkg.tagline}</p>

      <div className="mt-6 pb-6 border-b border-warm-white/10">
        {showPrice ? (
          <>
            <p className="eyebrow text-muted-gray mb-1">{t.packages.startingFrom}</p>
            <p className="font-heading text-3xl font-semibold text-warm-white">
              {formatRupiah(pkg.price!)}
              {pkg.priceSuffix && (
                <span className="ml-1 text-sm font-normal text-muted-gray">{pkg.priceSuffix}</span>
              )}
            </p>
          </>
        ) : (
          <p className="font-heading text-xl font-semibold text-refer-yellow">
            {t.packages.priceOnRequest}
          </p>
        )}
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-warm-white/65">
          <Clock size={13} />
          {t.packages.duration}: {pkg.duration}
        </p>
      </div>

      <p className="eyebrow text-muted-gray mt-6 mb-3">{t.packages.includes}</p>
      <ul className="flex flex-col gap-2.5 mb-6">
        {pkg.features.map((f) => (
          <li key={f} className="flex gap-2.5 text-sm text-warm-white/80">
            <Check size={15} className="mt-0.5 shrink-0 text-refer-yellow" />
            {f}
          </li>
        ))}
      </ul>

      {pkg.note && <p className="text-xs text-muted-gray mb-6">{pkg.note}</p>}

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-auto inline-flex items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-sm font-medium transition-colors ${
          pkg.popular
            ? "bg-refer-yellow text-deep-black hover:bg-refer-yellow-dim"
            : "border border-warm-white/20 text-warm-white hover:border-refer-yellow hover:text-refer-yellow"
        }`}
      >
        <MessageCircle size={16} />
        {t.packages.order}
      </a>
    </article>
  );
}
