import i18nConfig from 'next-i18next.config';

const { locales, defaultLocale } = i18nConfig.i18n;

/**
 * Maps a Contentful page slug to Next.js paths for all configured locales.
 * Home is served from index.tsx, not [slug].tsx.
 */
export const getRevalidatePathsForSlug = (slug: string): string[] => {
  if (slug === 'home') {
    return locales.map(locale => (locale === defaultLocale ? '/' : `/${locale}`));
  }

  return locales.map(locale =>
    locale === defaultLocale ? `/${slug}` : `/${locale}/${slug}`,
  );
};
