# IT Investment Prioritizer — quick start

Microsoft 365 Copilot Chat skill · IT collection

## What it does

Ranks your IT demands inside a fixed budget and your teams' capacity: verified mandatory items first, everything else scored on a stated 1-5 rubric, hidden dependencies found, and the ranking walked into the money and the team days. You get a cut line, why each demand is funded, deferred or stopped, the limit that really binds, and what moves if the budget changes. Not for choosing technology options or vendors, deciding one investment, or building a business case.

## When to use it

Portfolio planning with more requests than money or people, or "what if the budget is cut 10%?".

## Try it — three ways to ask

1. **Try it now:** "Run IT Investment Prioritizer on the sample — rank the 2027 IT demands within the budget and team capacity, show the cut line and what moves if the budget changes."
2. **With your file:** attach your demand register (plus team capacity if you have it): "Rank these 25 IT requests within a 4 million budget."
3. **Say it out loud:** "We've got four million for change next year and the data team has nine hundred days — which projects should we stop to fund the ERP upgrade?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Demands with a cost each, and a budget — or the sample | Rubric scores (Assumption), ranking, cut line |
| 2 Bring your work | Demand register (CSV or Excel); optional capacity, notes, last decisions | Full answer |
| 3 Optional | A register in SharePoint or OneDrive | Same answer; needed for scheduled runs |

## What you get back

A two-sentence bottom line, metric strip, funded portfolio with tie lines, what sits below the cut line and what would move it, dependency and data checks, ±10% scenarios, and decisions marked "Needs your OK".

## What this does that a prompt can't

- A fixed rubric and weights that must sum to 100%: same register, same cut line.
- Tests "mandatory" claims and caps value scores with no stated benefit.
- Finds hidden dependencies; never funds a project without its prerequisite.
- Checks team days as well as money, so it shows when a team is the real limit.
- A bundled script with a manual fallback; tie lines must add up.

## What you can do next

Every answer ends with three **Next best actions** (often shown as buttons) that reuse the answer:

- **Build the steering pack: deck + portfolio workbook + sponsor email drafts**
- **Which projects should we stop to fund D-14?** (on the sample)
- **Add 150 Data & Integration days and 10% budget — what moves?**

Everything is a draft; you confirm any send or post in Copilot's own flow.

## Put it on a schedule

Task text for a **quarterly re-rank on the first business day of the quarter** (replace the location):

"Run IT Investment Prioritizer in scheduled mode on the newest demand register export in SharePoint > IT Portfolio > Demand register. Quarterly re-rank: what changed since the last decisions, where the cut line sits now, and what the steering committee must decide."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often (quarterly, first business day, 08:00), then **Save**.
4. Results appear in Chats, bolded with an icon; manage them from the Task icon → **Scheduled** tab.

You can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web and desktop. Keep the register (with a last-decision column), capacity and notes in the folder — scheduled runs can't use uploads. A missing or stale register gives a three-line notice; a quiet quarter, a short all-clear.

## Limits

- Scores are judgements; sponsors confirm them. Close calls are flagged.
- One plan period and total team days; no cash-flow phasing, NPV or weekly schedule.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
