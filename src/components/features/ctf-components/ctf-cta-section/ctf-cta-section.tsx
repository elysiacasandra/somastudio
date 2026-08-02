import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Typography } from '@mui/material';

import { CtaSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { Link } from '@src/components/shared/link';

const variantStyles = {
  calm: { bgcolor: '#f7f4ef', color: '#2c2c2c' },
  emphasis: { bgcolor: '#2c2c2c', color: '#f7f4ef' },
  minimal: { bgcolor: 'transparent', color: 'inherit' },
};

export const CtfCtaSection = (props: CtaSectionFieldsFragment) => {
  const {
    headline,
    ctaBody,
    primaryCtaLabel,
    primaryCtaUrl,
    secondaryCtaLabel,
    secondaryCtaUrl,
    variant,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });
  const styles = variantStyles[variant as keyof typeof variantStyles] ?? variantStyles.calm;

  return (
    <Box component="section" sx={{ py: 8, px: 3, ...styles }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        {headline && (
          <Typography variant="h2" component="h2" {...inspectorMode({ fieldId: 'headline' })}>
            {headline}
          </Typography>
        )}
        {ctaBody && (
          <Typography variant="body1" sx={{ mt: 2 }} {...inspectorMode({ fieldId: 'body' })}>
            {ctaBody}
          </Typography>
        )}
        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          {primaryCtaLabel && primaryCtaUrl && (
            <Link href={primaryCtaUrl} isButton variant="contained">
              {primaryCtaLabel}
            </Link>
          )}
          {secondaryCtaLabel && secondaryCtaUrl && (
            <Link href={secondaryCtaUrl} isButton variant="outlined">
              {secondaryCtaLabel}
            </Link>
          )}
        </Box>
      </Container>
    </Box>
  );
};
