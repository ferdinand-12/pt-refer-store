export type Language = "id" | "en";

export type Localized<T = string> = {
  id: T;
  en: T;
};

// Bentuk terjemahan mengikuti translations/id.ts (sumber kebenaran).
export type Translations = typeof import("@/translations/id").id;
