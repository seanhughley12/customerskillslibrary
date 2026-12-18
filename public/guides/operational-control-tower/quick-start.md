# Operational Control Tower — Quick start

**What it does:** turns today's orders, work orders or tickets plus shift notes into one view of what is off track, what will slip in the next 72 hours, the few causes behind most of it, what to do about each, and who needs to decide what — with a five-line stand-up brief.

**Use it for:** the morning operations review, a shift handover, "which orders are at risk this week", or turning an export into an exceptions list. Plants, DCs, logistics teams, field service and service desks.
**Not for:** process redesign, a root-cause study of one incident, workforce scheduling, or approving quality releases.

## Try it (three ways)

1. **Sample:** "Run the control tower on the sample — what needs my attention in the next 72 hours?"
2. **Voice-style, one sentence:** "Line 3 has been down since 2 a.m., we have about 40 orders due tomorrow and the carrier missed pickups at DC East — what do I do first?"
3. **Your data:** upload your open-orders export (plus targets, event log or shift notes if you have them) and say "Build an exceptions view from this export — only Tier A customers."

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 — Start now | A sentence or a pasted status list | A triage view with stated assumptions and the three data items that would sharpen it |
| 2 — Bring your work | An export with ID, due date, status (plus value, customer tier, site/line, carrier, last update, exception code if you have them); optional KPI targets, event or downtime log, daily KPIs, shift notes, yesterday's export | The full control tower with exact numbers and change since yesterday |
| 3 — Connect (optional) | A shared ops workbook or Teams handover notes Copilot can reach, or an enabled operations connector | The same, without uploading; sources named |

Column names do not need to match exactly — "Work Order #", "Required Date" and "Order Value" are recognised.

## What you get back

A context bar and a two-sentence bottom line · a KPI strip (OTIF, past due, throughput, quality holds, at-risk value) · a ranked priority queue with reasons · a cause Pareto · recommended interventions with trade-offs, owner role, deadline and value protected · decisions only people can make · a 72-hour outlook, watchlist, what changed and what's working · a stand-up brief · data checks and data readiness · three next best actions. About one screen of reading (≤ 1,300 words).

## What you can do next

Every answer ends with three **next best actions** — short requests you can click (Copilot often shows them as buttons) or paste. They use the answer already in the chat, so they run in seconds. Typical ones:

- **Build the stand-up pack: 3 slides + Teams post + escalation emails** — three drafts in one go.
- **Turn this into a 3-slide stand-up deck** or **a 5-slide ops leadership deck**.
- **Draft the escalation emails for today's decisions** (≤ 150 words each) or **a Teams post for the ops channel** (≤ 80 words).
- **Draft the note to <Tier A customer>** — for the account lead to review.
- **Turn the actions into a tracker** — Excel with owner, due time, value protected, status.
- **Re-run with Line 3 back at noon today** · **Show only DC East** · **What if lot 4471 is released at 10:00?**

Everything is a draft. Nothing is sent, posted or booked unless you confirm it yourself in Copilot.

## What this does that a prompt can't

- Applies the same scoring and at-risk rules every time, so the queue is consistent across people and days.
- Checks the data first — duplicates, missing dates, stale records — and flags when notes and logs disagree, with the orders that depend on it.
- Ends in decisions: one recommended move per cause with a capacity check, owner, deadline and value protected, plus named escalations and Tier A exposure by customer.
- Calculates exactly with a bundled script when Python is available (and the same rules by hand when not), including a Pareto chart.
- Compares with yesterday's export: new, resolved, worse, still past due.
- Runs on a schedule and sends an all-clear on quiet days.
- Hands the answer on as work products — deck, emails, Teams post, tracker — in one click, as drafts.

## Put it on a schedule

Ready-to-paste task text:

- **Morning control tower (weekdays 06:45):** "Run Operational Control Tower in scheduled mode on the newest file in OneDrive › Operations › Daily export, with the shift-handover notes in the Operations team's Handover channel. Tell me what changed since yesterday's file and what needs a decision before 09:00."
- **Mid-shift check (weekdays 13:00, optional):** "Run Operational Control Tower in scheduled mode on the newest file in OneDrive › Operations › Daily export. Only report new P1 orders and decisions due before 17:00; otherwise give me the all-clear."

Steps:
1. In Copilot Chat, run the prompt once so you can check the result.
2. Hover over the prompt and select **Schedule this**; choose when and how often; **Save**. (You can also create it from Task Hub.)
3. Results appear in your Chats list, bolded with an icon.
4. Manage it from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules per person; available in Copilot Chat and Microsoft Copilot on web or desktop (not Teams, Outlook or mobile yet). A scheduled run cannot use uploaded files — keep the export in the named folder. If the file is missing or older than a day, you get a three-line notice instead of a report. **Not yet documented by Microsoft: whether a scheduled task uses an installed skill.** We check this with test T-S1; until it passes, treat scheduled mode as a pilot.

## Tips

- Say the time that counts if it is not in the data: "as of 06:00".
- Add yesterday's export to see what changed.
- Change one fact and re-run: "Line 3 is back at noon."
- Narrow it: "Only DC East", "Only Tier A".

## Limits

- It recommends; it does not book carriers, re-plan production or contact customers. Customer notes are drafts.
- Quality releases, safety calls and spend approvals stay with the accountable people; it prepares the facts.
- Costs appear only if your data states them. Unknown recovery times are reported as unknown.
- Needs Microsoft Copilot (Premium). Not available in Copilot Chat (Basic) or tenants that use Information Barriers.
