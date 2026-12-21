/** Set by /api/preview so the Contentful iframe keeps draft CPA after redirect. */
export const CONTENTFUL_PREVIEW_COOKIE = 'soma_contentful_preview';

export function isContentfulPreviewQuery(
  query: Record<string, string | string[] | undefined>,
): boolean {
  return query.contentful_preview === '1';
}
