# Business Case Builder — quick start

Skill for Microsoft 365 Copilot Chat · Finance collection · version 0.9.1 (release candidate)

## What it does

Builds a business case a finance reviewer can trust: what doing nothing costs, separate benefit and cost ledgers, every number sourced or labelled as an assumption, NPV, IRR, payback and ROI calculated the same way every time, break-even values for the drivers that matter, the missing inputs, and the reviewer's questions answered in advance.

## When to use it

Proposing an investment, checking a vendor's ROI claim, or reviewing a case before a capex committee. Not for budgets, customer price quotes or booking entries.

## Try it — three ways to ask

1. **Try it now:** "Run Business Case Builder on the sample — build the case for automating roaster changeovers."
2. **With your files:** attach a quote, a volume log and your notes, and say "Build the business case for this for the capex committee."
3. **Say it in one sentence:** "What's the payback if we spend 60K on invoice automation and save 48K a year in temps?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | The initiative and at least one problem or cost figure, typed | Cost of inaction, a driver model with gaps labelled, the returns the figures allow (or the most you could pay), a missing-input table |
| 2 Bring your work | Quotes, volume logs or exports, unit costs, notes, a vendor ROI sheet or draft model | The full case with ledgers, returns, sensitivity, break-even and reviewer Q&A |
| 3 Optional | Files named in OneDrive or SharePoint, past project reviews, an enabled finance connector | The same case from the named sources |

## What you get back

A context bar and a two-sentence bottom line with the call (ready, with conditions, not ready), a metric strip (NPV, IRR, payback against your hurdle), then: 1 the case in brief · 2 benefit and cost ledgers · 3 returns by year · 4 sensitivity and break-even (tornado chart or table) · 5 missing inputs and next steps · 6 finance reviewer Q&A. It ends with a short data-readiness note and three next best actions.

## What this does that a prompt can't

- Same formulas every time; 3-year horizon and 10% rate are labelled defaults you change in one sentence.
- Benefit realism checks: double counting, hard vs soft savings (only hard in NPV), adoption caps, ramp-up, labour counted as cash only when paid hours stop.
- A sweep for missing costs, such as maintenance a quote leaves out.
- Vendor figures tested against your data, and their payback reconciled to yours line by line.
- A bundled calculation script with a tornado chart, or a written manual method without Python.
- A decision: conditions from break-even values, owner roles, approval left with your approvers.

## What you can do next

Every answer ends with three **Next best actions** Copilot may show as buttons; each works from the case on screen. Typical ones:

- **Build the approval pack: deck, one-page memo, finance partner email** — a 5-slide investment committee deck, a one-page memo and a ≤ 150-word email draft in one step.
- **Show the case if adoption reaches only 60%** — reruns the returns and sensitivity with that lever changed.
- **Draft the questions for the vendor as one email** — prices missing from the quote and claims that differ from your data.

Others: the most you could pay and still break even, an Excel model, a Teams post, a review invite. All drafts: Copilot never sends, posts or books anything.

## Put it on a schedule

Not applicable. This skill is event-driven: run it when an initiative needs funding or a proposal arrives.

## Tips

- Name finance's payback hurdle and discount rate if you have them.
- Include the vendor's return estimate; the skill reconciles it.
- Say what happens to saved hours (overtime stops, temps end); otherwise labour savings stay soft.

## Limits

- Pre-tax cash view; tax, depreciation, financing and residual value only if you supply them.
- One case at a time; comparing options belongs to the Investment Decision Advisor pack.
- The case is a draft for finance review. It never approves spend or commits a figure to a budget.
- Needs Microsoft Copilot (Premium); not available in Copilot Chat (Basic) or tenants with Information Barriers.
