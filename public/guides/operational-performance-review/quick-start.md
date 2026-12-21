# Operational Performance Review — quick start

Skill for Microsoft 365 Copilot Chat · Operations

## What it does

Runs your weekly or monthly operations KPI review the same way every time: a scorecard with fixed status and trend rules, what changed, a volume check (real miss or just volume?), action follow-through, the top 3 issues with owner roles and the decisions for the meeting.

## When to use it

Weekly or monthly site, plant, warehouse or service reviews. Not for today's exceptions or at-risk orders, OEE loss analysis, the daily huddle brief, financial statement reviews or judging individual people.

## Try it — three ways to ask

1. **Try it now:** "Run Operational Performance Review on the sample. Which KPIs are off target and why, what changed since last week, and what do we need to decide?"
2. **With your files:** attach your KPI file and action tracker — "Run our weekly operations review from this KPI file."
3. **Say it:** "Give me the three things to fix in operations this week."

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few typed KPIs: actual and target for this period and last | Status, change, a volume check if you give volume and hours or cost, and the issues |
| 2 Bring your work | KPI file (CSV or XLSX, weeks or months as rows or columns); optional definitions, action tracker, review notes | The full review pack |
| 3 Optional | A KPI workbook and tracker in OneDrive or SharePoint | The same pack; needed for scheduled runs |

Tip: a definitions table (direction, tolerance, owner role, numerator, denominator) gives exact results; otherwise labelled defaults are used.

## What you get back

A two-sentence bottom line, a metric strip, then scorecard, what changed, drivers and volume check, action follow-through, top 3 issues and decisions, data checks and three next best actions.

## What this does that a prompt can't

- One status rule, one trend rule and one issue ranking every time, with evidence.
- Splits cost per unit or units per hour into a volume effect and a spend or hours effect that add up exactly.
- Tests every claim in your notes against the data and the tracker.
- Computes overdue days and checks whether done actions moved the KPI.
- Shows a lowered target on both targets, so it never looks like a fix.
- Never judges individuals; changes to others' work are marked "Needs your OK".

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the review pack: 5-slide deck + action tracker + Teams post** — three drafts in one step.
- **Draft the follow-up to the owner of** an overdue action — a short email asking for a new date.
- **Show the volume-adjusted scorecard** — cost and productivity without the volume effect.

Everything is a draft; nothing is sent, posted or updated.

## Put it on a schedule

Task text (replace the folder), Mondays 07:00 (or business day 3 for monthly):
"Run Operational Performance Review in scheduled mode on OneDrive > Operations > Weekly KPI review. Weekly review: what changed since last week, the top 3 issues, overdue actions and what needs a decision before the review."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web or desktop. A scheduled run can't use uploaded files, so keep the files in the named folder. An unreachable or stale folder gives a three-line notice; a quiet week gives a short all-clear.

## Limits

- KPI definitions differ by company; give yours for exact results.
- The volume split needs each ratio's numerator and denominator; otherwise a volume link is a Hypothesis.
- Trends need five periods.
- It does not set targets, change shifts or staffing, update trackers or judge people.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
