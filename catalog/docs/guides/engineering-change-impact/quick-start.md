# Engineering Change Impact — quick start

Skill for Microsoft 365 Copilot Chat · Manufacturing & Engineering · version 0.9.1 (release candidate)

## What it does

Assesses a proposed engineering change (ECR or ECN) before the change board decides: every assembly and end item that uses the part, at every BOM level; stock, work in progress and open orders, costed as quantity × unit cost; supplier requalification and readiness; date, serial and use-up effectivity options; documents to update; validation; and sign-offs by role. It ends with a recommendation and a board decision marked "Needs your OK".

## When to use it

Before a change board, or when someone asks "where is this part used?". Not for design gate reviews, ranking cost-reduction ideas, or approving and releasing changes.

## Try it — three ways to ask

1. **Try it now:** "Run Engineering Change Impact on the sample. Assess the ECR's impact on parts, inventory and suppliers, compare the effectivity options and tell the change board what to decide."
2. **With your files:** attach the change request and a BOM export — "Assess the impact of this ECR on parts, inventory and suppliers."
3. **Say it:** "What do we need to re-validate if we change this screw to stainless?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | The change and part number, a few quantities, or nothing (sample) | A provisional assessment and what to add |
| 2 Bring your work | Change request and BOM export; optional inventory, build plan, suppliers, document register | The full assessment |
| 3 Optional | Exports in SharePoint or OneDrive, or an enabled PLM, ERP or quality connector | The same assessment; needed for scheduled runs |

## What you get back

A call, then six short sections: where-used, inventory, suppliers, effectivity options and recommendation, documents and validation, and sign-offs with the decision.

## What this does that a prompt can't

- Walks the BOM up through every level, so a sub-assembly two levels down is not missed, and excludes look-alike part numbers.
- Nets stock, work in progress and open orders against demand, and prices scrap and surplus orders, with the arithmetic shown.
- Tests supplier ready dates and capacity, and finds the earliest date that actually works.
- Compares date, serial and use-up effectivity on one table, with one recommendation rule.
- Checks the request's own claims (affected assemblies, cost, "stock can be used up") against the data.
- Flags BOM drawing revisions that no longer match the register.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the change pack: impact workbook + change board deck + sign-off email** — three drafts in one step.
- **Draft the supplier requalification requests** — one email per supplier.
- **Post the sign-off request to the change board Teams channel** — up to 80 words.

Everything is a draft, and anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the location), weekly on Wednesday at 09:00:
"Run Engineering Change Impact in scheduled mode on SharePoint > Engineering > Change log exports. Weekly open-ECN digest: what is overdue, at risk or stalled, what changed since last week, and what the change board must decide."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web or desktop. A scheduled run can't use uploaded files, so save the weekly export to the named folder; if it is unreachable or stale you get a three-line notice. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- The where-used is only as complete as your BOM export; very large BOMs may need filtering to the branches that hold the part.
- Capacity, cancellation terms, rework cost and cost of delay are never assumed; tell it yours.
- Approval, deviations, safety and supplier qualification stay with qualified people.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
