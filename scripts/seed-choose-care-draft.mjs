/**
 * Draft CMS updates for the Dec 21 “choose your care” action item.
 * Updates team bios + team section intro on About (draft only — does not publish).
 *
 *   node scripts/seed-choose-care-draft.mjs
 */
import { existsSync, readFileSync } from 'fs';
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

const LOC = 'en-US';
const SPACE = process.env.CONTENTFUL_SPACE_ID || 'dsah472a3ldb';
const token = (
  process.env.CONTENTFUL_MANAGEMENT_TOKEN ||
  JSON.parse(readFileSync(join(homedir(), '.contentfulrc.json'), 'utf8')).managementToken
).trim();

const TEAM_SECTION_ID = 'deKIb55rDG0Zkq0zAFTd3';

const TEAM_BIOS = {
  '25DQRyczHKdciPtTGrbxSq': `Registered osteopath. Works with Preston and inner-north patients on pain, stiffness, and movement goals—with hands-on treatment and practical advice for ongoing care. Best for: first visits when you are weighing osteopathy vs massage, or long-term structural support.`,
  '5IfxMcqmLbtSCiHQaLBnwf': `Massage therapist supporting regular clients from Preston, Northcote, and Thornbury. Experienced in therapeutic and restorative massage for ongoing wellbeing. Best for: maintenance massage and clients who value seeing the same practitioner over time.`,
  '7FDCB8qze8zGSNjHS6vEhG': `Remedial massage therapist focused on soft-tissue restriction, training recovery, and problem areas. Best for: targeted remedial work when you know the muscle group or issue you want treated.`,
};

const TEAM_INTRO =
  'Documented experience below helps you narrow your choice after reading how our care setting and services fit regular clients in Preston.';

async function cma(path, init = {}) {
  const res = await fetch(`https://api.contentful.com${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/vnd.contentful.management.v1+json',
      ...(init.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(body.message || `${res.status} ${path}`);
  return body;
}

async function updateEntryDraft(id, fields) {
  const entry = await cma(`/spaces/${SPACE}/environments/master/entries/${id}`);
  const updated = await cma(`/spaces/${SPACE}/environments/master/entries/${id}`, {
    method: 'PUT',
    headers: { 'X-Contentful-Version': String(entry.sys.version) },
    body: JSON.stringify({ fields: { ...entry.fields, ...fields } }),
  });
  console.log('Updated draft entry:', id, updated.sys.version);
  return updated;
}

async function main() {
  if (!token) throw new Error('CONTENTFUL_MANAGEMENT_TOKEN required');

  await updateEntryDraft(TEAM_SECTION_ID, {
    intro: { [LOC]: TEAM_INTRO },
  });

  for (const [id, description] of Object.entries(TEAM_BIOS)) {
    await updateEntryDraft(id, { description: { [LOC]: description } });
  }

  console.log(`
Done (draft only). Review in Contentful:
  About page → Live preview → /about#choose-your-care
  Publish when ready.
`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});