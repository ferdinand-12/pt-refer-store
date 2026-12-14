"use client";

import { useLanguage } from "@/context/LanguageContext";
import PageHeader from "./PageHeader";

export default function PackagesPageHeader() {
  const { t } = useLanguage();
  return (
    <PageHeader
      eyebrow={t.packages.eyebrow}
      title={t.packages.title}
      description={t.packages.description}
    />
  );
}
