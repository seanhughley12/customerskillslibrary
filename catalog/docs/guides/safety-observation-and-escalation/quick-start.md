# Safety Observation & Escalation — quick start

Skill for Microsoft 365 Copilot Chat · Frontline · version 0.9.1 (release candidate)

## What it does

Turns your safety observation and near-miss log into: what to escalate this shift and to which role, hazard patterns by category, area and shift, control suggestions for your safety lead, overdue corrective actions, and a toolbox-talk starter. Everything is a draft; observations are about conditions and behaviours, never named people.

## When to use it

Start of shift, the weekly safety review, or one near miss you are unsure about. Not for incident investigation findings, recordability or reporting decisions, injury classification, discipline or medical advice.

## Try it — three ways to ask

1. **Try it now:** "Run Safety Observation & Escalation on the sample: what needs escalating today, which hazard patterns are emerging, and which corrective actions are overdue?"
2. **With your log:** attach your observation export (CSV or Excel) — "Classify this week's safety observations and flag what needs escalation."
3. **Say it:** "A picker nearly got hit by a reversing forklift at the dock tonight — is that serious enough to escalate?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | One near miss in a sentence, a few pasted observations, or nothing (sample) | Potential severity with the words that decided it, escalate yes / no, route and timing, controls |
| 2 Bring your work | An observation log export with dates, areas, shifts and categories; corrective-action columns if you have them; your escalation routing table | The full review with trends and overdue actions |
| 3 Optional | A SharePoint list or Forms export Copilot can reach, or an enabled EHS connector | The same review; needed for scheduled runs |

## What this does that a prompt can't

- Fixed cue rules for serious-injury potential (an energy source plus a person in the line of fire), with the deciding words shown.
- Never lowers a logged severity; flags under-rated items for the EHS manager.
- One explicit trend rule: 3 or more in two weeks and rising = emerging, plus the change since last week.
- Removes duplicates before counting; flags records whose text contradicts their category.
- Never repeats a name found in free text; classification, reporting and discipline stay with people.
- A bundled script makes the counts exact; a manual method works without Python.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Draft the EHS manager escalation email** for the items to escalate.
- **Post the shift-start safety brief to the plant Teams channel** — up to 80 words.
- **Build the weekly safety pack: trend workbook + toolbox-talk slide + corrective-action follow-up email** — three drafts in one step.

Nothing is sent for you; anything changing someone else's work is marked "Needs your OK".

## Put it on a schedule

Shift-start brief, weekdays 06:30 (replace the list name):
"Run Safety Observation & Escalation in scheduled mode on SharePoint > Plant Safety > Observation log. Shift-start safety brief: what came in since the last brief, what to escalate this shift, and which patterns and overdue actions affect today's shifts."

Weekly trend review, Fridays:
"Run Safety Observation & Escalation in scheduled mode on SharePoint > Plant Safety > Observation log. Weekly trend review: what changed since last week, which patterns are emerging, what the safety lead should decide, and next week's toolbox talk."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web and desktop only. A scheduled run can't use uploaded files. An unreachable or stale log gives a three-line notice; a quiet day gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- The severity rule reads words; people still read the records.
- Counts are not rates without hours or headcount.
- Trends need two weeks of dated observations.
- Control suggestions are starting points for your safety lead, not decisions.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
