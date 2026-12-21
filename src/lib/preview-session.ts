/** Set by /api/preview so the Contentful iframe keeps draft CPA after redirect. */
export const CONTENTFUL_PREVIEW_COOKIE = 'soma_contentful_preview';

export function isContentfulPreviewQuery(
  query: Record<string, string | string[] | undefined>,
): boolean {
  return query.contentful_preview === '1';
}

/** True in Contentful’s live-preview iframe (before Next router hydrates `query`). */
export function isEmbeddedContentfulPreview(): boolean {
  if (typeof window === 'undefined') return false;
  if (new URLSearchParams(window.location.search).get('contentful_preview') === '1') {
    return true;
  }
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}
