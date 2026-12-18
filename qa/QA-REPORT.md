# QA report — The Skills Exchange (site 0.5.0)

18 Dec 2026 · Preview release — not yet approved for external distribution.
Everything below was run in this workspace with headless Chromium 1208 against the real builds.

## Summary

| Area | Result |
|---|---|
| Content sync (`npm run sync`) | 27 packages · 0 errors · 0 warnings · 288 linked files verified (size + SHA-256); 12 roles computed into `catalog/roles.json` |
| Skill ZIPs vs `02-skill-packages/dist` | 27/27 identical (SHA-256), in `public/`, `dist/` and `dist-portable/` |
| Download all skills ZIP | 28 entries: README.md (links to https://seanhughley12.github.io/customerskillslibrary/) + the 27 skill ZIPs, each byte-identical to dist (1,347 KB) |
| Unit tests (`npm test`) | 23/23 pass (catalog, downloads, Download-all, search, upload wording, 6 role-membership tests) |
| Browser QA, Pages build under `/customerskillslibrary/` (`tests/e2e.mjs`) | 52/52 pass (134 download links on 27 skill pages) |
| Portable build from file:// (`tests/portable.mjs`) | 8/8 pass, 27 Download buttons, no console errors |
| One-file preview (`dist-single/skills-exchange-preview.html`, 4.92 MB) | Home, skill page, download, Download all (rebuilt in the browser: 28 entries, valid ZIP), deflated sample CSV round-trips exactly, `#/roles`, `#/roles/sales` (8 ready + 3 planned), `#/functions/finance` → `#/roles/finance`; no console errors |
| Typecheck + production builds | Pass (`tsc --noEmit`, `VITE_BASE=/customerskillslibrary/ vite build`, `vite build --mode portable`) |
| Pre-launch switch (default on) | `noindex, nofollow` meta in `index.html` and `404.html`; `robots.txt` = `User-agent: * / Disallow: /` |
| Public-safety scan | `dist/` 0 findings; export and ZIP 3 harmless URLs (see below) |
| Screenshots | home, roles, explore and Quote Comparison re-shot at 1440 and 390 for this release; no horizontal overflow |

## Browser QA detail (Pages build, served like GitHub Pages: no SPA fallback, 404.html redirect)

| Check | Result | Detail |
|---|---|---|
| deep link / | Pass | Less prompting. @ /customerskillslibrary/ |
| deep link /skills | Pass | Explore skills @ /customerskillslibrary/skills |
| deep link /skills/intelligence-to-action | Pass | Intelligence to Action @ /customerskillslibrary/skills/intelligence-to-action |
| deep link /skills/bill-of-lading-review | Pass | Bill of Lading Review @ /customerskillslibrary/skills/bill-of-lading-review |
| deep link /skills/root-cause-investigator | Pass | Root Cause Investigator @ /customerskillslibrary/skills/root-cause-investigator |
| deep link /collections/finance | Pass | Finance @ /customerskillslibrary/collections/finance |
| deep link /functions/hr | Pass | HR @ /customerskillslibrary/roles/hr |
| deep link /functions/supply-chain-logistics | Pass | Supply Chain & Logistics @ /customerskillslibrary/roles/supply-chain-logistics |
| deep link /roles | Pass | Roles @ /customerskillslibrary/roles |
| deep link /roles/sales | Pass | Sales @ /customerskillslibrary/roles/sales |
| deep link /industries | Pass | Industries @ /customerskillslibrary/industries |
| deep link /industries/freight | Pass | Protect margin on every load. @ /customerskillslibrary/industries/freight |
| deep link /industries/manufacturing | Pass | Cut cost. Ship quality. Keep lines moving. @ /customerskillslibrary/industries/manufacturing |
| deep link /industries/ocean | Pass | Cleaner documents. Fewer charges. Calmer disruptions. @ /customerskillslibrary/industries/ocean |
| deep link /for-it | Pass | Equip every team with AI. @ /customerskillslibrary/for-it |
| deep link /how-it-works | Pass | Ask for the outcome. The skill does the work. @ /customerskillslibrary/how-it-works |
| deep link /quick-start | Pass | Your first skill in about two minutes. @ /customerskillslibrary/quick-start |
| unknown route shows the not-found page | Pass |  |
| refresh on a client-side route keeps the page | Pass |  |
| every download link on every available skill page resolves | Pass | 134 links |
| Download all skills resolves to the prebuilt ZIP | Pass | 1378881 bytes |
| Download all appears on For IT only | Pass |  |
| copy share link | Pass | https://seanhughley12.github.io/customerskillslibrary/industries/freight |
| copy one-line message | Pass |  |
| copy industry page link (points at the live site) | Pass | https://seanhughley12.github.io/customerskillslibrary/industries/ocean |
| copy button confirms with "Copied" | Pass |  |
| search ranks Financial Variance Analyst first | Pass |  |
| availability filter shows only downloadable skills | Pass | 27 |
| industry filter (Ocean, ready) | Pass | Operational Control Tower, Shipping Quote Accelerator, Intelligence to Action, Bill of Lading Review, Financia |
| filter "Finance" | Pass | 5 skills |
| filter "Figures or exports" | Pass | 25 skills |
| filter "Runs on a schedule" | Pass | 17 skills |
| empty state with suggestions | Pass |  |
| control tower: cause filter works | Pass | 1 of 10 orders · $16,800 · Clear filters |
| variance: downside scenario = $8.74M (as in the validated output) | Pass | $8.74M |
| tracker: P1 toggle shows 3 items | Pass | 3 items shown · 0 of 8 ticked off |
| full answer tab renders the example output with the illustrative label | Pass |  |
| nav at 1024px: 7 items in order on one line, Home active on / | Pass | {"labels":["Home","Explore Skills","Roles","Industries","For IT","How It Works","Quick Start"],"tops":1,"heigh |
| nav at 1280px: 7 items in order on one line, Home active on / | Pass | {"labels":["Home","Explore Skills","Roles","Industries","For IT","How It Works","Quick Start"],"tops":1,"heigh |
| Roles tab opens /roles with all 12 role cards; only Roles is active | Pass | ["Roles"] |
| role cards show name and "N ready · M planned" from the catalog | Pass | [["Executive","3 ready · 3 planned"],["Sales","8 ready · 3 planned"],["Finance","5 ready · 8 planned"]] |
| role page (Sales): ready skills first with Download buttons, then planned | Pass | {"n":11,"sections":["Ready to download · 8","Planned · 3"],"active":["Roles"]} |
| Home tab returns to / | Pass |  |
| home: "Start from your role" follows the How strip with 12 roles and "See all roles" | Pass | {"next":"functions-title","tiles":12,"seeAll":"/customerskillslibrary/roles"} |
| search "Customer Service" finds every skill in that role | Pass | 31 results |
| pre-launch on: robots meta in index.html and 404.html, robots.txt Disallow: / | Pass | User-agent: * Disallow: / |
| mobile menu lists Home and Roles in order | Pass | Home, Explore Skills, Roles, Industries, For IT, How It Works, Quick Start |
| mobile menu opens, navigates and closes | Pass | {"navOpen":true,"navigated":true,"closed":true} |
| no horizontal scroll at 320px on any route | Pass |  |
| controls are at least 36px (44px for primary) | Pass |  |
| first Tab reaches "Skip to content" with a visible outline | Pass | {"text":"Skip to content","outline":"solid 2px"} |
| no console errors | Pass |  |
Portable (file://, `dist-portable/index.html`): home renders; `#/skills/operational-control-tower` renders;
Download resolves to `dist-portable/skills/operational-control-tower.zip` on disk; line under Download reads
"Then in Copilot: Plugins → Add → Upload, and choose this file."; three next best actions; images load;
Explore shows 27 Download buttons; no console errors. Output: 298 files, 9.6 MB.

## Unit tests (`npm test`)

search (4): spec example searches land on the right skills ("Explain budget variance" → Financial Variance
Analyst; "Review a bill of lading" → Bill of Lading Review; freight margin, executive meeting, supplier
costs, production defects); invocations and keywords are searched; empty and nonsense queries; tokenizer.
catalog (8): no duplicates; collections ↔ skills; only built skills have downloads; every download is a ZIP
with SKILL.md at the root, matching size, checksum and version; app ships exactly the ZIPs in content
`dist/`; every available skill has a quick-start, example output and three next best actions; status
language never says released/approved; no internal material and no non-Copilot runtime in public files.
bundle (3): one prebuilt bundle; Download-all holds every available skill ZIP byte-for-byte plus a README
that lists each skill and says one skill per upload; plan/assemble round-trip.
install (2): upload wording is parsed from the install guide; fallback wording.
roles (6): 12 roles in nav order with collection ids only on the original 8; membership = collection match OR
whole-tag `functions` match, case-insensitive (no substring matches, industry collections never imply a
role); a skill can be in several roles and a new skill lands automatically; ready first and counts add up;
`catalog/roles.json` matches a fresh computation; search "Customer Service" finds every skill in that role.

## Screenshots (`qa/screenshots/`)

`<page>-<width>.png` for widths 1440, 1024, 768, 390, 320 and pages: home, explore, explore-search
("Improve freight margin"), explore-empty, skill-detail (Operational Control Tower), skill-fva,
skill-ita, skill-rc (Bill of Lading Review), skill-planned (Root Cause Investigator), collection (Finance),
roles, role-sales (`/roles/sales`), industries, industry-freight, industry-manufacturing, industry-ocean, for-it, how-it-works, quick-start,
not-found. `index.json` records scroll width and height per shot.
Preview set for Sean: `portable-home-{1440,390}.png`, `portable-skill-card-{1440,390}.png`,
`portable-skill-detail-{1440,390}.png`.

## Found and fixed during QA

| Issue | Fix |
|---|---|
| Duplicate React in the bundle → blank page (local toolchain) | Exact-file aliases in the local-only toolchain path |
| Headless Chromium refuses tall full-page captures | Tiled capture + stitch (Pillow) in `tests/lib/browser.mjs` |
| Long-lived browser stalls mid-run | Fresh browser per QA section |
| Guide sizes recorded before the Copilot-only scrub → checksum mismatch | Size computed after scrubbing |
| Recursive delete fails on the network mount | File-by-file `emptyDir` |
| Tracker/variance toggles lost a click when two fired in one tick | Functional state updates |
| Share-link field collapsed to 15px tall on phones | Full-width field on small screens |
| Industry headings lower-cased "3PL" ("freight & 3pl") | Names used as written |
| Explore mixed 10 ready skills with 45 planned ones | Two groups: "Ready to download · 10" then "Planned · 45" |
| Planned screenshot page pointed at a skill that is now available | Uses Root Cause Investigator; Bill of Lading Review shot as a release candidate |
| Role-page e2e: one CDP eval contained a raw newline; filter toggle clicked before Explore loaded | Escaped; wait for the toggle |
| Stale chunks from earlier builds left in `dist/` and `dist-portable/` (network mount cannot empty folders) — one old chunk still named another runtime | Pruned every file not produced by the current build or present in `public/`; rescan clean. CI builds start empty |
| Public `PROVENANCE.md` exposed internal paths, tool and prompts | Replaced by a short public `assets/images/CREDITS.md` (AI-generated originals + alt text); footer link "Image credits" |
| One-file preview 5.2 MB after more example charts synced | Charts embedded as WebP (q90) in the one-file preview only → 4.52 MB |
| Freight Quote Accelerator's example output showed its appendix instead of the answer (file marks the answer with `<!-- ANSWER START/END -->`) | Sync honours the markers |
| Engineering Change Impact's example output included "what the grader should look for" | Sync drops everything from the first `## Appendix` heading |
| One-file preview 6.1 MB with 27 skills | Download-all and sample ZIPs rebuilt in the browser from files already embedded; larger text files stored deflated (sync inflater in the shim); lighter WebP for photos and charts → 4.92 MB |
| Screenshot tile capture failed now and then at 1440 | Retry each tile up to 5 times |
| Main script 725 KB | Route-level lazy loading, markdown renderer split out, skill details lazy-loaded (see sizes) |

## Bundle sizes (Pages build)

| File | Size | gzip |
|---|---|---|
| Main script (React, router, layout, home, skill index) | 386.6 KB | 117.6 KB |
| Markdown renderer (only on pages with documents) | 165.4 KB | 49.6 KB |
| Skill page | 35.6 KB | 10.7 KB |
| For IT / Explore pages | 11.9 / 9.7 KB | 4.0 / 3.9 KB |
| CSS | 49.7 KB | 10.0 KB |
| Each skill's details, each document | 2–9 KB | 1–4 KB |

Before: one 725 KB script. Portable build (single classic script, everything inlined): 1,081 KB JS
(313 KB gzip) + 127 KB CSS with fonts inlined — loaded from disk, so size matters less.
Images: 640/1280/1920 webp with jpg fallback and blurred inline placeholders.

## Accessibility (automated evidence only — not a compliance claim)

Pass: skip link and visible 2px focus outline; semantic landmarks, headings, labelled search, tabs,
groups and live regions; no horizontal scroll at 320px on any route; interactive controls ≥ 36px (primary
buttons 44–48px; checkboxes use full-row labels); `prefers-reduced-motion` honoured; secondary text
#64748B on #F7F8FA/#FFFFFF meets AA for body sizes. Not done: screen-reader walkthrough, manual
keyboard pass of every control, colour-contrast audit of text over photography (overlays are dark),
formal WCAG 2.2 audit.

## Public-safety scan

The library's public-safety scanner (names, emails, phone numbers, non-allowlisted URLs, internal hosts; it now
also skips `package-lock.json` inside ZIPs):

| Target | Findings |
|---|---|
| `dist/` (Pages build) | 0 |
| Export folder | 3, all harmless: github.com/new, github.com/seanhughley12/customerskillslibrary.git (PUT-IT-ON-GITHUB.md), localhost:5173 dev URL (README) |
| `customerskillslibrary-site.zip` | Same 3 |

An extra pass over JS, CSS and scripts (which the scanner skips) found no names or internal paths in `dist/`; in
the source only the guard patterns in the sync and validation scripts.

## What remains open

- **Footer "Catalog 17 Dec 2026":** `build_catalog.py` writes a fixed `generated` date; the catalog was rebuilt on 18 Dec.

- **`npm ci` in GitHub Actions is untested here.** This workspace has no npm registry access, so
  `package-lock.json` was derived offline from the app-builder template's lockfile (same versions that
  built and tested this app). If `npm ci` complains, run `npm install --package-lock-only` once with
  registry access and commit the result.
- **Repository URL:** pending the library owner (shown as such in the footer). Licence: MIT
  (Copyright (c) 2026 Sean Hughley).
- **Publishing:** nothing was pushed or published. A public repo/site needs Sean's approval.
- **Pre-launch switch is on** (noindex + robots.txt). Turn off at launch: repository variable
  `SX_PRE_LAUNCH=0`, then re-run the workflow (PUT-IT-ON-GITHUB.md §5). A `robots.txt` under
  `/customerskillslibrary/` is not read by crawlers (only the host root counts); the per-page meta tag is what
  keeps the site out of search results.
- **Interactive previews** exist for the 3 pilots; the 7 release candidates show their full example
  answer (rendered, labelled illustrative).
- **Copilot Chat verification:** status labels follow the catalog; nothing claims Chat-verified.
