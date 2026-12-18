#!/usr/bin/env node
// validate-downloads: every downloadable or linked file the app references must exist with the
// recorded size and sha256, and every collection ZIP must open and hold exactly what it claims.
//   node scripts/validate-downloads.mjs                 checks public/
//   node scripts/validate-downloads.mjs --root dist     checks a production build
import fs from 'node:fs';
import path from 'node:path';
import { unzipSync } from 'fflate';
import { APP_ROOT, CATALOG_DIR, sha256 } from './lib/common.mjs';

const i = process.argv.indexOf('--root');
const ROOT = path.resolve(APP_ROOT, i > 0 ? process.argv[i + 1] : 'public');
const skills = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'skills.json'), 'utf8')).skills;
const site = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'site.json'), 'utf8'));
const { bundles } = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'bundles.json'), 'utf8'));

const errors = [];
let ok = 0;
function check(url, expect = {}) {
  const p = path.join(ROOT, decodeURIComponent(url));
  if (!fs.existsSync(p)) return errors.push(`missing: ${url}`);
  const buf = fs.readFileSync(p);
  if (expect.bytes != null && buf.length !== expect.bytes) return errors.push(`size mismatch: ${url} (${buf.length} ≠ ${expect.bytes})`);
  if (expect.sha256 && sha256(buf) !== expect.sha256) return errors.push(`sha256 mismatch: ${url}`);
  ok++;
  return buf;
}

for (const s of skills) {
  if (s.download) check(s.download.url, s.download);
  if (s.samples) {
    check(s.samples.zip.url, s.samples.zip);
    for (const f of s.samples.files) check(f.url, f);
  }
  if (s.preview) {
    for (const u of [s.preview.main, s.preview.scheduled, ...s.preview.images].filter(Boolean)) check(u);
  }
  if (s.quick_start) check(s.quick_start.url);
}
for (const g of site.guides) check(g.url, { bytes: g.bytes });
for (const img of Object.values(site.images)) for (const v of [...img.webp, ...img.jpg]) check(v.url);
for (const b of bundles) {
  const buf = check(b.url, b);
  if (!buf) continue;
  const names = Object.keys(unzipSync(new Uint8Array(buf))).sort();
  if (JSON.stringify(names) !== JSON.stringify([...b.entries].sort())) errors.push(`bundle contents differ: ${b.file}`);
  for (const slug of b.skills) if (!names.includes(`skills/${slug}.zip`)) errors.push(`bundle ${b.file} lacks skills/${slug}.zip`);
  if (!names.includes('README.md')) errors.push(`bundle ${b.file} lacks README.md`);
  const extra = names.filter((n) => !/^(README\.md|skills\/[^/]+\.zip)$/.test(n));
  if (extra.length) errors.push(`bundle ${b.file} holds unexpected files: ${extra.join(', ')}`);
}

for (const e of errors) console.error('✗', e);
console.log(`validate-downloads (${path.relative(APP_ROOT, ROOT) || '.'}): ${ok} file(s) verified · ${errors.length} error(s)`);
process.exit(errors.length ? 1 : 0);
