# Root Cause Investigator — quick start

Skill for Microsoft 365 Copilot Chat · Operations

## What it does

Finds the real cause of a problem that keeps coming back — late orders, service failures, billing errors, repeat complaints, reopened tickets — and shows the evidence: a dated onset, the cell where the problem sits against volume, every change and claim scored as a hypothesis with its confirming test, 5 whys and a fishbone built only from evidence, containment apart from the permanent fix, and the metrics that prove the fix worked.

## When to use it

The same failure keeps happening, someone has a favourite explanation to test, or you want a Monday repeat-issue sweep. Not for live outages, SPC or capability studies, process redesign or disciplinary findings.

## Try it — three ways to ask

1. **Try it now:** "Run Root Cause Investigator on the sample. Find what is really causing the late deliveries and how we fix and verify it."
2. **With your data:** attach your ticket export, weekly volume and change log — "Why do these tickets keep reopening?"
3. **Say it:** "Repeat repair calls went up after we changed the parts route — what's really going on?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Typed weekly counts, a known split, what changed — or nothing (sample) | Provisional status, hypotheses, what to add |
| 2 Bring your work | Incident or ticket log (one row per occurrence, a date, dimensions such as site or queue); weekly volume by the same dimensions; change log — CSV, TSV or XLSX | The full investigation |
| 3 Optional | A SharePoint or OneDrive folder with the export, or an enabled connector | The same; needed for scheduled runs |

Without volume, the skill shows shares but never calls anything "Concentrated".

## What you get back

Status strip; problem statement with claims tested; timeline and stratification (chart with Python); ranked hypotheses; 5 whys and fishbone; root cause, containment and fixes; verification plan.

## What this does that a prompt can't

- A fixed **concentration rule** (≥ 10 incidents and 1.5 × the fair share of volume) pinpoints the cell that carries the increase.
- A factor that changed with the problem (a new supplier or system for everyone) is flagged **time-confounded**: tested, not blamed.
- The **onset is dated** from a weekly control limit; every change and claim is scored on timing, where it is and where it is not.
- Logged cause codes are **checked against the dates**.
- **5 whys and fishbone from evidence only**, saying where the evidence stops.
- **Never blames a person**; claims, penalties, credits and discipline stay with named roles.
- A bundled script makes the numbers exact; a manual method covers chats without Python.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat, for example:

- **Build the RCA pack: report + evidence workbook + review invite**
- **Plan the confirmation test for the Columbus batch 4 hypothesis**
- **Draft the containment request to the Columbus DC manager**

Everything is a draft; anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), Mondays 09:00: "Run Root Cause Investigator in scheduled mode on SharePoint > Operations > Late deliveries. Monday repeat-issue sweep: what changed, concentrations, repeat customers, actions this week."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list; manage them from the Task icon → **Scheduled** tab.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web or desktop. Scheduled runs can't use uploads. An unreachable or stale folder gives a three-line notice.

## Limits

- It reads data; confirming tests are for the people who run the process.
- The onset needs 6 or more full weeks with dates; baseline, thresholds and the 30-day repeat window are defaults you can change.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
