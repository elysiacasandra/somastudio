import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box } from '@mui/material';

import { ClinikoBookingEmbed } from '@src/components/features/cliniko-booking';
import { ClinikoEmbedFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';

export const CtfClinikoEmbed = (props: ClinikoEmbedFieldsFragment) => {
  const {
    embedUrl,
    embedId,
    initialHeight,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });

  return (
    <Box component="section" {...inspectorMode({ fieldId: 'embedUrl' })}>
      <ClinikoBookingEmbed embedUrl={embedUrl} embedId={embedId} initialHeight={initialHeight} />
    </Box>
  );
};
