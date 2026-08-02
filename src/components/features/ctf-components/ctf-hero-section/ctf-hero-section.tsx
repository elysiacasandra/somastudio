import { useContentfulInspectorMode } from '@contentful/live-preview/react';
import { Box, Container, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { keyframes } from '@mui/system';

import { HeroSectionFieldsFragment } from '@src/components/features/ctf-components/ctf-page/__generated/ctf-page.generated';
import { HeroBackgroundVideo } from '@src/components/features/hero-background-video/hero-background-video';
import { Link } from '@src/components/shared/link';
import { HEADER_HEIGHT, HEADER_HEIGHT_MD, somaColors } from '@src/theme';

/** Homepage hero — full-viewport Squarespace reel */
const HOMEPAGE_HERO_ENTRY_ID = '3PkJ7UJifP9BaiJSZrCPwJ';
/** Gift cards hero — Waiting Area portrait; keep the seating in frame */
const GIFT_CARDS_HERO_ENTRY_ID = '1RosVsaXlWu3rTFrDO18QQ';

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const useStyles = makeStyles((theme: Theme) => ({
  primaryCta: {
    backgroundColor: `${somaColors.white} !important`,
    color: `${somaColors.ink} !important`,
    borderRadius: '999px !important',
    paddingLeft: `${theme.spacing(5)} !important`,
    paddingRight: `${theme.spacing(5)} !important`,
    '&:hover, &:focus': {
      backgroundColor: `${somaColors.cream} !important`,
    },
  },
  secondaryCta: {
    borderColor: 'rgba(253, 252, 250, 0.65) !important',
    color: `${somaColors.white} !important`,
    borderRadius: '999px !important',
    paddingLeft: `${theme.spacing(5)} !important`,
    paddingRight: `${theme.spacing(5)} !important`,
    '&:hover, &:focus': {
      borderColor: `${somaColors.white} !important`,
      backgroundColor: 'rgba(253, 252, 250, 0.08) !important',
    },
  },
}));

export const CtfHeroSection = (props: HeroSectionFieldsFragment) => {
  const {
    eyebrow,
    headline,
    subheadline,
    backgroundImage,
    ctaLabel,
    ctaUrl,
    secondaryCtaLabel,
    secondaryCtaUrl,
    textAlignment,
    sys: { id },
  } = props;
  const classes = useStyles();
  const inspectorMode = useContentfulInspectorMode({ entryId: id });
  const align = textAlignment === 'center' ? 'center' : 'left';
  const isVideoHero = id === HOMEPAGE_HERO_ENTRY_ID;
  const hasBackgroundImage = Boolean(!isVideoHero && backgroundImage?.url);
  /** Light text on dark media — homepage video + image-backed heroes (About, Gift cards) */
  const isMediaHero = isVideoHero || hasBackgroundImage;
  const backgroundPosition = id === GIFT_CARDS_HERO_ENTRY_ID ? 'center 70%' : 'center';

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        minHeight: isVideoHero
          ? {
              xs: `calc(100dvh - ${HEADER_HEIGHT_MD})`,
              md: `calc(100dvh - ${HEADER_HEIGHT})`,
            }
          : undefined,
        backgroundImage: hasBackgroundImage ? `url(${backgroundImage?.url}?w=1600)` : undefined,
        backgroundSize: 'cover',
        backgroundPosition,
        backgroundColor: isMediaHero ? somaColors.ink : undefined,
        py: isVideoHero ? { xs: 8, md: 10 } : 10,
        px: 3,
        overflow: 'hidden',
      }}
      {...inspectorMode({ fieldId: 'backgroundImage' })}
    >
      {isVideoHero && <HeroBackgroundVideo />}
      {hasBackgroundImage && (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            pointerEvents: 'none',
            background:
              'linear-gradient(180deg, rgba(29,29,27,0.35) 0%, rgba(29,29,27,0.48) 50%, rgba(29,29,27,0.62) 100%)',
          }}
        />
      )}

      <Container
        maxWidth="md"
        sx={{
          position: 'relative',
          zIndex: 1,
          textAlign: align,
          color: isMediaHero ? somaColors.white : 'inherit',
          animation: isVideoHero ? `${fadeUp} 900ms ease-out both` : undefined,
        }}
      >
        {eyebrow && (
          <Typography
            variant="overline"
            sx={
              isMediaHero
                ? {
                    color: 'rgba(253, 252, 250, 0.78)',
                    letterSpacing: '0.22em',
                    display: 'block',
                    mb: 2,
                    fontSize: '1.2rem',
                  }
                : undefined
            }
            {...inspectorMode({ fieldId: 'eyebrow' })}
          >
            {eyebrow}
          </Typography>
        )}
        {headline && (
          <Typography
            variant="h1"
            component="h1"
            sx={
              isMediaHero
                ? {
                    color: somaColors.white,
                    maxWidth: align === 'center' ? 'none' : '14ch',
                    fontSize: isVideoHero ? { xs: '3.6rem', md: '5.6rem' } : undefined,
                    lineHeight: isVideoHero ? 1.05 : undefined,
                    fontWeight: isVideoHero ? 300 : undefined,
                  }
                : undefined
            }
            {...inspectorMode({ fieldId: 'headline' })}
          >
            {headline}
          </Typography>
        )}
        {subheadline && (
          <Typography
            variant="body1"
            sx={{
              mt: 2,
              maxWidth: align === 'center' ? '36rem' : '34rem',
              mx: align === 'center' ? 'auto' : 0,
              color: isMediaHero ? 'rgba(253, 252, 250, 0.86)' : undefined,
              fontSize: isVideoHero ? { xs: '1.5rem', md: '1.7rem' } : undefined,
              lineHeight: 1.55,
            }}
            {...inspectorMode({ fieldId: 'subheadline' })}
          >
            {subheadline}
          </Typography>
        )}
        <Box
          sx={{
            mt: 4,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: align === 'center' ? 'center' : 'flex-start',
            animation: isVideoHero ? `${fadeUp} 900ms ease-out 160ms both` : undefined,
          }}
        >
          {ctaLabel && ctaUrl && (
            <Link
              href={ctaUrl}
              isButton
              variant="contained"
              className={isMediaHero ? classes.primaryCta : undefined}
            >
              {ctaLabel}
            </Link>
          )}
          {secondaryCtaLabel && secondaryCtaUrl && (
            <Link
              href={secondaryCtaUrl}
              isButton
              variant="outlined"
              className={isMediaHero ? classes.secondaryCta : undefined}
            >
              {secondaryCtaLabel}
            </Link>
          )}
        </Box>
      </Container>
    </Box>
  );
};
