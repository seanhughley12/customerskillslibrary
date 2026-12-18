import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { unzipSync, strFromU8 } from 'fflate';
import { STATUS } from '../src/config/status.ts';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => JSON.parse(fs.readFileSync(path.join(APP, p), 'utf8'));
const skills = read('catalog/skills.json').skills;
const collections = read('catalog/collections.json').collections;
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const available = skills.filter((s) => s.download);
const CONTENT = process.env.SX_CONTENT_ROOT ?? path.join(APP, '..', 'skills-exchange');

test('no duplicate ids, slugs or names', () => {
  for (const k of ['id', 'slug', 'name']) {
    const v = skills.map((s) => s[k].toLowerCase());
    assert.equal(new Set(v).size, v.length, `duplicate ${k}`);
  }
});

test('collections reference real skills and every skill is in one collection', () => {
  const ids = new Set(skills.map((s) => s.id));
  for (const c of collections) for (const id of c.skill_ids) assert.ok(ids.has(id), `${c.id} → ${id}`);
  for (const s of skills) assert.equal(collections.filter((c) => c.skill_ids.includes(s.id)).length, 1, s.slug);
});

test('only built skills have a download; planned skills never do', () => {
  for (const s of skills) {
    if (s.availability === 'planned') assert.equal(s.download, null, s.slug);
    else assert.ok(s.download, s.slug);
  }
});

test('every download is a real ZIP with the recorded size, checksum and version', () => {
  for (const s of available) {
    const buf = fs.readFileSync(path.join(APP, 'public', s.download.url));
    assert.equal(buf.length, s.download.bytes, s.slug);
    assert.equal(sha(buf), s.download.sha256, s.slug);
    const files = unzipSync(new Uint8Array(buf));
    assert.ok(files['SKILL.md'], `${s.slug}: SKILL.md at ZIP root`);
    const ver = strFromU8(files['SKILL.md']).match(/^\s+version:\s*["']?([0-9][^"'\s]*)/m)?.[1];
    assert.equal(ver, s.version, `${s.slug}: page version matches the ZIP`);
  }
});

test('the app ships exactly the ZIPs in the content workspace dist/', { skip: !fs.existsSync(path.join(CONTENT, '02-skill-packages', 'dist')) }, () => {
  const dist = path.join(CONTENT, '02-skill-packages', 'dist');
  const zips = fs.readdirSync(dist).filter((f) => f.endsWith('.zip')).sort();
  assert.deepEqual(available.map((s) => s.download.file).sort(), zips);
  for (const z of zips) assert.equal(sha(fs.readFileSync(path.join(APP, 'public', 'skills', z))), sha(fs.readFileSync(path.join(dist, z))), z);
});

test('every available skill has a quick-start, an example output and three next best actions', () => {
  for (const s of available) {
    assert.ok(s.quick_start, `${s.slug} quick-start`);
    assert.ok(s.preview?.main, `${s.slug} preview`);
    assert.equal(s.preview.next_best_actions.length, 3, `${s.slug} next best actions`);
  }
});

test('status language never claims release or approval', () => {
  for (const v of Object.values(STATUS)) assert.doesNotMatch(`${v.label} ${v.detail}`, /released|approved/i);
  assert.match(STATUS['release-candidate'].detail, /Chat verification pending/);
});

test('public files and catalog carry no internal material and no other runtimes', () => {
  const bad = [/answer-key/i, /01-internal/i, /\.internal\.json/i, /\bcowork\b/i];
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
  const files = [...walk(path.join(APP, 'public')), ...walk(path.join(APP, 'catalog', 'docs')), path.join(APP, 'catalog', 'site.json')].filter((f) => /\.(md|txt|csv|json|html)$/.test(f));
  for (const f of files) {
    const t = fs.readFileSync(f, 'utf8');
    for (const re of bad) assert.doesNotMatch(t, re, path.relative(APP, f));
  }
  const cat = fs.readFileSync(path.join(APP, 'catalog', 'skills.json'), 'utf8');
  assert.doesNotMatch(cat.replace(/"cowork_simulation"/g, ''), /\bcowork\b/i);
});
