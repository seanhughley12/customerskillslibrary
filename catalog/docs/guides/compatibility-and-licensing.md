# Compatibility and licensing — The Skills Exchange

Target runtime: Microsoft 365 Copilot Chat only. 17 Dec 2026.

Status key: ✅ verified by a test we ran · 📄 documented by Microsoft, not yet tested by us · ⏳ test pending in Copilot Chat · ❌ not supported · ❓ unknown

## Where the skills run

| Surface | Status | Basis |
|---|---|---|
| Microsoft 365 Copilot Chat, web and desktop, Microsoft Copilot (Premium) | 📄 ⏳ | The only target runtime. Package format and upload path match Microsoft Learn (Dec 2026). The library owner has installed and run the three pilots (0.9.0) here; the formal install and execution tests are not yet run for any skill. |
| Copilot Chat (Basic) | ❌ | Microsoft: skills aren't available to Copilot Chat (Basic) users. |
| Tenants using Microsoft Purview Information Barriers | ❌ | Microsoft: skills aren't supported in Copilot Chat in these tenants. |
| Copilot in Teams or Outlook | ❓ | Using uploaded skills there is not documented. Not tested. |
| Mobile | ❓ | Not documented for Chat skills. Not tested. |
| Scheduled tasks (Copilot Chat) | 📄 ⏳ | Scheduled tasks are documented; whether they invoke an installed skill is not. Test T-S1 decides. |
| Agents built in Agent Builder or Copilot Studio | ❓ | Not a target for this library. Not tested. |
| Several skills in one upload | ❌ | Tried by the library owner: Copilot Chat did not accept multiple skills in one upload. One skill = one ZIP = one upload. |

## Status of the 10 built skills

No skill is formally Chat-verified. None is approved for release. Schedule: Yes = built for a schedule; Optional = has a scheduled mode; No = on demand only. T-S1 (does a scheduled task use the installed skill?) is pending for every skill with a schedule.

| Skill | Version | Status | Code execution | Schedule |
|---|---|---|---|---|
| Intelligence to Action | 0.9.1 | Pilot — run in Copilot Chat by the library owner; formal verification pending | Not used | Yes ⏳ |
| Financial Variance Analyst | 0.9.1 | Pilot — run in Copilot Chat by the library owner; formal verification pending | Optional engine and bridge chart | Yes ⏳ |
| Operational Control Tower | 0.9.1 | Pilot — run in Copilot Chat by the library owner; formal verification pending | Optional engine and Pareto chart | Yes ⏳ |
| Daily Chief of Staff | 0.9.1 | Release candidate — Chat verification pending | Optional priority scorer | Yes ⏳ |
| Profitable Load Prioritization | 0.9.1 | Release candidate — Chat verification pending | Optional load ranker | Yes ⏳ |
| Bill of Lading Review | 0.9.1 | Release candidate — Chat verification pending | Optional check-digit and tie-out checker | Optional ⏳ |
| Value Engineering Advisor | 0.9.1 | Release candidate — Chat verification pending | Optional NPV and queue engine | Optional ⏳ |
| Opportunity Strategist | 0.9.1 | Release candidate — Chat verification pending | Optional timeline tool | Optional ⏳ |
| Business Case Builder | 0.9.1 | Release candidate — Chat verification pending | Optional NPV, IRR and sensitivity engine | No |
| Process Improvement Advisor | 0.9.1 | Release candidate — Chat verification pending | Optional event-log analyzer | No |

What every skill shares:

| Need | All 10 skills |
|---|---|
| Connectors | None required |
| Scripts | Python standard library only; chart library optional; no network access; a written manual method if code execution is not available |
| Level 1 (no files) | Works from a typed description or the built-in sample (tested in simulation, not yet in Chat for the release candidates) |
| Level 2 (uploads) | Files you attach: transcripts, exports, spreadsheets, documents |
| Level 3 (optional) | Microsoft 365 content Copilot can already reach for you, or a connector your admin has enabled |

## Licences

| To do this | You need |
|---|---|
| Install and use a skill in Copilot Chat | Microsoft Copilot (Premium) licence |
| Run a skill on a schedule | Microsoft Copilot licence; up to 10 active and 50 total scheduled tasks per user |
| Use your own Microsoft 365 content (Level 3) | What your Copilot licence and permissions already allow; the skill adds no access |
| Use CRM, ERP or other system data (Level 3) | A connector your admin has enabled for Copilot; never required |
| Share skills across the organization | Today: forward the library link, or IT downloads all skills to review; each person uploads the skills they want. Deploying individual skills to Copilot Chat for the whole organization has not been verified for this library |

## Data handling

- Skill files you upload are stored in tenant-scoped SharePoint Embedded containers; sensitivity labels are kept.
- The skills read only what you give them or what Copilot can already reach for you. They draft; they never send, post, book or update records.
- Sample data is fictional and labelled synthetic in every file and every sample answer.
- No credentials, URLs, customer data or internal Microsoft material are in the packages (checked by the static validator and security scan).
