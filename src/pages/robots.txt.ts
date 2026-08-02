import type { GetServerSideProps } from 'next';

import { absoluteUrl } from '@src/lib/seo/site-business';

const Robots = () => null;

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const body = `User-agent: *
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.write(body);
  res.end();

  return { props: {} };
};

export default Robots;
