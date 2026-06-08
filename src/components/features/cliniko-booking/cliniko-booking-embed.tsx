import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useRef } from 'react';

import { CONTAINER_WIDTH } from '@src/theme';

export const BOOKING_PAGE_SLUG = 'booking';

const CLINIKO_EMBED_ID = 'cliniko-93751469';
const CLINIKO_BOOKING_URL = 'https://soma-studio.au5.cliniko.com/bookings?embedded=true';
const CLINIKO_INITIAL_HEIGHT = 1000;

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    paddingTop: theme.spacing(8),
    paddingBottom: theme.spacing(12),
    paddingLeft: theme.spacing(6),
    paddingRight: theme.spacing(6),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      paddingLeft: theme.spacing(8),
      paddingRight: theme.spacing(8),
    },
  },
  inner: {
    marginLeft: 'auto',
    marginRight: 'auto',
    maxWidth: `${CONTAINER_WIDTH / 10}rem`,
    width: '100%',
  },
  iframe: {
    border: 0,
    display: 'block',
    height: `${CLINIKO_INITIAL_HEIGHT}px`,
    pointerEvents: 'auto',
    width: '100%',
  },
}));

/**
 * INTERVIEW: Dynamic / real-time — third-party booking (not CMS-static).
 * Client-only iframe; postMessage resize avoids scroll traps but can cause CLS when height changes.
 * Failure mode: Cliniko outage affects booking only — rest of site remains SSR-served.
 */
export const ClinikoBookingEmbed = () => {
  const classes = useStyles();
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleIFrameMessage = (e: MessageEvent) => {
      const iframe = iframeRef.current;
      if (!iframe || typeof e.data !== 'string') return;

      if (e.data.includes('cliniko-bookings-resize')) {
        const height = Number(e.data.split(':')[1]);
        if (!Number.isNaN(height)) {
          iframe.style.height = `${height}px`;
        }
      }

      if (e.data.includes('cliniko-bookings-page')) {
        iframe.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('message', handleIFrameMessage);
    return () => window.removeEventListener('message', handleIFrameMessage);
  }, []);

  return (
    <section className={classes.root} aria-label="Book an appointment">
      <div className={classes.inner}>
        <iframe
          ref={iframeRef}
          id={CLINIKO_EMBED_ID}
          src={CLINIKO_BOOKING_URL}
          title="Book an appointment with Soma Studio"
          className={classes.iframe}
          scrolling="auto"
        />
      </div>
    </section>
  );
};
