import type { GetServerSideProps } from 'next';

import { fetchAllPageSlugs } from '@src/lib/fetch-all-page-slugs';
import { absoluteUrl } from '@src/lib/seo/site-business';

const slugToPath = (slug: string) => (slug === 'home' ? '/' : `/${slug}`);

const buildSitemap = (slugs: string[]) => {
  const lastmod = new Date().toISOString();
  const urls = slugs
    .map(slug => {
      const path = slugToPath(slug);
      const priority =
        slug === 'home'
          ? '1.0'
          : slug === 'booking' || slug === 'osteopathy' || slug === 'massage'
            ? '0.9'
            : '0.7';
      return `  <url>
    <loc>${absoluteUrl(path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
};

const SiteMap = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const slugs = await fetchAllPageSlugs('en-US');
  const uniqueSlugs = [...new Set(slugs.length > 0 ? slugs : ['home'])];
  const sitemap = buildSitemap(uniqueSlugs);

  res.setHeader('Content-Type', 'text/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.write(sitemap);
  res.end();

  return { props: {} };
};

export default SiteMap;
