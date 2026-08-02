import { customFetcher } from '@src/lib/fetchConfig';

const ALL_PAGE_SLUGS_QUERY = `
  query AllPageSlugs($locale: String, $preview: Boolean) {
    pageCollection(locale: $locale, preview: $preview, limit: 100) {
      items {
        slug
      }
    }
  }
`;

type AllPageSlugsResponse = {
  pageCollection?: {
    items: Array<{ slug?: string | null } | null>;
  } | null;
};

/**
 * Fetches published page slugs at build time for getStaticPaths.
 * fallback: 'blocking' handles slugs created after the last deploy.
 */
export const fetchAllPageSlugs = async (locale?: string): Promise<string[]> => {
  const data = await customFetcher<AllPageSlugsResponse, { locale?: string; preview: boolean }>(
    ALL_PAGE_SLUGS_QUERY,
    { locale, preview: false },
  )();

  /** Temporarily hidden until gift-card checkout (VaocherApp) is ready */
  const HIDDEN_PAGE_SLUGS = new Set(['gift-cards']);

  return (
    data.pageCollection?.items
      .map(item => item?.slug)
      .filter(
        (slug): slug is string =>
          typeof slug === 'string' && slug.length > 0 && !HIDDEN_PAGE_SLUGS.has(slug),
      ) ?? []
  );
};
