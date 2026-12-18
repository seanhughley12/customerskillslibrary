# Profitable Load Prioritization — Quick start

**What it does:** ranks open loads by expected gross profit, pickup urgency, customer tier and carrier capacity, then names the load to cover first, loads at risk of failing service, margin leakage and the three lanes to push today — with owner roles, change since the last export, and carrier and customer drafts.

**Use it for:** the morning or 1pm load huddle, a margin check, or a twice-daily scheduled ranking — for carrier sales, customer sales and operations teams.
**Not for:** setting customer rates, committing carrier rates, carrier compliance vetting or dispatching.

## Try it

1. **Sample:** "Rank today's open loads by profit and risk — use the sample."
2. **Voice-style:** "Which loads should we cover first this morning? There's a Fresno to Seattle reefer at ten with no truck and about eleven hundred margin."
3. **Your data:** upload this morning's open-loads export and ask "Which three lanes should we push today?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 — Start now | A few loads typed or pasted: ID, rate and carrier cost (or margin), pickup time | A quick ranking with stated assumptions and the first three moves |
| 2 — Bring your work | An open-loads export (CSV or XLSX); optional lane signals (market buy, win and cover rates, trucks available), tiers, desk notes, yesterday's export | The full ranking, exact numbers, change since the last run |
| 3 — Connect (optional) | An export folder in OneDrive or SharePoint, or an enabled transportation-management connector | The same, without uploading |

Messy column names ("Load #", "PU Date", "Carrier Pay") are recognised.

## What you get back

A two-sentence bottom line, a metric strip, the top 10 loads with expected GP and why now, at-risk loads with owners and times, three lanes to push and the lane to fix, margin leakage, change since the last export, and two drafts — about one screen.

## What you can do next

Each answer ends with three clickable **next best actions**, for example:

- **Build the 1pm huddle pack: lane priority slide + Teams post + carrier emails**
- **Draft carrier outreach for the top 5 uncovered loads**
- **Re-run with Laredo → Chicago at 6 trucks available**

Everything is a draft; nothing is sent or booked unless you confirm it.

## What this does that a prompt can't

- One fixed formula — expected GP = (rate − carrier cost) × win/cover probability × capacity confidence, weighted for urgency, tier and what can still be influenced today.
- Checks the board first and tests desk notes against the data.
- Ends in decisions with owners; exact ranking by script or by hand; change since the last export; never commits a rate.

## Put it on a schedule

- **Morning (weekdays 07:15):** "Run Profitable Load Prioritization in scheduled mode on the newest open-loads export in OneDrive › Carrier Sales › Open loads, with the lane-signals file in the same folder. Tell me what changed since the last export and what to cover before 10:00."
- **1pm (weekdays 13:15):** "Run Profitable Load Prioritization in scheduled mode on the newest open-loads export in OneDrive › Carrier Sales › Open loads. Report only new at-risk loads, new below-floor loads and lane changes since 07:00; otherwise give me the all-clear."

Steps: run the prompt once → hover over it and select **Schedule this** → choose when and how often → **Save**. Results appear in your Chats list; manage them from the Task icon → **Scheduled** tab (Run now, Edit schedule, Pause, Delete).

Good to know: needs a Microsoft Copilot licence; up to 10 active and 50 total schedules per person; web and desktop. Scheduled runs cannot use uploads — keep the export in the named folder. Schedule 15 minutes after each export lands; a missing or out-of-date export returns a three-line notice. **Not yet documented: whether a scheduled task uses an installed skill** — test T-S1 checks it; until then treat scheduled mode as a pilot.

## Limits

- Win, cover and capacity figures are often estimates; missing ones use labelled defaults. Expected GP is a planning number.
- "Above market" uses your lane file's market figure.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
