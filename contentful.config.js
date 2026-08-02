const PRODUCTION_SITE_URL = 'https://somastudio.au';
const url = (process.env.NEXT_PUBLIC_BASE_URL || PRODUCTION_SITE_URL).replace(/\/$/, '');

module.exports = {
  contentful: {
    space_id: process.env.CONTENTFUL_SPACE_ID || '',
    cda_token: process.env.CONTENTFUL_ACCESS_TOKEN || '',
    cpa_token: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN || '',
  },
  meta: {
    title: 'Soma Studio | Osteopath & Massage Preston Melbourne',
    description:
      'Osteopathy, Remedial Massage and Relaxation Massage in Preston — convenient for Northcote, Thornbury, Reservoir, Coburg and Brunswick. Book online at 6 Plenty Rd.',
    url,
    // Fallback OG image when a page has no CMS seo.image (per-page meta overrides in ctf-page-gql.tsx)
    image: `${url}/apple-touch-icon.png`,
    siteName: 'Soma Studio',
    locale: 'en_AU',
  },
};
