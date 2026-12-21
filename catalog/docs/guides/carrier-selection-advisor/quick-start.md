# Carrier Selection Advisor — Quick start

**What it does:** recommends the carrier for a load or lane. It checks four hard gates first from your own records — insurance, authority or compliance flag, equipment, safety rating — then ranks the remaining carriers on a stated weighted score (on-time, tender acceptance, claims, cost against your lane benchmark, capacity and recency), says how far each score can be trusted from the loads behind it, and gives you a primary carrier, a backup and tender drafts to approve.

**Use it for:** a load that needs a carrier, a lane review (who should be primary and backup), or a second look before you tender — for carrier sales reps, carrier procurement managers and operations managers.
**Not for:** ranking a board of open loads, quoting customers, margin analysis, in-transit exceptions, or vetting carriers with outside sources.

## Try it

1. **Sample:** "Which carrier should take this load? Use the sample."
2. **Voice-style:** "Who should I give the Tuesday reefer to Reno? I've got three carriers: one at 96% on time for eighteen hundred, one cheaper at seventeen fifty but they turn down half our tenders, and a new one with two loads."
3. **Your data:** upload your carrier scorecard export and insurance list and ask "Rank our carriers on the Kansas City to Denver lane and pick a backup."

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 — Start now | The lane or load (origin, destination, equipment, dates) and two or more carriers with a quote or a few figures, typed or pasted | A provisional pick and backup with stated defaults, and what to verify before tendering |
| 2 — Bring your work | A carrier scorecard export (loads on the lane, on-time, tenders offered and accepted, claims, quotes); your insurance, authority and safety records with check dates; the lane benchmark | Full gates, exact scores, confidence, pick, backup and tender drafts |
| 3 — Connect (optional) | A scorecard or compliance file in OneDrive or SharePoint, or an enabled transportation-management connector | The same, without uploading |

Messy column names ("OT PU %", "Accept %", "COI exp", "MC status") are recognised.

## What you get back

A two-sentence bottom line, a five-figure metric strip, the gate check (which carriers are out and why, per your data), the ranking with the weights and the formula, the recommendation and backup, cautions (cheapest quote vs acceptance, small samples, claims, renewals, notes that don't match the data) and two drafts — about one screen.

## What you can do next

Each answer ends with three clickable **next best actions**, for example:

- **Build the lane pack: carrier scorecard workbook + tender emails + quarterly review invite**
- **Post the carrier ranking to the ops Teams channel**
- **Draft the tender to Fabrikam Freight Lines and backup Contoso Cold Chain** (after a quick pick on the sample)

Everything is a draft; nothing is sent, tendered or booked unless you confirm it.

## What this does that a prompt can't

- **Gates before scores:** an expired certificate, an authority flag, the wrong trailer or an Unsatisfactory (by default also Conditional) safety rating excludes a carrier even when it scores highest.
- **Never asserts compliance:** every gate reads "per your data" with the check date; a note saying "they sent the new certificate" doesn't change a gate until your record does.
- **A stated score you can change:** default weights on-time 30, acceptance 25, claims 15, cost 20, capacity/recency 10, or yours.
- **Sample-size honesty:** three perfect loads don't beat a proven carrier; they make a trial candidate.
- **Fixed tie rule and a cheapest-quote check** that weighs the saving against the chance of a rejection.
- **Exact numbers** with a bundled script, or the same result by hand.

## Scheduling

This skill runs per load or lane, so it has no scheduled mode: each tender needs your decision.

## Limits

- Gates use only your records; keep your carrier monitoring and onboarding process.
- Scores reflect the lookback and definitions in your data; few loads mean low confidence.
- Without a lane benchmark, the median quote is used and labelled Assumption.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
