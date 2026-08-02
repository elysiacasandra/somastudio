/** Canonical NAP + local SEO constants for Soma Studio (keep in sync with footer). */

/** Public production site URL (no www). Override locally via NEXT_PUBLIC_BASE_URL. */
export const PRODUCTION_SITE_URL = 'https://somastudio.au';

export const SITE_BUSINESS = {
  name: 'Soma Studio',
  legalName: 'Soma Studio',
  description:
    'Osteopathy, Remedial Massage, and Relaxation Massage in Preston, Melbourne. Convenient for Northcote, Thornbury, Reservoir, Coburg, Brunswick, Fairfield, Heidelberg, and nearby northern suburbs.',
  urlEnvKey: 'NEXT_PUBLIC_BASE_URL',
  email: 'info@somastudio.au',
  telephoneDisplay: '0456 918 429',
  telephoneE164: '+61456918429',
  streetAddress: '6 Plenty Rd',
  addressLocality: 'Preston',
  addressRegion: 'VIC',
  postalCode: '3072',
  addressCountry: 'AU',
  googlePlaceId: 'ChIJX4bF4C9F1moRbt24i5kRlEs',
  // Approximate coordinates for 6 Plenty Rd, Preston VIC 3072
  latitude: -37.7412,
  longitude: 145.0049,
  instagramUrl: 'https://www.instagram.com/somastudio.au/',
  priceRange: '$$',
  /** Catchment suburbs for LocalBusiness / Service schema + on-page local SEO. */
  areaServed: [
    'Preston',
    'Melbourne',
    'Northcote',
    'Thornbury',
    'Reservoir',
    'Coburg',
    'Brunswick',
    'Brunswick East',
    'Fairfield',
    'Alphington',
    'Clifton Hill',
    'Heidelberg',
    'Heidelberg West',
    'Ivanhoe',
    'Kingsbury',
    'Bundoora',
    'Bellfield',
    'Pascoe Vale',
    'Pascoe Vale South',
  ],
  /** Neighbours listed in visible copy (excludes Preston + Melbourne metro label). */
  neighbouringSuburbs: [
    'Northcote',
    'Thornbury',
    'Reservoir',
    'Coburg',
    'Brunswick',
    'Fairfield',
    'Heidelberg',
    'Ivanhoe',
  ],
  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '06:00',
      closes: '22:00',
    },
    { days: ['Saturday', 'Sunday'], opens: '07:00', closes: '18:00' },
  ],
  services: [
    {
      name: 'Osteopathy',
      path: '/osteopathy',
      description:
        'Hands-on osteopathy in Preston for pain relief, movement, and recovery — welcoming patients from Northcote, Thornbury, Reservoir, Coburg, and Melbourne’s north.',
    },
    {
      name: 'Remedial Massage',
      path: '/massage',
      description:
        'Targeted remedial massage in Preston for restriction, recovery, and ease of movement, convenient for Thornbury, Northcote, Reservoir, and nearby suburbs.',
    },
    {
      name: 'Relaxation Massage',
      path: '/massage',
      description:
        'Restorative relaxation massage in a calm Preston wellness studio, easy to reach from Coburg, Brunswick, Fairfield, and surrounding suburbs.',
    },
  ],
} as const;

export const neighbouringSuburbsSentence = (): string => {
  const suburbs: readonly string[] = SITE_BUSINESS.neighbouringSuburbs;
  if (suburbs.length === 0) return '';
  if (suburbs.length === 1) return suburbs[0];
  if (suburbs.length === 2) return `${suburbs[0]} and ${suburbs[1]}`;
  return `${suburbs.slice(0, -1).join(', ')}, and ${suburbs[suburbs.length - 1]}`;
};

export const mapsPlaceUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=Soma+Studio&query_place_id=${SITE_BUSINESS.googlePlaceId}`;

export const siteBaseUrl = (): string =>
  (process.env.NEXT_PUBLIC_BASE_URL || PRODUCTION_SITE_URL).replace(/\/$/, '');

export const absoluteUrl = (path = ''): string => {
  const base = siteBaseUrl();
  if (!path || path === '/') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};
