import { QueryCache } from '@tanstack/query-core';
import Router from 'next/router';

import { getRevalidateSeconds } from '@src/lib/isr-config';

/**
 * INTERVIEW: Caching / revalidation — client-side React Query policy after ISR hydration.
 * staleTime matches ISR revalidate window so client cache aligns with edge HTML cache.
 * refetchOnMount/windowFocus: false → trust prefetched data, avoid duplicate Contentful calls.
 */
export const queryConfig = {
  queryCache: new QueryCache({
    // INTERVIEW: Failure mode — global GraphQL error redirects to 404. Simple UX; log to Sentry in production.
    onError: () => {
      const inPreview =
        Router.isPreview ||
        Router.query?.contentful_preview === '1' ||
        Router.query?.preview === 'true';
      if (inPreview) return;
      Router.push({ pathname: '/404' });
    },
  }),
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: getRevalidateSeconds() * 1000,
      refetchOnMount: false,
      refetchIntervalInBackground: false,
      refetchOnWindowFocus: false,
    },
  },
};
