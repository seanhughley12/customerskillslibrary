# Shift Handover — quick start

Skill for Microsoft 365 Copilot Chat · Frontline

## What it does

Turns the outgoing shift's notes and log into a handover the incoming lead can act on and sign: status by line, carry-over conditions that are never dropped (lockouts, removed guards, open permits, leaks, quality holds), open issues with owner and next step, what changed since the last handover, what to acknowledge, and a six-question read-back. Vague notes such as "keep an eye on it" become specific asks. Everything is a draft; people are roles, never names.

## When to use it

At every shift change, to check your own notes before you leave, or to see what is still open. Not for the daily KPI brief, classifying safety observations, or releasing holds and restarting equipment.

## Try it — three ways to ask

1. **Try it now:** "Run Shift Handover on the sample: write the Late → Night handover."
2. **With your log:** attach the shift log and last handover — "Write the handover for the morning shift."
3. **Say it:** "Filler 2 guard off and locked out; capper torque drifting, keep an eye on it; 300 cases on hold for QA. Give me the handover."

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few lines of notes, or nothing (sample) | Conditions, open issues, asks, acknowledge list, read-back |
| 2 Bring your work | Shift log (CSV or Excel), previous handover, line status | Adds ages, what changed, output vs plan |
| 3 Optional | A shift log Copilot can reach (SharePoint list, Excel file) | The same; needed for scheduled runs |

## What you get

A two-sentence bottom line, five key numbers and six fixed sections, ending with what the incoming lead acknowledges and reads back.

## What this does that a prompt can't

- **Never dropped:** a condition open at the last handover stays listed until closed with evidence; if tonight's notes forget it, it is flagged "Dropped — carried forward".
- **Hold rule:** only the quality role releases a hold; "I think it can go" from anyone else is a conflict and the hold stands.
- Fixed cue lists for eight condition types, each with a "clears only when" line, and a vague-word sweep with a four-point test: owner, next step, by when, limit.
- Ages in shifts and hours, and New · Resolved · Worse · Dropped with tie lines that must add up.
- The same layout every shift, and a carry-over register that feeds the next handover.

## What you can do next

Every answer ends with three **Next best actions** to click or paste:

- **Build the shift-start pack: handover sheet + carry-over register + Teams post** — three drafts in one step.
- **Draft the clarification asks** for the vague notes.
- **Show the history** of a recurring item across recent shifts.

Nothing is sent; changes to someone else's work are marked "Needs your OK".

## Put it on a schedule

One task per shift change, 15 minutes before each shift (for example 05:45, 13:45, 21:45). Replace the list name and shifts:
"Run Shift Handover in scheduled mode on SharePoint > Packaging Hall > Shift log. Late → Night handover: what carries over, what changed since the last handover, and what the Night shift lead must acknowledge."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web and desktop only; no uploaded files at run time. An unreachable log, or no entries from the outgoing shift, gives a three-line notice; a quiet shift gives a short all-clear.

## Limits

- The rules read words; a condition written without a cue word can be missed, so people still read the notes.
- Ages need times; "what changed" needs the last handover or a longer log.
- It never releases a hold, approves a restart, closes a permit, classifies a safety event or decides staffing.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
