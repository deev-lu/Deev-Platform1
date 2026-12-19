import { useCallback } from "react";
import { useLocation } from "react-router";
import type { Dict } from "../locales";
import { getDict, loadLocale } from "../locales/registry";
import { localeFromPath, withLocale, type Locale } from "./i18n";

/**
 * The locale comes from the URL, so these are derived state rather than stored
 * state: nothing to keep in sync, nothing to hydrate wrong, and a shared link
 * always opens in the language it was shared in.
 */
export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname);
}

/**
 * The page's dictionary. Loaded before React starts (main.tsx) and before a
 * language switch navigates, so it is normally there; if a route ever renders
 * a language that has not arrived yet (the browser's back button across a
 * language change), it suspends until it has, instead of showing keys.
 */
export function useT(): Dict {
  const locale = useLocale();
  const dict = getDict(locale);
  if (!dict) throw loadLocale(locale);
  return dict;
}

/** ("/contact") -> "/fr/contact" while the visitor is reading French. */
export function useLocalePath(): (path: string) => string {
  const locale = useLocale();
  return useCallback((path: string) => withLocale(path, locale), [locale]);
}
