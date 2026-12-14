"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function WhyUs() {
  const { t } = useLanguage();
  return (
    <section className="section-pad bg-dark-surface border-t border-warm-white/10">
      <div className="container-max grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-refer-yellow mb-4">{t.why.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.why.title}
          </h2>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7 grid gap-8">
          {t.why.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="border-t border-warm-white/10 pt-6">
              <h3 className="font-heading text-xl text-warm-white mb-2">{item.title}</h3>
              <p className="text-sm text-muted-gray leading-relaxed">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
