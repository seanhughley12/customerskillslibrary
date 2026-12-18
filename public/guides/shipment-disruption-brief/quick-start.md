# Shipment Disruption Brief — quick start

Skill for Microsoft 365 Copilot Chat · Ocean Shipping & Maritime · version 0.9.1 (release candidate)

## What it does

Turns a disruption notice (port closure, strike, storm, canal restriction, vessel incident) into a brief you can act on: what is known and not known, which open shipments and customers are exposed under two stated scenarios, options costed from your own quotes, D&D and stock-out flags, customer messages by tier and an internal brief.

## When to use it

A notice arrives or is updated, or you want a twice-daily update during an event. Not for routine booking exceptions, D&D invoice audits or the daily operations view.

## Try it — three ways to ask

1. **Try it now:** "Run Shipment Disruption Brief on the sample. Which open shipments and customers are exposed to the port closure, what are our options, and what do we tell customers?"
2. **With your data:** attach the notice and your export — "Brief me on how this port closure hits our open shipments."
3. **Say it:** "Which of our customers are exposed to the strike, and what do we tell them?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Notice text and a few shipments, or nothing (sample) | A provisional brief and what would complete it |
| 2 Bring your work | Notices plus an open-shipments export (CSV or Excel); optional quotes, free time, days of cover | The full brief |
| 3 Optional | A SharePoint or OneDrive folder, carrier mail or a TMS connector | Same brief; needed for scheduled runs |

## What you get back

A bottom line, a metric strip and six short sections: known and not known · exposure · options and decisions · D&D and inventory flags · customer messages by tier · internal brief.

## What this does that a prompt can't

- Never guesses the duration: Scenario A uses the latest official estimate, B extends it by a stated rule; you can change either.
- Screens every shipment in a fixed order with a tie line, so cargo already gated out is not counted by mistake.
- Computes delay, days late, stock-out gap, D&D days and the reopening date that would make each on-time shipment late.
- Costs options only from your quotes; unoffered options never become the plan.
- Labels rumours as unconfirmed; marks every re-route and spend "Needs your OK"; sends nothing.

## What you can do next

Every answer ends with three **Next best actions** to click or paste, for example:

- **Build the disruption pack: exposure workbook + customer notices + leadership slide**
- **Post the internal brief to the ops Teams channel**
- **Re-run the brief with the port reopening on a later date.**

Everything is a draft.

## Put it on a schedule

Task text (replace the folder), twice daily during an event:
"Run Shipment Disruption Brief in scheduled mode on OneDrive > Ops > Disruption. Port closure update: what changed since the last run, who is newly late, and what needs my OK before the next run."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list. Manage them from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete. Pause it when the event is over.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web or desktop only. Scheduled runs can't use uploads, so keep notices and the latest export in the folder. An unreachable folder gives a three-line notice; a quiet run gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented — test T-S1 checks it.

## Limits

- Scenarios are planning cases, not forecasts.
- Costs need your quotes; D&D money your tariff; stock-out flags days of cover.
- Contract terms and claims stay with their owners.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
