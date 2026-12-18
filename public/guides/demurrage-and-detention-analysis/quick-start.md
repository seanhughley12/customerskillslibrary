# Demurrage & Detention Analysis — quick start

Skill for Microsoft 365 Copilot Chat · Ocean Shipping & Maritime · version 0.9.1 (release candidate)

## What it does

Calculates container demurrage and detention exactly from your event dates and the carrier's tiered tariff. It forecasts each open container's cost if moved today, tomorrow or in 3 days, ranks pick-ups and returns by cost avoided, audits invoices line by line, flags hold-period charges for review, and drafts the dispute.

## When to use it

Daily pick-up and return planning, checking a D&D invoice before payment, month-end accruals. Not for legal claims, customs filings or contract negotiation with carriers.

## Try it — three ways to ask

1. **Try it now:** "Run Demurrage & Detention Analysis on the sample. Audit the invoices, forecast what's accruing and tell me which containers to move first."
2. **With your files:** attach the container export, tariff and invoices — "Check these D&D invoices against our free time and tell me what to move first."
3. **Say it:** "Which containers start incurring demurrage this week?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Typed dates, free days and rates for a few containers, or nothing (sample) | A calculation card per container, with today, tomorrow and 3-day costs |
| 2 Bring your work | Container event export (CSV, XLSX), tariff (PDF, XLSX), invoices (PDF, CSV), optional holds log and notes | The full analysis |
| 3 Optional | A OneDrive or SharePoint folder with the daily export, or an enabled TMS connector | Same analysis; needed for scheduled runs |

## What you get back

Exposure today and in 3 days, ranked moves, free time ending within 48 hours, the invoice audit with dispute deadlines, items for human review, where the money goes, and a dispute draft.

## What this does that a prompt can't

- Same day-count rules every time: last free day, chargeable days, tier split and rate × days, with the formula shown.
- A bundled script does the maths exactly; a manual method covers no-Python runs.
- Ranks moves by cost avoided with a stated sort key; sets containers on an open hold apart as Blocked.
- Audits each invoice line in a fixed order (over-billed days, arithmetic, wrong rate, wrong tier) and ties billed to tariff.
- Never guesses a missing gate-out; tests notes against the data; flags hold charges for review instead of asserting them.
- Runs as a weekday 07:00 at-risk check.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the D&D pack: audit workbook + dispute email + monthly cost summary slide** — three drafts in one step.
- **Post today's pick-up priorities to the drayage Teams channel** — up to 80 words.
- **Re-run priorities if the hold releases tomorrow** — a quick scenario.

Everything is a draft, and anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekdays 07:00:
"Run Demurrage & Detention Analysis in scheduled mode on OneDrive > Logistics > Container exports. At-risk container list: free time ending within 48 hours, what is accruing, what changed since the last run, and what to move today."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web or desktop. Scheduled runs can't use uploads, so keep the export, tariff and holds log in the folder. An unreachable folder gives a three-line notice; a quiet day gives a short all-clear. Fridays cover through Monday. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- Missing or conflicting events are flagged, not estimated.
- Tell it your day-count rule and holidays if the tariff doesn't (otherwise a stated default).
- Hold charges, disputes and payments stay with people; it never sends or pays.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
