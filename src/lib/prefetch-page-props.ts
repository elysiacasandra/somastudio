import { dehydrate, QueryClient } from '@tanstack/react-query';

import { useCtfNavigationQuery } from '@src/components/features/ctf-components/ctf-navigation/__generated/ctf-navigation.generated';
import { useCtfPageQuery } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { getServerSideTranslations } from '@src/lib/get-serverside-translations';

interface PrefetchPagePropsOptions {
  slug: string;
  locale?: string;
  preview?: boolean;
}

/**
 * Shared data loader for ISR/SSG pages.
 * Prefetches page and nav in parallel; section fields are embedded in the page query.
 */
export const prefetchPageProps = async ({
  slug,
  locale,
  preview = false,
}: PrefetchPagePropsOptions) => {
  const queryClient = new QueryClient();

  const pageData = await useCtfPageQuery.fetcher({ slug, locale, preview })();
  const page = pageData.pageCollection?.items[0];

  if (!page) {
    throw new Error(`Page not found: ${slug}`);
  }

  await Promise.all([
    queryClient.prefetchQuery(
      useCtfPageQuery.getKey({ slug, locale, preview }),
      useCtfPageQuery.fetcher({ slug, locale, preview }),
    ),
    queryClient.prefetchQuery(
      useCtfNavigationQuery.getKey({ locale, preview }),
      useCtfNavigationQuery.fetcher({ locale, preview }),
    ),
  ]);

  return {
    ...(await getServerSideTranslations(locale)),
    dehydratedState: dehydrate(queryClient),
  };
};
