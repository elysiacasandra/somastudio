import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Typography } from '@mui/material';

import { CtfImage } from '@src/components/features/ctf-components/ctf-image/ctf-image';
import { FeatureSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { somaColors } from '@src/theme';

export const CtfFeatureSection = (props: FeatureSectionFieldsFragment) => {
  const {
    headline,
    intro,
    highlight,
    footnote,
    itemsCollection,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });
  const items = (itemsCollection?.items.filter(Boolean) ?? []).slice(0, 9);

  if (items.length === 0) return null;

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        px: 3,
        backgroundColor: somaColors.cream,
      }}
    >
      <Container maxWidth="lg">
        {headline && (
          <Typography
            variant="h2"
            component="h2"
            sx={{ mb: 2, textAlign: 'center' }}
            {...inspectorMode({ fieldId: 'headline' })}
          >
            {headline}
          </Typography>
        )}
        {intro && (
          <Typography
            variant="body1"
            sx={{
              mb: highlight ? 3 : { xs: 5, md: 7 },
              mx: 'auto',
              maxWidth: 680,
              textAlign: 'center',
              color: somaColors.inkMuted,
            }}
            {...inspectorMode({ fieldId: 'intro' })}
          >
            {intro}
          </Typography>
        )}
        {highlight && (
          <Typography
            variant="body1"
            sx={{
              mb: { xs: 5, md: 7 },
              mx: 'auto',
              maxWidth: 720,
              textAlign: 'center',
              color: somaColors.ink,
              fontWeight: 400,
            }}
            {...inspectorMode({ fieldId: 'highlight' })}
          >
            {highlight}
          </Typography>
        )}

        <Box
          sx={{
            display: 'grid',
            gap: { xs: 4, md: 5 },
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr 1fr',
              md: items.length > 3 ? 'repeat(3, 1fr)' : `repeat(${items.length}, 1fr)`,
            },
          }}
        >
          {items.map(
            item =>
              item && (
                <Box key={item.sys.id} sx={{ minWidth: 0 }}>
                  <Box
                    sx={{
                      mb: 2.5,
                      aspectRatio: '4 / 3',
                      overflow: 'hidden',
                      backgroundColor: somaColors.creamDeep,
                      border: `1px solid ${somaColors.line}`,
                      '& img, & figure': {
                        width: '100%',
                        height: '100%',
                        margin: 0,
                        objectFit: 'cover',
                        display: 'block',
                      },
                    }}
                    {...inspectorMode({ entryId: item.sys.id, fieldId: 'image' })}
                  >
                    {item.image?.url ? (
                      <CtfImage
                        src={item.image.url}
                        alt={item.image.title || item.name || ''}
                        width={640}
                        height={480}
                        showDescription={false}
                      />
                    ) : null}
                  </Box>
                  {item.category && (
                    <Typography
                      variant="caption"
                      sx={{
                        display: 'block',
                        mb: 0.75,
                        color: somaColors.inkSoft,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                      }}
                      {...inspectorMode({ entryId: item.sys.id, fieldId: 'category' })}
                    >
                      {item.category}
                    </Typography>
                  )}
                  {item.name && (
                    <Typography
                      variant="h3"
                      component="h3"
                      sx={{ mb: 1, fontSize: '1.7rem' }}
                      {...inspectorMode({ entryId: item.sys.id, fieldId: 'name' })}
                    >
                      {item.name}
                    </Typography>
                  )}
                  {item.description && (
                    <Typography
                      variant="body2"
                      component="div"
                      sx={{ color: somaColors.inkMuted, whiteSpace: 'pre-line' }}
                      {...inspectorMode({ entryId: item.sys.id, fieldId: 'description' })}
                    >
                      {!item.description.includes('.') && item.description.includes(', ')
                        ? item.description.split(', ').join('\n')
                        : item.description}
                    </Typography>
                  )}
                </Box>
              ),
          )}
        </Box>

        {footnote && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              mt: { xs: 4, md: 5 },
              mx: 'auto',
              maxWidth: 720,
              textAlign: 'center',
              color: somaColors.inkSoft,
            }}
            {...inspectorMode({ fieldId: 'footnote' })}
          >
            {footnote}
          </Typography>
        )}
      </Container>
    </Box>
  );
};
