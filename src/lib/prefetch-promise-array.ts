import { prefetchMap } from '@src/lib/prefetch-mappings';

interface PrefetchPromiseArrOptions {
  inputArr: Array<{ __typename?: string; sys?: { id: string } } | null | undefined> | null | undefined;
  queryClient: import('@tanstack/react-query').QueryClient;
  locale?: string;
  preview?: boolean;
}

/** Walks page sections and prefetches each component's full GraphQL fragment in parallel. */
export const prefetchPromiseArr = ({
  inputArr,
  queryClient,
  locale,
  preview = false,
}: PrefetchPromiseArrOptions) =>
  inputArr?.map(item => {
    if (!item) return;

    const { __typename, sys } = item;

    if (!__typename || !sys?.id) return;

    const query = prefetchMap?.[__typename];

    if (!query) return;

    return queryClient.prefetchQuery(
      query.getKey({ id: sys.id, locale, preview }),
      query.fetcher({ id: sys.id, locale, preview }),
    );
  }) || [];
