import type { NextApiRequest, NextApiResponse } from 'next';

import { CONTENTFUL_PREVIEW_COOKIE } from '@src/lib/preview-session';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.setDraftMode({ enable: false });
  res.setHeader('Set-Cookie', `${CONTENTFUL_PREVIEW_COOKIE}=; Path=/; Max-Age=0`);
  res.redirect('/');
}
