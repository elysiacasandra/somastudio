import { GetStaticPaths, GetStaticProps, NextPage } from 'next';
import { useRouter } from 'next/router';

import CtfPageGql from '@src/components/features/ctf-components/ctf-page/ctf-page-gql';
import { fetchAllPageSlugs } from '@src/lib/fetch-all-page-slugs';
import { getRevalidateSeconds } from '@src/lib/isr-config';
import { prefetchPageProps } from '@src/lib/prefetch-page-props';

const SlugPage: NextPage = () => {
  const router = useRouter();
  const slug = (router?.query.slug as string) || '';

  return <CtfPageGql slug={slug} />;
};

/**
 * INTERVIEW: getStaticPaths prebuilds known slugs at deploy time.
 * fallback: 'blocking' generates new CMS pages on first request without a full redeploy.
 */
export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const slugs = await fetchAllPageSlugs();

  const paths =
    locales?.flatMap(locale =>
      slugs
        .filter(slug => slug !== 'home')
        .map(slug => ({
          params: { slug },
          locale,
        })),
    ) ?? [];

  return {
    paths,
    fallback: 'blocking',
  };
};

export const getStaticProps: GetStaticProps = async ({ locale, params, preview }) => {
  const slug = params?.slug as string;

  try {
    const props = await prefetchPageProps({
      slug,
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

export default SlugPage;
