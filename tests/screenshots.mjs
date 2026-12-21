#!/usr/bin/env node
// Screenshots every major page at 1440/1024/768/390/320 and records horizontal-overflow checks.
// Usage: node tests/screenshots.mjs [--root dist] [--base /customerskillslibrary/] [--only home,skill] [--widths 1440,390]
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { startPagesServer } from './lib/static-server.mjs';
import { launch } from './lib/browser.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const root = path.resolve(APP, arg('--root', 'dist'));
const base = arg('--base', '/customerskillslibrary/');
const only = arg('--only', '')?.split(',').filter(Boolean);
const widths = arg('--widths', '1440,1024,768,390,320').split(',').map(Number);
const outDir = path.join(APP, 'qa', 'screenshots');

export const PAGES = [
  ['home', ''],
  ['explore', 'skills'],
  ['explore-search', 'skills?q=Improve%20freight%20margin'],
  ['explore-empty', 'skills?q=zzqx%20nothing'],
  ['skill-detail', 'skills/operational-control-tower'],
  ['skill-fva', 'skills/financial-variance-analyst'],
  ['skill-ita', 'skills/intelligence-to-action'],
  ['skill-rc', 'skills/bill-of-lading-review'],
  ['skill-planned', 'skills/root-cause-investigator'],
  ['skill-quote-comparison', 'skills/quote-comparison'],
  ['roles', 'roles'],
  ['role-sales', 'roles/sales'],
  ['collection', 'collections/finance'],
  ['industries', 'industries'],
  ['industry-freight', 'industries/freight'],
  ['industry-manufacturing', 'industries/manufacturing'],
  ['industry-ocean', 'industries/ocean'],
  ['for-it', 'for-it'],
  ['how-it-works', 'how-it-works'],
  ['quick-start', 'quick-start'],
  ['not-found', 'no-such-page'],
];

fs.mkdirSync(outDir, { recursive: true });
const srv = await startPagesServer(root, base);
let b;
const results = [];
try {
  for (const [name, route] of PAGES.filter(([n]) => !only?.length || only.includes(n))) {
    if (b) await b.close();
    b = await launch();
    for (const w of widths) {
      await b.viewport(w, w < 768 ? 844 : 900);
      await b.goto(`http://127.0.0.1:${srv.port}${base}${route}`, 900);
      await b.waitFor(`document.querySelector('main') && document.querySelector('main').children.length`);
      const m = await b.eval(`(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, h: document.documentElement.scrollHeight }))()`);
      const file = path.join(outDir, `${name}-${w}.png`);
      await b.screenshot(file);
      results.push({ page: name, width: w, overflow: m.sw > m.iw, scrollWidth: m.sw, height: m.h, file: path.relative(APP, file) });
      console.log(`${m.sw > m.iw ? '✗ overflow' : '✓'} ${name} @${w} (${m.sw}px wide, ${m.h}px tall)`);
    }
  }
} finally {
  if (b) await b.close();
  await srv.close();
}
// A partial run (--only/--widths) updates its own entries and keeps the rest.
const indexFile = path.join(outDir, 'index.json');
const previous = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, 'utf8')) : [];
const key = (r) => `${r.page}@${r.width}`;
const merged = [...previous.filter((r) => !results.some((x) => key(x) === key(r))), ...results];
fs.writeFileSync(indexFile, JSON.stringify(merged, null, 2));
