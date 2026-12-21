/**
 * Syncs Contentful Live Preview platforms for Soma Studio (page + product).
 *
 * Usage (from repo root):
 *   yarn sync:preview
 *
 * Primary preview host: https://somastudio.au (draft content on production URL).
 * Local optional: set PREVIEW_LOCAL_BASE_URL=http://localhost:3000
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

import { config as loadEnv } from 'dotenv';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

for (const name of ['.env.local', '.env']) {
  const path = join(root, name);
  if (existsSync(path)) loadEnv({ path });
}

function managementTokenFromRc() {
  const rcPath = join(homedir(), '.contentfulrc.json');
  if (!existsSync(rcPath)) return '';
  try {
    const rc = JSON.parse(readFileSync(rcPath, 'utf8'));
    return typeof rc.managementToken === 'string' ? rc.managementToken : '';
  } catch {
    return '';
  }
}

const spaceId = (process.env.CONTENTFUL_SPACE_ID || '').replace(/['"]/g, '').trim();
const cmaToken = (
  process.env.CONTENTFUL_MANAGEMENT_TOKEN || managementTokenFromRc()
).replace(/['"]/g, '').trim();
const previewSecret = (process.env.CONTENTFUL_PREVIEW_SECRET || '').replace(/['"]/g, '').trim();
const deployedBaseUrl = (
  process.env.SOMA_PREVIEW_BASE_URL || 'https://somastudio.au'
).replace(/\/?$/, '');
const localBaseUrl = (
  process.env.PREVIEW_LOCAL_BASE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  'http://localhost:3000'
).replace(/\/?$/, '');

if (!spaceId || !cmaToken || !previewSecret) {
  console.error(`
Missing env. Set:
  CONTENTFUL_SPACE_ID
  CONTENTFUL_MANAGEMENT_TOKEN  (CMA personal access token)
  CONTENTFUL_PREVIEW_SECRET
`);
  process.exit(1);
}

function previewUrl(baseUrl) {
  return `${baseUrl}/api/preview?secret=${encodeURIComponent(
    previewSecret,
  )}&slug={entry.fields.slug}&locale={locale}`;
}

const productPreviewUrl = baseUrl =>
  `${baseUrl}/api/preview?secret=${encodeURIComponent(
    previewSecret,
  )}&slug=gift-cards&locale={locale}`;

function configurationsFor(baseUrl) {
  return [
    {
      contentType: 'page',
      enabled: true,
      example: false,
      url: previewUrl(baseUrl),
    },
    {
      contentType: 'product',
      enabled: true,
      example: false,
      url: productPreviewUrl(baseUrl),
    },
  ];
}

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

/**
 * Contentful merges preview configurations on PUT (old localhost URLs stick around).
 * Delete + recreate so only the intended URLs remain.
 */
async function replacePreviewEnvironment({ name, description, configurations }) {
  const existing = await cma('GET', `/spaces/${spaceId}/preview_environments`);
  const match = (existing.items || []).find(item => item.name === name);

  if (match) {
    await cma('DELETE', `/spaces/${spaceId}/preview_environments/${match.sys.id}`);
    console.log(`Removed preview platform (stale configs): ${name}`);
  }

  const created = await cma('POST', `/spaces/${spaceId}/preview_environments`, {
    name,
    description,
    configurations,
  });
  console.log(`Created preview platform: ${name} (${created.sys.id})`);
  return created;
}

async function deletePreviewEnvironment(name) {
  const existing = await cma('GET', `/spaces/${spaceId}/preview_environments`);
  const match = (existing.items || []).find(item => item.name === name);
  if (!match) return;
  await cma('DELETE', `/spaces/${spaceId}/preview_environments/${match.sys.id}`);
  console.log(`Deleted preview platform: ${name}`);
}

async function ensureLivePreviewMode() {
  try {
    const ui = await cma('GET', `/spaces/${spaceId}/environments/master/ui_config`);
    if (ui.livePreview?.previewMode === 'livePreview') {
      console.log('Space UI config: live preview mode already enabled');
      return;
    }
    await cma(
      'PUT',
      `/spaces/${spaceId}/environments/master/ui_config`,
      { ...ui, livePreview: { previewMode: 'livePreview' } },
      ui.sys?.version,
    );
    console.log('Space UI config: set preview mode to livePreview');
  } catch (err) {
    console.warn('Could not update UI config (live preview mode):', err.message);
  }
}

const deployedConfigurations = configurationsFor(deployedBaseUrl);
const productionDescription =
  'Live preview on somastudio.au — same URLs as the public site, with draft Contentful content.';

/** Contentful often defaults to a platform literally named "Live Preview". */
await replacePreviewEnvironment({
  name: 'Live Preview',
  description: productionDescription,
  configurations: deployedConfigurations,
});

await deletePreviewEnvironment('Soma Studio — Local Live Preview');
await deletePreviewEnvironment('Soma Studio Live Preview');

await ensureLivePreviewMode();

console.log(`
Done.

Production page preview URL:
  ${previewUrl(deployedBaseUrl)}

In Contentful (space ${spaceId}):
  1. Open a Page entry
  2. Preview → **Live Preview** (somastudio.au only — run yarn sync:preview after secret changes)
  3. Ensure Vercel has CONTENTFUL_PREVIEW_SECRET and CONTENTFUL_PREVIEW_ACCESS_TOKEN set

Deeplink: https://app.contentful.com/spaces/${spaceId}/settings/content_preview
`);