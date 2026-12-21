# Process Improvement Advisor — Quick start

**What it does:** shows where one business process loses time and money, which constraint drives most of it, and what to fix first — a current-state map with handoffs, waste and failure points, cycle-time and value-add analysis, the bottleneck, a scored improvement backlog, and a future state with owners, a RACI and the controls to keep.

**Use it for:** a process review, an improvement kickoff, a shared-services transition, or before rewriting an SOP — any process with steps and handoffs.
**Not for:** the root cause of one incident, today's exceptions (Operational Control Tower), or workforce scheduling.

## Try it (three ways)

1. **Sample:** "Run the process improvement advisor on the sample — where are we losing time in returns?"
2. **Voice-style, one sentence:** "Our invoice approvals take forever — we approve from a weekly digest and the director signs on Fridays. How do we cut that in half?"
3. **Your data:** upload an event log or ticket export (plus workshop notes or the SOP) and say "Where is the bottleneck in this ticket data?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 — Start now | Workshop notes, a description or an SOP | A labelled qualitative diagnosis and backlog; every time shows "TBD — not in evidence", plus the exact export that would measure it |
| 2 — Bring your work | An export with case ID, step, start and end times (role, outcome and value if you have them); or a ticket list with created / assigned / resolved columns; optional notes, SOP, volumes, cost rates | Measured lead time, wait vs touch, value-add ratio, rework loops, the bottleneck with its queue, scenarios and the full plan |
| 3 — Connect (optional) | An SOP or process-mining export in OneDrive or SharePoint, Teams workshop notes, or an enabled ticketing or ERP connector | The same, without uploading; sources named |

Column names do not need to match — "Case ID", "Activity", "Start Timestamp" and day-first dates are recognised.

## What you get back

A two-sentence bottom line and metric strip · current-state map · waste and failure points · the bottleneck with a chart · scored backlog with owner roles · future state with controls kept and a lead-time scenario · RACI · claims tested against the data · items needing sign-off · data readiness · three next best actions. About one screen (≤ 1,200 words).

## What this does that a prompt can't

- Same waste taxonomy, bottleneck rule and scoring formula every time.
- Tests what people said ("refunds take 3 days") against the data, showing both numbers.
- Finds what nobody mentioned: rework loops, approvals that never reject, skipped controls, batching.
- Exact numbers from a bundled script when Python is available; manual fallback otherwise.
- Never invents a cycle time; routes control and role changes to a named sign-off.

## What you can do next

Every answer ends with three **next best actions** you can click or paste:

- **Build the kickoff pack: slides + Teams post + Excel improvement tracker** — three drafts in one go.
- **Turn the backlog into a 4-slide improvement plan** or **Draft the future-state SOP**.
- **Show the impact if approvals drop to one step** · **Re-rank the backlog with risk weighted higher**.
- **Draft the data request for the event log** (when you started from notes).

Everything is a draft. Nothing is sent, posted or changed unless you confirm it in Copilot.

## Schedule

Not applicable. This skill is event-driven: run it when a process is reviewed or when a new export is ready.

## Tips

- Say the target ("cut it in half") to get a path-to-target line.
- Remove customer and employee names before uploading; IDs, steps and times are enough.

## Limits

- One process per run. Scenarios are first-order estimates, not forecasts.
- Touch time needs start and end times; causes of rework stay hypotheses without a reason field.
- It proposes control and role changes; the accountable people decide.
- Needs Microsoft Copilot (Premium). Not available in Copilot Chat (Basic) or tenants that use Information Barriers.
