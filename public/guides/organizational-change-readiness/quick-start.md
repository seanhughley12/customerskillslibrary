# Organizational Change Readiness — quick start

Skill for Microsoft 365 Copilot Chat · Human Resources

## What it does

Shows whether the people affected by a change are ready before go-live. You get impact by group, a readiness heatmap (awareness, commitment, capability, capacity, sponsorship), the trend since your last pulse, resistance themes counted by group, ranked gaps with actions and owner roles, sponsor and manager actions, a training and comms plan, and a Proposed go, go-with-conditions or hold call. Group level only — it never identifies anyone.

## When to use it

Reorganizations, new team structures, shift patterns, role changes, site moves and team mergers. Not for system cutover checks, comparing policy wording or judging individuals.

## Try it — three ways to ask

1. **Try it now:** "Run Organizational Change Readiness on the sample. Which groups are not ready for go-live, why, and what should we do before then?"
2. **With your files:** attach your pulse export and training completion — "Assess readiness for the warehouse reorganisation from these files. Go-live is 1 April."
3. **Say it:** "Are we ready to launch the new shift pattern next month?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | The change, the groups and the go-live date, typed | Impact by group, likely risks, a ready-to-run six-question pulse and a dated plan |
| 2 Bring your work | Pulse results (one row per response, or % favourable by group), training completion, group impact table, steering notes | The full review |
| 3 Optional | A SharePoint or OneDrive folder with the files | Same review; needed for scheduled runs |

## What you get back

A bottom line with the call, a metric strip and data checks, then seven short sections from heatmap to decision.

## What this does that a prompt can't

- The same six-item pulse, formulas, bands (Ready ≥ 70) and call rule every time.
- A bundled script scores every group and dimension, weights the overall score by headcount and ranks gaps with the arithmetic shown.
- Compares with the last pulse and names dimensions that got worse even when the group's score looks flat.
- Checks your data first (duplicates, out-of-range answers, label variants, response tie) and tests steering claims against it.
- Privacy built in: groups under 5 responses suppressed, identifier columns ignored, comments counted into themes and never quoted.
- Leaves the go, hold or staged-start decision with the sponsor, with options and "Needs your OK" on anything that changes someone else's work.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it:

- **Build the sponsor pack: decision deck + sponsor email + action tracker** — three drafts in one step.
- **Re-score with go-live moved four weeks later** — see how the projection and training pace change.
- **Create the Pulse 3 survey as a Forms-ready list.**

Everything is a draft; anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekly on Monday 09:00 during the programme:
"Run Organizational Change Readiness in scheduled mode on SharePoint > HR Change > Readiness. Weekly readiness check: what changed since the last checkpoint and what needs a decision this week."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: up to 10 active and 50 total schedules; web and desktop. A scheduled run can't use uploaded files, so keep the files in the named folder. An unreachable folder gives a three-line notice; a week with no new data gives a short all-clear. You can schedule this in Copilot; check the first scheduled run's output.

## Limits

- Low survey participation weakens scores; the skill flags it.
- Projections are straight lines from two pulses, not forecasts.
- Comment themes come from a keyword sweep and can miss unusual wording.
- Teams under 5 responses are suppressed; talk with them instead.
- No legal or employment advice; no decisions about people.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
