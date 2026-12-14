"use client";

import { useLanguage } from "@/context/LanguageContext";
import Reveal from "./Reveal";
import PageHeader from "./PageHeader";

export default function AboutContent() {
  const { t } = useLanguage();
  const a = t.about;
  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={a.title} description={a.description} />

      <section className="section-pad border-t border-warm-white/10">
        <div className="container-max grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-6 grid gap-6">
            {a.paragraphs.map((p) => (
              <p key={p} className="text-base md:text-lg text-warm-white/80 leading-relaxed">{p}</p>
            ))}
          </Reveal>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="eyebrow text-muted-gray mb-6">{a.valuesTitle}</p>
            </Reveal>
            <div className="grid gap-6">
              {a.values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08} className="border-t border-warm-white/10 pt-5">
                  <h3 className="font-heading text-lg text-warm-white mb-1.5">{v.title}</h3>
                  <p className="text-sm text-muted-gray">{v.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
