# Deal Economics — quick start

Skill for Microsoft 365 Copilot Chat · Sales collection

## What it does

Shows what a deal's price, discount and terms really cost before anyone commits: a list-to-pocket margin waterfall with formulas, the effective discount the whole package gives against your approval thresholds, margin and NPV for each option, a price × volume × term scenario table, the walk-away point, priced give-get trades and an approval request draft.

## When to use it

A customer asks for a discount, a price lock, longer payment terms or free services; you are checking a draft quote or preparing a deal review. Not for a customer's ROI case, comparing supplier quotes as a buyer, diagnosing a stalled deal or setting list prices.

## Try it — three ways to ask

1. **Try it now:** "Run Deal Economics on the sample — what does the Wingtip Toys ask really cost, and what should we counter with?"
2. **With your files:** attach your deal lines or draft quote, your pricing policy and your notes, and say "What does this ask really cost us, and what should I counter with?"
3. **Say it in one sentence:** "What does a 12% discount plus net 60 cost us on a two-year, 400-seat deal at $90 a seat a month?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | What you sell, how many, the list price and the ask, typed | Waterfall to pocket price, effective discount, scenarios, approvals if you state your rule; margin only if you give a cost |
| 2 Bring your work | Price list or draft quote, cost sheet, approval policy, negotiation notes or emails | The full answer: deal checks, claims tested against your data, waterfall, approvals, scenarios, walk-away, give-get, approval draft |
| 3 Optional | Files named in OneDrive or SharePoint, the customer's email thread, an enabled CRM connector (read only) | The same answer from the named sources |

No cost data? Common for sellers. The skill never guesses: margin stays "Not stated", and it shows the most the deal could cost to serve and still meet your margin floor.

## What you get back

A context bar and a two-sentence bottom line with the call (accept, counter or do not accept), an options strip (TCV, pocket margin, effective discount, NPV, approval), then: 1 deal checks and claims tested · 2 list-to-pocket waterfall · 3 approval thresholds · 4 scenarios and walk-away · 5 give-get trades · 6 approval request draft. It ends with a short data-readiness note and three next best actions.

## What this does that a prompt can't

- **A fixed method:** the same waterfall order, one definition of effective discount, written formulas for NPV, payback, walk-away and authority limit, and rules for building the counter.
- **Checks before math:** tiers applied before they are earned, line arithmetic, two volume sources side by side, and a sweep that tests claims such as "net 60 costs nothing" against the numbers.
- **Exact numbers:** a bundled script ties every waterfall back to list price and prices each concession; a written manual method works without Python.
- **Guardrails:** no invented costs or rates; defaults labelled; pricing approval stays with people ("Needs your OK"); customer drafts never reveal cost, margin or limits.

## What you can do next

Each answer ends with three next best actions you can click or paste, for example:
- "Build the counter-offer pack: customer email, deal workbook, Teams post" — three drafts from the same answer.
- "Show the counter at 12% discount with net 30 instead" — re-prices one lever.
- "Turn this into a 4-slide deck for the deal review" — a review deck with the waterfall and the ask.

Drafts only: nothing is sent, posted or updated without your confirmation.

## Schedule

None. Deal economics is event-driven — run it when a structure is being negotiated.

## Limits

- Annual periods, billed in advance by default; one currency per deal.
- Walk-away and authority limits move one lever (the discount) with other terms held; combined changes are named scenarios.
- Tax, revenue recognition, commissions and legal terms are out of scope.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants that use Microsoft Purview Information Barriers.

## Install

Download deal-economics.zip (do not unzip) → Microsoft 365 Copilot → **Plugins** → **Add** → **Upload** → choose the ZIP → save.
