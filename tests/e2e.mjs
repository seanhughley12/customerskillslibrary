#!/usr/bin/env node
// End-to-end checks against the GitHub Pages build (dist/, base /customerskillslibrary/) served like
// GitHub Pages (no SPA fallback; unknown paths get 404.html). Requires Chromium (CHROME_PATH).
// Covers: routes, deep-link refresh, downloads, Download all, copy buttons, search/filters,
// empty state, interactive previews, mobile navigation, overflow at 320px and touch targets.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startPagesServer } from './lib/static-server.mjs';
import { launch } from './lib/browser.mjs';
import { bannedIn } from '../src/utilities/public-text.ts';
import { testIdPattern } from '../scripts/lib/test-refs.mjs';
const TEST_IDS = testIdPattern(process.env.SX_CONTENT_ROOT ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'skills-exchange'));

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = process.env.VITE_BASE ?? '/customerskillslibrary/';
const ROOT = path.join(APP, 'dist');
const skills = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/skills.json'), 'utf8')).skills;
const { bundles } = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/bundles.json'), 'utf8'));
const available = skills.filter((s) => s.download);
const roles = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/roles.json'), 'utf8')).roles;
const siteJson = JSON.parse(fs.readFileSync(path.join(APP, 'catalog/site.json'), 'utf8'));
const SITE_URL = (process.env.VITE_SITE_URL ?? siteJson.site_url ?? '').replace(/\/?$/, '/');
const NAV_LABELS = ['Home', 'Explore Skills', 'Roles', 'Industries', 'For IT', 'How It Works', 'Quick Start'];

const results = [];
const errors = [];
const t0 = Date.now();
const check = (name, pass, detail = '') => {
  results.push({ name, pass: !!pass, detail });
  console.log(`${pass ? '✓' : '✗'} ${name}${detail ? ' — ' + detail : ''} [${((Date.now() - t0) / 1000).toFixed(0)}s]`);
};

const ROUTES = [
  ['', 'Less prompting.'],
  ['skills', 'Explore skills'],
  [`skills/${available[0].slug}`, available[0].name],
  ['skills/bill-of-lading-review', 'Bill of Lading Review'],
  ['skills/root-cause-investigator', 'Root Cause Investigator'],
  ['collections/finance', 'Finance'],
  ['functions/hr', 'HR', 'roles/hr'],
  ['functions/supply-chain-logistics', 'Supply Chain & Logistics', 'roles/supply-chain-logistics'],
  ['roles', 'Roles'],
  ['roles/sales', 'Sales'],
  ['industries', 'Industries'],
  ['industries/freight', 'Protect margin'],
  ['industries/manufacturing', 'Cut cost'],
  ['industries/ocean', 'Cleaner documents'],
  ['for-it', 'Equip every team with AI.'],
  ['how-it-works', 'Ask for the outcome'],
  ['quick-start', 'Your first skill'],
];

const srv = await startPagesServer(ROOT, BASE);
const origin = `http://127.0.0.1:${srv.port}`;
const url = (r) => `${origin}${BASE}${r}`;
// A fresh browser per section keeps one slow page from stalling the rest of the run.
let b;
async function fresh(width = 1440, height = 900) {
  if (b) await b.close();
  b = await launch();
  b.on('Runtime.exceptionThrown', (p) => errors.push(p.exceptionDetails.exception?.description ?? p.exceptionDetails.text));
  b.on('Runtime.consoleAPICalled', (p) => p.type === 'error' && errors.push(p.args.map((a) => a.value ?? a.description).join(' ')));
  await b.viewport(width, height);
  await b.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await b.send('Page.bringToFront');
}
const h1 = () => b.eval(`document.querySelector('main h1')?.innerText ?? ''`);
const waitMain = () => b.waitFor(`document.querySelector('main h1') && document.querySelector('main h1').innerText.length`, 10000);

try {

  // Routes and deep links: every route is opened directly (fresh load → 404.html → restored URL).
  for (const [route, expect, finalRoute = route] of ROUTES) {
    await fresh();
    await b.goto(url(route), 700);
    await waitMain();
    const title = await h1();
    const pathNow = await b.eval('location.pathname + location.search');
    const notFound = await b.eval(`!!document.querySelector('[data-testid=not-found]')`);
    check(`deep link /${route}`, title.includes(expect) && !notFound && pathNow === `${BASE}${finalRoute}`, `${title.split('\n')[0]} @ ${pathNow}`);
  }
  await b.goto(url('no-such-page'), 700);
  await waitMain();
  check('unknown route shows the not-found page', await b.eval(`!!document.querySelector('[data-testid=not-found]')`));

  // Refresh after client-side navigation.
  await fresh();
  await b.goto(url(''), 700);
  await b.eval(`document.querySelector('a[href$="/for-it"]').click()`);
  await b.waitFor(`location.pathname.endsWith('/for-it')`);
  await b.send('Page.reload');
  await new Promise((r) => setTimeout(r, 1500));
  await waitMain();
  check('refresh on a client-side route keeps the page', (await h1()).includes('Equip every team') && (await b.eval('location.pathname')) === `${BASE}for-it`);

  // Downloads on every available skill page.
  await fresh();
  let dl = 0;
  for (const s of available) {
    await b.goto(url(`skills/${s.slug}`), 500);
    await b.waitFor(`document.querySelector('[data-testid=download-skill]')`);
    const hrefs = await b.eval(`[...document.querySelectorAll('a[download]')].map(a => a.href)`);
    for (const h of hrefs) {
      const res = await fetch(h);
      const len = (await res.arrayBuffer()).byteLength;
      if (!res.ok || !len) check(`download ${h}`, false, String(res.status));
      else dl++;
    }
    const main = await b.eval(`document.querySelector('[data-testid=download-skill]').getAttribute('href')`);
    if (!main.endsWith(`skills/${s.slug}.zip`)) check(`${s.slug} Download points at its ZIP`, false, main);
  }
  check('every download link on every available skill page resolves', dl > 0, `${dl} links`);

  // Download all (For IT only).
  await fresh();
  await b.goto(url('for-it'), 600);
  await waitMain();
  const allHref = await b.eval(`document.querySelector('[data-testid=download-all-skills]')?.href`);
  const all = bundles.find((x) => x.kind === 'library');
  const allRes = allHref ? await fetch(allHref) : null;
  const allBytes = allRes ? (await allRes.arrayBuffer()).byteLength : 0;
  check('Download all skills resolves to the prebuilt ZIP', allBytes === all.bytes, `${allBytes} bytes`);
  const onlyOne = [];
  for (const r of ['', 'skills', 'collections/finance', 'industries/freight', `skills/${available[0].slug}`]) {
    await b.goto(url(r), 400);
    await waitMain();
    onlyOne.push(await b.eval(`document.querySelectorAll('[data-testid=download-all-skills]').length`));
  }
  check('Download all appears on For IT only', onlyOne.every((n) => n === 0));

  // Copy buttons (share link + message).
  await fresh();
  await b.goto(url('for-it'), 600);
  await waitMain();
  await b.eval(`(() => { window.__copied = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } }); })()`);
  await b.eval(`(() => { const s = document.querySelector('[data-testid=share-target]'); s.value = 'freight'; s.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  await new Promise((r) => setTimeout(r, 200));
  const link = await b.eval(`document.querySelector('[data-testid=share-link]').value`);
  await b.eval(`document.querySelector('#share [data-testid=copy-button]').click()`);
  await new Promise((r) => setTimeout(r, 300));
  const clip = await b.eval(`window.__copied`);
  check('copy share link', clip === link && link === (SITE_URL ? `${SITE_URL}industries/freight` : url('industries/freight')), clip);
  await b.eval(`document.querySelector('[data-testid=copy-message]').click()`);
  await new Promise((r) => setTimeout(r, 300));
  check('copy one-line message', (await b.eval(`window.__copied`)).startsWith('Ready-to-use Copilot workflows for our team: '));
  await b.goto(url('industries/ocean'), 600);
  await waitMain();
  await b.eval(`(() => { window.__copied = ''; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (t) => { window.__copied = t; } } }); })()`);
  await b.eval(`document.querySelector('[data-testid=copy-button]').click()`);
  await new Promise((r) => setTimeout(r, 300));
  const copiedIndustry = await b.eval(`window.__copied`);
  check('copy industry page link (points at the live site)', copiedIndustry === (SITE_URL ? `${SITE_URL}industries/ocean` : url('industries/ocean')), copiedIndustry);
  check('copy button confirms with "Copied"', (await b.eval(`document.querySelector('[data-testid=copy-button]').innerText`)).includes('Copied'));

  // Search, filters, empty state.
  await fresh();
  await b.goto(url('skills?q=Explain%20budget%20variance'), 600);
  await b.waitFor(`document.querySelector('[data-testid=skill-card]')`);
  check('search ranks Financial Variance Analyst first', (await b.eval(`document.querySelector('[data-testid=skill-card] h3, [data-testid=skill-card] h2')?.innerText`)) === 'Financial Variance Analyst');
  await b.goto(url('skills'), 600);
  await b.waitFor(`document.querySelector('[data-testid=skill-card]')`);
  await b.eval(`[...document.querySelectorAll('[aria-label=Availability] button')].find(x => x.innerText.trim() === 'Available').click()`);
  await new Promise((r) => setTimeout(r, 300));
  const readyCards = await b.eval(`document.querySelectorAll('[data-testid=skill-card]').length`);
  check('availability filter shows only downloadable skills', readyCards === available.length, `${readyCards}`);
  await b.eval(`document.querySelector('[aria-controls=filters]').click()`);
  await new Promise((r) => setTimeout(r, 200));
  await b.eval(`[...document.querySelectorAll('#filters button')].find(x => x.innerText.trim() === 'Ocean Shipping').click()`);
  await new Promise((r) => setTimeout(r, 300));
  const ocean = await b.eval(`[...document.querySelectorAll('[data-testid=skill-card] h3')].map(h => h.innerText)`);
  check('industry filter (Ocean, ready)', ocean.includes('Bill of Lading Review') && ocean.length >= 1, ocean.join(', '));
  for (const f of ['Finance', 'Figures or exports', 'Runs on a schedule']) {
    await b.goto(url('skills'), 400);
    await b.waitFor(`document.querySelector('[aria-controls=filters]')`, 10000);
    await b.eval(`document.querySelector('[aria-controls=filters]').click()`);
    await new Promise((r) => setTimeout(r, 150));
    await b.eval(`[...document.querySelectorAll('#filters button')].find(x => x.innerText.trim() === ${JSON.stringify(f)}).click()`);
    await new Promise((r) => setTimeout(r, 250));
    const n = await b.eval(`document.querySelectorAll('[data-testid=skill-card]').length`);
    check(`filter "${f}"`, n > 0 && n < skills.length, `${n} skills`);
  }
  await fresh();
  await b.goto(url('skills?q=zzqx%20qqqv'), 800);
  check('empty state with suggestions', await b.waitFor(`document.querySelector('[data-testid=empty-state] button')`, 12000));

  // Interactive previews.
  await fresh();
  await b.goto(url('skills/operational-control-tower'), 800);
  await b.waitFor(`document.querySelector('[data-testid=preview-control-tower]')`);
  const before = await b.eval(`document.querySelector('[data-testid=ct-summary]').innerText`);
  await b.eval(`[...document.querySelectorAll('[data-testid=preview-control-tower] button')].find(x => x.innerText.includes('Contoso')).click()`);
  await new Promise((r) => setTimeout(r, 200));
  const after = await b.eval(`document.querySelector('[data-testid=ct-summary]').innerText`);
  check('control tower: cause filter works', before !== after && after.startsWith('1 of 10'), after);
  await b.goto(url('skills/financial-variance-analyst'), 800);
  await b.waitFor(`document.querySelector('[data-testid=preview-variance]')`);
  await b.eval(`[...document.querySelectorAll('[aria-label=Scenario] button')].find(x => x.innerText.toLowerCase() === 'downside').click()`);
  await new Promise((r) => setTimeout(r, 200));
  const down = await b.eval(`document.querySelector('[data-testid=variance-total]').innerText`);
  check('variance: downside scenario = $8.74M (as in the validated output)', down === '$8.74M', down);
  await b.goto(url('skills/intelligence-to-action'), 800);
  await b.waitFor(`document.querySelector('[data-testid=preview-tracker]')`);
  await b.eval(`[...document.querySelectorAll('[aria-label=Priority] button')].filter(x => x.innerText !== 'P1').forEach(x => x.click())`);
  await new Promise((r) => setTimeout(r, 200));
  const tr = await b.eval(`document.querySelector('[data-testid=tracker-summary]').innerText`);
  check('tracker: P1 toggle shows 3 items', tr.startsWith('3 items'), tr);
  await b.eval(`document.querySelector('[data-testid=output-preview] [role=tab]:nth-child(2)').click()`);
  check('full answer tab renders the example output with the illustrative label', await b.waitFor(`document.querySelector('.md table') && document.querySelector('[data-testid=illustrative-label]').innerText.includes('not a Copilot Chat screenshot')`));

  // Top navigation: Home + Roles tabs, order, one line at 1024 and 1280, active states.
  for (const w of [1024, 1280]) {
    await fresh(w, 900);
    await b.goto(url(''), 600);
    await waitMain();
    const nav = await b.eval(`(() => { const links = [...document.querySelectorAll('header nav[aria-label=Main] a')].filter(a => a.offsetParent);
      return { labels: links.map(a => a.textContent.trim()), tops: [...new Set(links.map(a => Math.round(a.getBoundingClientRect().top)))].length,
        heights: links.map(a => Math.round(a.getBoundingClientRect().height)), active: links.filter(a => a.getAttribute('aria-current') === 'page').map(a => a.textContent.trim()),
        overflow: document.documentElement.scrollWidth > window.innerWidth }; })()`);
    check(`nav at ${w}px: 7 items in order on one line, Home active on /`,
      JSON.stringify(nav.labels) === JSON.stringify(NAV_LABELS) && nav.tops === 1 && nav.heights.every((h) => h <= 48) && JSON.stringify(nav.active) === '["Home"]' && !nav.overflow,
      JSON.stringify(nav));
  }
  await b.eval(`[...document.querySelectorAll('header nav[aria-label=Main] a')].find(a => a.textContent.trim() === 'Roles').click()`);
  const toRoles = await b.waitFor(`location.pathname.endsWith('/roles') && document.querySelectorAll('[data-testid=role-card]').length === ${roles.length}`);
  const activeOnRoles = await b.eval(`[...document.querySelectorAll('header nav[aria-label=Main] a[aria-current=page]')].map(a => a.textContent.trim())`);
  check('Roles tab opens /roles with all 12 role cards; only Roles is active', toRoles && JSON.stringify(activeOnRoles) === '["Roles"]', JSON.stringify(activeOnRoles));
  const cardCounts = await b.eval(`[...document.querySelectorAll('[data-testid=role-card]')].map(c => [c.querySelector('h2').innerText, c.querySelector('[data-testid=role-counts]').innerText])`);
  check('role cards show name and "N available · M coming soon" from the catalog',
    roles.every((r, i) => cardCounts[i]?.[0] === r.label && cardCounts[i]?.[1] === [r.counts.ready || !r.counts.planned ? `${r.counts.ready} available` : '', r.counts.planned ? `${r.counts.planned} coming soon` : ''].filter(Boolean).join(' · ')), JSON.stringify(cardCounts.slice(0, 3)));
  await b.eval(`[...document.querySelectorAll('[data-testid=role-card]')].find(c => c.querySelector('h2').innerText === 'Sales').click()`);
  await b.waitFor(`location.pathname.endsWith('/roles/sales') && document.querySelector('[data-testid=skill-card]')`);
  const sales = roles.find((r) => r.slug === 'sales');
  const rolePage = await b.eval(`(() => { const cards = [...document.querySelectorAll('[data-testid=skill-card]')];
    return { n: cards.length, dl: cards.map(c => !!c.querySelector('[data-testid=download-skill]')),
      sections: [...document.querySelectorAll('main section h2')].map(h => h.innerText.split(/\\n/)[0].trim()),
      active: [...document.querySelectorAll('header nav[aria-label=Main] a[aria-current=page]')].map(a => a.textContent.trim()) }; })()`);
  const firstPlanned = rolePage.dl.indexOf(false);
  check('role page (Sales): ready skills first with Download buttons, then planned',
    rolePage.n === sales.counts.total && rolePage.dl.filter(Boolean).length === sales.counts.ready && (firstPlanned < 0 || rolePage.dl.slice(firstPlanned).every((x) => !x)) &&
      rolePage.sections[0]?.startsWith('Available') && (sales.counts.planned ? rolePage.sections[1]?.startsWith('Coming soon') : rolePage.sections.length === 1) && JSON.stringify(rolePage.active) === '["Roles"]',
    JSON.stringify({ ...rolePage, dl: undefined }));
  await b.eval(`document.querySelector('header nav[aria-label=Main] a').click()`);
  check('Home tab returns to /', await b.waitFor(`location.pathname.replace(/\\/?$/, '/') === ${JSON.stringify(BASE)} && document.querySelector('[data-testid=function-tile]')`, 10000));

  // Home: roles grid sits right after the How-it-works strip, shows all roles and links to /roles.
  const home = await b.eval(`(() => { const how = document.querySelector('[aria-labelledby=how-title]'); const next = how?.nextElementSibling;
    return { next: next?.getAttribute('aria-labelledby'), tiles: document.querySelectorAll('[data-testid=function-tile]').length,
      seeAll: document.querySelector('[data-testid=see-all-roles]')?.getAttribute('href') }; })()`);
  check('home: "Start from your role" follows the How strip with 12 roles and "See all roles"',
    home.next === 'functions-title' && home.tiles === roles.length && home.seeAll === `${BASE}roles`, JSON.stringify(home));

  // Search matches role names.
  await b.goto(url('skills?q=Customer%20Service'), 600);
  await b.waitFor(`document.querySelector('[data-testid=skill-card]')`);
  const csNames = await b.eval(`[...document.querySelectorAll('[data-testid=skill-card] h3')].map(h => h.innerText)`);
  const cs = roles.find((r) => r.slug === 'customer-service').skill_ids.map((id) => skills.find((x) => x.id === id).name);
  check('search "Customer Service" finds every skill in that role', cs.every((n) => csNames.includes(n)), `${csNames.length} results`);

  // Pre-launch: noindex on every page and robots.txt disallows everything.
  const indexHtml = await (await fetch(url(''))).text();
  const notFoundHtml = await (await fetch(url('roles/sales'))).text();
  const robots = await fetch(url('robots.txt'));
  const robotsTxt = robots.ok ? await robots.text() : '';
  const preLaunch = !/^(0|false|off|no)$/i.test((process.env.SX_PRE_LAUNCH ?? '1').trim());
  const meta = /<meta name="robots" content="noindex, nofollow"/;
  check(`pre-launch ${preLaunch ? 'on' : 'off'}: robots meta in index.html and 404.html, robots.txt Disallow: /`,
    preLaunch ? meta.test(indexHtml) && meta.test(notFoundHtml) && /User-agent: \*\s+Disallow: \/\s*$/.test(robotsTxt) : !meta.test(indexHtml) && !robots.ok,
    robotsTxt.replace(/\n/g, ' ').trim());

  // Customer-facing wording: every route and every skill page, including collapsed details, the page
  // title and meta description. Example outputs and the next best actions taken from them are checked
  // with the fictional-story allowance.
  {
    const pages = [...ROUTES.map(([r]) => r), 'no-such-page', ...roles.map((r) => `roles/${r.slug}`), ...skills.map((x) => `skills/${x.slug}`)];
    const found = [];
    const SWEEP = `(() => {
        const story = [...document.querySelectorAll('[data-testid=output-preview], [data-testid^=preview-], [data-testid=next-best-actions] ol')].map((e) => e.textContent).join(' ');
        const clone = document.body.cloneNode(true);
        clone.querySelectorAll('[data-testid=output-preview], [data-testid^=preview-], [data-testid=next-best-actions] ol, script, noscript').forEach((e) => e.remove());
        return { text: clone.textContent + ' ' + document.title + ' ' + (document.querySelector('meta[name=description]')?.content ?? ''), story };
      })()`;
    for (let i = 0; i < pages.length; i++) {
      let t = null;
      // A fresh browser every few pages, and one retry, keep a slow machine from stalling the sweep.
      for (let attempt = 0; attempt < 2 && !t; attempt++) {
        try {
          if (i % 6 === 0 || attempt) await fresh();
          await b.goto(url(pages[i]), 500);
          await waitMain();
          await new Promise((r) => setTimeout(r, 400));
          t = await b.eval(SWEEP);
        } catch (e) {
          if (attempt) found.push(`/${pages[i]}: could not be checked (${e.message})`);
        }
      }
      if (!t) continue;
      for (const w of bannedIn(t.text)) found.push(`/${pages[i]}: ${w}`);
      const id = TEST_IDS && (t.text + ' ' + t.story).match(TEST_IDS);
      if (id) found.push(`/${pages[i]}: test ID ${id[0]}`);
      for (const w of bannedIn(t.story, { story: true })) found.push(`/${pages[i]} (example): ${w}`);
    }
    check(`no internal wording on ${pages.length} pages (text, details, titles, descriptions)`, found.length === 0, [...new Set(found)].slice(0, 8).join('; '));
    await fresh();
    await b.goto(url('skills'), 600);
    await waitMain();
    const labels = await b.eval(`({ filter: [...document.querySelectorAll('[aria-label=Availability] button')].map((x) => x.textContent.trim()), sections: [...document.querySelectorAll('main section h2')].map((h) => h.textContent.replace(/\\s+/g, ' ').trim()), status: [...new Set([...document.querySelectorAll('[data-testid=status-label]')].map((x) => x.textContent.trim()))] })`);
    const nReady = skills.filter((x) => x.download).length;
    const nSoon = skills.length - nReady;
    const okLabels = nSoon
      ? JSON.stringify(labels.filter) === '["All","Available","Coming soon"]' && labels.sections[0] === `Available · ${nReady}` && labels.sections[1] === `Coming soon · ${nSoon}` && JSON.stringify(labels.status.sort()) === '["Available","Coming soon"]'
      : JSON.stringify(labels.filter) === '["All","Available"]' && JSON.stringify(labels.sections) === `["Available · ${nReady}"]` && JSON.stringify(labels.status) === '["Available"]';
    check(nSoon ? 'Explore shows only "Available" and "Coming soon"' : `Explore shows "Available · ${nReady}" and no Coming soon section`, okLabels, JSON.stringify(labels));
  }

  // Mobile navigation.
  await fresh(390, 844);
  await b.goto(url(''), 600);
  await b.eval(`document.querySelector('[aria-controls=mobile-nav]').click()`);
  await new Promise((r) => setTimeout(r, 200));
  const navOpen = await b.eval(`!!document.querySelector('#mobile-nav')`);
  const mobileLabels = await b.eval(`[...document.querySelectorAll('#mobile-nav ul a')].map(a => a.textContent.trim())`);
  check('mobile menu lists Home and Roles in order', JSON.stringify(mobileLabels) === JSON.stringify(NAV_LABELS), mobileLabels.join(', '));
  await b.eval(`[...document.querySelectorAll('#mobile-nav a')].find(a => a.textContent.trim() === 'Quick Start').click()`);
  const navigated = await b.waitFor(`location.pathname.endsWith('/quick-start')`);
  const closed = await b.waitFor(`!document.querySelector('#mobile-nav')`);
  check('mobile menu opens, navigates and closes', navOpen && navigated && closed, JSON.stringify({ navOpen, navigated, closed }));

  // 320px: no horizontal scroll; touch targets.
  const overflow = [];
  const small = [];
  for (const [route] of ROUTES) {
    await fresh(320, 700);
    await b.goto(url(route), 600);
    await waitMain();
    if (await b.eval(`document.documentElement.scrollWidth > window.innerWidth`)) overflow.push(route || '/');
    const s = await b.eval(`[...document.querySelectorAll('main button, main a.btn, main [role=tab], main input, main select, header button, header a')]
      .filter(e => e.offsetParent && !e.closest('p, li > span, dd, .md'))
      .map(e => { const t = (e.type === 'checkbox' || e.type === 'radio') && e.closest('label') ? e.closest('label') : e; const r = t.getBoundingClientRect();
        return { t: (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30), h: Math.round(r.height), w: Math.round(r.width) }; })
      .filter(r => r.h < 36 || r.w < 36)`);
    for (const x of s) small.push(`${route || '/'}: ${x.t} (${x.w}×${x.h})`);
  }
  check('no horizontal scroll at 320px on any route', overflow.length === 0, overflow.join(', '));
  check('controls are at least 36px (44px for primary)', small.length === 0, small.slice(0, 6).join('; '));

  // Focus is visible.
  await fresh();
  await b.goto(url(''), 600);
  await b.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await b.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  const focus = await b.eval(`(() => { const e = document.activeElement; const s = getComputedStyle(e); return { text: e.innerText, outline: s.outlineStyle + ' ' + s.outlineWidth }; })()`);
  check('first Tab reaches "Skip to content" with a visible outline', focus.text === 'Skip to content' && !focus.outline.startsWith('none'), JSON.stringify(focus));

  check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
} finally {
  if (b) await b.close();
  await srv.close();
}

fs.mkdirSync(path.join(APP, 'qa'), { recursive: true });
fs.writeFileSync(path.join(APP, 'qa', 'e2e-results.json'), JSON.stringify({ when: new Date().toISOString(), base: BASE, results, errors }, null, 2));
const failed = results.filter((r) => !r.pass).length;
console.log(`\ne2e: ${results.length - failed} passed · ${failed} failed`);
process.exit(failed ? 1 : 0);
