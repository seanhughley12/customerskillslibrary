#!/usr/bin/env node
// Portable build check: opens dist-portable/index.html over file:// (no server), like double-clicking it.
// Verifies home, a skill page, a Download link resolving to a real ZIP, and no console errors.
// Also writes preview screenshots to qa/screenshots/portable-*.png.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launch } from './lib/browser.mjs';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.join(APP, 'dist-portable');
const index = pathToFileURL(path.join(ROOT, 'index.html')).href;
const shots = path.join(APP, 'qa', 'screenshots');
const skill = process.argv[2] ?? 'operational-control-tower';
const errors = [];
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? '✓' : '✗'} ${name}${detail ? ' — ' + detail : ''}`); };

const b = await launch();
b.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text));
b.on('Runtime.consoleAPICalled', (p) => { if (p.type === 'error') errors.push(p.args.map((a) => a.value ?? a.description).join(' ')); });
await b.send('Log.enable');
b.on('Log.entryAdded', (p) => { if (p.entry.level === 'error') errors.push(`${p.entry.text} ${p.entry.url ?? ''}`); });

try {
  for (const w of [1440, 390]) {
    await b.viewport(w, w < 768 ? 844 : 900);
    await b.goto(index, 1200);
    const home = await b.waitFor(`document.querySelector('#hero-title')`);
    if (w === 1440) ok('home renders from file://', home, await b.eval(`document.querySelector('h1')?.innerText.replace(/\\n/g, ' ')`));
    await b.screenshot(path.join(shots, `portable-home-${w}.png`));

    await b.goto(`${index}#/skills/${skill}`, 1200);
    const detail = await b.waitFor(`document.querySelector('[data-testid=skill-actions]')`);
    if (w === 1440) {
      ok('skill page renders (hash route)', detail, await b.eval(`document.querySelector('h1')?.innerText`));
      const href = await b.eval(`document.querySelector('[data-testid=download-skill]')?.href`);
      const file = href ? fileURLToPath(href) : '';
      ok('Download link resolves to a ZIP on disk', !!href && fs.existsSync(file) && file.endsWith('.zip'), path.relative(APP, file));
      const line = await b.eval(`document.querySelector('[data-testid=download-skill]')?.parentElement?.innerText`);
      ok('line under Download', /Plugins → Add → Upload/.test(line ?? ''), line?.split('\n').pop());
      const nba = await b.eval(`document.querySelectorAll('[data-testid=next-best-actions] li').length`);
      ok('What you can do next shows 3 actions', nba === 3, String(nba));
      const imgs = await b.eval(`Promise.all([...document.images].map(i => i.decode().then(() => i.naturalWidth > 0, () => false))).then(r => r.every(Boolean))`);
      ok('images load', imgs);
    }
    await b.screenshot(path.join(shots, `portable-skill-detail-${w}.png`));

    await b.goto(`${index}#/skills`, 1200);
    await b.waitFor(`document.querySelector('[data-testid=skill-card][data-available=true]')`);
    if (w === 1440) {
      const n = await b.eval(`document.querySelectorAll('[data-testid=skill-card][data-available=true]').length`);
      ok('Explore shows downloadable skills', n > 0, `${n} with a Download button`);
    }
    const rect = await b.eval(`(() => { const el = document.querySelector('[data-testid=skill-card][data-available=true]'); el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; })()`);
    await new Promise((r) => setTimeout(r, 300));
    const pad = 16;
    const shot = await b.send('Page.captureScreenshot', { format: 'png', clip: { x: Math.max(0, rect.x - pad), y: rect.y - pad, width: rect.width + pad * 2, height: rect.height + pad * 2, scale: 2 } });
    fs.writeFileSync(path.join(shots, `portable-skill-card-${w}.png`), Buffer.from(shot.data, 'base64'));
  }
  ok('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
} finally {
  await b.close();
}
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : files.push(fs.statSync(p).size); } })(ROOT);
console.log(`dist-portable: ${files.length} files, ${(files.reduce((a, b) => a + b, 0) / 1024 / 1024).toFixed(1)} MB`);
fs.mkdirSync(path.join(APP, 'qa'), { recursive: true });
fs.writeFileSync(path.join(APP, 'qa', 'portable-check.json'), JSON.stringify({ when: new Date().toISOString(), results, errors }, null, 2));
process.exit(results.every((r) => r.pass) ? 0 : 1);
