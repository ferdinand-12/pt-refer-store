"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { categories } from "@/data/packages";
import Reveal from "./Reveal";

export default function CategoryGrid() {
  const { language, t } = useLanguage();

  return (
    <section id="services" className="section-pad border-t border-warm-white/10">
      <div className="container-max">
        <div className="grid md:grid-cols-12 gap-8 mb-14 md:mb-20">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-refer-yellow mb-4">{t.categories.eyebrow}</p>
            <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white max-w-md">
              {t.categories.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-6 md:col-start-7 self-end">
            <p className="text-muted-gray text-base md:text-lg max-w-md">
              {t.categories.description}
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 border-t border-l border-warm-white/10">
          {categories.map((c, i) => (
            <Reveal key={c.key} delay={i * 0.08} className="border-r border-b border-warm-white/10">
              <Link
                href={`/paket?k=${c.key}`}
                className="group flex h-full flex-col p-8 md:p-9 hover:bg-dark-surface transition-colors"
              >
                <span className="eyebrow text-muted-gray">{c.index}</span>
                <h3 className="font-heading text-xl mt-6 mb-3 text-warm-white">
                  {c.title[language]}
                </h3>
                <p className="text-sm text-muted-gray leading-relaxed mb-8">
                  {c.description[language]}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm text-refer-yellow">
                  {t.categories.viewPackages}
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
