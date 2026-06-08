import { dehydrate, QueryClient } from '@tanstack/react-query';

import { useCtfNavigationQuery } from '@src/components/features/ctf-components/ctf-navigation/__generated/ctf-navigation.generated';
import { useCtfPageQuery } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { ComponentReferenceFieldsFragment } from '@src/lib/__generated/graphql.types';
import { getServerSideTranslations } from '@src/lib/get-serverside-translations';
import { prefetchMap, PrefetchMappingTypeFetcher } from '@src/lib/prefetch-mappings';
import { prefetchPromiseArr } from '@src/lib/prefetch-promise-array';

interface PrefetchPagePropsOptions {
  slug: string;
  locale?: string;
  preview?: boolean;
}

/**
 * Shared data loader for ISR/SSG pages.
 * Prefetches page, nav, and nested CMS sections in parallel, then dehydrates for client hydration.
 */
export const prefetchPageProps = async ({
  slug,
  locale,
  preview = false,
}: PrefetchPagePropsOptions) => {
  const queryClient = new QueryClient();

  const prefetchPromises = [
    queryClient.prefetchQuery(
      useCtfPageQuery.getKey({ slug, locale, preview }),
      useCtfPageQuery.fetcher({ slug, locale, preview }),
    ),
    queryClient.prefetchQuery(
      useCtfNavigationQuery.getKey({ locale, preview }),
      useCtfNavigationQuery.fetcher({ locale, preview }),
    ),
  ];

  const pageData = await useCtfPageQuery.fetcher({ slug, locale, preview })();
  const page = pageData.pageCollection?.items[0];

  if (!page) {
    throw new Error(`Page not found: ${slug}`);
  }

  const topSection = page?.topSectionCollection?.items;
  const extraSection = page?.extraSectionCollection?.items;
  const content: ComponentReferenceFieldsFragment | undefined | null = page?.pageContent;

  await Promise.all([
    ...prefetchPromises,
    ...prefetchPromiseArr({ inputArr: topSection, locale, queryClient, preview }),
    ...prefetchPromiseArr({ inputArr: extraSection, locale, queryClient, preview }),
    ...prefetchPromiseArr({ inputArr: [content], locale, queryClient, preview }),
  ]);

  if (content) {
    const { __typename, sys } = content;

    if (!__typename) {
      throw new Error(`Page content missing __typename: ${slug}`);
    }

    const contentQuery = prefetchMap?.[__typename];

    if (!contentQuery) {
      throw new Error(`No prefetch mapping for ${__typename}`);
    }

    const data: PrefetchMappingTypeFetcher = await contentQuery.fetcher({
      id: sys.id,
      locale,
      preview,
    })();

    const inputArr = (() => {
      if ('topicBusinessInfo' in data) {
        return data?.topicBusinessInfo?.body?.links.entries.block;
      }

      if ('topicPerson' in data) {
        return [data?.topicPerson];
      }

      if ('topicProduct' in data) {
        return [data?.topicProduct];
      }

      return [];
    })();

    await Promise.all([
      ...prefetchPromiseArr({
        inputArr,
        locale,
        queryClient,
        preview,
      }),
    ]);
  }

  return {
    ...(await getServerSideTranslations(locale)),
    dehydratedState: dehydrate(queryClient),
  };
};
