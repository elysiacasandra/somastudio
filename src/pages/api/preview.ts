import type { NextApiRequest, NextApiResponse } from 'next';

import { CONTENTFUL_PREVIEW_COOKIE } from '@src/lib/preview-session';
import i18nConfig from 'next-i18next.config';

const { locales, defaultLocale } = i18nConfig.i18n;

function resolvePreviewSlug(req: NextApiRequest): string {
  const q = req.query;
  const candidates = [q.slug, q['entry.fields.slug'], q['fields.slug']];
  for (const raw of candidates) {
    const value = typeof raw === 'string' ? raw.trim() : '';
    if (value && !value.includes('{')) return value;
  }

  const nested = typeof q.url === 'string' ? q.url : undefined;
  if (nested) {
    try {
      const inner = new URL(nested);
      const fromInner = inner.searchParams.get('slug')?.trim();
      if (fromInner) return fromInner;
    } catch {
      /* ignore */
    }
  }

  return 'home';
}

function resolvePreviewLocale(req: NextApiRequest): string {
  const raw =
    (typeof req.query.locale === 'string' && req.query.locale) ||
    (typeof req.query['entry.sys.locale'] === 'string' && req.query['entry.sys.locale']) ||
    defaultLocale;
  return locales.includes(raw) ? raw : defaultLocale;
}

function pagePath(slug: string, locale: string): string {
  const path =
    locale === defaultLocale
      ? slug === 'home'
        ? '/'
        : `/${slug}`
      : slug === 'home'
        ? `/${locale}`
        : `/${locale}/${slug}`;
  if (path === '/') {
    return '/?contentful_preview=1';
  }
  return `${path}?contentful_preview=1`;
}

/**
 * Contentful Live Preview entrypoint — enables Draft Mode + CPA fetches on somastudio.au (or local).
 * Configure: https://somastudio.au/api/preview?secret=...&slug={entry.fields.slug}&locale={locale}
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const secret = typeof req.query.secret === 'string' ? req.query.secret.trim() : '';
  const expected = process.env.CONTENTFUL_PREVIEW_SECRET?.trim();

  if (!expected || secret !== expected) {
    return res.status(401).json({
      message:
        'Invalid preview secret. Set CONTENTFUL_PREVIEW_SECRET in Vercel / .env and run yarn sync:preview so Contentful → Soma Studio Live Preview uses the same secret.',
    });
  }

  const slug = resolvePreviewSlug(req);
  const locale = resolvePreviewLocale(req);

  res.setDraftMode({ enable: true });

  const previewCookieFlags =
    process.env.NODE_ENV === 'production'
      ? 'Path=/; HttpOnly; Secure; SameSite=None'
      : 'Path=/; HttpOnly; SameSite=Lax';
  res.setHeader('Set-Cookie', `${CONTENTFUL_PREVIEW_COOKIE}=1; ${previewCookieFlags}`);

  res.redirect(302, pagePath(slug, locale));
}
