# Employee Onboarding Planner — quick start

Skill for Microsoft 365 Copilot Chat · Human Resources · version 0.9.1 (release candidate)

## What it does

Checks whether upcoming new hires will have what they need on day one. Every task is back-scheduled from the start date (latest start = start date − lead time); anything already too late is Red, and each hire gets a call: Not ready, At risk or On track. You also get this week's actions per team, a first-week schedule, a 30/60/90 goals starter and a welcome draft.

## When to use it

Weekly new-starter checks, the days before a start date, or planning one hire from day −N to day 90. Not for hiring decisions, pay, background-check results or legal advice.

## Try it — three ways to ask

1. **Try it now:** "Run Employee Onboarding Planner on the sample. Which new hires won't be ready on day one, and what has to happen this week?"
2. **With your files:** attach your hire list (and, if you have them, a task template, a tracker export and a licence catalog) — "Who won't be ready on day one?"
3. **Say it:** "What still needs to happen before Maria starts on Monday?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Role, start date and site per hire, typed | Back-schedule from a default template (assumed lead times), first week, 30/60/90, welcome draft |
| 2 Bring your work | Hire list; optional template, tracker and licence catalog (CSV or Excel) | The full readiness check |
| 3 Optional | A tracker in SharePoint or OneDrive, or an HR or IT connector | The same; used by scheduled runs |

## What you get back

A bottom line and counts, a data-checks line, cohort readiness, at-risk items with the date arithmetic, actions by owner (Yours or Needs your OK), the first week, a 30/60/90 starter and a welcome draft.

## What this does that a prompt can't

- The same formula, status rules and day-one gate list every time, with the arithmetic shown.
- It checks your data first: duplicates, missing tracker rows, licences not in your catalog, managers away in week 1.
- Owner actions, with Needs your OK on anything that changes another team's work.
- It reports what changed since last week from your tracker's dates.
- Built-in guardrails: no protected characteristics, no judging background checks, no performance ratings.
- It runs as a Monday morning check.

## What you can do next

Every answer ends with three **Next best actions** to click or paste:

- **Draft the IT and equipment requests as one email**
- **Draft the welcome Teams message to each hire**
- **Build the onboarding pack: tracker workbook + manager checklist doc + week-1 calendar holds** (three drafts in one step)

Everything is a draft. Nothing is sent, ordered or booked.

## Put it on a schedule

Task text (replace the location), Mondays at 08:00:
"Run Employee Onboarding Planner in scheduled mode on SharePoint > HR Onboarding > Onboarding tracker. Monday readiness check: hires starting in the next 14 days, what changed since last week, and what must happen this week."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know:
- Needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web and desktop.
- A scheduled run can't use uploads, so keep the tracker at the named location.
- An unreachable tracker gives a three-line notice; a quiet week, a short all-clear.
- Whether scheduled tasks use installed skills is not yet documented by Microsoft. Test T-S1 checks it.

## Limits

- Default lead times are assumptions; holidays are not removed.
- It drafts; you order, request and book in your own tools.
- Start dates, background-check outcomes, pay and performance stay with HR and managers.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
