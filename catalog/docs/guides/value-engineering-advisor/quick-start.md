# Value Engineering Advisor — quick start

Skill for Microsoft 365 Copilot Chat · Manufacturing & Engineering collection · version 0.9.1 (release candidate)

## What it does

Ranks value-engineering (VE) ideas by what they return and what each week of delay costs. It checks every program that uses the changed part, takes off the customer's share, and gives each idea NPV, payback, weekly cost of delay and a Proceed / Review / Stop verdict — then queues validations to fit lab capacity. Use it for VE boards and deciding what engineering starts next. Not for design approval, PPAP or validation sign-off, or customer price negotiations.

## Try it — three ways to ask

1. **Try it now:** "Run Value Engineering Advisor on the sample — rank the VE ideas by NPV and cost of delay, and tell me what engineering should work on first."
2. **With your file:** attach your VE tracker (plus a where-used export and give-back terms if you have them): "Rank these 12 cost-reduction ideas by NPV and payback."
3. **Say it out loud:** "The housing change saves a dollar forty a part on two hundred seventy thousand a year, costs four hundred twenty K and thirty weeks of testing — which VE ideas are we losing the most money by delaying?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Saving per unit, one-time cost and annual volume per idea, typed or pasted — or nothing (use the sample) | Ranking, NPV, payback, cost of delay, verdicts |
| 2 Bring your work | VE tracker (CSV or Excel); optional where-used export, program volumes and end-of-production dates, give-back terms, should-cost, owner notes | Full answer with where-used, give-back, queue and decisions |
| 3 Optional | A tracker in SharePoint or OneDrive, or an enabled PLM, ERP or costing connector | Same answer from the named source; needed for scheduled runs |

## What you get back

Bottom line, metric strip, ranking by cost of delay (chart when Python runs), Review and Stop ideas with what would change each verdict, where-used and give-back findings, the validation queue, decisions by role.

## What this does that a prompt can't

- Same formulas every time: net savings after give-back, NPV to each program's end of production, payback, cost of delay, WSJF queue.
- Finds every program that uses a part — one used twice per vehicle elsewhere can double an idea's value — and adds the validation scope.
- Treats a blank tooling cost as a gap with a break-even, never zero; tests owner notes against the data.
- A bundled script with a manual fallback, so totals tie; decisions routed to roles.

## What you can do next

Every answer ends with three **Next best actions** Copilot may show as buttons; they reuse the answer on screen:

- **Build the steering pack: deck + Excel execution tracker + engineering Teams post**
- **Draft the give-back proposal email to the customer team** — internal, for the key account manager
- **Add a third validation lane — what changes?**

Everything is a draft: Copilot never sends, posts or books anything; you confirm in Copilot's own flow.

## Put it on a schedule

Task text for a **Friday 10:00 VE pipeline review** (replace the location):

"Run Value Engineering Advisor in scheduled mode on the newest VE tracker in SharePoint > Product Cost > VE pipeline. Friday VE pipeline review: what changed since last week, what the VE board must decide, and what starts in the lab next."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often (weekly, Friday 10:00), then **Save**.
4. Results appear in your Chats list, bolded with an icon; manage them from the Task icon → **Scheduled** tab.

Needs a Microsoft Copilot licence; up to 10 active and 50 total schedules; web and desktop. Keep the tracker, where-used and terms files (and last week's tracker) in the folder — scheduled runs can't use uploads. A missing or stale tracker gives a three-line notice; a quiet week, a short all-clear. Whether scheduled tasks invoke installed skills is not yet documented — test T-S1 checks it.

## Limits

- Savings and NPV are modelled, not booked; give-back options are proposals.
- Volumes are flat to end of production; lead time counts validation weeks only.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
