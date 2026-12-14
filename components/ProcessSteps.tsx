"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";

export default function ProcessSteps() {
  const { t } = useLanguage();
  return (
    <section className="section-pad border-t border-warm-white/10">
      <div className="container-max">
        <Reveal className="mb-14 md:mb-16 max-w-xl">
          <p className="eyebrow text-refer-yellow mb-4">{t.process.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white">
            {t.process.title}
          </h2>
        </Reveal>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-warm-white/10">
          {t.process.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="border-r border-b border-warm-white/10 p-7">
              <li className="list-none">
                <span className="eyebrow text-refer-yellow">0{i + 1}</span>
                <h3 className="font-heading text-lg mt-5 mb-2 text-warm-white">{s.title}</h3>
                <p className="text-sm text-muted-gray leading-relaxed">{s.desc}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
