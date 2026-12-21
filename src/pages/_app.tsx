import { ContentfulLivePreviewProvider } from '@contentful/live-preview/react';
import { ThemeProvider, StyledEngineProvider } from '@mui/material/styles';
import { DehydratedState, Hydrate, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import { appWithTranslation, SSRConfig } from 'next-i18next';
import { useEffect, useState, type ReactNode } from 'react';

import { Layout } from '@src/components/templates/layout/layout';
import { useContentfulContext, ContentfulContentProvider } from '@src/contentful-context';
import { queryConfig } from '@src/lib/gql-client';
import somaTheme from '@src/theme';
import contentfulConfig from 'contentful.config';
import nextI18nConfig from 'next-i18next.config';

/** GA4 Measurement ID — set via NEXT_PUBLIC_GA_MEASUREMENT_ID (Vercel / .env). */
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || 'G-80M7DKSHCS';

/**
 * INTERVIEW: Real-time / dynamic — not a static site.
 * Next.js Preview Mode (/api/preview) or ?preview=true enables Contentful Live Preview
 * (inspector + live updates) for editors only. Production traffic uses the delivery API.
 */
const LivePreviewProvider = ({ children }) => {
  const { previewActive, locale, spaceIds, environment } = useContentfulContext();
  return (
    <ContentfulLivePreviewProvider
      locale={locale}
      space={spaceIds.main}
      environment={environment}
      enableInspectorMode={previewActive}
      enableLiveUpdates={previewActive}
      targetOrigin={['https://app.contentful.com', 'https://app.eu.contentful.com']}
      debugMode={previewActive && process.env.NODE_ENV === 'development'}
    >
      {children}
    </ContentfulLivePreviewProvider>
  );
};

type CustomPageProps = SSRConfig & { dehydratedState: DehydratedState; err: Error };

const AppChrome = ({
  dehydratedState,
  Component,
  pageProps,
  err,
}: {
  dehydratedState: DehydratedState;
  Component: AppProps['Component'];
  pageProps: Record<string, unknown>;
  err?: Error;
}) => {
  const { previewActive } = useContentfulContext();
  const [queryClient] = useState(() => new QueryClient(queryConfig));

  return (
    <QueryClientProvider client={queryClient}>
      {process.env.NODE_ENV === 'development' ? <ReactQueryDevtools initialIsOpen={false} /> : null}
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={somaTheme}>
          <Hydrate state={dehydratedState}>
            <Layout preview={previewActive}>
              <Component {...pageProps} err={err} />
            </Layout>
          </Hydrate>
        </ThemeProvider>
      </StyledEngineProvider>
    </QueryClientProvider>
  );
};

const CustomApp = ({
  Component,
  router,
  pageProps: originalPageProps,
}: AppProps<CustomPageProps>) => {
  const { dehydratedState, err, ...pageProps } = originalPageProps;

  useEffect(() => {
    // INTERVIEW: MUI JSS SSR — styles injected in _document, removed after hydration to avoid duplication.
    // Trade-off: extra SSR work vs FOUC. App Router + CSS-in-JS migration would simplify this.
    const jssStyles = document.querySelector('#jss-server-side');

    if (jssStyles && jssStyles.parentNode) {
      jssStyles.parentNode.removeChild(jssStyles);
    }

    router.events.on('routeChangeComplete', () => null);

    return () => {
      router.events.off('routeChangeComplete', () => null);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width, shrink-to-fit=no"
        />
        <title key="title">{contentfulConfig.meta.title}</title>
        <meta key="og:title" property="og:title" content={contentfulConfig.meta.title} />
        <meta key="description" name="description" content={contentfulConfig.meta.description} />

        <meta
          key="og:description"
          property="og:description"
          content={contentfulConfig.meta.description}
        />
        <meta key="og:image" property="og:image" content={contentfulConfig.meta.image} />
        <meta key="og:image:width" property="og:image:width" content="1200" />
        <meta key="og:image:height" property="og:image:height" content="630" />
        <meta key="og:type" property="og:type" content="website" />
        <meta key="og:site_name" property="og:site_name" content="Soma Studio" />
        <meta key="og:locale" property="og:locale" content="en_AU" />
        <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter:title" name="twitter:title" content={contentfulConfig.meta.title} />
        <meta
          key="twitter:description"
          name="twitter:description"
          content={contentfulConfig.meta.description}
        />
        <meta key="twitter:image" name="twitter:image" content={contentfulConfig.meta.image} />
      </Head>

      {GA_MEASUREMENT_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `}
          </Script>
        </>
      ) : null}

      <ContentfulContentProvider router={router}>
        <LivePreviewProvider>
          <AppChrome
            dehydratedState={dehydratedState}
            Component={Component}
            pageProps={pageProps}
            err={err}
          />
        </LivePreviewProvider>
      </ContentfulContentProvider>
    </>
  );
};

export default appWithTranslation(CustomApp, nextI18nConfig);
