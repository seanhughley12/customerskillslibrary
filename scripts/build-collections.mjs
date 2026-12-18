#!/usr/bin/env node
// build-collections: the single prebuilt "Download all skills" ZIP for admins (For IT page).
//   public/collections/skills-exchange-library.zip — every available skill ZIP + one short README.
// Copilot takes one skill per upload, so there are no collection packs and no per-collection ZIPs.
// The README links back to the library at content/site.json → site_url (override with SX_SITE_URL; '' for no link).
import path from 'node:path';
import fs from 'node:fs';
import { unzipSync } from 'fflate';
import { planBundle, assembleZip } from '../src/utilities/bundle.ts';
import { PUBLIC_DIR, CATALOG_DIR, emptyDir, writeFile, writeJson, sha256, log, warn } from './lib/common.mjs';

const skills = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'skills.json'), 'utf8')).skills;
const site = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'site.json'), 'utf8'));

const rawSiteUrl = process.env.SX_SITE_URL ?? site.site_url ?? '';
const siteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/?$/, '/') : null;
const outDir = path.join(PUBLIC_DIR, 'collections');
emptyDir(outDir);

const fetchBytes = async (url) => new Uint8Array(fs.readFileSync(path.join(PUBLIC_DIR, url)));
const bundles = [];

async function build({ id, kind, name, file, members, link }) {
  const ready = members.filter((s) => s?.download);
  if (!ready.length) return;
  const plan = planBundle({
    title: name,
    skills: ready,
    installSteps: site.install.steps,
    libraryUrl: siteUrl ? siteUrl + (link ?? '') : null,
    generated: site.generated,
    includeSamples: false,
  });
  const zip = await assembleZip(plan, fetchBytes);
  // Self-check: the archive opens and holds exactly what was planned.
  const names = Object.keys(unzipSync(zip)).sort();
  const planned = plan.entries.map((e) => e.path).sort();
  if (JSON.stringify(names) !== JSON.stringify(planned)) throw new Error(`${file}: contents differ from plan`);
  writeFile(path.join(outDir, file), zip);
  bundles.push({ id, kind, name, url: `collections/${file}`, file, bytes: zip.length, sha256: sha256(zip), skills: ready.map((s) => s.slug), entries: planned });
  log(`${file}: ${ready.length} skill(s), ${planned.length} files, ${(zip.length / 1024).toFixed(0)} KB`);
}

await build({
  id: 'library',
  kind: 'library',
  name: 'The Skills Exchange — all available skills (for admins)',
  file: 'skills-exchange-library.zip',
  members: [...skills].sort((a, b) => a.collection_id.localeCompare(b.collection_id) || a.order_in_collection - b.order_in_collection),
  link: '',
});

if (!bundles.length) warn('no skill has a built package — no collection ZIPs written');
writeJson(path.join(CATALOG_DIR, 'bundles.json'), { generated: site.generated, site_url: siteUrl, bundles });
log(`${bundles.length} bundle(s) → public/collections/`);
