# Daily Operations Brief — quick start

**What it does:** your morning huddle brief, readable on a phone: yesterday's results against target with a stated red-amber-green rule, today's staffing against plan, the safety and quality items still open, the top 3 priorities, a two-minute script to read aloud, and what to escalate today. Nothing is sent.

**When to use it:** before a huddle, shift start or KPI-board meeting — or every weekday at 06:00.

## Try it

1. "Run the daily operations brief on the sample." *(a fictional distribution centre, no files needed)*
2. "Prepare today's huddle brief from these files." *(attach your KPI export, roster and action log)*
3. Voice-style: "How did we do yesterday, and what do I take to tier 2?"

## What to give it

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few lines: results and targets, need vs have, open safety items | Statuses, top 3, escalations, a script; gaps "Not stated" |
| 2 Bring your work | KPI export (one row per KPI per day), staffing plan, action log, handover notes | The full brief with red streaks, change since the last huddle, notes checked against data |
| 3 Connected (optional) | Nothing extra, if the files sit in a OneDrive or SharePoint folder Copilot can reach | The same, from your live folder |

Add amber bands to your targets if you have them; otherwise it uses 5% of target.

## What you get back

A two-sentence bottom line and a four-box strip, then: top 3 · escalations (who, by when, the ask) · yesterday's board · staffing · carried safety, quality and actions · the two-minute script · three next best actions.

## What this does that a prompt can't

- **One RAG rule, every day:** amber band, zero-tolerance KPIs and "No data" for blanks — never a guessed number.
- **Streaks and change from your data:** new red, still red (day n), back to green, a win credited to a team.
- **Real staffing math:** need = volume ÷ (rate × hours), coverage bands, and a short certified role is Red whatever the %.
- **Nothing drops off:** open safety and quality items and overdue actions carry forward with days overdue; duplicates counted once.
- **Notes tested against data:** "fully covered" vs the roster, both values shown.
- **Fixed escalation rules and a top-3 ladder:** safety, then staffing, then red KPIs.

## What you can do next

Every brief ends with three **Next best actions** (buttons, or paste them):

- **Turn it into work:** "Draft the tier 2 email on the escalations", "Draft the handover note for the afternoon shift".
- **Go deeper:** "What if the picking gap is covered by 09:30?", "Show the trend for the red KPI and what's behind it".
- **Several at once:** "Build the huddle pack: board slide + Teams post + tracker".

Everything is a draft; you confirm any send or post yourself.

## Put it on a schedule

Ready-to-paste task text (weekdays 06:00):

"Run Daily Operations Brief in scheduled mode: today's huddle brief. Use the newest KPI file, staffing plan and action log in OneDrive > Operations > Daily huddle. Focus on what changed since yesterday and what I escalate before tier 2."

Steps: run the prompt once in Copilot Chat → hover over it and select **Schedule this** → choose when and how often (weekdays, 06:00) → **Save**. Results appear in your Chats list; manage them from the **Task** icon → **Scheduled** tab.

You can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules per person; web and desktop only for now. If the folder can't be read or yesterday's results haven't landed, you get a three-line notice, never made-up results; a quiet day gets a short all-clear.

## Limits

- Works only from what you give it or Copilot can see; drafts only.
- It does not classify safety events, decide recordability, release quality holds, approve overtime or agency spend, or judge any person.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants using Information Barriers.
