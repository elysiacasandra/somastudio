import React from 'react';

import { ClinikoBookingEmbed, BOOKING_PAGE_SLUG } from '@src/components/features/cliniko-booking';
import { CtfPageFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { ComponentResolver } from '@src/components/shared/component-resolver';
import { PageContainer } from '@src/components/templates/page-container';
import LayoutContext, { defaultLayout } from '@src/layout-context';

/**
 * INTERVIEW: Boundary — CMS drives page structure; booking is a code-owned integration.
 * Cliniko owns real-time availability — we render shell + iframe, not static booking UI.
 */
const CtfPage = (props: CtfPageFieldsFragment) => {
  const isBookingPage = props.slug === BOOKING_PAGE_SLUG;
  const topSection =
    props.topSectionCollection && props.topSectionCollection.items.filter(it => !!it);
  const content = props.pageContent;
  const extraSection =
    props.extraSectionCollection && props.extraSectionCollection.items.filter(it => !!it);

  const layoutConfig = {
    ...defaultLayout,
    containerWidth: 1262,
  };

  return (
    <PageContainer>
      {topSection &&
        topSection.map(entry => (
          <LayoutContext.Provider value={layoutConfig} key={entry!.sys.id}>
            <ComponentResolver componentProps={entry!} />
          </LayoutContext.Provider>
        ))}

      {isBookingPage ? (
        <ClinikoBookingEmbed />
      ) : (
        content && (
          <LayoutContext.Provider value={defaultLayout} key={content.sys.id}>
            <ComponentResolver componentProps={content} />
          </LayoutContext.Provider>
        )
      )}

      {extraSection &&
        extraSection.map(entry => (
          <LayoutContext.Provider value={layoutConfig} key={entry!.sys.id}>
            <ComponentResolver componentProps={entry!} />
          </LayoutContext.Provider>
        ))}
    </PageContainer>
  );
};

export default CtfPage;
