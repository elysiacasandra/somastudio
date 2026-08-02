import type { NextApiRequest, NextApiResponse } from 'next';

import i18nConfig from 'next-i18next.config';

const { locales, defaultLocale } = i18nConfig.i18n;

/**
 * INTERVIEW: Preview / Draft Mode — editors bypass ISR cache and see draft Contentful content.
 * Configure Contentful preview URL: /api/preview?secret=...&slug={entry.fields.slug}
 *
 * Uses Draft Mode (bypass cookie only) instead of setPreviewData. Next's compiled
 * jsonwebtoken breaks under this project's webpack bundling of API routes
 * (`jsonwebtoken.sign is not a function` / Buffer prototype errors).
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

  res.setDraftMode({ enable: true });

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
