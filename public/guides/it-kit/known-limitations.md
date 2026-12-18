# Known limitations — The Skills Exchange

Last updated: [date]. Applies to every skill in the library unless stated.

## Versions and status

| Skill | Collection | Version | Status |
|---|---|---|---|
| Intelligence to Action | Executive & Leadership | 0.9.1 | Pilot — run in Copilot Chat by the library owner (0.9.0); formal verification pending |
| Financial Variance Analyst | Finance | 0.9.1 | Pilot — as above |
| Operational Control Tower | Operations | 0.9.1 | Pilot — as above |
| Daily Chief of Staff | Executive & Leadership | 0.9.1 | Release candidate — Chat verification pending |
| Opportunity Strategist | Sales | 0.9.1 | Release candidate — Chat verification pending |
| Business Case Builder | Finance | 0.9.1 | Release candidate — Chat verification pending |
| Process Improvement Advisor | Operations | 0.9.1 | Release candidate — Chat verification pending |
| Profitable Load Prioritization | Freight Brokerage & 3PL | 0.9.1 | Release candidate — Chat verification pending |
| Value Engineering Advisor | Manufacturing & Engineering | 0.9.1 | Release candidate — Chat verification pending |
| Bill of Lading Review | Ocean Shipping & Maritime | 0.9.1 | Release candidate — Chat verification pending |

**No skill is formally verified in Copilot Chat. No skill is approved for external release.** Each package's version and changelog are in `references/about.md`.

## Licensing and tenant

- Needs Microsoft Copilot (Premium). Not available in Copilot Chat (Basic).
- Not supported in tenants using Microsoft Purview Information Barriers.
- Admins can restrict access to Agents & Skills (or Plugins); users then cannot upload.

## Installing and updating

- One ZIP per skill, uploaded as-is. Unzipping and re-zipping can break it.
- One skill per upload. Copilot Chat did not accept several skills in one upload when the library owner tried it.
- Each user installs each skill. Organisation-wide deployment of individual skills to Copilot Chat has not been verified. The "Download all skills" button on the For IT page is for review; it does not install anything.
- Updates are manual: upload the new ZIP and remove the old one. Two versions installed together will compete.
- Behaviour changes need a new chat.

## Where they run

- Built for Microsoft 365 Copilot Chat on web and desktop only.
- Copilot in Teams, Outlook and on mobile: not documented for these skills, not tested.

## Scheduled tasks

- Need a Microsoft Copilot licence; up to 10 active and 50 total per user; web and desktop only.
- Whether a scheduled task uses an installed skill is not documented by Microsoft and not yet confirmed by our tests. Treat scheduled mode as experimental.
- A scheduled run cannot use uploaded files. It needs a named OneDrive or SharePoint file or folder, or the user's meetings, mail or Teams.

## Results

- Output depends on the information given. Missing items are marked, not guessed.
- Copilot's model can vary between runs; wording and ordering may differ.
- Charts need code execution; without it the skill shows text tables instead.
- Full-year views, value ranges and scores are scenarios, not forecasts or commitments.
- Drafts only. The skills do not send, post, book, approve or update records.
- Decisions on quality, safety, spend, pricing, contracts, legal and security stay with the accountable person.
- Output is for internal review; check it before using in official, board or customer material.

## Data

- No connectors are needed. Level 3 uses only what Copilot can already reach for the user, plus any connector your admin has already enabled.
- Very large files work best as CSV with one header row.
- Sample data is fictional and labelled synthetic.

## Evidence so far

- Pilots: static package checks, security scan, sample-data verification and simulated runs passed; installed and run in Copilot Chat by the library owner. The formal Copilot Chat test log is pending.
- Release candidates: static package checks and sample-data verification passed; tested in simulation outside Copilot Chat. Not yet run in Copilot Chat.
- Level 3 with live Microsoft 365 data has not been tested at scale.
- There is no built-in usage tracking.
