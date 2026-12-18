# Engineering Design Review — quick start

Skill for Microsoft 365 Copilot Chat · Manufacturing & Engineering · version 0.9.1 (release candidate)

## What it does

Prepares your design review. Every requirement is traced to its spec clause and evidence and marked Met, Not met or Not verified. Every value changed between the approved spec and the draft is listed with both values, and checked against the revision notice. Test results are checked against limits with the formula shown. You also get open risks, DFM/DFA questions, missing evidence and an agenda with decisions needed. It recommends; engineering sign-off is always yours.

## When to use it

Before a design, gate or freeze review; when a draft revision or new test reports arrive. Not for approving or releasing a design, safety or regulatory conclusions, change impact on parts and stock, or cost-reduction ranking.

## Try it — three ways to ask

1. **Try it now:** "Run Engineering Design Review on the sample. Prepare the DR-3 review: traceability, what changed in the draft, test results against limits, risks and the agenda."
2. **With your documents:** attach the released spec, the draft, the change notice and the test data — "Prepare next week's design review from these files."
3. **Say it:** "Are we ready for the bracket design review on Thursday?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | A few limits and results typed in, or nothing (sample) | Limit checks with formulas and a provisional status |
| 2 Bring your work | Approved and draft specs, test data (CSV/XLSX), test reports, change notices, prior minutes | The full review |
| 3 Optional | A program folder in SharePoint or OneDrive, or an enabled PLM or test-data connector | Same review; needed for scheduled runs |

## What you get back

A Hold / Conditional / Ready call with counts, then traceability, spec diff, test evidence and chart, risks, DFM/DFA questions and the agenda.

## What this does that a prompt can't

- The approved revision controls every status, and draft values sit beside it. You see which statuses the draft would change.
- Operator-aware margin formulas (≤, <, ≥, ±, ranges); a value at a strict limit fails; margins under 10% are flagged.
- Checks every point of a test sweep, plus frequency coverage, input level and test conditions such as ambient temperature.
- Catches undeclared spec changes and tests "PASS", "closed" and "no other changes" claims against the data.
- Fixed severity and readiness rules, DFM/DFA prompts as questions, and an agenda built around decisions.
- Never approves a design; anything that changes another team's work is marked "Needs your OK".

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the review pack: traceability workbook + review deck + action-item email** — three drafts in one step.
- **Send the DR-3 agenda and pre-read to the reviewers** — an invite draft you confirm.
- **Draft the DR-3 action list as a Teams post** — up to 80 words.

Everything is a draft until you confirm it.

## Put it on a schedule

Task text (replace the folder), Mondays 08:00:
"Run Engineering Design Review in scheduled mode on SharePoint > Programs > FB-220 > Design review. Weekly open-review-items digest: open items, what changed since last run, and decisions due before the next review."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web or desktop only. A scheduled run can't use uploads, so keep files in the named folder. An unreachable folder gives a three-line notice; a quiet week gives a short all-clear. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- Scanned PDFs and drawings may not extract; unread items are marked Not verified, never guessed.
- It checks evidence against the written limits; it doesn't judge the limits or redo FEA.
- The ambient-adjusted temperature is an estimate (Hypothesis), never a result.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
