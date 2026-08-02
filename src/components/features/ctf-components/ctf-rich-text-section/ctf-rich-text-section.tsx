import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Typography } from '@mui/material';

import { RichTextSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { CtfRichtext } from '@src/components/features/ctf-components/ctf-richtext/ctf-richtext';
import LayoutContext, { defaultLayout } from '@src/layout-context';

export const CtfRichTextSection = (props: RichTextSectionFieldsFragment) => {
  const {
    headline,
    richTextBody,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });

  return (
    <Box component="section" sx={{ py: 8, px: 3 }}>
      <Container maxWidth="md">
        {headline && (
          <Typography
            variant="h2"
            component="h2"
            sx={{ mb: 4 }}
            {...inspectorMode({ fieldId: 'headline' })}
          >
            {headline}
          </Typography>
        )}
        {richTextBody?.json && (
          <LayoutContext.Provider value={{ ...defaultLayout, parent: 'post-intro' }}>
            <Box {...inspectorMode({ fieldId: 'body' })}>
              <CtfRichtext json={richTextBody.json} />
            </Box>
          </LayoutContext.Provider>
        )}
      </Container>
    </Box>
  );
};
