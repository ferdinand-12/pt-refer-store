"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { categories, getLocalizedPackages, type CategoryKey } from "@/data/packages";
import PackageCard from "./PackageCard";

const keys = categories.map((c) => c.key);

function isCategory(v: string | null): v is CategoryKey {
  return v !== null && (keys as string[]).includes(v);
}

function Browser({ initial }: { initial: CategoryKey }) {
  const { language, t } = useLanguage();
  const [active, setActive] = useState<CategoryKey>(initial);
  const packages = getLocalizedPackages(language).filter((p) => p.category === active);
  const current = categories.find((c) => c.key === active)!;

  const select = (key: CategoryKey) => {
    setActive(key);
    window.history.replaceState(null, "", `/paket?k=${key}`);
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={t.packages.tabsAria}
        className="flex gap-2 overflow-x-auto pb-2 -mx-5 px-5 md:mx-0 md:px-0"
      >
        {categories.map((c) => (
          <button
            key={c.key}
            role="tab"
            type="button"
            aria-selected={active === c.key}
            onClick={() => select(c.key)}
            className={`shrink-0 rounded-[12px] border px-5 py-2.5 text-sm font-medium transition-colors ${
              active === c.key
                ? "border-refer-yellow bg-refer-yellow text-deep-black"
                : "border-warm-white/15 text-warm-white/80 hover:border-refer-yellow/60"
            }`}
          >
            {c.title[language]}
          </button>
        ))}
      </div>

      <p className="mt-6 mb-10 text-muted-gray max-w-xl">{current.description[language]}</p>

      <div role="tabpanel" className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 pt-3">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}

        {/* Kartu custom di akhir setiap kategori */}
        <article className="flex h-full flex-col justify-between rounded-[16px] border border-dashed border-warm-white/20 p-7 md:p-8">
          <div>
            <h3 className="font-heading text-xl text-warm-white">{t.packages.customCardTitle}</h3>
            <p className="mt-3 text-sm text-muted-gray">{t.packages.customCardText}</p>
          </div>
          <a
            href="#custom"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-refer-yellow"
          >
            {t.packages.customCardCta}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
        </article>
      </div>

      <p className="mt-8 text-xs text-muted-gray max-w-2xl">{t.packages.disclaimer}</p>
    </div>
  );
}

export default function PackagesBrowser() {
  const param = useSearchParams().get("k");
  const initial: CategoryKey = isCategory(param) ? param : "web";
  // key memaksa reset state saat query berubah (mis. klik dari footer).
  return <Browser key={initial} initial={initial} />;
}
