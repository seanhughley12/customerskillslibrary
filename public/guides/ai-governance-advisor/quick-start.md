# AI Governance Advisor — quick start

**What it does:** checks a proposed AI use case against your own AI policy before anyone approves it: an intake summary, a risk tier from a fixed rubric (data sensitivity × decision impact × autonomy × audience), the controls that tier needs, each gap with the policy clause quoted, a Proposed call (Approve · Approve with conditions · Pause · Stop as designed), who approves it, and a register entry. It never approves anything and never gives legal advice.

**When to use it:** when a team proposes an AI tool, agent or feature; before your AI review board meets; weekly for the intake queue.

## Try it

1. "Assess the sample AI use cases." *(a fictional Proseware intake with four requests, no files needed)*
2. "What controls does an agent that drafts customer emails need?"
3. Voice-style: "Here's an AI idea from finance — is it safe to approve, and on what conditions?"

## What to give it

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few sentences: purpose, users, data, what the AI does on its own, who sees the output | Tier, controls, a Proposed call and a register entry against a baseline; gaps marked "Not stated" |
| 2 Bring your work | Intake forms, your AI policy, your approved-tools list, an intake list export | Gaps quoted clause by clause from your policy, your own approval route, and the queue view |
| 3 Connected (optional) | Nothing, if Copilot can see your intake list or policy in SharePoint or OneDrive | The same, from live content |

## What you get back

A bottom line and metric strip, then intake summary, risk tier (with formula), policy gaps, required controls, recommendation and route, register entries.

## What this does that a prompt can't

- **A fixed rubric:** Score = D + I + A + U with written anchors, bands and four overrides, so the same facts get the same tier.
- **Claims tested:** "no personal data" or "everything is reviewed" is checked against the rest of the form; vendor claims never count as testing.
- **Your policy, quoted:** every obligation clause is checked and quoted word for word, never paraphrased.
- **Control library:** 20 controls with IDs, so conditions are trackable.
- **A real call:** four ordered rules, a route by role, "Needs your OK" on every decision.
- **Legal stays with legal:** such questions are routed, never answered.

## What you can do next

Every answer ends with three **Next best actions** (buttons or paste them):

- **Turn it into work:** "Draft the conditions email to the business owner", "Post the decisions summary to the AI governance channel".
- **Go deeper:** "What if a person approves every output before it is sent?"
- **Several at once:** "Build the AI Review Board pack: deck + register workbook + agenda".

Everything is a draft; you confirm any send yourself.

## Put it on a schedule

Ready-to-paste task text (weekly, Thursday 10:00):

"Run AI Governance Advisor in scheduled mode: weekly AI intake review. Use the AI intake list in SharePoint > Risk > AI governance. Tell me what changed since last week, what is overdue or over the decision deadline, and which new requests to assess first."

Steps: run the prompt once in Copilot Chat → hover over it and select **Schedule this** → choose when and how often → **Save**. Results appear in your Chats list; manage them from the **Task** icon → **Scheduled** tab.

You can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules per person, on web and desktop. An unreadable list gives a three-line notice, never made-up results.

## Limits

- Not legal advice: it never says a use case meets a law, regulation or standard. Those questions go to your legal team.
- Works only from what you give it or Copilot can already see; it does not test models.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants using Information Barriers.
