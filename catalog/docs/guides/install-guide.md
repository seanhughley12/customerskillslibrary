# Install a Skills Exchange skill in Microsoft 365 Copilot Chat

Checked against: Microsoft Learn "Build skills for Microsoft 365 Copilot Chat" (updated 15 Dec 2026), Microsoft Support "Create and edit skills with Copilot", Microsoft Support "Schedule your most used Copilot prompts" (Dec 2026).

**One skill = one ZIP = one upload.** Copilot Chat takes one skill per upload. Download the skills you want and add each one separately.

## The skills

No skill is formally verified in Copilot Chat yet. None is approved for release.

| Skill | ZIP | Version | Status |
|---|---|---|---|
| Intelligence to Action | `intelligence-to-action.zip` | 0.9.1 | Pilot — run in Copilot Chat by the library owner; formal verification pending |
| Financial Variance Analyst | `financial-variance-analyst.zip` | 0.9.1 | Pilot — run in Copilot Chat by the library owner; formal verification pending |
| Operational Control Tower | `operational-control-tower.zip` | 0.9.1 | Pilot — run in Copilot Chat by the library owner; formal verification pending |
| Daily Chief of Staff | `daily-chief-of-staff.zip` | 0.9.1 | Release candidate — Chat verification pending |
| Bill of Lading Review | `bill-of-lading-review.zip` | 0.9.1 | Release candidate — Chat verification pending |
| Value Engineering Advisor | `value-engineering-advisor.zip` | 0.9.1 | Release candidate — Chat verification pending |
| Process Improvement Advisor | `process-improvement-advisor.zip` | 0.9.1 | Release candidate — Chat verification pending |
| Business Case Builder | `business-case-builder.zip` | 0.9.1 | Release candidate — Chat verification pending |
| Profitable Load Prioritization | `profitable-load-prioritization.zip` | 0.9.1 | Release candidate — Chat verification pending |
| Opportunity Strategist | `opportunity-strategist.zip` | 0.9.1 | Release candidate — Chat verification pending |

The pilots were run in Copilot Chat on version 0.9.0. Release candidates have only been tested outside Copilot Chat so far.

## Before you start

| You need | Why |
|---|---|
| Microsoft Copilot (Premium) licence | Skills in Copilot Chat are not available to Copilot Chat (Basic) users |
| A tenant without Microsoft Purview Information Barriers | Skills are not supported in Copilot Chat in tenants that use Information Barriers |
| Permission to open Agents & Skills (or Plugins) | Your admin can restrict it |
| The skill ZIP, still zipped | Copilot reads SKILL.md from the root of the ZIP |
| A desktop or web browser | Upload is done in Copilot on web or desktop |

## Install one skill (about 2 minutes)

1. Download the skill ZIP, for example `operational-control-tower.zip`. Do not unzip it.
2. In Microsoft 365 Copilot, select **Plugins** → **Add** → **Upload**.
   If your Copilot shows the newer Home layout instead: open **Home**, right-click **Agents**, choose **More agents**, then **Add** → **Upload skill**.
3. Choose the ZIP.
4. Check the name and description Copilot shows, then **Save**.
5. Open the skill again and confirm the files are listed (SKILL.md, references, assets, and scripts where the skill has them).
6. Start a **new** chat. Either select the skill, or just ask for the outcome — Copilot can pick the skill automatically.

Want more than one skill? Repeat steps 1–6 for each ZIP. Do not combine skills into one ZIP: Copilot Chat does not accept several skills in one upload.

## First run (no data needed)

| Skill | Say this |
|---|---|
| Intelligence to Action | "Run Intelligence to Action on the sample meeting. We meet again Friday." |
| Financial Variance Analyst | "Run Financial Variance Analyst on the sample — explain October vs budget." |
| Operational Control Tower | "Run the control tower on the sample — what needs my attention in the next 72 hours?" |
| Daily Chief of Staff | "Run my daily chief of staff on the sample." |
| Bill of Lading Review | "Run Bill of Lading Review on the sample. Identify discrepancies and give me a prioritized correction plan." |
| Value Engineering Advisor | "Run Value Engineering Advisor on the sample — rank the VE ideas by NPV and cost of delay." |
| Process Improvement Advisor | "Run the process improvement advisor on the sample — where are we losing time in returns?" |
| Business Case Builder | "Run Business Case Builder on the sample — build the case for automating roaster changeovers." |
| Profitable Load Prioritization | "Rank today's open loads by profit and risk — use the sample." |
| Opportunity Strategist | "Is the Proseware deal still real and what should I do this week? Use the sample." |

Every sample is fictional and labelled as synthetic in the answer.

## Choose how Copilot uses the skill

- **Explicit:** select the skill, then type the request. Use this when you want this skill and no other.
- **Automatic:** leave "Let Copilot use this skill automatically" on and describe the outcome in a normal chat.
- To stop automatic use, open Agents & Skills (or Plugins), select the skill and turn automatic use off.

## Put it on a schedule (optional)

Scheduled prompts are now called scheduled tasks. Business Case Builder and Process Improvement Advisor have no scheduled mode.

1. In Copilot Chat, run the scheduled-mode request from the skill's quick-start (for example: "Run Operational Control Tower in scheduled mode on the newest file in OneDrive > Operations > Daily export…").
2. Hover over your prompt and select **Schedule this** (or create the task from Task Hub).
3. Choose when and how often it runs, then **Save**.
4. Results appear in your Chats list, in bold with a task icon. Manage tasks from the **Task** icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Limits and notes: needs a Microsoft Copilot licence; up to 10 active and 50 total scheduled tasks per user; first release covers Copilot Chat and Microsoft Copilot on web and desktop (not Teams, Outlook or mobile yet). A scheduled run can only read data Copilot can reach without you — a named OneDrive or SharePoint file or folder, your meetings, mail or Teams — because nobody is there to upload a file. **Microsoft does not yet document whether a scheduled task uses an installed skill. Our test for this (T-S1) has not run yet.** Treat scheduled mode as experimental until it does.

## Update or remove a skill

- **Update:** upload the new ZIP and review it again. If Copilot keeps both versions, delete the older one so they don't compete. Start a new chat.
- **Remove:** Agents & Skills (or Plugins) → select the skill → remove.
- Version and changes are listed in `references/about.md` inside each ZIP.

## If the skill doesn't appear or doesn't load

| What you see | Likely cause | Fix |
|---|---|---|
| Upload rejected | ZIP has an extra folder above SKILL.md, was unzipped and re-zipped, or holds more than one skill | Upload the original single-skill ZIP from the library |
| Skill saved but never used | Automatic use is off, or the request didn't match the description | Select the skill explicitly, or use the "Say this" examples |
| Old behaviour after an update | An earlier version is still installed, or the chat was already open | Remove the older version and start a new chat |
| "Upload skill" or "Plugins" missing | Licence, policy or Information Barriers | Ask IT to confirm Microsoft Copilot (Premium) and skills policy |
| Charts don't render | Code execution not available in your session | The skill falls back to text tables and text bars |

Microsoft's own troubleshooting list for uploaded skills (invalid front matter, missing name or description, description too long, duplicate names, non-UTF-8 files) should not apply to these packages: each one passed those checks before it was published (see the validation results).

## For IT

IT has two options. Pick one.

1. **Download the skills and add them for your organisation.** Use the library's single "Download all skills" button on the For IT page to get every skill ZIP for review. Today, adding skills still means each person uploads the skills they want (Copilot → Plugins → Add → Upload, choosing the ZIP). Deploying individual skills to Copilot Chat for the whole organisation has **not been verified** for this library. Do not plan a bulk rollout until it is.
2. **Forward the library link.** People pick and download the skills they want and upload each one themselves.

Data and security notes:
- Uploaded Chat skill files are stored in tenant-scoped SharePoint Embedded containers; sensitivity labels are retained and label policies apply.
- The packages contain instructions, reference notes, fictional sample data and, for most skills, optional Python scripts. Scripts run in Copilot's sandbox with no network access and only preinstalled packages; they read the files you give them and print tables.
- No connectors, credentials, URLs or customer data are included. The skills never send, post, book or update records; they draft only.
