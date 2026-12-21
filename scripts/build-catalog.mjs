#!/usr/bin/env node
// build-catalog: syncs the public-safe Phase 1 content into the app.
//
//   catalog/skills.json, catalog/collections.json, catalog/roles.json, catalog/site.json  (what the app imports)
//   public/skills/<slug>.zip                    built skill packages (only those that exist)
//   public/samples/<slug>/… + <slug>-samples.zip  fictional sample files
//   public/assets/previews/<slug>/…             expected outputs (Chat-rendered part only) and charts
//   public/guides/…                             install guide, compatibility, quick-starts, IT resources
//   public/assets/images/…                      responsive editorial images (webp + jpg)
//
// Source: SX_CONTENT_ROOT (default ../skills-exchange). Internal folders are blocked by assertPublic().
import path from 'node:path';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { zipSync, unzipSync, strFromU8 } from 'fflate';
import {
  APP_ROOT, CONTENT_ROOT, PUBLIC_DIR, CATALOG_DIR, CONTENT_DIR,
  contentPath, exists, readText, readJson, readBytes, writeFile, writeJson, copyFile,
  emptyDir, listFiles, sha256, fileInfo, scrubText, log, warn,
} from './lib/common.mjs';
import { buildRoles } from '../src/utilities/roles.ts';
import { publicText, bannedIn } from '../src/utilities/public-text.ts';
import { testIdPattern } from './lib/test-refs.mjs';

const ZIP_MTIME = new Date('2026-01-01T00:00:00Z');
const problems = [];
const problem = (msg) => { problems.push(msg); warn(msg); };

log(`content root: ${CONTENT_ROOT}`);
if (!exists(CONTENT_ROOT)) {
  console.error(`Content root not found: ${CONTENT_ROOT}. Set SX_CONTENT_ROOT.`);
  process.exit(1);
}

const skillsDoc = readJson(contentPath('07-catalog-manifests', 'skills.json'));
const collectionsDoc = readJson(contentPath('07-catalog-manifests', 'collections.json'));
const manifestPath = contentPath('02-skill-packages', 'dist', 'packages-manifest.json');
const packagesDoc = exists(manifestPath) ? readJson(manifestPath) : { packages: [] };
const packageBySlug = new Map(packagesDoc.packages.map((p) => [p.slug, p]));

const industriesDoc = readJson(path.join(CONTENT_DIR, 'industries.json'));
const rolesDoc = readJson(path.join(CONTENT_DIR, 'roles.json'));
const featuredDoc = readJson(path.join(CONTENT_DIR, 'featured.json'));
const siteDoc = readJson(path.join(CONTENT_DIR, 'site.json'));

// Generated folders are rebuilt from scratch on every run (images are cached separately).
for (const d of ['skills', 'samples', 'assets/previews', 'guides']) emptyDir(path.join(PUBLIC_DIR, d));
if (exists(path.join(PUBLIC_DIR, 'packs'))) { emptyDir(path.join(PUBLIC_DIR, 'packs')); try { fs.rmdirSync(path.join(PUBLIC_DIR, 'packs')); } catch { /* ignore */ } }
emptyDir(path.join(CATALOG_DIR, 'docs'));

// Markdown is written twice: to public/ (downloadable, linkable) and to catalog/docs/ (bundled into the
// app so pages render without fetching — required for the portable file:// build).
// Customer-facing text only: library documents get the strict wording rules; example outputs tell a
// fictional customer story, so ordinary business words there ("a one-site pilot") are kept.
// Test-case IDs (from the content workspace's test plans) never reach the site either.
const TEST_IDS = testIdPattern(CONTENT_ROOT);
function publishDoc(relPath, raw, { story = false } = {}) {
  const text = publicText(copilotOnly(raw), undefined, { story, extra: TEST_IDS ?? undefined });
  const left = [...bannedIn(text, { story }), ...(TEST_IDS && TEST_IDS.test(text) ? [text.match(TEST_IDS)[0]] : [])];
  if (left.length) problem(`${relPath}: internal wording left after cleanup: ${[...new Set(left)].join(', ')}`);
  writeFile(path.join(PUBLIC_DIR, relPath), text);
  writeFile(path.join(CATALOG_DIR, 'docs', relPath), text);
}

// The site targets Microsoft 365 Copilot (Chat) only: drop any sentence, list item or table row
// that mentions another runtime.
const OTHER_RUNTIME = /\bcowork\b/i;
function dropSentences(text) {
  return text
    .split(/(?<=[.;!?])\s+/)
    .filter((sentence) => !OTHER_RUNTIME.test(sentence))
    .join(' ')
    .trim();
}
function copilotOnly(md) {
  if (typeof md !== 'string' || !OTHER_RUNTIME.test(md)) return md;
  const out = [];
  for (const line of md.split('\n')) {
    if (!OTHER_RUNTIME.test(line)) { out.push(line); continue; }
    if (/^\s*\|/.test(line)) {
      const cells = line.trim().replace(/^\||\|$/g, '').split('|');
      if (OTHER_RUNTIME.test(cells[0])) continue;
      out.push('| ' + cells.map((c) => (OTHER_RUNTIME.test(c) ? dropSentences(c.trim()) || '—' : c.trim())).join(' | ') + ' |');
      continue;
    }
    const m = line.match(/^(\s*(?:[-*]|\d+\.)?\s*)(.*)$/);
    const rest = dropSentences(m[2]);
    if (rest && !/^[:\-–—\s]*$/.test(rest)) out.push(m[1] + rest);
  }
  return out.join('\n');
}

function packageVersion(zipPath) {
  try {
    const files = unzipSync(new Uint8Array(fs.readFileSync(zipPath)), { filter: (f) => f.name === 'SKILL.md' });
    const md = strFromU8(files['SKILL.md'] ?? new Uint8Array());
    return (md.match(/^\s+version:\s*["']?([0-9][^"'\s]*)/m) ?? [])[1] ?? null;
  } catch { return null; }
}

function sourceVersion(slug) {
  const p = contentPath('02-skill-packages', 'src', slug, 'SKILL.md');
  if (!exists(p)) return null;
  return (readText(p).match(/^\s+version:\s*["']?([0-9][^"'\s]*)/m) ?? [])[1] ?? null;
}

// ---------- markdown helpers ----------
function section(md, headingRe) {
  const lines = md.split('\n');
  const start = lines.findIndex((l) => /^#{2,3}\s/.test(l) && headingRe.test(l));
  if (start < 0) return null;
  const level = lines[start].match(/^#+/)[0].length;
  const out = [];
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(#+)\s/);
    if (m && m[1].length <= level) break;
    out.push(lines[i]);
  }
  return out.join('\n').trim();
}

function labelledParagraph(md, label) {
  const inline = md.match(new RegExp(`\\*\\*${label}:?\\*\\*:?\\s*(.+)`, 'i'));
  if (inline) return inline[1].trim();
  const sec = section(md, new RegExp(label, 'i'));
  if (!sec) return null;
  return sec.split(/\n\s*\n/)[0].replace(/\n/g, ' ').trim() || null;
}

function bullets(text) {
  if (!text) return [];
  const items = [];
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (m) items.push(m[1].trim());
    else if (items.length && /^\s{2,}\S/.test(line)) items[items.length - 1] += ' ' + line.trim();
  }
  return items;
}

function leadSplit(item) {
  const m = item.match(/^\*\*(.+?)\*\*[:.]?\s*(.*)$/);
  return m ? { title: m[1].replace(/[:.]$/, ''), text: m[2] } : { title: '', text: item };
}

function tableRows(text) {
  if (!text) return [];
  const rows = text.split('\n').filter((l) => /^\s*\|/.test(l));
  return rows
    .filter((r) => !/^\s*\|\s*:?-{2,}/.test(r))
    .map((r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
}

const firstHeading = (md) => (md.match(/^#\s+(.+)$/m) ?? [])[1]?.trim() ?? null;

/** Keeps only the part of an expected-output file that Chat would render. */
function chatPart(md) {
  // Explicit markers win: <!-- ANSWER START --> … <!-- ANSWER END --> (any case, space or hyphen).
  const sm = md.match(/<!--\s*answer[\s_:-]*start\s*-->/i);
  const em = md.match(/<!--\s*answer[\s_:-]*end\s*-->/i);
  if (sm && em && em.index > sm.index) {
    const body = md.slice(sm.index + sm[0].length, em.index).replace(/<!--[\s\S]*?-->/g, '');
    return { preamble: md.slice(0, sm.index), body: body.split(/^## Appendix\b/m)[0].trim() + '\n' };
  }
  const noComments = md.replace(/<!--[\s\S]*?-->/g, '');
  const lines = noComments.split('\n');
  const rules = lines.map((l, i) => (/^---\s*$/.test(l) ? i : -1)).filter((i) => i >= 0);
  const preamble = rules.length ? lines.slice(0, rules[0]).join('\n') : '';
  const body = rules.length
    ? lines.slice(rules[0] + 1, rules[1] ?? lines.length).join('\n')
    : noComments;
  // Grader notes and follow-up appendices are not part of the Chat answer.
  const answer = body.split(/^## Appendix\b/m)[0];
  return { preamble: preamble + '\n' + (md.match(/<!--([\s\S]*?)-->/)?.[1] ?? ''), body: answer.trim() + '\n' };
}

function promptFrom(preamble) {
  const m =
    preamble.match(/(?:Prompt|task text[^:]*|for):\s*\**["“]([^"”]+)["”]/i) ??
    preamble.match(/["“](Run [^"”]+)["”]/);
  return m ? m[1].trim() : null;
}

function nextBestActions(body) {
  const idx = body.search(/\*\*Next best actions\*\*/);
  if (idx < 0) return [];
  const after = body.slice(idx).split('\n').slice(1);
  const items = [];
  for (const l of after) {
    const m = l.match(/^\s*(?:[-*]|\d+\.)\s+(.*)$/);
    if (m) items.push(m[1].trim());
    else if (items.length && l.trim() === '') break;
    else if (items.length) break;
  }
  return items;
}

// ---------- input types ----------
const INPUT_RULES = [
  ['description', 'A short description', /\b(typed|described|description|describe|purpose)\b/i],
  ['notes', 'Notes, transcripts or email', /\b(notes|transcript|thread|email|log entries|observation)/i],
  ['figures', 'Figures or exports', /\b(figures|actuals|kpi|by line|by category|loads|shipments|bookings|work items|spend|invoice|list|milestones|quantities|prices|capacity|demand|output|cost base|historical|counts|rates|savings|projects|income statement)/i],
  ['documents', 'Documents', /\b(policy|sop|manual|draft bl|instructions|quote|quotes|proposal|pre-read|requirements|test evidence|options)\b/i],
];

function inputTypes(skill) {
  const text = skill.min_information.join(' ');
  const types = INPUT_RULES.filter(([, , re]) => re.test(text)).map(([id]) => id);
  return types.length ? types : ['description'];
}

// ---------- availability ----------
// Public statuses are exactly two. Release stage, waves and test status stay in the content catalog.
const availabilityOf = (built) => (built ? 'available' : 'planned');

// ---------- guides ----------
const guideRoot = contentPath('05-guides-and-enablement');
const guides = [];
function publishGuide(srcRel, destRel, group, order = 50) {
  const src = contentPath('05-guides-and-enablement', srcRel);
  if (!exists(src)) return null;
  const md = publicText(copilotOnly(readText(src)), undefined, { extra: TEST_IDS ?? undefined });
  publishDoc(`guides/${destRel}`, md);
  const id = destRel.replace(/\.md$/, '').replace(/\//g, '--');
  const g = { id, title: firstHeading(md) ?? destRel, url: `guides/${destRel}`, group, order, bytes: Buffer.byteLength(md) };
  guides.push(g);
  return { ...g, md };
}

const installGuide = publishGuide('install-guide.md', 'install-guide.md', 'core', 1);
publishGuide('compatibility-and-licensing.md', 'compatibility-and-licensing.md', 'core', 2);

const IT_KIT_ORDER = {
  'data-and-security.md': 1, 'known-limitations.md': 2, 'rollout-checklist.md': 3, 'adoption-measurement.md': 4,
  'employee-quick-start.md': 5, 'announcement-email.md': 6, 'enablement-session-15min.md': 7, 'README.md': 9,
};
for (const f of listFiles(path.join(guideRoot, 'it-kit')).filter((f) => f.endsWith('.md'))) {
  publishGuide(`it-kit/${f}`, `it-kit/${f}`, 'it-kit', IT_KIT_ORDER[f] ?? 8);
}

// ---------- install steps (parsed from the install guide, so the site never drifts from it) ----------
const install = { status_note: null, steps: [], before_you_start: [], first_run: {}, schedule_steps: [] };
if (installGuide) {
  const md = installGuide.md;
  install.status_note = null;
  install.steps = bullets(section(md, /^##\s+Install/i));
  install.before_you_start = tableRows(section(md, /Before you start/i)).slice(1).map(([need, why]) => ({ need, why }));
  for (const [name, say] of tableRows(section(md, /First run/i)).slice(1)) {
    install.first_run[name.toLowerCase()] = say.replace(/^["“]|["”]$/g, '');
  }
  install.schedule_steps = bullets(section(md, /on a schedule/i)).slice(0, 4);
  install.troubleshooting = tableRows(section(md, /doesn.t appear/i)).slice(1).map(([see, cause, fix]) => ({ see, cause, fix }));
} else {
  problem('install-guide.md missing — skill pages will show no install steps');
}

// ---------- skills ----------
const PUBLIC_FIELDS = [
  'id', 'slug', 'name', 'collection_id', 'collection', 'order_in_collection', 'description', 'business_outcome',
  'audience', 'roles', 'industries', 'functions', 'keywords', 'example_invocations', 'min_information',
  'optional_enrichment', 'expected_outputs', 'beyond_a_prompt', 'schedule', 'data_levels', 'runtime',
  'version', 'known_limitations', 'priority_score',
];
// Coming-soon skills publish only what identifies them (plus fields search and filters use).
const PLANNED_FIELDS = ['id', 'slug', 'name', 'collection_id', 'collection', 'order_in_collection', 'description',
  'roles', 'industries', 'functions', 'keywords', 'priority_score'];

/** Applies the customer wording rules to every string in a catalog value; emptied list items are dropped. */
function publicValue(v) {
  if (typeof v === 'string') return publicText(v, undefined, { extra: TEST_IDS ?? undefined });
  if (Array.isArray(v)) return v.map(publicValue).filter((x) => x !== '' && x != null);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, publicValue(x)]));
  return v;
}

const skills = [];
const seen = { id: new Set(), slug: new Set(), name: new Set() };

for (const raw of skillsDoc.skills) {
  for (const k of ['id', 'slug', 'name']) {
    const v = String(raw[k] ?? '').toLowerCase();
    if (!v) problem(`skill missing ${k}: ${JSON.stringify(raw).slice(0, 80)}`);
    else if (seen[k].has(v)) problem(`duplicate skill ${k}: ${raw[k]}`);
    seen[k].add(v);
  }
  for (const k of ['description', 'business_outcome', 'min_information', 'example_invocations']) {
    if (raw[k] == null || (Array.isArray(raw[k]) && raw[k].length === 0)) problem(`${raw.slug}: missing ${k}`);
  }
  if ((raw.description ?? '').length > 160) problem(`${raw.slug}: description over 160 characters`);

  const slug = raw.slug;
  const zipSrc = contentPath('02-skill-packages', 'dist', `${slug}.zip`);
  const built = exists(zipSrc);
  const s = {};
  for (const k of built ? PUBLIC_FIELDS : PLANNED_FIELDS) if (raw[k] !== undefined) s[k] = publicValue(copilotOnly(raw[k]));
  if (s.schedule) delete s.schedule.status;
  if (built) s.example_invocations = (s.example_invocations ?? []).map(scrubText);
  else Object.assign(s, { business_outcome: s.description, example_invocations: [], expected_outputs: [], min_information: [], optional_enrichment: [], beyond_a_prompt: [], known_limitations: [] });
  s.input_types = built ? inputTypes(raw) : [];

  // Package
  s.availability = availabilityOf(built);
  s.download = null;
  if (built) {
    const dest = path.join(PUBLIC_DIR, 'skills', `${slug}.zip`);
    copyFile(zipSrc, dest);
    const info = fileInfo(dest);
    const m = packageBySlug.get(slug);
    if (!m) problem(`${slug}: ZIP present but not in packages-manifest.json`);
    else {
      if (m.sha256 !== info.sha256) problem(`${slug}: sha256 differs from packages-manifest.json`);
      if (m.bytes !== info.bytes) problem(`${slug}: size differs from packages-manifest.json`);
    }
    if (raw.package?.sha256 && raw.package.sha256 !== info.sha256) problem(`${slug}: sha256 differs from skills.json package`);
    // The version shown is the one inside the ZIP people download.
    const pkgVer = packageVersion(dest);
    const srcVer = sourceVersion(slug);
    if (pkgVer && pkgVer !== raw.version) problem(`${slug}: package version ${pkgVer} ≠ skills.json version ${raw.version} (package version shown)`);
    if (srcVer && pkgVer && srcVer !== pkgVer) problem(`${slug}: source SKILL.md is ${srcVer} but dist ZIP is ${pkgVer} — rebuild dist to ship ${srcVer}`);
    s.version = pkgVer ?? raw.version;
    s.download = { url: `skills/${slug}.zip`, file: `${slug}.zip`, bytes: info.bytes, sha256: info.sha256, files: m?.files ?? [] };
  } else if (raw.package) {
    problem(`${slug}: skills.json lists a package but dist/${slug}.zip does not exist — shown as Planned`);
  }

  // Samples (only meaningful with a package to run them in)
  s.samples = null;
  const assetsDir = contentPath('02-skill-packages', 'src', slug, 'assets');
  const sampleFiles = listFiles(assetsDir).filter((f) => !/answer-key|generator/.test(f));
  if (built && sampleFiles.length) {
    const files = [];
    const zipEntries = {};
    for (const f of sampleFiles) {
      const buf = readBytes(path.join(assetsDir, f));
      writeFile(path.join(PUBLIC_DIR, 'samples', slug, f), buf);
      files.push({ name: f, url: `samples/${slug}/${f}`, bytes: buf.length });
      zipEntries[`${slug}-samples/${f}`] = [new Uint8Array(buf), { mtime: ZIP_MTIME }];
    }
    const zip = zipSync(zipEntries, { level: 9, mtime: ZIP_MTIME });
    const zipDest = path.join(PUBLIC_DIR, 'samples', `${slug}-samples.zip`);
    writeFile(zipDest, zip);
    s.samples = { files, zip: { url: `samples/${slug}-samples.zip`, file: `${slug}-samples.zip`, bytes: zip.length, sha256: sha256(zip) } };
  }

  // Previews
  s.preview = null;
  const pvDir = contentPath('04-output-previews', slug);
  if (built && exists(pvDir)) {
    const out = path.join(PUBLIC_DIR, 'assets', 'previews', slug);
    const pv = { main: null, scheduled: null, images: [], bottom_line: null, next_best_actions: [], sample_invocation: null, scheduled_invocation: null };
    for (const [key, file] of [['main', 'expected-output.md'], ['scheduled', 'expected-output-scheduled.md']]) {
      const p = path.join(pvDir, file);
      if (!exists(p)) continue;
      const { preamble, body } = chatPart(readText(p));
      if (/answer-key|\d\d-[a-z-]+\//.test(body)) problem(`${slug}/${file}: rendered part references internal files`);
      publishDoc(`assets/previews/${slug}/${file}`, body, { story: true });
      pv[key] = `assets/previews/${slug}/${file}`;
      const prompt = promptFrom(preamble);
      if (key === 'main') {
        pv.sample_invocation = prompt;
        pv.bottom_line = publicText((body.match(/\*\*Bottom line:\*\*\s*(.+)/) ?? [])[1]?.trim() ?? '', undefined, { story: true, extra: TEST_IDS ?? undefined }) || null;
        pv.next_best_actions = nextBestActions(publicText(body, undefined, { story: true, extra: TEST_IDS ?? undefined }));
        pv._body = body;
      } else pv.scheduled_invocation = prompt;
    }
    for (const f of listFiles(pvDir).filter((f) => /\.(png|jpe?g|svg|webp)$/i.test(f))) {
      copyFile(path.join(pvDir, f), path.join(out, f));
      pv.images.push(`assets/previews/${slug}/${f}`);
    }
    if (pv.main) s.preview = pv;
  }
  if (built && !s.preview) problem(`${slug}: built but has no expected-output preview`);

  // Interactive preview (app-authored data, verified against the expected output)
  s.interactive = null;
  const ipPath = path.join(CONTENT_DIR, 'previews', `${slug}.json`);
  if (built && exists(ipPath)) {
    const ip = JSON.parse(fs.readFileSync(ipPath, 'utf8'));
    const body = s.preview?._body ?? '';
    const missing = (ip.checks ?? []).filter((c) => !body.includes(c));
    if (missing.length) problem(`${slug}: interactive preview figures not found in expected output: ${missing.join(', ')}`);
    else s.interactive = `content/previews/${slug}.json`;
  }
  if (s.preview) delete s.preview._body;

  // Quick-start
  s.quick_start = null;
  const qsSrc = contentPath('05-guides-and-enablement', slug, 'quick-start.md');
  if (built && exists(qsSrc)) {
    const md = publicText(copilotOnly(readText(qsSrc)), undefined, { extra: TEST_IDS ?? undefined });
    publishDoc(`guides/${slug}/quick-start.md`, md);
    const adv = bullets(section(md, /prompt can.t/i)).map(leadSplit);
    s.quick_start = {
      url: `guides/${slug}/quick-start.md`,
      what_it_does: labelledParagraph(md, 'What it does'),
      when_to_use: labelledParagraph(md, 'When to use it'),
      advantages: adv,
    };
  } else if (built) {
    problem(`${slug}: built but has no quick-start.md`);
  }

  // Sample invocation fallback: the install guide's "First run" table, then a neutral default.
  if (built) {
    const fromGuide = install.first_run[raw.name.toLowerCase()];
    s.sample_invocation = s.preview?.sample_invocation ?? fromGuide ?? `Run ${raw.name} on the sample data.`;
    s.first_run = fromGuide ?? s.sample_invocation;
  }

  skills.push(s);
}

// ---------- collections ----------
const skillById = new Map(skills.map((s) => [s.id, s]));
const collections = [];
const seenCol = new Set();
for (const c of collectionsDoc.collections) {
  if (seenCol.has(c.id)) problem(`duplicate collection id ${c.id}`);
  seenCol.add(c.id);
  const members = c.skill_ids.map((id) => skillById.get(id)).filter(Boolean);
  for (const id of c.skill_ids) if (!skillById.has(id)) problem(`collection ${c.id} references unknown skill ${id}`);
  for (const s of members) if (s.collection_id !== c.id) problem(`${s.slug} is listed in ${c.id} but its collection_id is ${s.collection_id}`);
  if (c.skill_count !== members.length) problem(`collection ${c.id}: skill_count ${c.skill_count} ≠ ${members.length}`);
  const count = (a) => members.filter((s) => s.availability === a).length;
  collections.push({
    id: c.id, slug: c.slug, name: c.name, description: c.description, order: c.order,
    skill_ids: c.skill_ids,
    counts: {
      total: members.length,
      available: members.filter((s) => s.download).length,
      planned: count('planned'),
      schedulable: members.filter((s) => /^yes/i.test(s.schedule?.schedulable ?? '')).length,
    },
  });
}
for (const s of skills) if (!collections.some((c) => c.skill_ids.includes(s.id))) problem(`${s.slug} is not in any collection`);

// Validate authored content references
const slugSet = new Set(skills.map((s) => s.slug));
const colSet = new Set(collections.map((c) => c.id));
for (const r of rolesDoc.roles) {
  if (r.collection_id && !colSet.has(r.collection_id)) problem(`roles.json (${r.slug}): unknown collection ${r.collection_id}`);
  if (!r.collection_id && !r.tags?.length) problem(`roles.json (${r.slug}): needs a collection_id or tags`);
}
if (new Set(rolesDoc.roles.map((r) => r.slug)).size !== rolesDoc.roles.length) problem('roles.json: duplicate role slug');
const roles = buildRoles(rolesDoc.roles, skills);
for (const r of roles) if (!r.counts.total) problem(`roles.json (${r.slug}): no skills match`);
for (const ind of industriesDoc.industries) {
  if (!colSet.has(ind.collection_id)) problem(`industries.json: unknown collection ${ind.collection_id}`);
  for (const sl of [...ind.universal, ...ind.outcomes.flatMap((o) => o.skills)]) {
    if (!slugSet.has(sl)) problem(`industries.json (${ind.slug}): unknown skill ${sl}`);
  }
}
for (const sl of featuredDoc.featured) if (!slugSet.has(sl)) problem(`featured.json: unknown skill ${sl}`);

// ---------- images ----------
const images = {};
const imgSrcDir = path.join(CONTENT_ROOT, 'app-assets', 'images');
const imgOut = path.join(PUBLIC_DIR, 'assets', 'images');
fs.mkdirSync(imgOut, { recursive: true });
// The source PROVENANCE.md holds internal working detail (paths, tools, prompts). Only the alt text is
// read from it; the public site gets a short credits file written below instead.
const provenancePath = path.join(imgSrcDir, 'PROVENANCE.md');
const altFromProvenance = {};
if (exists(provenancePath)) {
  const md = readText(provenancePath);
  for (const m of md.matchAll(/^##\s+(\w+)\.png[\s\S]*?\*\*Alt text:\*\*\s*(.+)$/gm)) altFromProvenance[m[1]] = m[2].trim();
}
if (exists(path.join(imgOut, 'PROVENANCE.md'))) fs.unlinkSync(path.join(imgOut, 'PROVENANCE.md'));
for (const name of ['hero', 'freight', 'manufacturing', 'ocean']) {
  const src = path.join(imgSrcDir, `${name}.png`);
  const cacheFile = path.join(APP_ROOT, '.cache', 'images', `${name}.json`);
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  if (!exists(src)) { warn(`image ${name}.png not found — the app uses a CSS placeholder`); continue; }
  const srcStat = fs.statSync(src);
  let meta = exists(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : null;
  if (!meta || meta.source_mtime !== srcStat.mtimeMs || meta.source_bytes !== srcStat.size) {
    const r = spawnSync('python3', [path.join(APP_ROOT, 'scripts', 'optimize-images.py'), src, imgOut, name], { encoding: 'utf8' });
    if (r.status !== 0) { warn(`could not optimise ${name}.png (${r.stderr?.trim() || r.error}) — placeholder used`); continue; }
    meta = { ...JSON.parse(r.stdout), source_mtime: srcStat.mtimeMs, source_bytes: srcStat.size };
    fs.writeFileSync(cacheFile, JSON.stringify(meta, null, 2));
    log(`optimised ${name}.png → ${meta.variants.length} variants`);
  }
  const ph = path.join(imgOut, meta.placeholder);
  images[name] = {
    alt: altFromProvenance[name] ?? '',
    width: meta.width, height: meta.height,
    webp: meta.variants.filter((v) => v.format === 'webp').map((v) => ({ url: `assets/images/${v.file}`, w: v.width })),
    jpg: meta.variants.filter((v) => v.format === 'jpg').map((v) => ({ url: `assets/images/${v.file}`, w: v.width })),
    placeholder: exists(ph) ? `data:image/jpeg;base64,${fs.readFileSync(ph).toString('base64')}` : null,
  };
}

const IMAGE_CREDITS = 'assets/images/CREDITS.md';
if (Object.keys(images).length) {
  writeFile(path.join(PUBLIC_DIR, IMAGE_CREDITS), [
    '# Image credits — The Skills Exchange',
    '',
    'All editorial images on this site are AI-generated originals made for The Skills Exchange (December 2026).',
    'They contain no third-party photos, logos, brand names or people.',
    '',
    ...Object.entries(images).map(([name, img]) => `- **${name}** — ${img.alt || 'decorative image'}`),
    '',
  ].join('\n'));
}

// ---------- write ----------
const available = skills.filter((s) => s.download);
const versions = [...new Set(available.map((s) => s.version))].sort();
const site = {
  ...Object.fromEntries(Object.entries(siteDoc).filter(([k]) => !k.startsWith('_'))),
  generated: new Date().toISOString().slice(0, 10),
  catalog_generated: skillsDoc.generated,
  schema_version: skillsDoc.schema_version,
  library_versions: versions,
  counts: {
    skills: skills.length,
    available: available.length,
    planned: skills.filter((s) => s.availability === 'planned').length,
    collections: collections.length,
  },
  install,
  guides: guides.sort((a, b) => a.order - b.order),
  images,
  image_credits: Object.keys(images).length ? IMAGE_CREDITS : null,
};

writeJson(path.join(CATALOG_DIR, 'skills.json'), { schema_version: skillsDoc.schema_version, generated: site.generated, count: skills.length, skills });
// The app imports a light index (cards, search, filters) and lazy-loads each skill's full record.
const INDEX_FIELDS = ['id', 'slug', 'name', 'collection_id', 'collection', 'order_in_collection', 'description', 'business_outcome',
  'roles', 'industries', 'functions', 'keywords', 'example_invocations', 'expected_outputs', 'min_information', 'input_types',
  'availability', 'priority_score', 'version', 'first_run', 'sample_invocation'];
const index = skills.map((sk) => ({
  ...Object.fromEntries(INDEX_FIELDS.filter((k) => sk[k] !== undefined).map((k) => [k, sk[k]])),
  download: sk.download ? { url: sk.download.url, file: sk.download.file, bytes: sk.download.bytes, sha256: sk.download.sha256 } : null,
  schedulable: /^yes/i.test(sk.schedule?.schedulable ?? ''),
  connectors: sk.runtime?.connectors_required ?? null,
  bottom_line: sk.preview?.bottom_line ?? null,
  preview_prompt: sk.preview?.sample_invocation ?? null,
}));
writeJson(path.join(CATALOG_DIR, 'skills.index.json'), { generated: site.generated, count: index.length, skills: index });
emptyDir(path.join(CATALOG_DIR, 'skill-details'));
for (const sk of skills) writeJson(path.join(CATALOG_DIR, 'skill-details', `${sk.slug}.json`), sk);
writeJson(path.join(CATALOG_DIR, 'collections.json'), { schema_version: collectionsDoc.schema_version, generated: site.generated, count: collections.length, collections });
writeJson(path.join(CATALOG_DIR, 'roles.json'), { generated: site.generated, count: roles.length, roles });
writeJson(path.join(CATALOG_DIR, 'site.json'), site);
if (!exists(path.join(CATALOG_DIR, 'bundles.json'))) writeJson(path.join(CATALOG_DIR, 'bundles.json'), { bundles: [] });
writeJson(path.join(CATALOG_DIR, 'build-report.json'), { generated: site.generated, problems });

log(`${skills.length} skills · ${available.length} with packages (${available.map((s) => s.slug).join(', ')})`);
log(`${roles.length} roles · ${roles.map((r) => `${r.label} ${r.counts.ready}/${r.counts.planned}`).join(', ')}`);
log(`${collections.length} collections · ${guides.length} guides · ${Object.keys(images).length} images`);
if (problems.length) {
  warn(`${problems.length} catalog problem(s) — see catalog/build-report.json`);
  if (process.argv.includes('--strict')) process.exit(1);
}
