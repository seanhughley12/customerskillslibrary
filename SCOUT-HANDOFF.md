# Scout handoff — The Skills Exchange app

17 Dec 2026 · Built by the Copilot coding agent because Scout was not reachable from the build session.
This file lets Scout take over iterations without re-reading the whole history.

## Where things are

| What | Where |
|---|---|
| App repository (public-release candidate) | `working/skills-exchange-app/` |
| Content workspace (source of truth for skills) | `working/skills-exchange/` (catalog `07-catalog-manifests/`, ZIPs `02-skill-packages/dist/`) |
| Preview Sean opens from OneDrive | `skills-exchange-app/dist-portable/index.html` (double-click; no server) |
| QA report, results, screenshots | `skills-exchange-app/qa/` |
| GitHub repository (not yet created/pushed) | `seanhughley12/customerskillslibrary` |
| Live site (once published) | https://seanhughley12.github.io/customerskillslibrary/ (base path `/customerskillslibrary/`) |

## Decisions already made by Sean (do not reopen without him)

1. **Copilot only.** Microsoft 365 Copilot (Chat). No other runtime is mentioned anywhere; sync strips it and
   `validate-packages` fails if it slips through.
2. **One skill = one ZIP = one upload.** No packs and no collection downloads. Collection and industry pages
   just list skills.
3. **One button per skill: Download.** It only downloads the ZIP. Under it, one plain line taken from the
   install guide: "Then in Copilot: Plugins → Add → Upload, and choose this file." No button may suggest it
   opens or installs anything in Copilot (no "Add to Copilot", no "Use in Copilot", no `?prompt=`, no
   clipboard copy of prompts). The Home-layout variant lives only in collapsed help.
4. **Skill page order:** Download → "Then just ask: …" (plain text) → What you get (example output) →
   What you can do next (three next best actions) → everything else collapsed.
5. **For IT:** two paths — add skills for your organization / share the library. Exactly one "Download all
   skills" button (for admins) on this page only: every skill ZIP + a short README. "Org-wide package: coming
   soon." IT kit documents are optional resources, collapsed at the bottom (data and security first).
6. **Status language** (`src/config/status.ts`): Pilot — "Run in Copilot Chat by the library owner – formal
   verification pending"; Release candidate — "Chat verification pending"; Planned. Never "Released" or
   "Approved". Quiet notice: "Preview release — not yet approved for external distribution." Footer:
   "Independent library of workflows for Microsoft 365 Copilot. Not an official Microsoft product."
7. **Homepage HOW strip:** Find → Download → Upload once in Copilot, then just ask.

## How to work on it

- Content changes never need code: update the content workspace, then `npm run sync` (README → "Adding or
  updating a skill"). Missing quick-start/preview = warning; the page shows what exists.
- Site copy that is not skill content lives in `content/*.json` (industries, roles, featured, previews).
- Interactive previews exist for the 3 pilots (`content/previews/*.json`); figures are verified against the
  validated output at sync time. Good next candidates: Bill of Lading Review (discrepancy matrix) and
  Profitable Load Prioritization (lane ranking).
- In the build workspace use `bash scripts/toolchain/run.sh <vite|tsc|node> …` (no node_modules here; see
  README). Builds take ~4 minutes because the workspace is a network mount.

## Checks to run before handing anything to Sean

`npm run sync` → `npm test` → `npm run build:pages` → `npm run build:portable` → `npm run qa` →
`npm run screenshots`, then look at `qa/screenshots/` at 1440 and 390 yourself.

## Open items (see qa/QA-REPORT.md for detail)

- Repository URL: pending the library owner (footer says so). Licence: MIT (Copyright (c) 2026 Sean Hughley).
- Public GitHub Pages needs Sean's publishing approval; start private (PUT-IT-ON-GITHUB.md).
- Site URL is set in `content/site.json` → `site_url` (https://seanhughley12.github.io/customerskillslibrary/):
  share links and the Download-all README point there. Override with `VITE_SITE_URL` / `SX_SITE_URL`.
- Pre-launch switch is ON: every page has `noindex, nofollow` and the build writes `robots.txt` with
  `Disallow: /`. Turn off at launch with the repository variable `SX_PRE_LAUNCH=0` (PUT-IT-ON-GITHUB.md §5).
- If `npm ci` fails on the first Actions run: run `npm install --package-lock-only` once with registry
  access, commit `package-lock.json`, push. (The lockfile was derived offline.)
- Interactive previews for the 7 release candidates; their pages show the full example answer only.
- Accessibility: automated checks only (focus, overflow, target size, semantics). No screen-reader or
  formal WCAG audit yet — do not claim compliance.
