import type { NextApiRequest, NextApiResponse } from 'next';

import i18nConfig from 'next-i18next.config';

const { locales, defaultLocale } = i18nConfig.i18n;

/**
 * INTERVIEW: Preview mode — editors bypass ISR cache and see draft Contentful content.
 * Configure Contentful preview URL: /api/preview?secret=...&slug={entry.fields.slug}
 * Next.js preview cookies make getStaticProps run on every request with preview: true.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.query.secret !== process.env.CONTENTFUL_PREVIEW_SECRET) {
    return res.status(401).json({ message: 'Invalid secret' });
  }

  const slug = typeof req.query.slug === 'string' ? req.query.slug : 'home';
  const locale =
    typeof req.query.locale === 'string' && locales.includes(req.query.locale)
      ? req.query.locale
      : defaultLocale;

  res.setPreviewData({ slug, locale });

  const redirectPath =
    locale === defaultLocale
      ? slug === 'home'
        ? '/'
        : `/${slug}`
      : slug === 'home'
        ? `/${locale}`
        : `/${locale}/${slug}`;

  res.redirect(redirectPath);
}
