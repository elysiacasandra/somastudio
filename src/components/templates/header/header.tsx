import Menu from '@mui/icons-material/Menu';
import { AppBar, IconButton, Theme, Toolbar, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';

import { BOOKING_PAGE_SLUG } from '@src/components/features/cliniko-booking';
import { CtfNavigationGql } from '@src/components/features/ctf-components/ctf-navigation/ctf-navigation-gql';
import { Link } from '@src/components/shared/link';
import logoBlack from '@src/icons/logo-black.png';
import { CONTAINER_WIDTH, HEADER_HEIGHT, HEADER_HEIGHT_MD, somaColors } from '@src/theme';

const useStyles = makeStyles((theme: Theme) => ({
  appbar: {
    backgroundColor: theme.palette.secondary.main,
  },
  toolbar: {
    minHeight: HEADER_HEIGHT_MD,
    paddingLeft: theme.spacing(6),
    paddingRight: theme.spacing(6),
    [theme.breakpoints.up('md')]: {
      minHeight: HEADER_HEIGHT,
      paddingLeft: theme.spacing(8),
      paddingRight: theme.spacing(8),
    },
  },
  toolbarContent: {
    alignItems: 'center',
    display: 'grid',
    gap: theme.spacing(4),
    gridTemplateColumns: '1fr auto',
    marginLeft: 'auto',
    marginRight: 'auto',
    maxWidth: `${CONTAINER_WIDTH / 10}rem`,
    width: '100%',
    [theme.breakpoints.up('md')]: {
      gap: theme.spacing(6),
      gridTemplateColumns: '1fr auto 1fr',
    },
  },
  brand: {
    justifySelf: 'start',
  },
  navCenter: {
    justifySelf: 'center',
  },
  actions: {
    alignItems: 'center',
    display: 'flex',
    gap: theme.spacing(3),
    justifySelf: 'end',
  },
  menuWrapper: {
    alignItems: 'center',
    display: 'flex',
    justifyContent: 'center',
  },
  bookButton: {
    backgroundColor: `${somaColors.ink} !important`,
    borderRadius: '999px !important',
    color: `${somaColors.white} !important`,
    flexShrink: 0,
    paddingLeft: `${theme.spacing(5)} !important`,
    paddingRight: `${theme.spacing(5)} !important`,
    whiteSpace: 'nowrap',
    '&:hover, &:focus': {
      backgroundColor: `${somaColors.accent} !important`,
    },
  },
  corporateLogo: {
    display: 'block',
    height: 'auto',
    width: '160px',
  },
}));

interface HeaderPropsInterface {
  isMenuOpen?: boolean;
  onMenuClick?: () => any;
}

export const Header = (props: HeaderPropsInterface) => {
  const { t } = useTranslation();

  const { onMenuClick, isMenuOpen } = props;
  const classes = useStyles();

  return (
    <AppBar position="sticky" color="secondary" elevation={0} className={classes.appbar}>
      <Toolbar className={classes.toolbar} disableGutters>
        <div className={classes.toolbarContent}>
          <div className={classes.brand}>
            <Link href="/" withoutMaterial title={t('common.homepage')}>
              {/* INTERVIEW: LCP — priority hints next/image to preload logo (likely LCP on interior pages). */}
              <Image
                src={logoBlack}
                alt={t('common.homepage')}
                className={classes.corporateLogo}
                width={logoBlack.width}
                height={logoBlack.height}
                priority
              />
            </Link>
          </div>

          <Box className={classes.navCenter} display={{ xs: 'none', md: 'flex' }}>
            <div className={classes.menuWrapper}>
              <CtfNavigationGql />
            </div>
          </Box>

          <div className={classes.actions}>
            <Box display={{ xs: 'none', md: 'block' }}>
              <Link
                href={`/${BOOKING_PAGE_SLUG}`}
                isButton
                variant="contained"
                className={classes.bookButton}
                title="Book now">
                Book now
              </Link>
            </Box>
            <Box display={{ md: 'none' }}>
              <IconButton
                title={t('navigation.mobileMenuButton')}
                onClick={() => onMenuClick?.()}
                aria-controls="mobile-menu"
                aria-expanded={isMenuOpen}
                aria-haspopup="dialog">
                <Menu />
              </IconButton>
            </Box>
          </div>
        </div>
      </Toolbar>
    </AppBar>
  );
};
