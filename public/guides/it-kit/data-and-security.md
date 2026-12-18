# Data access and governance — The Skills Exchange

For: IT, security, compliance and data-protection reviewers.
Applies to: all 10 skills at version 0.9.1 (3 pilots, 7 release candidates). None is formally verified in Copilot Chat or approved for external release.

## In short

- A skill is a ZIP of instructions, reference notes, fictional sample data and, for some skills, Python scripts.
- It adds no access. It works only with what the user types, pastes or attaches, or what Copilot can already reach for that user.
- No connectors, credentials or URLs are in the packages. No connector is required.
- Scripts run in Copilot's sandbox with no network access.
- The skills draft. They do not send, post, book or update anything.
- Each user uploads each skill themselves, one ZIP per upload. Organisation-wide deployment to Copilot Chat has not been verified.

## What is in a package

| Item | What it is | Can it act on its own? |
|---|---|---|
| `SKILL.md` | The method: steps, rules, output layout, guardrails. Plain text | No — Copilot reads it as instructions |
| `references/` | Methodology, output patterns, example output, next best actions, `about.md` (version and changelog) | No |
| `assets/` | Fictional sample data, labelled synthetic in every file | No |
| `scripts/` (some skills) | Python calculation scripts using the standard library; chart library optional | Runs only in the sandbox, on files in the chat |

Before release, every package is checked for: valid structure and front matter; supported file types only; size, file-count and depth limits; UTF-8 encoding; no hidden files; no credentials, URLs, email addresses or customer names; and scripts that need no network. A security scan covers code and prose.

## What a skill can and cannot access

| Can | Cannot |
|---|---|
| Read what the user types, pastes or attaches in the chat | Read anything the user could not already open |
| Read Microsoft 365 content Copilot can already reach for the user (meetings, mail, files, Teams), when the request calls for it (Level 3) | Grant itself permissions, bypass sensitivity labels or change sharing |
| Use a Copilot connector your admin has already enabled for that user (optional) | Bring its own connector, API key or service account |
| Run its bundled scripts in Copilot's sandbox | Reach the internet or any network from a script |
| Draft emails, Teams posts, invites, decks and trackers | Send, post, book, approve or update records |

### The three data levels

| Level | Data | Governance view |
|---|---|---|
| 1 — Start now | What the user types or pastes, or the bundled sample | Same as any Copilot chat |
| 2 — Bring your work | Files the user uploads to the chat | Same as uploading a file to Copilot |
| 3 — Connect (optional) | Files, meetings, mail or Teams content Copilot can already reach for the user; optional enabled connectors | Uses the user's existing Copilot permissions only. If oversharing is a concern, address it in Microsoft 365 permissions — the skill does not change that exposure |

## Where files are stored

Uploaded skill files are stored in tenant-scoped SharePoint Embedded containers. Sensitivity labels are kept and label policies apply. Files that users attach to a chat, and the chat itself, are handled like any other Copilot chat in your tenant.

## Scripts

- Run in Copilot's sandbox with no network access and only preinstalled packages.
- Read only the files in the chat and print tables (and a chart if the chart library is available).
- Fail safely on bad input with a clear message. If code execution is not available, the skill follows a written manual method instead.

## Drafts only

Each skill is written to stop at a draft. Next best actions turn the answer into a deck, email, Teams post, meeting invite or tracker — as drafts. Anything sent or booked happens only when the user confirms it in Copilot's own flow or their normal tools. Decisions on quality, safety, spend, pricing, contracts, legal and security are routed to the accountable person.

## Requirements and exclusions

- Microsoft Copilot (Premium). Not available in Copilot Chat (Basic).
- Not supported in tenants using Microsoft Purview Information Barriers.
- Users need access to Agents & Skills (or Plugins). Admins can restrict it.
- Scheduled tasks need a Microsoft Copilot licence (10 active, 50 total per user; web and desktop). Whether a scheduled task uses an installed skill is not documented yet.

## Review checklist before distribution

- [ ] Use the ZIPs exactly as published. Do not unzip and re-zip.
- [ ] Compare each ZIP's SHA-256 with the library's `packages-manifest.json`.
- [ ] Open `references/about.md`: confirm the version and read the changelog.
- [ ] Read `SKILL.md` (≈ 15 minutes): confirm it drafts only and routes human decisions.
- [ ] Confirm sample files are labelled synthetic and contain no real names or data.
- [ ] Skim any scripts: standard library only, no network calls, no file writes outside the sandbox.
- [ ] Install on a test account and run the sample prompt from the quick start.
- [ ] Confirm the target users' licences, Agents & Skills access and that Information Barriers are not in use.
- [ ] Decide whether Level 3 connectors are in scope (none are required).
- [ ] Record the approved version and date in your change log.
- [ ] Publish the ZIPs at [link to the library] with the employee quick start.

## Updating a skill

1. Review the new version with the checklist above. Read the changelog in `about.md`.
2. Replace the ZIP at [link to the library]. Keep the previous version for rollback.
3. Tell users: "Upload the new ZIP, remove the old version, start a new chat." Two versions installed side by side will compete.
4. Note the change in your change log.

## Retiring a skill

1. Remove the ZIP from [link to the library].
2. Tell users to remove it: **Agents & Skills** (or **Plugins**) → select the skill → remove. Users manage their own installs; there is no verified way to remove it centrally.
3. Point users to the replacement, if any.
4. Ask at the next pulse survey whether anyone still uses it.

## Not tested — do not plan on it yet

- Organisation-wide deployment of individual skills to Copilot Chat. The "Download all skills" button gives IT every skill ZIP to review; it does not install anything.
- Several skills in one upload. Copilot Chat did not accept this when the library owner tried it.
- Skills in Copilot in Teams, Outlook or on mobile.
- Scheduled tasks invoking an installed skill.
- Level 3 with live Microsoft 365 data at scale.
