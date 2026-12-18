# Booking Exception Management — quick start

Skill for Microsoft 365 Copilot Chat · Ocean Shipping & Maritime · version 0.9.1 (release candidate)

## What it does

Turns your open-bookings export and carrier notices into one cut-off queue: missing VGMs, SIs and documents with hours left (time zones converted), rolled bookings with next-sailing options, equipment shortages, pending DG approvals and probable duplicates. Each item gets a fix, an owner role and a customer message draft; re-booking decisions are marked Needs your OK.

## When to use it

The 07:00 and 14:00 cut-off sweep, or after a roll or shortage notice. Not for BL checks, demurrage and detention, freight rates or tracking.

## Try it — three ways to ask

1. **Try it now:** "Run Booking Exception Management on the sample. Which bookings will miss a cut-off, what is rolled or short, and what do I do first?"
2. **With your files:** attach the export and the carrier mails — "Run the booking exception check on today's export."
3. **Say it:** "What bookings need action before noon?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | A few bookings typed: booking, cut-off with time zone, what is missing | Hours left, score, fix and one customer draft |
| 2 Bring your work | Booking export (CSV or Excel) plus carrier notices; optional yesterday's export | The full queue, rolled options, equipment and DG, change since last run |
| 3 Optional | A OneDrive or SharePoint export folder, or an enabled connector | Same queue; needed for scheduled runs |

Tiers, cargo type and commitments ("must sail by") sharpen the ranking.

## What you get back

A two-sentence bottom line, the Act now queue (hours × factor = priority hours on every row), rolled bookings with a proposed option each, equipment and DG items, data checks, patterns and customer message drafts.

## What this does that a prompt can't

- Reads every cut-off in its port's time zone, converts it, and flags any row whose rank would change if a zone were misread.
- Ranks with one stated score: hours to cut-off × customer factor (A 0.5, B 0.75, C 1.0) × cargo factor (reefer, DG, special 0.8), with fixed bands and tie-breaks.
- Never counts a "sent" VGM as received; checks the carrier's report.
- Lets carrier notices override a stale export; flags probable duplicates.
- Checks roll options against commitments and space, and shortages against the next release.
- A bundled script does the maths; a written manual method gives the same result.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the roll-over pack: re-booking workbook + customer notices + carrier email** — three drafts in one step.
- **Draft the VGM chaser emails to shippers.**
- **Post the cut-off queue to the docs Teams channel** — up to 80 words.

Everything is a draft; anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekdays at 07:00 and again at 14:00:
"Run Booking Exception Management in scheduled mode on SharePoint > Export Desk > Booking exports. Cut-off sweep: what changed since the last run, what needs action first, and which decisions need me today."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often (weekdays, 07:00), then **Save**. Repeat for 14:00.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot licence; up to 10 active and 50 total schedules (this uses two); web or desktop. A scheduled run can't use uploads, so save each export to the folder. No access or no new export gives a three-line notice; a quiet sweep gives an all-clear. Whether scheduled tasks use installed skills is not yet documented — test T-S1 checks it.

## Limits

- Only as current as your export and notices.
- Cut-offs need a time zone; rows without one use the desk zone and are listed.
- Factors, the 48-hour horizon and the 24-hour equipment lead time are defaults; tell it yours.
- It never re-books, cancels, sends or classifies dangerous goods.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
