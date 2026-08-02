import { Box } from '@mui/material';
import Hls from 'hls.js';
import { useEffect, useRef, useSyncExternalStore } from 'react';

const DESKTOP_VIDEO_SRC =
  'https://video.squarespace-cdn.com/content/v1/678843ad92648f4ce5c32795/31c47a7c-9500-4399-9059-c1bb772763e7/playlist.m3u8';
const MOBILE_VIDEO_SRC =
  'https://video.squarespace-cdn.com/content/v1/678843ad92648f4ce5c32795/19bfdde6-8f04-454b-b4e9-51ed2355b5d7/playlist.m3u8';

const MOBILE_MQ = '(max-width: 899px)';

const subscribeMobile = (onChange: () => void) => {
  const media = window.matchMedia(MOBILE_MQ);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const getMobileSnapshot = () => window.matchMedia(MOBILE_MQ).matches;
const getServerSnapshot = () => false;

/**
 * Full-bleed muted HLS background — landscape on desktop, portrait on mobile.
 *
 * Prefer hls.js whenever MSE is available. Chrome can report mpegurl support /
 * fetch playlists (206) yet never paint frames if we assign .src natively.
 */
export const HeroBackgroundVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    const src = isMobile ? MOBILE_VIDEO_SRC : DESKTOP_VIDEO_SRC;

    const tryPlay = () => {
      void video.play().catch(() => undefined);
    };

    const destroyHls = () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };

    destroyHls();
    video.removeAttribute('src');

    // MSE path first (Chrome / Firefox / Edge). Native HLS only as Safari fallback.
    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
      });
      hlsRef.current = hls;
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        hls.startLoad();
        tryPlay();
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          // eslint-disable-next-line no-console
          console.error('[HeroBackgroundVideo] HLS fatal error', data.type, data.details);
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
            hls.startLoad();
          } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
            hls.recoverMediaError();
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
      video.addEventListener('loadeddata', tryPlay, { once: true });
      tryPlay();
    } else {
      // eslint-disable-next-line no-console
      console.error('[HeroBackgroundVideo] HLS is not supported in this browser');
    }

    return () => {
      destroyHls();
      video.removeAttribute('src');
      video.load();
    };
  }, [isMobile]);

  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        backgroundColor: '#1D1D1B',
        pointerEvents: 'none',
      }}
    >
      <video
        ref={videoRef}
        muted
        autoPlay
        loop
        playsInline
        preload="auto"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          display: 'block',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'linear-gradient(180deg, rgba(29,29,27,0.18) 0%, rgba(29,29,27,0.28) 50%, rgba(29,29,27,0.45) 100%)',
        }}
      />
    </Box>
  );
};
