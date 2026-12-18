#!/usr/bin/env node
// validate-packages: checks each published skill package and the catalog it belongs to.
// Errors (exit 1): missing/corrupt ZIP, checksum or size mismatch, SKILL.md not at the ZIP root,
// name/slug mismatch, duplicate ids/slugs/names, broken collection references, internal material in public/.
// Warnings (exit 0): a built skill without quick-start or preview, version drift between source and dist.
import fs from 'node:fs';
import path from 'node:path';
import { unzipSync, strFromU8 } from 'fflate';
import { PUBLIC_DIR, CATALOG_DIR, sha256 } from './lib/common.mjs';

const errors = [];
const warnings = [];
const skills = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'skills.json'), 'utf8')).skills;
const collections = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'collections.json'), 'utf8')).collections;
const report = JSON.parse(fs.readFileSync(path.join(CATALOG_DIR, 'build-report.json'), 'utf8'));

for (const key of ['id', 'slug', 'name']) {
  const seen = new Map();
  for (const s of skills) {
    const v = String(s[key]).toLowerCase();
    if (seen.has(v)) errors.push(`duplicate ${key} "${s[key]}"`);
    seen.set(v, true);
  }
}
const ids = new Set(skills.map((s) => s.id));
for (const c of collections) for (const id of c.skill_ids) if (!ids.has(id)) errors.push(`collection ${c.id}: unknown skill ${id}`);

let checked = 0;
for (const s of skills) {
  if (s.availability === 'planned') {
    if (s.download) errors.push(`${s.slug}: planned skill has a download`);
    continue;
  }
  if (!s.download) { errors.push(`${s.slug}: ${s.availability} but no download`); continue; }
  const p = path.join(PUBLIC_DIR, s.download.url);
  if (!fs.existsSync(p)) { errors.push(`${s.slug}: ${s.download.url} missing`); continue; }
  const buf = fs.readFileSync(p);
  if (buf.length !== s.download.bytes) errors.push(`${s.slug}: size ${buf.length} ≠ catalog ${s.download.bytes}`);
  if (sha256(buf) !== s.download.sha256) errors.push(`${s.slug}: sha256 mismatch`);
  let files;
  try { files = unzipSync(new Uint8Array(buf)); } catch (e) { errors.push(`${s.slug}: ZIP does not open (${e.message})`); continue; }
  const names = Object.keys(files).filter((n) => !n.endsWith('/'));
  if (!files['SKILL.md']) errors.push(`${s.slug}: SKILL.md is not at the ZIP root`);
  else {
    const md = strFromU8(files['SKILL.md']);
    const name = (md.match(/^name:\s*["']?([^"'\n]+)/m) ?? [])[1]?.trim();
    if (name !== s.slug) errors.push(`${s.slug}: SKILL.md name "${name}" ≠ slug`);
    const ver = (md.match(/^\s+version:\s*["']?([0-9][^"'\s]*)/m) ?? [])[1];
    if (ver && s.version && ver !== s.version) errors.push(`${s.slug}: page shows ${s.version}, ZIP holds ${ver}`);
  }
  if (s.download.files?.length) {
    const want = [...s.download.files].sort().join('|');
    if (names.sort().join('|') !== want) errors.push(`${s.slug}: ZIP contents differ from packages-manifest.json`);
  }
  if (!s.quick_start) warnings.push(`${s.slug}: no quick-start — page shows what exists`);
  if (!s.preview) warnings.push(`${s.slug}: no example output — page shows what exists`);
  if (!s.preview?.next_best_actions?.length) warnings.push(`${s.slug}: no next best actions found in the example output`);
  checked++;
}
for (const p of report.problems) if (/version|rebuild/.test(p)) warnings.push(p);

// Public-safety scan of everything that ships.
const BAD = [/\bcowork\b/i, /answer-key/i, /01-internal/i, /\.internal\.json/i, /00-project\//i, /\.sharepoint\.com/i, /-my\.sharepoint/i, /1drv\.ms/i, /@microsoft\.com/i, /BEGIN (RSA|OPENSSH) PRIVATE KEY/, /api[_-]?key\s*[:=]/i];
function scan(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scan(p);
    else if (/\.(md|txt|csv|json|html|js)$/i.test(e.name)) {
      const t = fs.readFileSync(p, 'utf8');
      for (const re of BAD) if (re.test(t)) errors.push(`public-safety: ${path.relative(PUBLIC_DIR, p)} matches ${re}`);
    }
  }
}
scan(PUBLIC_DIR);
scan(path.join(CATALOG_DIR, 'docs'));
for (const f of ['skills.json', 'collections.json', 'site.json']) {
  const t = fs.readFileSync(path.join(CATALOG_DIR, f), 'utf8').replace(/"cowork_simulation"/g, '');
  for (const re of BAD) if (re.test(t)) errors.push(`public-safety: catalog/${f} matches ${re}`);
}

for (const w of warnings) console.warn('⚠', w);
for (const e of errors) console.error('✗', e);
console.log(`validate-packages: ${checked} package(s) checked · ${errors.length} error(s) · ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
