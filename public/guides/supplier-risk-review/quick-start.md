# Supplier Risk Review — Quick start

**What it does:** a recurring supplier risk review. Every supplier gets six factor scores with fixed thresholds (delivery and quality trends, financial signals from your own data, concentration and single source, site hazard, contract and certificate expiry) and a tier: 🔴 Act now, 🟠 Watch or 🟢 Monitor. Single-source parts get weeks of stock vs time to qualify a second source. You also get what changed since the last review and owned mitigation actions.

**Use it for:** the monthly risk review, a weekly watchlist, or a notice that needs a response. For category managers, buyers, supplier quality engineers and supply-chain risk managers.
**Not for:** awarding suppliers, levelling quotes, negotiation, carrier selection or sanctions screening.

## Try it

1. **Sample:** "Run Supplier Risk Review on the sample."
2. **Voice-style:** "Which of our single-source suppliers should worry us most? The fork supplier is down to about 83% on time and we only have three weeks of forks."
3. **Your data:** upload your supplier list, scorecard export and part map: "Rate our top 40 suppliers and show what changed since last month."

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 — Start now | A few suppliers with what you know: on-time %, defects, spend, single source, certificate date, a notice | Provisional scores, tiers and actions |
| 2 — Bring your work | Supplier list with spend; optional monthly delivery and quality counts, part map with stock and usage, notices, last register | The full review, with change since last time |
| 3 — Connect (optional) | The same files in OneDrive or SharePoint, supplier mail, or an enabled ERP or quality connector | The same without uploading; needed for schedules |

Messy column names ("Vendor ID", "OTD %", "Cert exp") are recognised.

## What you get back

Bottom line, metric strip, Act now and Watch register, what changed, single-source cover, notes checked against data, a mitigation plan with owner roles and Proposed dates — about one screen.

## What this does that a prompt can't

- **Fixed thresholds and weights:** the same data gives the same tiers every month.
- **Overrides:** an expired certificate, a stressed single source or several financial signals means Act now, even with a low average.
- **Cover math:** weeks of stock vs qualification time, the gap, the buffer in units and the products affected.
- **Claims tested against data:** "back on track" never lowers a score.
- **Tie lines and data checks** (duplicates, missing months, low data); a bundled script with a manual fallback.
- **Safe financial wording:** signals go to finance; no insolvency conclusions.

## What you can do next

Every answer ends with three clickable **next best actions**, for example:

- **Build the risk review pack: register workbook + leadership email + Teams post**
- **Stress test Fabrikam Composites stopping for 16 weeks** (on the sample)
- **Draft the finance review note for Northwind Metals** (on the sample)

Everything is a draft marked "Needs your OK" where it changes someone else's work; nothing is sent.

## Put it on a schedule

Monthly refresh (first Monday, 08:00), replacing the folder:
"Run Supplier Risk Review in scheduled mode on SharePoint > Procurement > Supplier risk. Monthly refresh: what changed since the last review, which suppliers are Act now, and what must happen this month."

Optional weekly watchlist (Mondays):
"Run Supplier Risk Review in scheduled mode on SharePoint > Procurement > Supplier risk. Weekly watchlist: new notices, expiries within 30 days and Act now changes."

1. Run the task text once in Copilot Chat.
2. Hover over the prompt and select **Schedule this**.
3. Choose when and how often, then **Save**.
4. Results appear in your Chats list, bolded with an icon.
5. Manage from the Task icon → **Scheduled** tab: Run now, Edit schedule, Pause, Delete.

Good to know: you can schedule this in Copilot; check the first scheduled run's output. Up to 10 active and 50 total schedules; web and desktop. Keep the exports and last register in the folder (scheduled runs can't use uploads). A missing or stale export gives a three-line notice; a quiet month, a short all-clear.

## Limits

- Financial risk and site hazard come only from your data; no credit rating or hazard-map lookup.
- Thresholds and weights are defaults; tell it yours.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence.
