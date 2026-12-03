import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ru: () => import("./dictionaries/ru").then((m) => m.ru),
  en: () => import("./dictionaries/en").then((m) => m.en),
  kk: () => import("./dictionaries/kk").then((m) => m.kk),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
export type { Dictionary };
