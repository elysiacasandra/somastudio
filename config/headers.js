/**
 * INTERVIEW: Production security — HSTS, MIME sniffing, referrer policy on all routes.
 * CSP frame-ancestors allows Contentful to iframe the site for Live Preview.
 * Do not set X-Frame-Options: SAMEORIGIN/DENY — it blocks Contentful’s preview pane
 * even when frame-ancestors allows app.contentful.com.
 * Full script-src CSP would block Cliniko embed + Google Fonts without careful allowlists.
 */
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'Content-Security-Policy',
    value: `frame-ancestors 'self' https://app.contentful.com https://app.eu.contentful.com`,
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  {
    key: 'Referrer-Policy',
    value: 'no-referrer',
  },
];

module.exports = async () => {
  return [
    {
      // Apply these headers to all routes in your application.
      source: '/:path*',
      headers: securityHeaders,
    },
  ];
};
