import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Image from 'next/image';

import logoWhite from '@src/icons/logo-white.png';
import { CONTAINER_WIDTH, somaColors } from '@src/theme';

const useStyles = makeStyles((theme: Theme) => ({
  footer: {
    backgroundColor: somaColors.ink,
    color: 'rgba(253, 252, 250, 0.5)',
    padding: theme.spacing(5, 6),
    [theme.breakpoints.up('md')]: {
      padding: theme.spacing(5, 8),
    },
  },
  inner: {
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(4),
    justifyContent: 'space-between',
    marginLeft: 'auto',
    marginRight: 'auto',
    maxWidth: `${CONTAINER_WIDTH / 10}rem`,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      flexDirection: 'row',
      gap: theme.spacing(6),
    },
  },
  logo: {
    display: 'block',
    height: 'auto',
    width: '140px',
  },
  meta: {
    fontSize: '1.3rem',
    fontWeight: 300,
    letterSpacing: '0.04em',
    lineHeight: 1.5,
    margin: 0,
    textAlign: 'center',
    [theme.breakpoints.up('sm')]: {
      textAlign: 'right',
    },
  },
  email: {
    color: 'inherit',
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
        <Image
          src={logoWhite}
          alt="Soma Studio"
          className={classes.logo}
          width={logoWhite.width}
          height={logoWhite.height}
        />
        <p className={classes.meta}>
          <a href="mailto:info@somastudio.au" className={classes.email}>
            info@somastudio.au
          </a>
          {' · Melbourne, Australia'}
        </p>
      </div>
    </footer>
  );
};
