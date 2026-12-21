# Financial Performance Review — quick start

**What it does:** turns period financial statements into a management review pack: a KPI scorecard with formulas and RAG status, which ratios are worsening (by one written rule), one-offs that flatter results, the segment behind each problem, a cash bridge that ties, the top 3 issues with owner roles, and a leadership narrative. Nothing is sent.

**When to use it:** month-end or quarter-end reviews and board health checks. For one month against budget, line by line, use Financial Variance Analyst.

## Try it

1. "Run a financial performance review on the sample." *(a fictional company's December close, no files needed)*
2. "Review our last 12 months of financial performance." *(attach your statements)*
3. Voice-style: "Is our cash conversion getting worse, and why?"

## What to give it

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Typed figures for two or more periods (revenue, costs, receivables…) | The KPIs those figures allow, status and ranked issues; gaps marked "Not stated" |
| 2 Bring your work | Monthly or quarterly statements (CSV or XLSX); optional segments, targets and month-end notes | The full pack, with every note checked against the numbers |
| 3 Connected (optional) | Nothing extra, if Copilot can reach a statements file in OneDrive or SharePoint | The same, from that file |

No targets? It compares with the same period last year and says so.

## What you get back

Bottom line and metric strip, then scorecard · trend · segments · cash bridge · top 3 issues · narrative (draft) · data checks · next best actions.

## What this does that a prompt can't

- **The maths is shown:** nine KPIs with formulas, a stated window, targets and tolerances, one RAG rule.
- **A trend rule:** "deteriorating" means 3 of the last 4 moves went the wrong way and the net move cleared the tolerance, or a sharp break — with the evidence printed.
- **Finds what flatters results:** one-off gains by name or by a spike test; reported and underlying EBITDA side by side.
- **Ties out:** margin tie line by segment; cash bridge to closing cash.
- **Checks what people say:** every note with a number or direction is tested against the data.
- **Ranks by money:** issues by $ at stake with tiers, owner roles and dated asks.

## What you can do next

Every answer ends with three **Next best actions** (buttons or paste them):

- **Turn it into work:** "Turn this into a 5-slide leadership deck", "Draft the board one-pager", "Turn the issues into a tracker".
- **Go deeper:** "What if Services DSO returned to 57.4 days?", "Drill into Instruments gross margin month by month", "Use last year as the reference instead of targets".
- **Several at once:** "Build the month-end pack: 5-slide deck + CFO email + issue tracker".

Everything is a draft.

## Put it on a schedule

Ready-to-paste task texts:

- **Monthly review, business day 5 after close, 09:00:** "Run Financial Performance Review in scheduled mode: monthly review. Use the newest statements file in OneDrive > Finance > Month-end, with the targets file in the same folder. Tell me what changed since last month and what needs a decision."
- **Weekly watch, Mondays 08:00 (optional):** "Run Financial Performance Review in scheduled mode: weekly watch on OneDrive > Finance > Month-end. Only report if a new month has closed or a KPI changed status."

Steps: run the prompt once in Copilot Chat → hover over it and select **Schedule this** → choose when and how often → **Save**. Manage them from the **Task** icon → **Scheduled** tab (Run now, Edit schedule, Pause, Delete).

You can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules per person; web and desktop. If the file is missing, unreadable or does not include the month just closed, you get a three-line notice, never made-up results.

## Limits

- Works only from what you give it or Copilot can already reach; it never posts, restates or sends anything.
- One-off and segment calls are flagged for your controller; the pack is a draft until finance approves it for any board or external use.
- $ at stake ranks issues; it is not a forecast.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants using Information Barriers.
