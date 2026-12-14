"use client";

import { Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function FAQ() {
  const { t } = useLanguage();
  return (
    <section className="section-pad border-t border-warm-white/10">
      <div className="container-max grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-4">
          <p className="eyebrow text-refer-yellow mb-4">{t.faq.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.faq.title}
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-7 md:col-start-6">
          <div className="border-t border-warm-white/10">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group border-b border-warm-white/10 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-warm-white [&::-webkit-details-marker]:hidden">
                  <span className="font-heading text-base md:text-lg">{item.q}</span>
                  <Plus size={18} className="shrink-0 text-refer-yellow transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm md:text-base text-muted-gray leading-relaxed pr-8">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
