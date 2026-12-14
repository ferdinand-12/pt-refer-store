"use client";

import Reveal from "./Reveal";

export default function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative pt-[130px] pb-12 md:pt-[170px] md:pb-16 overflow-hidden">
      <div className="pointer-events-none absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-refer-yellow/[0.06] blur-[120px]" />
      <div className="container-max relative">
        <Reveal>
          <p className="eyebrow text-refer-yellow mb-5">{eyebrow}</p>
          <h1 className="font-heading text-balance text-4xl md:text-5xl font-semibold text-warm-white max-w-3xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-base md:text-lg text-muted-gray max-w-2xl">{description}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
