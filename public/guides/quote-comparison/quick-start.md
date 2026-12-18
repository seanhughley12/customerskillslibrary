# Quote Comparison — quick start

Skill for Microsoft 365 Copilot Chat · Procurement · version 0.9.1 (release candidate)

## What it does

Levels supplier quotes like-for-like and recommends an award. You get:
- a coverage matrix (what each quote includes, excludes or leaves unclear);
- currency, unit, freight, installation, warranty and payment-term adjustments with the formulas shown;
- total cost of ownership over your horizon;
- risk flags, a weighted scorecard and clarification questions for each supplier;
- a recommendation marked **Needs your OK**.

A missing price is never guessed. It stays an open item, with the range it could take and whether it could change the ranking.

## When to use it

When two or more quotes for the same need have arrived and differ in currency, units, Incoterms, scope, warranty or payment terms — and again when suppliers answer your questions. Not for legal contract review, sanctions or supplier due diligence, or negotiating.

## Try it — three ways to ask

1. **Try it now:** "Run Quote Comparison on the sample. Level the three quotes like-for-like, show the true cost over five years and recommend a supplier."
2. **With your quotes:** attach the quotes and the RFQ — "Compare these quotes against our RFQ and tell me what's missing."
3. **Say it:** "Which of these suppliers is really cheapest once freight and payment terms are in?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Typed or pasted quote figures, or nothing (sample) | Provisional comparison and the list of what would complete it |
| 2 Bring your work | Quotes (PDF, Word, Excel, CSV, email text) and the RFQ or requirement list; your FX rate and date, need date, decision date, horizon and weights if you have them | The full comparison |
| 3 Optional | A SharePoint or OneDrive RFQ folder, a supplier mail thread, or an enabled connector | Same comparison, with the source named |

Missing parameters get labelled defaults (5-year horizon, 8% cost of money, net 60 standard terms, default weights). An exchange rate is never invented.

## What you get back

A bottom line and metric strip, then six parts:
1. Coverage matrix.
2. Normalized TCO table with formulas (and a chart when Python is available).
3. Open items and what could change the ranking.
4. Risk flags.
5. Weighted scorecard with a sensitivity line.
6. Recommendation with clarification questions.

## What this does that a prompt can't

- Applies the same extraction checklist and cue sweep ("excluded", "by others", "EXW", "subject to", "OEM only") to every quote, every time.
- Never shows a silent or partial item as included.
- Converts currencies and units, and prices payment terms as cost of money, with the arithmetic shown. A bundled script does the calculation, and a manual method gives the same results without Python.
- Holds missing prices open with a range and break-even, instead of guessing.
- Sets the recommendation status by fixed rules and tests it against the weights and the exchange rate.
- Keeps each supplier's information out of every other supplier's drafts; never negotiates or sends.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Draft the clarification emails to each supplier** — one draft per supplier, Needs your OK.
- **Turn the comparison into a one-page award memo.**
- **Build the award pack: comparison workbook + approval memo + supplier notification drafts** — three outputs in one step.

Everything is a draft; nothing is sent, posted or ordered.

## Scheduling

Not needed: quote comparison is event-driven. Run it when quotes or supplier answers arrive.

## Limits

- Poorly extracted PDF tables are listed as unread; ask the supplier for a spreadsheet.
- It compares what the quotes state; technical equivalence stays with your engineers.
- Defaults (horizon, cost of money, weights) are labelled; replace them with your own.
- Contract terms, sanctions and supplier due diligence stay with legal and compliance.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
