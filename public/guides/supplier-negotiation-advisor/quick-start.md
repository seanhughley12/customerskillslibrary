# Supplier Negotiation Advisor — quick start

Skill for Microsoft 365 Copilot Chat · Procurement

## What it does

Prepares you for one supplier negotiation — a price increase, a renewal or a new price. You get:
- a fact base: spend, volume trend and price history;
- a price test: the supplier's ask against the cost indices and cost breakdown you hold, with each claim checked;
- your bargaining position, your best alternative (BATNA) and its real cost;
- opening, target and walk-away prices, with the arithmetic and who must approve them;
- a priced list of what to ask for and what to offer, and up to three trade packages;
- answers to the supplier's arguments, an agenda and an opening email draft.

You run the conversation. Every commitment is marked **Needs your OK**.

## When to use it

Before a price-increase meeting, a renewal or a supplier call — and again when the supplier counters. Not for levelling quotes, legal review, supplier due diligence, or negotiating on your behalf.

## Try it — three ways to ask

1. **Try it now:** "Run Supplier Negotiation Advisor on the sample. Prepare me to negotiate the resin price increase."
2. **With your data:** attach the supplier's letter, your price history and index file, then ask "Build trade packages for this renewal and tell me my walk-away."
3. **Say it:** "How should I handle tomorrow's call with our packaging supplier? They want six percent."

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Supplier, item, current price and the ask, typed. Add volume or one index figure if you have them | A provisional plan, and a list of what would complete it |
| 2 Bring your work | The supplier's letter, price history, index series, cost breakdown or should-cost, volumes, alternative quotes, your approval limits | The full plan |
| 3 Optional | A SharePoint or OneDrive folder, the supplier mail thread, or an enabled spend or contract connector | The same plan, with the source named |

Missing inputs are never filled in with "typical" market figures; they show as "Not stated" or "Not set".

## What you get back

A bottom line and a metric strip (ask, target, walk-away, amount at stake, position), then six parts:
1. Fact base and price test, with five formula lines.
2. Bargaining position (six factors) and BATNA.
3. Positions and the concession rule.
4. Give-get list and trade packages.
5. Supplier arguments and responses.
6. Agenda and opening email (drafts, not sent).

## What this does that a prompt can't

- Tests the ask with a fixed formula: each cost share × its index change since your last price change. It also checks every claim in the supplier's letter against the matching index, showing both values.
- Finds an earlier increase that went beyond its index, and the volume give-back owed when your volume grows.
- Prices your alternative honestly, including the switching cost and the weeks you would pay the higher price while switching.
- Sets opening, target, step 2 and walk-away with the same formulas every time, and flags what needs your approver.
- Values each trade (consignment stock, payment terms) and ranks the packages by effective price.
- Keeps your positions and BATNA out of every supplier-facing draft. No bluffs.
- A bundled script does the arithmetic; a manual method works without Python.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:
- **Build the negotiation pack: workbook + mandate memo + meeting invite** — three outputs in one step.
- **Turn the supplier arguments into a one-page call sheet.**
- **Re-run the positions for a 12-month term instead of 24** — or another scenario the answer suggests.

Everything is a draft; nothing is sent or booked.

## Scheduling

Not needed: run it when a negotiation is coming, and again after a counter-offer.

## Limits

- The price test is only as good as your cost shares and index data; the skill does not fetch market prices.
- The supplier's real floor is unknown; any estimate is labelled a hypothesis.
- Index clauses, price holds and forecasts are listed but not valued.
- Contract wording stays with legal; supplier risk with your risk process.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
