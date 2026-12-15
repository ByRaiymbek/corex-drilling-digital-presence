export const LOCALES = ['en', 'ru', 'kk'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_NAMES: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  kk: 'Қазақша',
};

export const LOCALE_SHORT: Record<Locale, string> = {
  en: 'EN',
  ru: 'RU',
  kk: 'KK',
};

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://corex-drilling-demo.vercel.app';

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function buildLocalizedAlternates(pathWithoutLocale: string) {
  const cleanPath = pathWithoutLocale.startsWith('/') ? pathWithoutLocale : `/${pathWithoutLocale}`;
  const normalized = cleanPath === '/' ? '' : cleanPath;

  return {
    canonical: `${SITE_URL}/en${normalized}`,
    languages: {
      en: `${SITE_URL}/en${normalized}`,
      ru: `${SITE_URL}/ru${normalized}`,
      kk: `${SITE_URL}/kk${normalized}`,
      'x-default': `${SITE_URL}/en${normalized}`,
    },
  };
}
