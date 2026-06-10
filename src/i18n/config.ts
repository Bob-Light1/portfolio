export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Bilingual value helper. */
export type I18nText = Record<Locale, string>;

/** Pick the right language from a bilingual object (falls back to FR). */
export function pick<T>(value: Record<Locale, T>, locale: Locale): T {
  return value[locale] ?? value[defaultLocale];
}
