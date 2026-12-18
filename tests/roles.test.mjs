import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildRoles, inRole } from '../src/utilities/roles.ts';
import { buildIndex, search } from '../src/utilities/search.ts';

const read = (p) => JSON.parse(fs.readFileSync(new URL(`../${p}`, import.meta.url), 'utf8'));
const defs = read('content/roles.json').roles;
const skills = read('catalog/skills.json').skills;
const generated = read('catalog/roles.json').roles;
const role = (slug) => defs.find((r) => r.slug === slug);

test('12 roles in nav order, unique slugs; collection ids only on the original 8', () => {
  assert.deepEqual(defs.map((r) => r.label), [
    'Executive', 'Sales', 'Finance', 'HR', 'Operations', 'IT', 'Frontline', 'Procurement',
    'Engineering', 'Quality', 'Supply Chain & Logistics', 'Customer Service',
  ]);
  assert.equal(new Set(defs.map((r) => r.slug)).size, 12);
  assert.deepEqual(defs.filter((r) => r.collection_id).map((r) => r.collection_id), ['EXEC', 'SALES', 'FIN', 'HR', 'OPS', 'IT', 'FRONT', 'PROC']);
});

test('membership: collection match OR any functions tag, case-insensitive, whole tag', () => {
  const s = (collection_id, functions) => ({ id: 'X', collection_id, functions });
  assert.ok(inRole(role('finance'), s('FIN', [])), 'collection match');
  assert.ok(inRole(role('finance'), s('OPS', ['FINANCE'])), 'tag match ignores case');
  assert.ok(inRole(role('it'), s('OPS', [' IT Operations '])), 'multi-word tag, trimmed');
  assert.ok(inRole(role('customer-service'), s('OPS', ['Service'])));
  assert.ok(inRole(role('supply-chain-logistics'), s('FRT', ['Planning'])));
  assert.ok(!inRole(role('it'), s('OPS', ['Quality', 'Transformation'])), 'no substring matches');
  assert.ok(!inRole(role('engineering'), s('MFG', ['operations'])), 'industry collections never imply a role');
  assert.ok(!inRole(role('sales'), s('FIN', undefined)), 'missing functions');
});

test('a skill can belong to several roles; a new skill lands automatically', () => {
  const extra = { id: 'NEW-1', collection_id: 'FRT', functions: ['Quality', 'Logistics', 'Pricing'], download: null };
  const built = buildRoles(defs, [...skills, extra]);
  const has = (slug) => built.find((r) => r.slug === slug).skill_ids.includes('NEW-1');
  assert.ok(has('quality') && has('supply-chain-logistics') && has('sales'));
  assert.ok(!has('finance'));
});

test('ready skills come first and counts add up', () => {
  for (const r of buildRoles(defs, skills)) {
    const members = r.skill_ids.map((id) => skills.find((s) => s.id === id));
    const firstPlanned = members.findIndex((s) => !s.download);
    if (firstPlanned >= 0) assert.ok(members.slice(firstPlanned).every((s) => !s.download), r.slug);
    assert.equal(r.counts.ready + r.counts.planned, r.counts.total);
    assert.equal(r.counts.ready, members.filter((s) => s.download).length);
    assert.ok(r.counts.total > 0, `${r.slug} has skills`);
  }
});

test('catalog/roles.json (written by sync) matches the catalog', () => {
  assert.deepEqual(generated, buildRoles(defs, skills));
});

test('search matches role names', () => {
  const names = new Map();
  for (const r of generated) for (const id of r.skill_ids) names.set(id, [...(names.get(id) ?? []), r.label]);
  const index = buildIndex(skills.map((s) => ({ ...s, role_names: names.get(s.id) ?? [] })));
  const cs = new Set(generated.find((r) => r.slug === 'customer-service').skill_ids);
  const hits = search(index, 'Customer Service').map((h) => h.skill.id);
  assert.ok([...cs].every((id) => hits.includes(id)), 'every Customer Service skill is found');
  const logistics = new Set(generated.find((r) => r.slug === 'supply-chain-logistics').skill_ids);
  assert.ok(search(index, 'supply chain').slice(0, logistics.size).some((h) => logistics.has(h.skill.id)));
});
