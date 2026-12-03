export const locales = ["ru", "en", "kk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

export const siteUrl = "https://dauren-akhmetov.vercel.app";

/** Short labels for the language switcher, each written in its own language. */
export const localeLabels: Record<Locale, { short: string; name: string }> = {
  ru: { short: "Рус", name: "Русский" },
  en: { short: "Eng", name: "English" },
  kk: { short: "Қаз", name: "Қазақша" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Picks the best supported locale from an Accept-Language header.
 * "kk-KZ,ru;q=0.9" -> "kk". Falls back to the default locale.
 */
export function matchLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return ranked.find((r) => isLocale(r.lang))?.lang as Locale | undefined ?? defaultLocale;
}
