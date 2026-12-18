# Shipping Quote Accelerator — quick start

Skill for Microsoft 365 Copilot Chat · Ocean Shipping & Maritime · version 0.9.1 (release candidate)

## What it does

Turns an ocean quote request into a quote-ready record: every field with its evidence, a Ready / Needs info / Needs review call, who pays which leg under the Incoterm, charges from your own tariff with totals per container and per shipment, validity, free time and a customer reply with the questions that unblock the price.

## When to use it

FCL quote requests; checking what is missing before pricing; working out which charges the Incoterm puts on your customer. Not for trucking or air quotes, bill of lading checks, bookings, sanctions screening or demurrage costs.

## Try it — three ways to ask

1. **Try it now:** "Run Shipping Quote Accelerator on the sample. Turn the request into a quote-ready record, build the charges from the tariff and draft the reply to the customer."
2. **With your files:** attach the customer's email and your tariff — "Turn this request into a quote from our tariff."
3. **Say it:** "What's missing from this rate request before we can price it?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | A pasted request, a one-line ask, or nothing (sample) | Record, call, Incoterm split, questions; amounts only from rates you type |
| 2 Bring your work | The request plus your tariff or rate sheet (CSV, XLSX, PDF) | The full answer with priced charges |
| 3 Optional | A mail or SharePoint folder of requests and a tariff file | Same answer; needed for scheduled runs |

## What you get back

The call and counts, the quote record, readiness checks with owners, the Incoterm split, the charge build-up with tie lines, validity, free time and a reply draft.

## What this does that a prompt can't

- The same 14-field record, cue sweeps and readiness rules every time; dangerous goods, reefer and out-of-gauge cargo always go to a specialist.
- A built-in Incoterm table, so a CIF quote never carries the buyer's destination charges. An unclear term is priced both ways.
- A script picks the valid tariff line for each ready date and shows every rate × quantity and tie line; a manual method gives the same totals.
- A ready date after the tariff expires makes that lot indicative and sends it to pricing; weight is tested against every limit in the tariff.
- Never invents a rate, assigns an HS code or sends anything.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the quote pack: charge workbook + customer email + booking-desk Teams note** — three drafts in one step.
- **Draft the pricing request for lot 2 rates.**
- **Re-price lot 1 at the HS 2204 commodity rate.**

All drafts; anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folders), weekdays 08:00:
"Run Shipping Quote Accelerator in scheduled mode on Outlook > Shared Quotes > New requests with the tariff in SharePoint > Pricing > Tariffs > ocean-tariff.csv. Sweep new quote requests: which need review or information, what changed since last run, and what must happen today."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; Copilot Chat and Microsoft Copilot on web or desktop. A scheduled run can't use uploaded files. A missing folder or a missing or expired tariff gives a three-line notice; a quiet day gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- Prices only from your tariff or typed rates; no market rates or sailings.
- No margin or discounts; final pricing stays with you.
- Incoterm splits follow common practice; your contract can differ.
- Dangerous goods, reefer settings, out-of-gauge cargo and sanctions stay with qualified people.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
