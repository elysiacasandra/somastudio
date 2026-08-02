import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useRef } from 'react';

import { CONTAINER_WIDTH } from '@src/theme';

export const BOOKING_PAGE_SLUG = 'booking';

export interface ClinikoBookingEmbedProps {
  embedUrl?: string | null;
  embedId?: string | null;
  initialHeight?: number | null;
  title?: string | null;
}

const DEFAULT_EMBED_ID = 'cliniko-93751469';
const DEFAULT_BOOKING_URL = 'https://soma-studio.au5.cliniko.com/bookings?embedded=true';
const DEFAULT_INITIAL_HEIGHT = 1000;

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
    pointerEvents: 'auto',
    width: '100%',
  },
}));

/**
 * INTERVIEW: Dynamic / real-time — third-party booking (not CMS-static).
 * Client-only iframe; postMessage resize avoids scroll traps but can cause CLS when height changes.
 * Failure mode: Cliniko outage affects booking only — rest of site remains SSR-served.
 */
export const ClinikoBookingEmbed = ({
  embedUrl,
  embedId,
  initialHeight,
  title,
}: ClinikoBookingEmbedProps = {}) => {
  const classes = useStyles();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const resolvedEmbedUrl = embedUrl || DEFAULT_BOOKING_URL;
  const resolvedEmbedId = embedId || DEFAULT_EMBED_ID;
  const resolvedHeight = initialHeight ?? DEFAULT_INITIAL_HEIGHT;
  const resolvedTitle = title || 'Book an appointment with Soma Studio';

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
    <section className={classes.root} aria-label={resolvedTitle}>
      <div className={classes.inner}>
        <iframe
          ref={iframeRef}
          id={resolvedEmbedId}
          src={resolvedEmbedUrl}
          title={resolvedTitle}
          className={classes.iframe}
          style={{ height: `${resolvedHeight}px` }}
          scrolling="auto"
        />
      </div>
    </section>
  );
};
