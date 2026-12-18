# Changelog

All notable changes to The Skills Exchange site. Skill versions are listed separately on each skill page
(taken from the SKILL.md inside each ZIP).

## 0.5.0 — 18 Dec 2026

Preview release — not yet approved for external distribution.

- 17 more downloadable skills at 0.9.1 (release candidates, Chat verification pending): IT Incident Commander,
  Employee Onboarding Planner, Safety Observation and Escalation, Quote Comparison, Customer Meeting
  Accelerator, Production Quality Investigator, Shipment Exception Control Tower, Demurrage and Detention
  Analysis, Freight Quote Accelerator, Carrier Selection Advisor, Freight Margin Investigator, Shipping Quote
  Accelerator, Booking Exception Management, Shipment Disruption Brief, Production Performance Optimizer,
  Engineering Design Review, Engineering Change Impact. 27 skills can now be downloaded; 28 are planned.
- Download all skills now holds all 27 skill ZIPs.
- Example outputs: sync honours `<!-- ANSWER START/END -->` markers and leaves out appendices (grader notes
  and follow-up examples).
- One-file preview stays under 5 MB: ZIPs that only repackage embedded files are rebuilt in the browser,
  larger text files are stored compressed, and photos and charts are lighter.

## 0.4.0 — 18 Dec 2026

Preview release — not yet approved for external distribution.

- **Home** tab added as the first top-navigation item (desktop and mobile); active only on the home page.
  The logo still links home.
- **Roles** tab, `/roles` page (12 role cards: name, who it's for, "N ready · M planned") and `/roles/:slug`
  pages (ready skills with Download buttons first, then planned). Nav order: Home · Explore Skills · Roles ·
  Industries · For IT · How It Works · Quick Start — one line at 1024 px and wider (tighter spacing).
- 12 roles defined in `content/roles.json` (replaces `content/functions.json`): the original 8 plus
  Engineering, Quality, Supply Chain & Logistics and Customer Service. A skill joins a role when its
  collection matches (original 8 only) or any of its catalog `functions` tags matches (case-insensitive); a
  skill can be in several roles. `npm run sync` computes membership into `catalog/roles.json`, so new skills
  land automatically.
- Old `/functions/:role` links redirect to `/roles/:role`.
- Home: "Start from your role" moved up to directly after the How-it-works strip, shows all 12 roles and
  links to "See all roles".
- Search also matches role names (for example "Customer Service").
- Live address set: https://seanhughley12.github.io/customerskillslibrary/ (`content/site.json` →
  `site_url`). Share links and the Download-all README point there; Pages builds default to the base path
  `/customerskillslibrary/` (the workflow still takes it from the repository name).
- Pre-launch switch (`SX_PRE_LAUNCH`, on by default): `noindex, nofollow` on every page and a `robots.txt`
  with `Disallow: /`. Turn off at launch with the repository variable `SX_PRE_LAUNCH=0`.
- Licence: MIT, Copyright (c) 2026 Sean Hughley.
- Privacy: the public image file is now a short `assets/images/CREDITS.md` (AI-generated originals + alt text);
  internal image working notes are no longer copied. Footer link renamed "Image credits".
- One-file preview embeds example charts as WebP to stay under 5 MB.

## 0.3.0 — 17 Dec 2026

Preview release — not yet approved for external distribution.

- 10 downloadable skills at 0.9.1: 3 pilots (Intelligence to Action, Financial Variance Analyst,
  Operational Control Tower) and 7 release candidates (Daily Chief of Staff, Opportunity Strategist,
  Business Case Builder, Process Improvement Advisor, Profitable Load Prioritization, Value Engineering
  Advisor, Bill of Lading Review). 45 more are listed as Planned, with no download.
- One **Download** button per skill, everywhere, with one line under it: "Then in Copilot: Plugins → Add →
  Upload, and choose this file." No button opens or installs anything in Copilot.
- Copilot only: content mentioning other runtimes is removed at sync time.
- No collection packs and no collection-level downloads (Copilot takes one skill per upload). One
  "Download all skills" ZIP for admins on the For IT page (every skill ZIP + a short README).
- For IT page: two paths — add skills for your organization, or share the library (copy link + one-line
  message). IT kit documents are optional resources, collapsed at the bottom.
- Skill pages: Download → "Then just ask" → What you get (example output, three interactive previews
  for the pilots) → What you can do next (three next best actions) → collapsed details.
- Portable build (`npm run build:pages` for GitHub Pages; `npm run build:portable` for a folder you can
  open from OneDrive by double-clicking index.html).
- Route-level lazy loading; markdown renderer loads only on pages that need it.
- Automated tests (catalog, downloads, Download all ZIP, search, upload wording) and browser QA
  (routes, deep-link refresh, copy, filters, previews, mobile menu, 320px overflow, focus).

## 0.2.0 — 17 Dec 2026

- First full build: home, explore/search, skill detail, collection, industry and For IT pages; catalog
  sync scripts; GitHub Pages SPA fallback.
