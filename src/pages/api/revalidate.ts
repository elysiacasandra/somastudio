import type { NextApiRequest, NextApiResponse } from 'next';

import { fetchAllPageSlugs } from '@src/lib/fetch-all-page-slugs';
import { getRevalidatePathsForSlug } from '@src/lib/get-revalidate-paths';

type ContentfulWebhookPayload = {
  fields?: Record<string, unknown>;
  sys?: {
    contentType?: {
      sys?: {
        id?: string;
      };
    };
  };
};

const parseWebhookBody = (body: unknown): ContentfulWebhookPayload | null => {
  if (!body) return null;

  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as ContentfulWebhookPayload;
    } catch {
      return null;
    }
  }

  if (typeof body === 'object') {
    const record = body as Record<string, unknown>;
    if (record.fields || record.sys) {
      return record as ContentfulWebhookPayload;
    }
    if (record.entity && typeof record.entity === 'object') {
      return record.entity as ContentfulWebhookPayload;
    }
  }

  return null;
};

const getContentTypeId = (body: ContentfulWebhookPayload | null): string | null =>
  body?.sys?.contentType?.sys?.id ?? null;

const getLocalizedFieldValue = (field: unknown): string | null => {
  if (typeof field === 'string' && field.length > 0) {
    return field;
  }

  if (field && typeof field === 'object') {
    const localized = Object.values(field as Record<string, unknown>).find(
      value => typeof value === 'string' && value.length > 0,
    );
    return typeof localized === 'string' ? localized : null;
  }

  return null;
};

const getSlugFromWebhook = (body: ContentfulWebhookPayload | null): string | null => {
  if (!body?.fields) return null;
  return getLocalizedFieldValue(body.fields.slug);
};

const revalidatePaths = async (res: NextApiResponse, paths: string[]) => {
  const uniquePaths = [...new Set(paths)];
  await Promise.all(uniquePaths.map(path => res.revalidate(path)));
  return uniquePaths;
};

const revalidateAllPages = async (res: NextApiResponse) => {
  const slugs = await fetchAllPageSlugs();
  const paths = slugs.flatMap(slug => getRevalidatePathsForSlug(slug));
  const uniquePaths = await revalidatePaths(res, paths);
  return { slugs, paths: uniquePaths };
};

/**
 * On-demand ISR revalidation (Option B).
 * - Page publish (has slug): revalidate that page's locale paths.
 * - Nav, components, or any other entry (no slug): revalidate all pages.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const expectedSecret = process.env.REVALIDATION_SECRET?.replace(/^['"]|['"]$/g, '');
  const providedSecret =
    typeof req.query.secret === 'string'
      ? req.query.secret.replace(/^['"]|['"]$/g, '')
      : null;

  if (!expectedSecret || providedSecret !== expectedSecret) {
    return res.status(401).json({ message: 'Invalid secret' });
  }

  const body = parseWebhookBody(req.body);
  const contentType = getContentTypeId(body);

  const slugFromQuery = typeof req.query.slug === 'string' ? req.query.slug : null;
  const slugFromBody = typeof req.body?.slug === 'string' ? req.body.slug : null;
  const slugFromWebhook = getSlugFromWebhook(body);
  const slug = slugFromQuery ?? slugFromBody ?? slugFromWebhook;

  try {
    if (slug) {
      const paths = await revalidatePaths(res, getRevalidatePathsForSlug(slug));
      return res.json({ revalidated: true, scope: 'page', slug, contentType, paths });
    }

    if (contentType) {
      const { slugs, paths } = await revalidateAllPages(res);
      return res.json({
        revalidated: true,
        scope: 'all-pages',
        contentType,
        slugs,
        paths,
      });
    }

    return res.status(400).json({
      message: 'Missing slug and content type',
      hint: 'Ensure the webhook sends the full entry JSON body on Publish.',
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error revalidating';
    return res.status(500).json({ message, contentType });
  }
}
