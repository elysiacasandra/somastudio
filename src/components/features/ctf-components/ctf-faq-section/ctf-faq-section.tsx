import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Document } from '@contentful/rich-text-types';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container,
  Typography,
} from '@mui/material';

import { FaqSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { CtfRichtext } from '@src/components/features/ctf-components/ctf-richtext/ctf-richtext';
import { JsonLd } from '@src/components/features/seo/json-ld';
import LayoutContext, { defaultLayout } from '@src/layout-context';
import { buildFaqPageJsonLd, richTextToPlainText } from '@src/lib/seo/json-ld';

export const CtfFaqSection = (props: FaqSectionFieldsFragment) => {
  const {
    headline,
    intro,
    itemsCollection,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });
  const items = itemsCollection?.items.filter(Boolean) ?? [];

  const faqJsonLd = buildFaqPageJsonLd(
    items.flatMap(item => {
      if (!item?.question) return [];
      const answer = richTextToPlainText(item.answer?.json as Document | undefined);
      if (!answer) return [];
      return [{ question: item.question, answer }];
    }),
  );

  return (
    <Box component="section" sx={{ py: 8, px: 3 }}>
      <JsonLd data={faqJsonLd} />
      <Container maxWidth="md">
        {headline && (
          <Typography
            variant="h2"
            component="h2"
            sx={{ mb: 2 }}
            {...inspectorMode({ fieldId: 'headline' })}
          >
            {headline}
          </Typography>
        )}
        {intro && (
          <Typography variant="body1" sx={{ mb: 4 }} {...inspectorMode({ fieldId: 'intro' })}>
            {intro}
          </Typography>
        )}
        {items.map(
          item =>
            item && (
              <Accordion key={item.sys.id} disableGutters>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography
                    component="h3"
                    {...inspectorMode({ entryId: item.sys.id, fieldId: 'question' })}
                  >
                    {item.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {item.answer?.json && (
                    <LayoutContext.Provider value={defaultLayout}>
                      <CtfRichtext json={item.answer.json} />
                    </LayoutContext.Provider>
                  )}
                </AccordionDetails>
              </Accordion>
            ),
        )}
      </Container>
    </Box>
  );
};
