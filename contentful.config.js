const url = process.env.NEXT_PUBLIC_BASE_URL || '';

const siteHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');

module.exports = {
  contentful: {
    space_id: process.env.CONTENTFUL_SPACE_ID || '',
    cda_token: process.env.CONTENTFUL_ACCESS_TOKEN || '',
    cpa_token: process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN || '',
  },
  meta: {
    title: 'Soma Studio | Allied Health & Wellness',
    description: `Osteopathy, massage, and wellness in Preston. Book online or visit us at 6 Plenty Rd. ${siteHost}`,
    url,
    // Fallback OG image when a page has no CMS seo.image (per-page meta overrides in ctf-page-gql.tsx)
    image: siteHost ? `${url.replace(/\/$/, '')}/apple-touch-icon.png` : '/apple-touch-icon.png',
  },
};
