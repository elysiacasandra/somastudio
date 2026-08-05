import { Box } from '@mui/material';
import Script from 'next/script';
import { useEffect } from 'react';

declare global {
  interface Window {
    giftup?: ((...args: unknown[]) => void) & { q?: unknown[] };
  }
}

/** Gift Up! site ID from the dashboard installation code. */
export const GIFTUP_SITE_ID =
  process.env.NEXT_PUBLIC_GIFTUP_SITE_ID?.trim() || 'da940782-c9ba-41e5-ad19-4771a5e39e3c';

/**
 * Drop-in Gift Up! checkout. Mounts into `.gift-up-target` after the CDN script loads.
 * Anchor id `purchase` matches hero CTAs linking to `/gift-cards#purchase`.
 */
export const GiftUpCheckout = ({ siteId = GIFTUP_SITE_ID }: { siteId?: string }) => {
  useEffect(() => {
    // Re-scan targets after client navigations (script may already be present).
    window.giftup?.();
  }, [siteId]);

  if (!siteId) return null;

  return (
    <Box id="purchase" component="section" sx={{ width: '100%', minHeight: 320 }}>
      <div className="gift-up-target" data-site-id={siteId} data-platform="Other" />
      <Script src="https://cdn.giftup.app/dist/gift-up.js" strategy="afterInteractive" />
    </Box>
  );
};
