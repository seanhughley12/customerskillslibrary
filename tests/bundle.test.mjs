import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { unzipSync, strFromU8 } from 'fflate';
import { planBundle, assembleZip } from '../src/utilities/bundle.ts';
import { bannedIn } from '../src/utilities/public-text.ts';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skills = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/skills.json'), 'utf8')).skills;
const site = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/site.json'), 'utf8'));
const { bundles } = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/bundles.json'), 'utf8'));
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const available = skills.filter((s) => s.download);

test('there is exactly one prebuilt bundle: Download all skills', () => {
  assert.equal(bundles.length, 1);
  assert.equal(bundles[0].kind, 'library');
});

test('Download all skills holds every available skill ZIP, byte for byte, plus one README', () => {
  const b = bundles[0];
  const buf = fs.readFileSync(path.join(APP, 'public', b.url));
  assert.equal(buf.length, b.bytes);
  assert.equal(sha(buf), b.sha256);
  const files = unzipSync(new Uint8Array(buf));
  const names = Object.keys(files).sort();
  assert.deepEqual(names, ['README.md', ...available.map((s) => `skills/${s.slug}.zip`)].sort());
  for (const s of available) assert.equal(sha(files[`skills/${s.slug}.zip`]), s.download.sha256, s.slug);
  const readme = strFromU8(files['README.md']);
  for (const s of available) assert.ok(readme.includes(s.name), `README lists ${s.name}`);
  assert.match(readme, /Plugins → Add → Upload/);
  assert.match(readme, /one skill per upload/i);
  assert.doesNotMatch(readme, /one-click install|cowork/i);
  assert.deepEqual(bannedIn(readme), [], 'no internal wording in the Download-all README');
});

test('planBundle + assembleZip round-trip (with and without samples)', async () => {
  const pick = available.slice(0, 2);
  const fetchBytes = async (url) => new Uint8Array(fs.readFileSync(path.join(APP, 'public', url)));
  for (const includeSamples of [false, true]) {
    const plan = planBundle({ title: 'Test', skills: pick, installSteps: site.install.steps, libraryUrl: 'https://example.org/', generated: '2026-12-17', includeSamples });
    const zip = await assembleZip(plan, fetchBytes);
    const names = Object.keys(unzipSync(zip)).sort();
    assert.deepEqual(names, plan.entries.map((e) => e.path).sort());
    assert.equal(names.some((n) => n.startsWith('samples/')), includeSamples && pick.some((s) => s.samples));
    assert.match(strFromU8(unzipSync(zip)['README.md']), /https:\/\/example\.org\//);
  }
});
