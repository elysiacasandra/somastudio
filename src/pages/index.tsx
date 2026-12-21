import { GetStaticProps, NextPage } from 'next';

import CtfPageGql from '@src/components/features/ctf-components/ctf-page/ctf-page-gql';
import { getRevalidateSeconds } from '@src/lib/isr-config';
import { prefetchPageProps } from '@src/lib/prefetch-page-props';

const LangPage: NextPage = () => {
  return <CtfPageGql slug="/" />;
};

/**
 * INTERVIEW: ISR — pages are statically generated at build/first request, then cached at the edge.
 * revalidate: time-based background refresh; /api/revalidate provides on-demand invalidation on publish.
 * preview: true (Next.js Preview Mode via /api/preview) bypasses cache for Contentful draft content.
 */
export const getStaticProps: GetStaticProps = async ({ locale, preview }) => {
  try {
    const props = await prefetchPageProps({
      slug: 'home',
      locale,
      preview: preview ?? false,
    });

    return preview
      ? { props }
      : {
          props,
          revalidate: getRevalidateSeconds(),
        };
  } catch {
    return {
      notFound: true,
    };
  }
};

export default LangPage;
