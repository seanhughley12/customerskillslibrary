# Shipment Exception Control Tower — quick start

Skill for Microsoft 365 Copilot Chat · Freight Brokerage & 3PL · version 0.9.1 (release candidate)

## What it does

Turns your in-transit load list and check-call notes into one exception view: a queue ranked by customer impact × hours late vs appointment × value, the root cause of every late load, which carriers carry more than their share of delays (and whether those delays are really theirs), loads with stale tracking, recovery options with cost, and a delay update drafted for every affected customer.

## When to use it

Exception sweeps, customer delay calls, carrier delay reviews. Not for rating loads, carrier onboarding or compliance, or claims.

## Try it — three ways to ask

1. **Try it now:** "Run Shipment Exception Control Tower on the sample. Rank the exceptions, show what's driving them and draft the customer updates."
2. **With your data:** attach today's in-transit export and the check-call notes — "Run the exception tower on today's in-transit export."
3. **Say it:** "What shipments need my attention right now?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | One sentence or a few pasted loads, or nothing (sample) | Provisional score, recovery menu, one customer update |
| 2 Bring your work | In-transit export (CSV or XLSX) with appointments and ETAs; check-call notes; optional earlier export | The full sweep, with change since the earlier export |
| 3 Optional | A OneDrive or SharePoint export folder, or an enabled TMS connector | Same sweep; needed for scheduled runs |

## What you get back

A bottom line and metric strip, then the exception queue with the score on every row, tracking gaps and data checks, root causes, the carrier pattern, recovery options marked Needs your OK, and customer update drafts.

## What this does that a prompt can't

- Ranks with a stated formula and tie-break, so everyone gets the same queue.
- Converts time zones before comparing ETAs with appointments, and names any load where that changes the answer.
- Never counts a load with stale tracking as on time; projects where it probably is.
- Reads the check-call notes for causes and shows where they contradict the exception codes.
- Checks whether a carrier's delays are really the carrier's, before anyone builds a scorecard.
- Prices recovery and detention only from your data; never sends anything.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Send the delay updates to affected customers as drafts.**
- **Post the exception queue to the ops Teams channel** — up to 80 words.
- **Build the carrier review pack: scorecard workbook + carrier email + review meeting invite** — three drafts in one step.

Everything is a draft, and anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekdays 07:00 and 13:00:
"Run Shipment Exception Control Tower in scheduled mode on OneDrive > Operations > In-transit exports. Exception sweep: what changed since the last run and what needs a decision before the next sweep."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save** (one schedule at 07:00 and one at 13:00, weekdays).
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot licence; up to 10 active and 50 total schedules; Copilot Chat and Microsoft Copilot on web or desktop. A scheduled run can't use uploaded files, so save each export to the named folder. If the folder can't be reached or has no new export, you get a three-line notice (what was checked, what was missing, the fix); a quiet sweep gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- Lateness is only as good as the carrier ETAs; stale flags reduce that risk.
- Projections use an average speed unless the notes give a restart time.
- One sweep is a snapshot; review carriers over several sweeps.
- Costs, slots and rates come only from your data.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
