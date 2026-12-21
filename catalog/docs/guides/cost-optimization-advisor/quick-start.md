# Cost Optimization Advisor — quick start

Skill for Microsoft 365 Copilot Chat · Finance collection

## What it does

Finds and sizes savings across an opex cost base (G&A, back office, site overheads). It ties the cost base to the ledger, strips out what can't be saved, checks every line against a fixed lever library and gives each opportunity a low / base / high run-rate, one-time cost and payback — then quick wins vs structural moves, a staged plan around contract notice dates, a target check and KPIs. Not for invoice-level spend or supplier prices, budget variance, product cost or decisions about individual employees.

## Try it — three ways to ask

1. **Try it now:** "Run Cost Optimization Advisor on the sample — find savings in the G&A cost base and show how far we get to the CFO's target."
2. **With your file:** attach your cost-center export (plus a licence or contracts list and your savings tracker if you have them): "Find savings in this cost center report."
3. **Say it out loud:** "We spent a hundred forty K on travel against a hundred K last year and pay for three hundred licences when one eighty are used — where can we cut eight percent of opex without hurting service?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few cost lines typed or pasted (amount, prior year if known), a target — or nothing (use the sample) | Sized opportunities, quick wins vs structural, target check |
| 2 Bring your work | Cost-center export (CSV or Excel, monthly columns best); optional licence or contracts list, savings tracker, owner notes | Full answer with ledger tie, act-by dates, tracking, decisions |
| 3 Optional | A folder in SharePoint or OneDrive, or an enabled finance connector | Same answer from the named source; needed for scheduled runs |

## What you get back

Bottom line, metric strip, baseline and Pareto, opportunities with ranges and payback, a staged plan with act-by dates (chart when Python runs), data checks, decisions by role and tracking KPIs.

## What this does that a prompt can't

- Same lever library, formulas and capture rates every time — no invented benchmarks.
- Ties to the ledger first; never counts one-offs, allocations, depreciation or lines already in your tracker.
- Keeps run-rate, this year's savings and one-time cost apart, with payback.
- Reads notice dates: which notices are due, and whether an exit fee beats waiting a year.
- Tests owner notes against the data; routes people and supplier decisions to HR and Procurement.
- A bundled script with a manual fallback, so totals tie.

## What you can do next

Every answer ends with three **Next best actions** Copilot may show as buttons; they reuse the answer on screen:

- **Build the savings pack: CFO deck + Excel tracker + Teams post**
- **Show the plan if travel and agency reach the high case**

Everything is a draft; Copilot never sends, posts or gives notice.

## Put it on a schedule

Task text for a **monthly savings-tracking refresh on business day 5** (replace the location):

"Run Cost Optimization Advisor in scheduled mode on the newest export in SharePoint > Finance > Cost program. Monthly savings-tracking refresh: what changed since last month, which notice dates are coming up, and what needs a decision."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often (monthly, around business day 5), then **Save**.
4. Results appear in your Chats list, bolded with an icon; manage them from the Task icon → **Scheduled** tab.

You can schedule this in Copilot; check the first scheduled run's output. Keep the export, tracker and contracts list in the folder — scheduled runs can't use uploads. A missing or stale export gives a three-line notice.

## Limits

- Savings are estimates until they show in the ledger; capture rates are defaults you can change.
- Covers what a cost-center export and contracts list show — not invoice prices or process redesign.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence.
