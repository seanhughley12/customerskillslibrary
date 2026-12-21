# Sourcing Decision Advisor — quick start

Skill for Microsoft 365 Copilot Chat · Procurement

## What it does

Recommends how to source a part, material or service — which supplier, single or dual source and in what split, nearshore or offshore, make or buy, or fewer suppliers — and shows the trade-offs. You get:
- a hard-requirement screen (a failed requirement excludes an option whatever its price);
- unit and loaded cost per option (price, freight, duty, quality, inventory, tooling, fixed cost);
- option scores on weights fixed before any score is seen;
- every sourcing structure with total cost plus the expected cost of a supply disruption;
- the trade-offs against the status quo, a sensitivity check and a recommendation marked **Needs your OK**.

## When to use it

When an award or re-sourcing decision is due and you have two or more options. Not for levelling raw quotes (use Quote Comparison first), negotiation prep, rating supplier risk from outside sources, contracts or placing orders.

## Try it — three ways to ask

1. **Try it now:** "Run Sourcing Decision Advisor on the sample. Should we stay with Fabrikam, move nearshore or dual-source the rotor housing?"
2. **With your files:** attach your options table, history and brief — "Which sourcing structure should we pick for this part?"
3. **Say it:** "We buy two million cups a year offshore; a local supplier can do half. Should we dual-source, and in what split?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Typed options: price, capacity, a few facts; or nothing (sample) | A provisional decision, labelled defaults and what would complete it |
| 2 Bring your work | Options table, delivery and quality history, hard requirements, risk ratings, your brief with volume, horizon, cost rates and agreed weights (CSV, Excel, PDF, Word) | The full decision |
| 3 Optional | A SharePoint or OneDrive sourcing folder, an RFQ mail thread or an enabled connector | The same decision, with the source named |

Missing parameters get labelled defaults (3-year horizon, 20% carrying, an 8-week disruption, default weights). A price, capacity or exchange rate is never invented.

## What you get back

A bottom line and metric strip, then six parts: requirement screen and data checks · option scores · sourcing structures · five trade-off lines (status quo, cheapest risk-adjusted, single vs dual, top-scoring option, make vs buy) · sensitivity and the weights record · the recommendation with conditions and a fallback.

## What this does that a prompt can't

- Locks the weights before scoring; weights proposed after the scores are seen run only as a labelled scenario.
- Screens hard requirements first, with certificate dates checked against the decision date.
- Tests claims in notes against the records: history beats summary figures, written beats verbal.
- Prices the expected cost of a disruption, using spare capacity and surge time, so single vs dual is a number.
- Gives the break-even disruption chance, payback and make-or-buy break-even volume. A bundled script does the arithmetic; a manual method gives the same results without Python.
- Never awards, sends or negotiates, and never shows one supplier's data to another.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:
- **Turn this into a one-page council decision memo.**
- **Re-run with a different disruption chance** at the incumbent, or test a named split.
- **Build the council pack: decision deck + evaluation workbook + verification email** — three outputs in one step.

Everything is a draft; nothing is sent, posted or awarded.

## Scheduling

Not needed: a sourcing decision is made per award or review. Run it again when quotes, history or a supplier answer arrive.

## Limits

- Prices must be per unit in one currency; level raw quotes first.
- The disruption model is a planning scenario; it does not model two suppliers failing together.
- Risk ratings come from your own review or labelled defaults.
- Weights, scales and the minimum score are your call; the sensitivity lines show how much they matter.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence; not available in tenants with Information Barriers.
