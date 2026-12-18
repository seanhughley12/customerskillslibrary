# Bill of Lading Review — quick start

Skill for Microsoft 365 Copilot Chat · Ocean Shipping & Maritime · version 0.9.1 (release candidate)

## What it does

Checks a draft bill of lading against your shipping instructions and commercial documents before issue. You get a ready / not ready call, a discrepancy matrix (severity, downstream impact, fix), container check digits, weight, package and measurement tie-outs, letter-of-credit items for your LC desk, and an amendment request drafted to the party that must fix each item.

## When to use it

Draft BL approval, final pre-issue checks, LC shipments. Not for issuing or releasing BLs, customs filings, sanctions screening or freight rating.

## Try it — three ways to ask

1. **Try it now:** "Run Bill of Lading Review on the sample. Identify discrepancies, explain the potential downstream impact and give me a prioritized correction plan."
2. **With your documents:** attach the draft BL and SI — "Check this draft BL against the shipping instructions."
3. **Say it:** "Is this bill of lading ready to issue?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Pasted text, a few values, or nothing (sample) | Check digits, comparison of what you gave, provisional call |
| 2 Bring your work | Draft BL (PDF, scan, text) and SI; optional booking, invoice, packing list, LC terms, VGM | The full review |
| 3 Optional | A SharePoint or OneDrive folder of drafts, or an enabled connector | Same review; needed for scheduled runs |

## What you get back

The call and counts by severity, then the discrepancy matrix, container and seal checks, tie-outs, items for human review, unread fields, and a correction plan with an amendment request.

## What this does that a prompt can't

- Same checklist, tolerances (0.5% weight by default) and severity rules every time.
- Validates every container number with the ISO 6346 check digit and spots transposed digits.
- Ties container rows to BL totals and to each document, showing the arithmetic.
- Lists unreadable fields instead of guessing; flags when your own documents disagree.
- Routes LC compliance and dangerous goods to qualified people; never issues or sends.
- Runs as a weekday morning queue check before cut-off.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the correction pack: amendment email + discrepancy workbook + customer update** — three drafts in one step.
- **Post the hold notice to the docs team in Teams** — up to 80 words.
- **List the LC clauses the LC desk must confirm.**

Everything is a draft, and anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekdays 08:00:
"Run Bill of Lading Review in scheduled mode on SharePoint > Export Docs > Pending BL drafts. Pending-draft queue: which drafts are not ready, what changed since last run, and what must happen before cut-off."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; Copilot Chat and Microsoft Copilot on web or desktop. A scheduled run can't use uploaded files, so keep drafts and SIs in the named folder. An unreachable folder gives a three-line notice (what was checked, what was missing, the fix); a quiet day gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- Poor scans give unread fields; ask for a readable draft.
- It compares documents; it can't see what was physically loaded.
- Tolerances are defaults; tell it yours.
- LC compliance, dangerous goods and BL issuance stay with qualified people.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
