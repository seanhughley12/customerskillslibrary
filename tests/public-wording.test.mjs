import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync, strFromU8 } from 'fflate';
import { bannedIn, publicText } from '../src/utilities/public-text.ts';
import { testIdPattern } from '../scripts/lib/test-refs.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Test-case IDs come from the content workspace; without it (for example in CI) that part is skipped.
const TEST_IDS = testIdPattern(process.env.SX_CONTENT_ROOT ?? path.join(APP, '..', 'skills-exchange'));
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []);
// Example outputs and sample files tell a fictional customer story (business words allowed there).
const isStory = (rel) => /(^|\/)(assets\/previews|samples)\//.test(rel) || /^content\/previews\//.test(rel);
const strings = (o, out = []) => {
  if (typeof o === 'string') out.push(o);
  else if (Array.isArray(o)) o.forEach((x) => strings(x, out));
  else if (o && typeof o === 'object') Object.values(o).forEach((x) => strings(x, out));
  return out;
};
function findings(rel, text) {
  const out = [...new Set(bannedIn(text, { story: isStory(rel) }))];
  const id = TEST_IDS && text.match(TEST_IDS);
  if (id) out.push(`test ID ${id[0]}`);
  return out.map((w) => `${rel}: ${w}`);
}

test('the wording rules catch release-process language and keep business words in example stories', () => {
  for (const p of ['see answer-key.json', 'per success-criteria.md', 'in 08-validation-results', 'the grader checks', 'test T-N2', 'Preview release', 'Release candidate – Chat verification pending', 'Pilot', 'RC', 'Simulated outside Chat', 'test T-S1', 'Wave 3', 'the library owner', 'pending approval', 'Phase 2', 'beta', 'placeholder', 'not yet verified in Chat', 'internal use only']) {
    assert.ok(bannedIn(p).length, p);
  }
  assert.deepEqual(bannedIn('Copilot Chat, a skill, the pipeline'), []);
  assert.deepEqual(bannedIn('Book a one-site pilot; internal tie; evening pick wave', { story: true }), []);
  assert.ok(bannedIn('Release candidate', { story: true }).length);
  const md = ['# Guide', '', '## The skills', '', '| Skill | Status |', '| --- | --- |', '| A | Pilot |', '', '## Install', '', 'Upload it. The library owner ran it.', '', '| Step | Status |', '| --- | --- |', '| Upload | Release candidate |', ''].join('\n');
  const out = publicText(md);
  assert.deepEqual(bannedIn(out), []);
  assert.match(out, /Upload it\./);
  assert.match(out, /\| Upload \|/);
});

test('no internal wording in published catalog data, documents and files', () => {
  const bad = [];
  for (const f of walk(path.join(APP, 'catalog')).filter((f) => /\.(json|md)$/.test(f) && !/build-report\.json$/.test(f))) {
    const rel = path.relative(APP, f).split(path.sep).join('/');
    const raw = fs.readFileSync(f, 'utf8');
    const docRel = rel.replace(/^catalog\/docs\//, '');
    if (rel.endsWith('.json')) {
      // Example-output fields of a skill are part of its fictional story; everything else is strict.
      const story = [];
      const strip = (o) => {
        if (Array.isArray(o)) return o.map(strip);
        if (!o || typeof o !== 'object') return o;
        const c = {};
        for (const [k, v] of Object.entries(o)) {
          if (['preview', 'bottom_line', 'preview_prompt'].includes(k)) story.push(...strings(v));
          else c[k] = strip(v);
        }
        return c;
      };
      const strict = strings(strip(JSON.parse(raw))).join('\n');
      bad.push(...findings(rel, strict));
      bad.push(...findings(`assets/previews/(from ${rel})`, story.join('\n')));
    }
    else bad.push(...findings(docRel, raw));
  }
  for (const f of walk(path.join(APP, 'public')).filter((f) => /\.(md|txt|csv|json|html)$/.test(f))) {
    const rel = path.relative(path.join(APP, 'public'), f).split(path.sep).join('/');
    bad.push(...findings(rel, fs.readFileSync(f, 'utf8')));
  }
  for (const f of walk(path.join(APP, 'content')).filter((f) => f.endsWith('.json'))) {
    const rel = path.relative(APP, f).split(path.sep).join('/');
    const doc = JSON.parse(fs.readFileSync(f, 'utf8'));
    delete doc._note;
    bad.push(...findings(rel, strings(doc).join('\n')));
  }
  const lib = path.join(APP, 'public', 'collections', 'skills-exchange-library.zip');
  if (fs.existsSync(lib)) bad.push(...findings('Download-all README.md', strFromU8(unzipSync(new Uint8Array(fs.readFileSync(lib)))['README.md'])));
  assert.deepEqual(bad, []);
});

test('no internal wording in the built site (dist/), when it exists', { skip: !fs.existsSync(path.join(APP, 'dist', 'index.html')) }, () => {
  const bad = [];
  // Phrases that never occur in code, so they can be checked in the JavaScript bundles too.
  const PHRASES = /release[- ]candidate|verification pending|simulated outside|library owner|preview release|not released|\bT-S1\b|chat-verified|formally verified|draft library|\bwave \d\b|\bphase [1-3]\b|formal verification|answer[- ]key|success-criteria|08-validation|\bT-[NS]\d\b/i;
  for (const f of walk(path.join(APP, 'dist'))) {
    const rel = path.relative(path.join(APP, 'dist'), f).split(path.sep).join('/');
    if (/\.(md|txt|csv|html)$/.test(f)) bad.push(...findings(rel, fs.readFileSync(f, 'utf8')));
    else if (/\.(js|json)$/.test(f)) {
      const t = fs.readFileSync(f, 'utf8');
      const m = t.match(PHRASES) ?? (TEST_IDS ? t.match(TEST_IDS) : null);
      if (m) bad.push(`${rel}: ${m[0]}`);
    }
  }
  assert.deepEqual(bad, []);
});
