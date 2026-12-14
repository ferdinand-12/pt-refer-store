"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { whatsappLink } from "@/lib/contact";

export default function WhatsAppFloat() {
  const { t } = useLanguage();
  return (
    <a
      href={whatsappLink(t.messages.generalInquiry)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloatAria}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-refer-yellow text-deep-black shadow-lg shadow-black/40 hover:bg-refer-yellow-dim transition-colors"
    >
      <MessageCircle size={24} />
    </a>
  );
}
