import type { NextApiRequest, NextApiResponse } from 'next';

import { getRevalidatePathsForSlug } from '@src/lib/get-revalidate-paths';

type ContentfulWebhookPayload = {
  fields?: {
    slug?: Record<string, string> | string;
  };
  sys?: {
    contentType?: {
      sys?: {
        id?: string;
      };
    };
  };
};

const getSlugFromWebhook = (body: ContentfulWebhookPayload): string | null => {
  const slugField = body?.fields?.slug;

  if (typeof slugField === 'string') {
    return slugField;
  }

  if (slugField && typeof slugField === 'object') {
    const localizedSlug = Object.values(slugField).find(
      value => typeof value === 'string' && value.length > 0,
    );
    return localizedSlug ?? null;
  }

  return null;
};

/**
 * INTERVIEW: On-demand ISR revalidation — Contentful publish webhook calls this endpoint.
 * Immediately invalidates cached HTML for the published page instead of waiting for the revalidate interval.
 * Secured with REVALIDATION_SECRET; configure webhook: POST /api/revalidate?secret=...
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  if (req.query.secret !== process.env.REVALIDATION_SECRET) {
    return res.status(401).json({ message: 'Invalid secret' });
  }

  const slugFromQuery = typeof req.query.slug === 'string' ? req.query.slug : null;
  const slugFromBody = typeof req.body?.slug === 'string' ? req.body.slug : null;
  const slugFromWebhook = getSlugFromWebhook(req.body as ContentfulWebhookPayload);
  const slug = slugFromQuery ?? slugFromBody ?? slugFromWebhook;

  if (!slug) {
    return res.status(400).json({ message: 'Missing slug' });
  }

  try {
    const paths = getRevalidatePathsForSlug(slug);
    await Promise.all(paths.map(path => res.revalidate(path)));

    return res.json({ revalidated: true, slug, paths });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error revalidating';
    return res.status(500).json({ message });
  }
}
