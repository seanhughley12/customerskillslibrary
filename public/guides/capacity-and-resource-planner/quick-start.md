# Capacity & Resource Planner — quick start

Skill for Microsoft 365 Copilot Chat · Operations

## What it does

Checks whether your lines, work centers, docks, fleet or equipment can carry the demand of the coming weeks: load vs capacity per resource and week, a utilisation heatmap, each week's bottleneck, units at risk, and your own options (overtime, extra shift, pre-build, alternate line, outsourcing) costed into a recommended plan with decide-by dates.

## When to use it

Weekly or monthly capacity checks, a coming peak, a planned outage, or "do we need another shift?". Not for sizing crews, OEE loss analysis, demand forecasting or order sequencing.

## Try it — three ways to ask

1. **Try it now:** "Run Capacity & Resource Planner on the sample. Where will we be overloaded in the next ten weeks, what is the bottleneck, and do we need a second shift?"
2. **With your files:** attach your demand plan, routing (or load hours) and resource list — "Compare next month's demand with line capacity and tell me where we're overloaded."
3. **Say it:** "Do we need a second shift on the packing line in March?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Typed figures: weekly demand (units and hours per unit, or hours) and each resource's shifts, hours, days and efficiency — or nothing (sample) | Load, capacity and status per week with formulas; what to add for options |
| 2 Bring your work | Demand, routing, resources; optional downtime calendar, options with costs and lead times, planning notes, last week's demand | The full plan |
| 3 Optional | A SharePoint or OneDrive folder of planning exports, or an enabled connector | Same plan; needed for scheduled runs |

## What you get back

A two-sentence bottom line, load vs capacity with tie-outs, the heatmap, constraints and units at risk, options compared, Plan A (no shift change) vs Plan B (with your shift or added capacity), and planning-note claims tested against the data.

## What this does that a prompt can't

- Same formulas, thresholds and tie-outs every time.
- Finds the binding constraint and whether the bottleneck shifts week to week.
- Fills overloads with your cheapest option first, within your caps and lead times.
- Compares a no-shift plan with a shift plan and prices each unit protected.
- Tests notes such as "overtime will cover it" against the numbers.
- Never cuts planned maintenance; routes shifts, allocation and supplier commitments to people.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it:

- **Build the capacity pack: workbook + plant manager email + Teams post** — three drafts in one step.
- **Re-run with the Line 1 fixture limit at 30 frames a week** — test a lever.
- **Draft the quote request for the third test rig** — get the missing cost.

Everything is a draft; changes to someone else's work are marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), Fridays 14:00:
"Run Capacity & Resource Planner in scheduled mode on SharePoint > Planning > Weekly exports. Weekly load check for the next 8 weeks: what changed since last week, what is overloaded and what must be decided in the next 14 days."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web or desktop. A scheduled run can't use uploaded files, so keep this week's and last week's exports in the folder. An unreachable folder gives a three-line notice; a quiet week gives a short all-clear.

## Limits

- Weekly rough-cut capacity: no sequencing or changeover modelling.
- Only as good as hours per unit, efficiency and downtime; missing efficiency defaults to 100% and is flagged.
- Option costs, caps and lead times come only from your data.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence.
