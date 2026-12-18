# Financial Variance Analyst — quick start

Skill for Microsoft 365 Copilot Chat · Finance collection · version 0.9.1 (pilot)

## What it does

Explains why results differ from budget, forecast or prior period and gives you a decision-ready brief: an operating-income bridge that ties, the drivers ranked and classified (timing, run-rate, one-time, accounting, data issue), what it means for the full year, actions and questions for budget owners, and commentary you can paste into the monthly pack.

## When to use it

Month-end and quarter-end reviews, forecast updates, opex questions, and any time someone asks "why are we off plan, and will it last?". Not for building a budget, booking journal entries, reconciliations or audit testing.

## Try it — three ways to ask

1. **Try it now:** "Run Financial Variance Analyst on the sample data — explain October vs budget and what it means for the full year."
2. **With your file:** attach your P&L export and say "Run variance analysis on this file — last month vs budget, plus YTD."
3. **Say it in one sentence:** "Revenue came in at 11.6 million against 12 million budget and freight was 610K against 500K — what's going on?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Numbers typed or pasted, or nothing (use the sample) | Variances, F/U, ranked likely drivers and the question that would confirm each |
| 2 Bring your work | A CSV or Excel export by period and account (and cost center) with actual and budget, forecast or prior year. Optional: units and prices, shipments and rates, headcount, budget-owner notes | The full brief with a bridge that ties, price/volume/mix, cost splits, scenarios and commentary |
| 3 Optional | Name a finance workbook in OneDrive or SharePoint, or use an enabled finance connector | Same brief from the named source; needed for scheduled runs |

## What you get back

A context bar and two-sentence bottom line, a metric strip (revenue, gross margin %, opex, operating income), then: 1 bridge (chart or text) · 2 drivers with type, trend since last month and evidence · 3 full-year scenarios with levers you can change · 4 data checks and controller items · 5 actions and questions for budget owners · 6 ready-to-paste commentary. It ends with a short data-readiness note and three next best actions.

## What you can do next

Every answer ends with three **Next best actions** — one-line requests Copilot may show as buttons. Click one, or paste it into the same chat; it works from the answer already on screen, so you don't re-upload anything. Typical ones:

- **Build the CFO pack: bridge deck + commentary email + driver tracker** — three outputs in one step: a 5-slide deck, a ≤ 150-word email draft to the CFO, and an Excel tracker of drivers, owners and checks for next month.
- **Draft the budget-owner questions as one email** — one block per owner, quoting note vs data where they differ.
- **Assume West recovers half in December** — reruns only the full-year view with that lever changed.

Others on the menu: a one-page memo, a Teams post (≤ 80 words), a review-meeting invite, a drill-down or a forecast comparison. Everything is a draft: Copilot never sends, posts or books anything; you confirm in Copilot's own flow.

## What this does that a prompt can't

- Applies the same formulas and thresholds every time: price/volume/mix that ties to the dollar, rate and volume splits, 5% and 0.5%-of-revenue materiality.
- Checks the data first: duplicate rows, spend with no budget, postings that offset across cost centers, owner notes that contradict the numbers.
- Runs a bundled calculation script and draws the bridge chart when Python is available; follows a written manual method when it isn't.
- Compares this month's drivers with earlier months in your data: confirmed run-rate, new, worse, reversed as expected.
- Ends in decisions — forecast update, actions by role, questions for owners — and routes reclasses to the controller instead of booking them.
- Runs on a schedule and leads with what changed since last month.
- Ends with next best actions that turn the answer into a deck, email and tracker in one step.

## Put it on a schedule

Ready-to-paste task text (replace the location with yours):

- **Monthly variance pack** — schedule for business day 4 at 08:00, or the 5th of each month:
  "Run Financial Variance Analyst in scheduled mode on the newest file in OneDrive > Finance > Monthly close. Monthly variance pack: last month vs budget and YTD — tell me what changed since last month, what needs a decision today, and what to watch next month."
- **Weekly flash** (optional) — Mondays 08:00:
  "Run Financial Variance Analyst in scheduled mode on OneDrive > Finance > Weekly flash > flash.xlsx. Weekly flash: month-to-date vs budget, the three biggest moves since last week, and anything on the watchlist."

Steps:
1. In Copilot Chat, run the task text once.
2. Hover over the prompt and select **Schedule this** (or create it from Task Hub).
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage it from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: scheduled tasks need a Microsoft Copilot license; you can have up to 10 active and 50 total schedules. The first release covers Copilot Chat and Microsoft Copilot on web or desktop (not Teams, Outlook or mobile yet). A scheduled run can't use uploaded files, so name a OneDrive or SharePoint file or folder. If the file is missing or out of date, you get a three-line notice with the fix; if nothing crosses a threshold, a short all-clear. Whether a scheduled task uses an installed skill is not yet documented by Microsoft; test T-S1 checks it.

## Tips

- Say the basis and month if they matter ("September vs forecast"); otherwise it uses the latest closed month vs budget, plus YTD.
- Include budget-owner notes — the skill tests each one against the data.
- Change the full-year view in one sentence: "Assume freight drops to plus 10% from December."
- Ask for "just the commentary" or "quick view" for shorter answers.

## Limits

- Output is a draft for finance review, not for official or board reporting until approved.
- It never books or posts entries; reclasses go to the controller as proposals.
- Full-year numbers are scenarios, not a forecast.
- Very large files work best as CSV with one header row; long-format files (one amount column plus a scenario column) need pivoting first.
- Needs Microsoft Copilot (Premium); not available in Copilot Chat (Basic) or tenants with Information Barriers.
