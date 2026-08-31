import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Image from 'next/image';

import logoWhite from '@src/icons/logo-white.png';
import {
  mapsPlaceUrl,
  neighbouringSuburbsSentence,
  SITE_BUSINESS,
} from '@src/lib/seo/site-business';
import { CONTAINER_WIDTH, somaColors } from '@src/theme';

/**
 * INTERVIEW: Code-owned footer — not Contentful-driven. Prevents editors breaking contact/hours/address.
 * locationContactColumn uses display:contents on mobile so Location/Contact get equal section spacing.
 */
const MAPS_URL = mapsPlaceUrl();
const AREAS_SERVED = neighbouringSuburbsSentence();

const useStyles = makeStyles((theme: Theme) => ({
  footer: {
    backgroundColor: somaColors.ink,
    color: 'rgba(253, 252, 250, 0.5)',
    padding: theme.spacing(8, 6),
    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(10, 8),
    },
  },
  inner: {
    display: 'grid',
    gap: theme.spacing(8),
    marginLeft: 'auto',
    marginRight: 'auto',
    maxWidth: `${CONTAINER_WIDTH / 10}rem`,
    width: '100%',
    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(10),
      gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr) minmax(0, 1fr)',
      alignItems: 'start',
    },
  },
  brand: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
  },
  logo: {
    display: 'block',
    height: 'auto',
    width: '140px',
  },
  contactLink: {
    color: 'inherit',
    fontSize: '1.3rem',
    fontWeight: 300,
    letterSpacing: '0.02em',
    lineHeight: 1.6,
    textDecoration: 'none',
    transition: 'color 0.25s ease',
    '&:hover, &:focus': {
      color: somaColors.white,
    },
  },
  block: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  locationContactColumn: {
    display: 'contents',
    [theme.breakpoints.up('md')]: {
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing(2),
    },
  },
  label: {
    color: 'rgba(253, 252, 250, 0.85)',
    fontSize: '1.1rem',
    fontWeight: 400,
    letterSpacing: '0.12em',
    lineHeight: 1.4,
    margin: 0,
    textTransform: 'uppercase',
  },
  text: {
    fontSize: '1.3rem',
    fontWeight: 300,
    letterSpacing: '0.02em',
    lineHeight: 1.6,
    margin: 0,
  },
  textSpaced: {
    marginTop: theme.spacing(2),
  },
  addressLink: {
    color: 'inherit',
    fontStyle: 'normal',
    textDecoration: 'none',
    transition: 'color 0.25s ease',
    '&:hover, &:focus': {
      color: somaColors.white,
    },
  },
}));

export const Footer = () => {
  const classes = useStyles();

  return (
    <footer className={classes.footer}>
      <div className={classes.inner}>
        <div className={classes.brand}>
          <Image
            src={logoWhite}
            alt="Soma Studio"
            className={classes.logo}
            width={logoWhite.width}
            height={logoWhite.height}
          />
        </div>

        <div className={classes.block}>
          <p className={classes.label}>Open hours</p>
          <p className={classes.text}>Monday – Friday</p>
          <p className={classes.text}>07:00 – 21:00 hrs</p>
          <p className={`${classes.text} ${classes.textSpaced}`}>Saturday – Sunday</p>
          <p className={classes.text}>07:00 – 18:00 hrs</p>
        </div>

        <div className={classes.locationContactColumn}>
          <div className={classes.block}>
            <p className={classes.label}>Location</p>
            <address className={classes.text}>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={classes.addressLink}
              >
                {SITE_BUSINESS.streetAddress}, {SITE_BUSINESS.addressLocality}{' '}
                {SITE_BUSINESS.addressRegion} {SITE_BUSINESS.postalCode},
                <br />
                Australia
              </a>
            </address>
          </div>
          <div className={classes.block}>
            <p className={classes.label}>Contact</p>
            <a href="mailto:info@somastudio.au" className={classes.contactLink}>
              info@somastudio.au
            </a>
            <a href="tel:+61456918429" className={classes.contactLink}>
              0456 918 429
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
