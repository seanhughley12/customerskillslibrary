# Workforce Capacity Planner — quick start

Microsoft 365 Copilot Chat skill · Human Resources

## What it does

Compares the work coming in with the people you have, by role, certification and week. You get a gap and surplus heatmap, certifications that depend on one person, your options (overtime, temps, hiring, cross-training) costed with lead times, a recommended mix and decide-by dates — all marked **Needs your OK**. Team and role level only: no one is named, ranked or judged.

## When to use it

Before a peak, when hiring and overtime need comparing, or as a monthly 12-week outlook. Not for performance reviews, choosing who to hire or move, rostering named people, pay, or working-time legal advice.

## Try it — three ways to ask

1. **Try it now:** "Run Workforce Capacity Planner on the sample. Where are we short over the next 12 weeks, which skills depend on one person, and what should we do?"
2. **With your files:** attach a demand forecast and a team-level headcount file — "Show where we are short of certified technicians over the next 12 weeks."
3. **Say it:** "Do we have enough people for the spring peak?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Typed figures: weekly demand (hours, or volume and hours per job) and headcount per role — or nothing (sample) | Capacity, gaps and status per week with the formulas; what to add next |
| 2 Bring your work | Demand forecast and team-level roster (CSV or XLSX); optional certified counts, leave and training, starters and leavers, options with costs and lead times, planning notes, last month's forecast | The full plan |
| 3 Optional | A SharePoint or OneDrive folder holding those files, or an enabled HR connector | Same plan; needed for scheduled runs |

Tip: keep headcount at team or role level; person-level files are counted, never shown by name.

## What you get back

A two-sentence bottom line, demand vs capacity by role, the weekly heatmap, skills cover, options compared, the plan with decide-by dates, and your planning notes tested against the data.

## What this does that a prompt can't

- Fixed formulas and a bundled engine that ties every total and shows the arithmetic (manual method without Python).
- Certification cover tested week by week, including "what if one more certified person is away".
- Options costed only from your figures; no cost means "Not stated", never a guess.
- Decide-by dates from lead times, with late decisions flagged.
- Claims in your notes tested against the numbers, showing both values.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the staffing pack: workbook + HR partner email + Teams post** — three drafts in one step.
- **Draft the overtime budget note to the finance partner.**
- **Re-run with install technician demand 10% higher.**

Everything is a draft.

## Put it on a schedule

Task text (replace the folder), monthly on the first Monday at 08:00:
"Run Workforce Capacity Planner in scheduled mode on SharePoint > Field Ops > Capacity. Monthly 12-week outlook: what changed since last month, where we are short, and what must be decided this month."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web or desktop. A scheduled run can't use uploaded files, so keep this month's and last month's forecast, the roster and options in the folder. An unreachable folder or a forecast older than 35 days gives a three-line notice; a month with no gaps gives a short all-clear.

## Limits

- Capacity is only as good as hours per job, absence and attrition; missing values are flagged.
- It uses your overtime cap and does not interpret labour law.
- Hiring approvals and decisions about individuals stay with people.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
