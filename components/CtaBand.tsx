"use client";

import { Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT, whatsappLink } from "@/lib/contact";
import Reveal from "./Reveal";

export default function CtaBand() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="section-pad bg-dark-surface border-t border-warm-white/10">
      <div className="container-max">
        <Reveal className="max-w-3xl">
          <h2 className="font-heading text-balance text-3xl sm:text-4xl md:text-5xl font-semibold text-warm-white mb-6">
            {t.cta.title}
          </h2>
          <p className="text-muted-gray text-base md:text-lg mb-10 max-w-xl">{t.cta.description}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappLink(t.messages.generalInquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[12px] bg-refer-yellow px-7 py-4 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors"
            >
              <MessageCircle size={16} />
              {t.cta.whatsapp}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-2 rounded-[12px] border border-warm-white/20 px-7 py-4 text-sm font-medium text-warm-white hover:border-refer-yellow hover:text-refer-yellow transition-colors"
            >
              <Mail size={16} />
              {t.cta.email}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
