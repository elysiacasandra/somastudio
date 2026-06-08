import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { BOOKING_PAGE_SLUG } from '@src/components/features/cliniko-booking';
import { Link } from '@src/components/shared/link';
import { somaColors } from '@src/theme';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    bottom: theme.spacing(3),
    position: 'fixed',
    right: theme.spacing(3),
    zIndex: 1130,
    [theme.breakpoints.up('md')]: {
      display: 'none',
    },
  },
  button: {
    backgroundColor: `${somaColors.ink} !important`,
    borderRadius: '999px !important',
    boxShadow: '0 4px 24px rgba(28, 27, 25, 0.22)',
    color: `${somaColors.white} !important`,
    paddingLeft: `${theme.spacing(5)} !important`,
    paddingRight: `${theme.spacing(5)} !important`,
    whiteSpace: 'nowrap',
    '&:hover, &:focus': {
      backgroundColor: `${somaColors.accent} !important`,
    },
  },
}));

interface FloatingBookButtonProps {
  hidden?: boolean;
}

// INTERVIEW: Business value — mobile conversion CTA. Hidden when menu open to avoid overlap (CLS/UX).
export const FloatingBookButton = ({ hidden = false }: FloatingBookButtonProps) => {
  const classes = useStyles();

  if (hidden) {
    return null;
  }

  return (
    <div className={classes.root}>
      <Link
        href={`/${BOOKING_PAGE_SLUG}`}
        isButton
        variant="contained"
        className={classes.button}
        title="Book now">
        Book now
      </Link>
    </div>
  );
};
