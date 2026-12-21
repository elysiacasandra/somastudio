import { useContext, createContext } from 'react';

import { isContentfulPreviewQuery, isEmbeddedContentfulPreview } from '@src/lib/preview-session';
import contentfulConfig from 'contentful.config';
import i18nConfig from 'next-i18next.config.js';
const { i18n } = i18nConfig;

const CONTENTFUL_ENVIRONMENT =
  process.env.CONTENTFUL_ENVIRONMENT || process.env.NEXT_PUBLIC_CONTENTFUL_ENVIRONMENT || 'master';

export interface ContentfulContextInterface {
  locale: string;
  spaceIds: {
    main: string;
  };
  previewActive: boolean;
  environment: string;
}

export const contentfulContextValue: ContentfulContextInterface = {
  locale: i18n.defaultLocale,
  spaceIds: {
    main: contentfulConfig.contentful.space_id,
  },
  previewActive: false,
  environment: CONTENTFUL_ENVIRONMENT,
};

export const ContentfulContext = createContext<ContentfulContextInterface>(contentfulContextValue);

export const useContentfulContext = () => useContext(ContentfulContext);

/**
 * INTERVIEW: Preview — production ISR serves published content from cache.
 * Editors enter via /api/preview (Next.js Preview Mode) or legacy ?preview=true query param.
 */
const ContentfulContentProvider = ({ children, router }) => {
  const previewActive =
    router.isPreview ||
    !!router.query.preview ||
    isContentfulPreviewQuery(router.query) ||
    isEmbeddedContentfulPreview();

  return (
    <ContentfulContext.Provider
      value={{
        locale: typeof router.locale === 'string' ? router.locale : i18n.defaultLocale,
        spaceIds: {
          main: contentfulConfig.contentful.space_id,
        },
        environment: CONTENTFUL_ENVIRONMENT,
        previewActive,
      }}
    >
      {children}
    </ContentfulContext.Provider>
  );
};

export { ContentfulContentProvider };
