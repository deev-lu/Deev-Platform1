import type { Dict } from "./en";
import type { Locale } from "../lib/i18n";

/**
 * The dictionaries, one language at a time (since 19 Dec 2026).
 *
 * The browser used to download the English, French and German text of every
 * page in its main script, about 260 KB of the 780 KB, to show one language.
 * Now each language is its own chunk (`locale-en`, `locale-fr`, `locale-de`,
 * named in vite.config.ts): main.tsx loads the page's language before React
 * takes over, the prerender preloads that chunk in each document, and a
 * language switch loads the next one before it navigates.
 *
 * The server bundle (entry-server.tsx) hands all three in with `provideDicts`,
 * so prerendering stays synchronous.
 */
const loaded: Partial<Record<Locale, Dict>> = {};
const pending: Partial<Record<Locale, Promise<Dict>>> = {};

const loaders: Record<Locale, () => Promise<Dict>> = {
  en: () => import("./en").then((m) => m.en),
  fr: () => import("./fr").then((m) => m.fr),
  de: () => import("./de").then((m) => m.de),
};

export function loadLocale(locale: Locale): Promise<Dict> {
  const ready = loaded[locale];
  if (ready) return Promise.resolve(ready);
  return (pending[locale] ??= loaders[locale]().then((d) => (loaded[locale] = d)));
}

export function getDict(locale: Locale): Dict | undefined {
  return loaded[locale];
}

export function provideDicts(dicts: Record<Locale, Dict>) {
  Object.assign(loaded, dicts);
}
