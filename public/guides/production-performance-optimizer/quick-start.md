# Production Performance Optimizer — quick start

Skill for Microsoft 365 Copilot Chat · Manufacturing & Engineering · version 0.9.1 (release candidate)

## What it does

Turns production counts and downtime events into a line performance review: OEE per line (availability × performance × quality) with the formulas shown, a six-big-losses tree that ties to planned time, a downtime Pareto, changeover and small-stop analysis, a shift comparison that never blames people, and the three actions that recover the most good units per week, with the arithmetic.

## When to use it

OEE reviews, the production meeting, sizing a kaizen or SMED event, a daily line brief. Not for defect root cause (use Production Quality Investigator), maintenance work orders, staffing or capital decisions.

## Try it — three ways to ask

1. **Try it now:** "Run Production Performance Optimizer on the sample. Where are we losing output, and what are the three things that would get us the most bottles back?"
2. **With your data:** attach the production and downtime exports and your rated speeds — "Break down last week's OEE losses for lines 1 to 4."
3. **Say it:** "Where are we losing output on line 3, and what do we fix first?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Typed totals per line: planned minutes, stop minutes, units made, good units, rated speed — or nothing (sample) | OEE, loss split and a provisional ranking |
| 2 Bring your work | Production counts and downtime events (CSV or XLSX), rated speeds, changeover standards, meeting notes | The full review |
| 3 Optional | A OneDrive or SharePoint folder of MES or OEE exports, or an enabled connector | Same review; needed for scheduled runs |

## What you get back

A bottom line and metric strip, six short sections (OEE, losses, Pareto, changeovers and small stops, shifts and trend, top three actions), then claims tested, human-review items and data checks.

## What this does that a prompt can't

- Fixed definitions (planned time, ideal cycle time) and a loss tree that must tie to planned time.
- A bundled script for OEE, Pareto and changeover maths, with a written manual method.
- Counts overlapping stops once; never guesses a missing rated speed.
- Reads the comments behind 'Other' codes to find hidden recurring stops.
- Tests every claim in your notes and shows both values.
- Explains shift gaps by conditions such as changeover mix, never by people.
- Ranks actions by recoverable units per week with the arithmetic shown.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the performance pack: OEE workbook + 3-slide review + kaizen meeting invite** — three drafts in one step.
- **Post yesterday's line summary to the plant Teams channel** — up to 80 words.
- **Draft the changeover improvement proposal for line 3** — a one-page draft.

Everything is a draft, and anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekdays 06:00:
"Run Production Performance Optimizer in scheduled mode on OneDrive > Plant 2 > OEE exports. Weekday 06:00 line brief: yesterday's line performance, and on Mondays the weekly review."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often (weekdays, 06:00), then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot licence; up to 10 active and 50 total schedules; web or desktop only. A scheduled run can't use uploads, so the export must land in the folder before 06:00. A missing folder or day gives a three-line notice (checked, missing, fix); a quiet day gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- Only as good as planned time, rated speeds and reason codes; gaps are flagged, never filled.
- Recoverable units are scenarios (default 50% of a loss), not forecasts.
- Lines are treated as independent; machine-level constraint analysis needs machine data.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
