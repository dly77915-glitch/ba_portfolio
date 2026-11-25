/**
 * i18n helpers — locale detection and label resolution.
 * Phase 01: minimal helpers; dictionary expanded in Phase 02.
 */

export type Locale = 'en' | 'vi';

export const LOCALES: Locale[] = ['en', 'vi'];
export const DEFAULT_LOCALE: Locale = 'en';

/** Map a locale to its path prefix (empty for EN default). */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`;
}

/** Given a pathname (with base stripped), extract the locale. */
export function detectLocale(pathname: string): Locale {
  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
      return locale;
    }
  }
  return DEFAULT_LOCALE;
}

/** Strip the locale prefix from a pathname. */
export function stripLocale(pathname: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return pathname;
  const prefix = `/${locale}`;
  return pathname.startsWith(prefix) ? pathname.slice(prefix.length) || '/' : pathname;
}
