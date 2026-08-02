/**
 * Creates Contentful Content Preview platforms for Live Preview.
 *
 * Usage:
 *   CONTENTFUL_MANAGEMENT_TOKEN=CFPAT-... node scripts/setup-live-preview.mjs
 *
 * Requires: CONTENTFUL_SPACE_ID, CONTENTFUL_PREVIEW_SECRET, NEXT_PUBLIC_BASE_URL (optional)
 */
import 'dotenv/config';

const spaceId = (process.env.CONTENTFUL_SPACE_ID || '').replace(/['"]/g, '').trim();
const cmaToken = (process.env.CONTENTFUL_MANAGEMENT_TOKEN || '').replace(/['"]/g, '').trim();
const previewSecret = (process.env.CONTENTFUL_PREVIEW_SECRET || '').replace(/['"]/g, '').trim();
const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000/').replace(/\/?$/, '');

if (!spaceId || !cmaToken || !previewSecret) {
  console.error(`
Missing env. Set:
  CONTENTFUL_SPACE_ID
  CONTENTFUL_MANAGEMENT_TOKEN  (CMA personal access token)
  CONTENTFUL_PREVIEW_SECRET
`);
  process.exit(1);
}

const pagePreviewUrl = `${baseUrl}/api/preview?secret=${encodeURIComponent(
  previewSecret,
)}&slug={entry.fields.slug}&locale={locale}`;

const productPreviewUrl = `${baseUrl}/api/preview?secret=${encodeURIComponent(
  previewSecret,
)}&slug=gift-cards&locale={locale}`;

async function cma(method, path, body, version) {
  const res = await fetch(`https://api.contentful.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${cmaToken}`,
      'Content-Type': 'application/vnd.contentful.management.v1+json',
      ...(version != null ? { 'X-Contentful-Version': String(version) } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const err = new Error(data?.message || res.statusText);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

async function upsertPreviewEnvironment({ name, description, configurations }) {
  const existing = await cma('GET', `/spaces/${spaceId}/preview_environments`);
  const match = (existing.items || []).find(item => item.name === name);

  const payload = { name, description, configurations };

  if (match) {
    const updated = await cma(
      'PUT',
      `/spaces/${spaceId}/preview_environments/${match.sys.id}`,
      payload,
      match.sys.version,
    );
    console.log(`Updated preview platform: ${name} (${updated.sys.id})`);
    return updated;
  }

  const created = await cma('POST', `/spaces/${spaceId}/preview_environments`, payload);
  console.log(`Created preview platform: ${name} (${created.sys.id})`);
  return created;
}

const configurations = [
  {
    contentType: 'page',
    enabled: true,
    example: false,
    url: pagePreviewUrl,
  },
  {
    contentType: 'product',
    enabled: true,
    example: false,
    url: productPreviewUrl,
  },
];

await upsertPreviewEnvironment({
  name: 'Soma Studio — Local Live Preview',
  description:
    'Next.js Preview Mode + Contentful Live Preview (inspector + live updates). Run npm run dev, then open a Page entry.',
  configurations,
});

if (!baseUrl.includes('localhost')) {
  await upsertPreviewEnvironment({
    name: 'Soma Studio — Deployed Live Preview',
    description: 'Live Preview against the deployed NEXT_PUBLIC_BASE_URL.',
    configurations,
  });
}

console.log(`
Done.

Preview URL template:
  ${pagePreviewUrl}

In Contentful:
  1. Open a Page entry (e.g. Homepage)
  2. Open the preview / Live Preview pane
  3. Ensure local app is running: npm run dev

Deeplink: https://app.contentful.com/spaces/${spaceId}/settings/content_preview
`);
