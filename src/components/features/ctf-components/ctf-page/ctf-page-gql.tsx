import { useContentfulLiveUpdates } from '@contentful/live-preview/react';
import Head from 'next/head';

import CtfPage from './ctf-page';

import { useCtfPageQuery } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { PageError } from '@src/components/features/errors/page-error';
import { JsonLd } from '@src/components/features/seo/json-ld';
import { useContentfulContext } from '@src/contentful-context';
import { CHOOSE_CARE_FAQS, CHOOSE_CARE_SLUG } from '@src/lib/content/choose-care-guide';
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildLocalBusinessJsonLd,
  buildServiceJsonLd,
  buildWebsiteJsonLd,
} from '@src/lib/seo/json-ld';
import { SITE_BUSINESS } from '@src/lib/seo/site-business';
import { tryget } from '@src/utils';
import contentfulConfig from 'contentful.config';

interface Props {
  topic?: string;
  slug: string;
}

const SERVICE_SCHEMA_BY_SLUG: Record<string, { name: string; description: string }> = {
  osteopathy: {
    name: 'Osteopathy',
    description:
      'Osteopathy in Preston, Melbourne — hands-on care for how you move, feel, and recover at Soma Studio.',
  },
  massage: {
    name: 'Remedial Massage and Relaxation Massage',
    description:
      'Remedial Massage and Relaxation Massage in Preston, Melbourne — targeted or restorative soft-tissue care at Soma Studio.',
  },
};

const CtfPageGql = ({ slug: slugFromProps }: Props) => {
  const slug = !slugFromProps || slugFromProps === '/' ? 'home' : slugFromProps;

  const { previewActive, locale } = useContentfulContext();

  const { isLoading, data } = useCtfPageQuery(
    {
      slug,
      locale,
      preview: previewActive,
    },
    previewActive ? { staleTime: 0, refetchOnMount: true } : undefined,
  );

  const page = useContentfulLiveUpdates(tryget(() => data?.pageCollection!.items[0]));

  if (isLoading) return <></>;
  if (!page) {
    const error = {
      code: 404,
      message:
        'We were not able to locate the content you were looking for, please check the url for possible typos',
    };
    return <PageError error={error} />;
  }

  const { seo } = page;

  const metaTags = {
    title: seo?.title ?? page.pageName,
    description: seo?.description ?? contentfulConfig.meta.description,
    image: seo?.image,
    no_index: seo?.noIndex,
    no_follow: seo?.noFollow,
    canonical: seo?.canonicalUrl,
  };

  const robots = [
    metaTags.no_index === true ? 'noindex' : undefined,
    metaTags.no_follow === true ? 'nofollow' : undefined,
  ].filter((x): x is string => x !== undefined);

  const pagePath = page.slug === 'home' ? '' : `/${page.slug}`;
  const pageUrl = `${contentfulConfig.meta.url}${pagePath}`;
  const canonicalUrl = metaTags.canonical ?? pageUrl;
  const ogImage = metaTags.image?.url
    ? `${metaTags.image.url}?w=1200&h=630&f=faces&fit=fill`
    : contentfulConfig.meta.image;

  const breadcrumbItems =
    page.slug === 'home'
      ? [{ name: 'Home', path: '/' }]
      : [
          { name: 'Home', path: '/' },
          { name: page.pageName || page.slug || 'Page', path: pagePath || '/' },
        ];

  const serviceSchema = page.slug ? SERVICE_SCHEMA_BY_SLUG[page.slug] : undefined;
  const structuredData = [
    buildLocalBusinessJsonLd(),
    buildWebsiteJsonLd(),
    buildBreadcrumbJsonLd(breadcrumbItems),
    serviceSchema
      ? buildServiceJsonLd({
          name: serviceSchema.name,
          description: serviceSchema.description,
          path: `/${page.slug}`,
        })
      : null,
    page.slug === CHOOSE_CARE_SLUG ? buildFaqPageJsonLd([...CHOOSE_CARE_FAQS]) : null,
  ].filter(Boolean) as Record<string, unknown>[];

  return (
    <>
      <Head>
        {metaTags.title && (
          <>
            <title key="title">{metaTags.title}</title>
            <meta key="og:title" property="og:title" content={metaTags.title} />
            <meta key="twitter:title" name="twitter:title" content={metaTags.title} />
          </>
        )}
        {metaTags.description && (
          <>
            <meta key="description" name="description" content={metaTags.description} />
            <meta key="og:description" property="og:description" content={metaTags.description} />
            <meta
              key="twitter:description"
              name="twitter:description"
              content={metaTags.description}
            />
          </>
        )}
        {robots.length > 0 && <meta key="robots" name="robots" content={robots.join(', ')} />}
        {canonicalUrl && <link key="canonical" rel="canonical" href={canonicalUrl} />}
        {ogImage && (
          <>
            <meta key="og:image" property="og:image" content={ogImage} />
            <meta key="og:image:width" property="og:image:width" content="1200" />
            <meta key="og:image:height" property="og:image:height" content="630" />
            <meta
              key="og:image:alt"
              property="og:image:alt"
              content={metaTags.image?.title || metaTags.title || SITE_BUSINESS.name}
            />
            <meta key="twitter:image" name="twitter:image" content={ogImage} />
          </>
        )}
        <meta key="og:url" property="og:url" content={pageUrl} />
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:site_name" property="og:site_name" content={SITE_BUSINESS.name} />
        <meta key="og:locale" property="og:locale" content="en_AU" />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="geo.region" name="geo.region" content="AU-VIC" />
        <meta key="geo.placename" name="geo.placename" content="Preston" />
        <meta
          key="geo.position"
          name="geo.position"
          content={`${SITE_BUSINESS.latitude};${SITE_BUSINESS.longitude}`}
        />
        <meta
          key="ICBM"
          name="ICBM"
          content={`${SITE_BUSINESS.latitude}, ${SITE_BUSINESS.longitude}`}
        />
      </Head>
      <JsonLd data={structuredData} />
      <CtfPage {...page} />
    </>
  );
};

export default CtfPageGql;
