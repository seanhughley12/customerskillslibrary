# Technology Change Readiness — quick start

**What it does:** turns readiness trackers, defect logs, cutover plans and status notes into a go-live call for a system change or rollout: criteria tested against targets, defects against exit criteria, the cutover timed on rehearsal actuals, the rollback checked, and a Proposed Go, Conditional go or Hold — marked "Needs your OK". Nothing is approved, sent or changed.

**When to use it:** at each readiness checkpoint, after a dress rehearsal, before the go/no-go meeting, and daily in the last two weeks.

## Try it

1. "Run the go-live readiness sample." *(a fictional Contoso CRM go-live, no files needed)*
2. "Score go-live readiness from these trackers." *(attach your files)*
3. Voice-style: "We go live on Monday — training's at seventy percent in one region and we haven't tested the rollback. Should we go or hold?"

## What to give it

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | A few sentences: the change, go-live date, and where each area stands (training %, open defects by severity, rehearsal, rollback) | A provisional call on default exit criteria, the gates you didn't mention marked Unverified, and the gaps marked "Not stated" |
| 2 Bring your work | Readiness tracker, defect export, cutover plan or runbook, status notes, your exit criteria | The full review, cited by criterion, defect and step, with every "it's green" tested |
| 3 Connected (optional) | Nothing extra, if Copilot can see those files in OneDrive or SharePoint | The same, from your live files |

A prior checkpoint (a column or last week's tracker) adds the trend and close-out projections.

## What you get back

A bottom line and a metric strip, claim checks, then: go/no-go call with options and the path to Conditional go · readiness by workstream · blocking gaps and whether each can close in time · defects against exit criteria · cutover and rollback · actions and "Needs your OK" · next best actions.

## What this does that a prompt can't

- **A fixed call rule:** Go, Conditional go or Hold from the gaps — not from a mood or a deadline.
- **Close-out projections:** each gap's rate since the last checkpoint tells you whether it will close before go/no-go; promises are shown beside the projection.
- **Rehearsal-timed cutover:** a forward pass over your plan's dependencies gives the real buffer and the point of no return.
- **Five-point rollback check:** documented, rehearsed, fits the window, backup restore tested, triggers and owners named.
- **Defect exit maths:** duplicates removed, "fixed – awaiting retest" counted open.
- **Claims tested:** "basically done" and "time to spare" are checked against the numbers, with both values shown.

## What you can do next

Every answer ends with three **Next best actions** (buttons or paste them):

- **Turn it into work:** "Build the go/no-go deck for Thursday's board".
- **Go deeper:** "What if the North region goes live a week later?" or "What if we extend the cutover window by 2 hours?"
- **Several at once:** "Build the go/no-go pack: deck + condition tracker + board email".

Everything is a draft; you confirm any send.

## Put it on a schedule

Ready-to-paste task text for the last two weeks before go-live:

"Run Technology Change Readiness in scheduled mode: daily readiness pulse for the <change name> go-live. Use the newest tracker, defect export and cutover plan in SharePoint > <project site> > Go-live readiness. Tell me what changed since the last run and what needs a decision before go/no-go."

Steps: run the prompt once in Copilot Chat → hover over it and select **Schedule this** → choose when and how often (weekdays 08:00) → **Save**. Results appear in your Chats list; manage them from the **Task** icon → **Scheduled** tab. Pause it after go-live.

You can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules per person, on web and desktop. An unreadable or stale file gives a three-line notice, never made-up results.

## Limits

- Works only from what you give it or Copilot can already see; it never approves, schedules or executes a change, or decides the rollback.
- People-side change readiness (awareness, sponsorship, resistance) and live incidents are separate skills.
- Default exit criteria are a starting point; use your own.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants using Information Barriers.
