import React from 'react';

import { ChooseCareGuideSection } from '@src/components/features/choose-care-guide/choose-care-guide-section';
import { CtfPageFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { ComponentResolver } from '@src/components/shared/component-resolver';
import { PageContainer } from '@src/components/templates/page-container';
import LayoutContext, { defaultLayout } from '@src/layout-context';
import { CHOOSE_CARE_SLUG } from '@src/lib/content/choose-care-guide';

const CtfPage = (props: CtfPageFieldsFragment) => {
  const sections = props.sectionsCollection?.items.filter(Boolean) ?? [];
  const showChooseCareGuide = props.slug === CHOOSE_CARE_SLUG;
  let chooseCarePlaced = false;

  const layoutConfig = {
    ...defaultLayout,
    containerWidth: 1262,
  };

  return (
    <PageContainer>
      {sections.map(entry => {
        const placeGuide =
          showChooseCareGuide && entry?.__typename === 'TeamSection' && !chooseCarePlaced;
        if (placeGuide) chooseCarePlaced = true;

        return (
          <React.Fragment key={entry!.sys.id}>
            {placeGuide ? <ChooseCareGuideSection /> : null}
            <LayoutContext.Provider value={layoutConfig}>
              <ComponentResolver componentProps={entry!} />
            </LayoutContext.Provider>
          </React.Fragment>
        );
      })}
    </PageContainer>
  );
};

export default CtfPage;
