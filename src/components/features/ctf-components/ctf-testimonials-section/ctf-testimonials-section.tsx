import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Typography } from '@mui/material';

import { TestimonialsSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { Link } from '@src/components/shared/link';

export const CtfTestimonialsSection = (props: TestimonialsSectionFieldsFragment) => {
  const {
    headline,
    subheadline,
    googleReviewsUrl,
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
            sx={{ mb: 2 }}
            {...inspectorMode({ fieldId: 'headline' })}
          >
            {headline}
          </Typography>
        )}
        {subheadline && (
          <Typography variant="body1" sx={{ mb: 4 }} {...inspectorMode({ fieldId: 'subheadline' })}>
            {subheadline}
          </Typography>
        )}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          {googleReviewsUrl && (
            <Link href={googleReviewsUrl} isButton variant="outlined">
              See all Google reviews
            </Link>
          )}
          <Link href="https://g.page/r/CW7duIuZEZRLEBM/review" isButton variant="contained">
            Leave us a Google review
          </Link>
        </Box>
      </Container>
    </Box>
  );
};
