# Spend Opportunity Analyzer — quick start

Skill for Microsoft 365 Copilot Chat · Procurement

## What it does

Turns your spend export into a savings pipeline you can defend. It merges duplicate supplier names, shows where the money goes, and finds fragmented categories, tail spend, off-contract and non-PO spend, different prices for the same item, payment-term gaps and possible duplicate invoices. Each opportunity is sized with its formula, counted once, ranked by ease and checked against your target.

## When to use it

Spend reviews, savings-target planning, category strategy kick-offs. Not for comparing quotes or choosing a supplier, one negotiation, cost roadmaps beyond purchased spend, supplier risk or booking savings.

## Try it — three ways to ask

1. **Try it now:** "Run Spend Opportunity Analyzer on the sample. Find our savings opportunities, size them and tell me where to start against the $1.2M target."
2. **With your data:** attach a 12-month AP or PO export (and your contract list if you have one) — "Find savings opportunities in this 12-month spend file."
3. **Say it:** "Where are we paying different prices for the same item?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few typed figures (category spend, contract share, two prices for one item), or nothing (sample) | Provisional sizing of what you gave, and what to add |
| 2 Bring your work | Spend lines with supplier and amount (plus category, date, item, quantity, unit, price, PO, terms, plant when you have them); optional contract register, notes, target, standard terms, cost of capital | The full analysis |
| 3 Optional | A SharePoint or OneDrive folder holding the export, or an enabled spend connector | Same analysis; needed for scheduled runs |

File too big for chat? Send a supplier × category pivot plus an item price list instead.

## What you get back

A two-sentence bottom line, data checks that tie, where the money goes, leakage findings with both values, the ranked pipeline (formula, low–mid–high, ease, in-year value, target coverage), cash items kept apart, and decisions that need an owner.

## What this does that a prompt can't

- Same definitions every time: tail at 80% of spend, a fixed fragmentation rule, a price benchmark that ignores one-off cheap buys.
- Counts each spend line in one lever only, and proves it with a tie line.
- Merges "Inc." and "LLC" duplicates; only flags near-matches for you to confirm.
- Converts pack sizes before comparing prices.
- Tests the claims in your notes against the data.
- Keeps terms cash and duplicate payments out of P&L savings.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the savings pack: pipeline workbook + CPO deck + finance note** — three drafts in one step.
- **What must be true to hit the $1.2M target?**
- **Drill into MRO: suppliers, prices and contract share.**

Everything is a draft; changes to others' work are marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), quarterly on the first business day, 08:00:
"Run Spend Opportunity Analyzer in scheduled mode on SharePoint > Procurement > Spend exports. Quarterly spend refresh: what changed since last quarter, the pipeline against our savings target, and what to do this quarter."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web or desktop. A scheduled run can't use uploaded files, so save each quarter's export in the folder. An unreachable or out-of-date folder gives a three-line notice; a quiet quarter gives a short all-clear.

## Limits

- Savings rates are planning assumptions; give it your own.
- Price comparison needs the same item code; give an item master for other units.
- Agreements missing from your contract list show as "no contract".
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence.
