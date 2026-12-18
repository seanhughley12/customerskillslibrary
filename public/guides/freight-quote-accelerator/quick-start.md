# Freight Quote Accelerator — quick start

Skill for Microsoft 365 Copilot Chat · Freight Brokerage & 3PL · version 0.9.1 (release candidate)

## What it does

Turns inbound rate-request emails into quote-ready records: lane, dates, equipment, weight, commodity, accessorials, hazmat and special handling, checked and called Ready, Needs info or Needs human review. You also get the missing-info questions (one message per customer), a pricing worksheet from your own rates with every formula shown, a margin check and quote reply drafts.

## When to use it

Spot quote requests, a shared quote inbox that needs morning triage, or a lane to price from the desk's rates. Not for booking carriers, contract bids, ranking open loads or margin post-mortems.

## Try it — three ways to ask

1. **Try it now:** "Run Freight Quote Accelerator on the sample. Turn the rate requests into quote-ready records, price what you can and draft the replies."
2. **With your work:** attach the request emails, your rate sheet and pricing policy — "Turn these rate-request emails into quotes using our rate sheet."
3. **Say it:** "What's missing from this quote request?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | A pasted email or typed lane (plus any rates you have), or nothing (sample) | Extraction, readiness, questions; a price only from rates you typed |
| 2 Bring your work | Emails (text, PDF, Word or a mail export), lane rate sheet, accessorial tariff, pricing policy | The full answer |
| 3 Optional | A mail folder, or a SharePoint or OneDrive folder of requests and rate sheets | The same answer; needed for scheduled runs |

## What you get back

A readiness board sorted by pickup date, the extraction table, review flags, the pricing worksheet (buy, sell at target, walk-away at floor, margin at the customer's price), the question draft and quote reply drafts.

## What this does that a prompt can't

- The same ten-field checklist, readiness rule and pricing formulas every time.
- Hazmat, overweight and cross-border checks on every email; a complete hazmat load is still reviewed.
- Converts kg to lb, resolves "Friday" against the email's date, flags vague or conflicting dates.
- Prices only from your rates: no reverse lanes or same-name cities, stale rates flagged, "rate source needed" instead of guessing.
- Every formula shown; a bundled script for exact maths, a manual method without Python.
- Buy rates and margins stay out of customer drafts. Nothing is sent.

## What you can do next

Every answer ends with three **Next best actions**. Click one or paste it in the same chat:

- **Build the quote pack: pricing workbook + reply drafts + pricing-desk Teams note** — three drafts in one step.
- **Turn the missing-info questions into Outlook draft replies.**
- **Show counter-offer options** for a request where the customer's price is below your target.

Everything is a draft marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), weekdays 08:00:
"Run Freight Quote Accelerator in scheduled mode on SharePoint > Pricing > Quote requests (requests, rate sheet and pricing policy). Quote inbox triage: what is new since the last run, what is ready to quote, and what must happen today. Drafts only."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; Copilot Chat and Microsoft Copilot on web or desktop. A scheduled run can't use uploaded files, so keep everything in the named folder. An unreachable folder gives a three-line notice (what was checked, what was missing, the fix); a quiet day gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft; test T-S1 checks it.

## Limits

- No market rates or road miles; give it yours.
- Email reading follows cue words; check unusual wording against the quoted email.
- Weight limits are defaults; set yours in the policy.
- Hazmat, permits, customs and the final price stay with qualified people.
- Needs Microsoft Copilot (Premium); not available in Copilot Chat (Basic) or tenants with Information Barriers.
