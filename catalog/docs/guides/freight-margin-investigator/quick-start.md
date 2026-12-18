# Freight Margin Investigator — Quick start

**What it does:** shows where gross margin leaked on loads you have already delivered — a margin bridge from expected to actual GP whose drivers add up to the gap, leakage findings (unbilled detention, fuel surcharge billed off the agreed table, spot buys on contract lanes, negative customers and lanes), a recovery estimate split into billable now and policy change, and actions with owner roles.

**Use it for:** the weekly or month-end margin review, a billing clean-up, or a Monday morning leak digest — for brokerage finance, pricing, billing and operations leaders.
**Not for:** ranking open loads, setting rates, sending rebills or P&L variance against budget.

## Try it

1. **Sample:** "Where are we losing margin? Use the sample."
2. **Voice-style:** "We expected about fifteen percent margin on eight hundred thousand of revenue last month and landed near eleven. We paid twelve thousand in detention and billed four. What happened?"
3. **Your data:** upload last month's delivered-loads export with your customer terms and ask "Find unbilled accessorials in last week's loads."

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 — Start now | A few figures typed or pasted: expected vs actual margin, accessorials paid vs billed, spot share | A quick bridge with labelled assumptions, an "Unexplained" line so it still ties, and what to check first |
| 2 — Bring your work | A delivered-loads export (CSV or XLSX); optional customer terms, fuel surcharge table, lane plan, billing notes | The full investigation with exact numbers |
| 3 — Connect (optional) | An export folder in OneDrive or SharePoint, or an enabled transportation-management or billing connector | The same, without uploading |

Messy column names ("Load #", "Carrier Pay", "FSC", "Delivery Date") are recognised.

## What you get back

A two-sentence bottom line, a metric strip, the margin bridge with a tie line, ranked leakage findings, customers and lanes below the floor, the recovery split with rebill deadlines, the weekly trend and an action table with owners — about one screen.

## What you can do next

Each answer ends with three clickable **next best actions**, for example:

- **Draft the accessorial rebill request to the billing team**
- **Build the margin pack: leakage workbook + leadership email + pricing review invite**
- **What if Savannah → Nashville spot share fell to 17%?**

Everything is a draft; nothing is sent, billed or booked unless you confirm it.

## What this does that a prompt can't

- One fixed bridge — six drivers with formulas that always add up to the gap — plus volume and mix against your lane plan.
- Mechanical tests: fuel recomputed from miles and your table for the pickup week (and matched to the table actually used), detention recomputed from hours and terms, spot-heavy lanes by a stated threshold.
- Billable now, past the rebill window and policy change are kept apart, with deadlines first.
- Duplicates removed with disclosure; billing notes tested against the data; a weekly digest of what changed.

## Put it on a schedule

- **Monday 07:00:** "Run Freight Margin Investigator in scheduled mode on the newest delivered-loads export in OneDrive › Finance › Delivered loads, with the customer terms and fuel table in the same folder. Give me last week's margin leak digest and the rebills due this week."

Steps: run the prompt once → hover over it and select **Schedule this** → choose when and how often (weekly, Monday 07:00) → **Save**. Results appear in your Chats list; manage them from the Task icon → **Scheduled** tab (Run now, Edit schedule, Pause, Delete).

Good to know: needs a Microsoft Copilot licence; up to 10 active and 50 total schedules per person; web and desktop. Scheduled runs cannot use uploads — keep the export in the named folder, saved before 07:00. A missing or out-of-date export returns a three-line notice. **Not yet documented: whether a scheduled task uses an installed skill** — test T-S1 checks it; until then treat scheduled mode as a pilot.

## Limits

- Expected GP is only as good as the agreed rates, target buys, terms and fuel tables you supply; missing ones use labelled defaults.
- Proof of detention is not checked — the billing team confirms it before rebilling.
- Policy-change amounts are money at stake, not a forecast.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
