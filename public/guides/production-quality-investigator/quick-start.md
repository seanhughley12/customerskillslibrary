# Production Quality Investigator — quick start

Skill for Microsoft 365 Copilot Chat · Manufacturing & Engineering · version 0.9.1 (release candidate)

## What it does

Turns your defect log, measurement data and change log into an investigation you can defend in an 8D review: status call, is / is not problem statement, Pareto by count and by cost of poor quality, control charts by fixture with the onset dated, Cp/Cpk with sample-size caveats, every logged change scored as a hypothesis with its confirming test, containment apart from permanent fixes, a suspect-parts count and an 8D starter.

## When to use it

Scrap or rework has jumped, a dimension is drifting, a complaint needs an 8D, or you want a Monday quality pulse. Not for full experiment design, certifying parts, regulatory submissions or first response at the line.

## Try it — three ways to ask

1. **Try it now:** "Run Production Quality Investigator on the sample. Find what is driving the bore scrap, test the change events and give me containment, corrective actions and an 8D starter."
2. **With your data:** attach the defect export, measurements and change log — "Run an 8D on this scrap spike."
3. **Say it:** "Why has scrap doubled on line 4 since the maintenance last week?"

## What to provide

| Level | Give it | You get |
|---|---|---|
| 1 Start now | Typed counts, a pasted table, or nothing (sample) | Pareto, provisional status, hypotheses from changes you mention |
| 2 Bring your work | Defect log, measurements (with time and fixture), production counts, cost rates, change log — CSV, TSV or XLSX | The full investigation |
| 3 Optional | A SharePoint or OneDrive folder of QMS or MES exports, or an enabled connector | The same; needed for scheduled runs |

## What you get back

Status and metric strip, then: problem statement with claims tested, Pareto and COPQ, signals and capability (with a chart when Python is available), ranked hypotheses with a measurement gate, actions with the decisions for people, and an 8D starter.

## What this does that a prompt can't

- Dates the **onset** (first point of the run), not just the alarm, so a change made between the two is not blamed.
- Scores every change on timing, is / is not fit and mechanism, tested against a sister fixture that did not move.
- Applies fixed formulas and rules: Cp, Cpk, Pp, Ppk, no Cpk under 30 values, Ppk when the process is moving.
- Checks the data first (duplicates, entry errors, missing cost rates) and tests claims in your notes against the numbers.
- Never blames a person; release, hold, notification and recall stay with your quality manager.
- A bundled script makes the numbers exact; a manual method covers chats without Python.

## What you can do next

Every answer ends with three **Next best actions** — click one or paste it in the same chat:

- **Build the 8D pack: investigation doc + data workbook + review invite**
- **Post the containment alert to the Cell 3 Teams channel**
- **Plan the confirmation tests for the top two hypotheses.**

Everything is a draft, and anything that changes someone else's work is marked "Needs your OK".

## Put it on a schedule

Task text (replace the folder), Mondays 07:00:
"Run Production Quality Investigator in scheduled mode on SharePoint > Quality > Cell 3 weekly exports. Monday quality pulse: what changed last week, new or continuing signals, and what needs action this week."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list; manage them from the Task icon → **Scheduled** tab.

Good to know: needs a Microsoft Copilot license; up to 10 active and 50 total schedules; web or desktop. A scheduled run can't use uploads, so keep exports in the named folder. An unreachable folder gives a three-line notice. Whether scheduled tasks use installed skills is not yet documented by Microsoft — test T-S1 checks it.

## Limits

- It reads data; confirming tests are for people at the machine.
- Capability needs 30 or more values in time order; the 1.33 target and 20-subgroup baseline are defaults you can change.
- COPQ covers internal scrap and rework at the rates you give.
- Needs Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants with Information Barriers.
