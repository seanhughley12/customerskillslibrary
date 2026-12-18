import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildIndex, search, tokenize } from '../src/utilities/search.ts';

const skills = JSON.parse(fs.readFileSync(new URL('../catalog/skills.json', import.meta.url), 'utf8')).skills;
const index = buildIndex(skills);
const top = (q, n = 3) => search(index, q).slice(0, n).map((h) => h.skill.slug);

test('spec example searches land on the right skills', () => {
  assert.equal(top('Explain budget variance', 1)[0], 'financial-variance-analyst');
  assert.equal(top('Review a bill of lading', 1)[0], 'bill-of-lading-review');
  assert.ok(top('Improve freight margin').some((s) => ['freight-margin-investigator', 'profitable-load-prioritization'].includes(s)), top('Improve freight margin').join());
  assert.ok(top('Prepare for an executive meeting').includes('executive-meeting-advisor'), top('Prepare for an executive meeting').join());
  assert.ok(top('Reduce supplier costs').some((s) => ['supplier-negotiation-advisor', 'cost-optimization-advisor', 'spend-opportunity-analyzer'].includes(s)), top('Reduce supplier costs').join());
  assert.ok(top('Investigate production defects').includes('production-quality-investigator'), top('Investigate production defects').join());
});

test('searches across invocations and keywords, not just names', () => {
  assert.ok(top('what did we commit to', 3).includes('intelligence-to-action'));
  assert.ok(top('demurrage').includes('demurrage-and-detention-analysis'));
});

test('empty query returns everything; nonsense returns nothing', () => {
  assert.equal(search(index, '').length, skills.length);
  assert.equal(search(index, 'zzqx qqqv').length, 0);
});

test('tokenizer drops stop words and stems consistently', () => {
  assert.deepEqual(tokenize('Review the bills of lading'), tokenize('review bill lading'));
  assert.equal(tokenize('the of and to for').length, 0);
});
