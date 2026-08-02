import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Typography } from '@mui/material';
import Script from 'next/script';
import { useEffect } from 'react';

import { InstagramSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { Link } from '@src/components/shared/link';
import { somaColors } from '@src/theme';

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const processInstagramEmbeds = () => {
  window.instgrm?.Embeds?.process();
};

export const CtfInstagramSection = (props: InstagramSectionFieldsFragment) => {
  const {
    headline,
    intro,
    profileUrl,
    profileCtaLabel,
    postUrls,
    sys: { id },
  } = props;
  const inspectorMode = useContentfulInspectorMode({ entryId: id });
  const allUrls = (postUrls ?? []).filter((url): url is string => Boolean(url));
  const reelUrls = allUrls.filter(url => /instagram\.com\/reel\//i.test(url));
  const urls = (reelUrls.length > 0 ? reelUrls : allUrls).slice(0, 3);

  const embedKey = urls.join('|');

  useEffect(() => {
    processInstagramEmbeds();
  }, [embedKey]);

  if (urls.length === 0) return null;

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
              mb: { xs: 5, md: 7 },
              mx: 'auto',
              maxWidth: 560,
              textAlign: 'center',
              color: somaColors.inkMuted,
            }}
            {...inspectorMode({ fieldId: 'intro' })}
          >
            {intro}
          </Typography>
        )}

        <Box
          {...inspectorMode({ fieldId: 'postUrls' })}
          sx={{
            display: 'grid',
            gap: { xs: 3, md: 4 },
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr 1fr',
              md: 'repeat(3, 1fr)',
            },
            alignItems: 'start',
            '& blockquote.instagram-media': {
              margin: '0 auto !important',
              minWidth: '0 !important',
              maxWidth: '100% !important',
              width: '100% !important',
              background: `${somaColors.white} !important`,
              boxShadow: 'none !important',
              border: `1px solid ${somaColors.line} !important`,
              borderRadius: '0 !important',
            },
          }}
        >
          {urls.map(url => (
            <Box key={url} sx={{ minWidth: 0 }}>
              <blockquote
                className="instagram-media"
                data-instgrm-permalink={url}
                data-instgrm-version="14"
                data-instgrm-captioned
              >
                <a href={url} target="_blank" rel="noopener noreferrer">
                  View post on Instagram
                </a>
              </blockquote>
            </Box>
          ))}
        </Box>

        {profileUrl && (
          <Box
            sx={{ mt: { xs: 5, md: 7 }, textAlign: 'center' }}
            {...inspectorMode({ fieldId: 'profileUrl' })}
          >
            <Link href={profileUrl} isButton variant="outlined">
              {profileCtaLabel || 'Follow on Instagram'}
            </Link>
          </Box>
        )}
      </Container>

      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onLoad={processInstagramEmbeds}
      />
    </Box>
  );
};
