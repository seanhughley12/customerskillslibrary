**Synthetic sample data — fictional company**

*Contoso · sample-new-hires.csv, sample-task-template.csv, sample-onboarding-tracker.csv, sample-licence-catalog.csv · as of Mon 4 Jan 2027 08:00 (sample clock) · 6 hires starting 11–25 Jan · Calculated: bundled script · You: HR coordinator (Assumption)*

**Bottom line:** 2 of 6 hires are not ready for day one: Elif's laptop was never ordered (latest start Wed 30 Dec, 5 days late) and Ben's background check finishes Thu 14 Jan, 3 days after Ben's Mon 11 Jan start. Order Elif's laptop today, let HR decide Ben's next step under its policy, and ask Noor to name a week-1 cover for Dev — each Needs your OK.

| Hires | 🔴 Not ready | 🟠 At risk | 🟢 On track | Red tasks | Amber tasks |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 6 | 2 | 3 | 1 | 2 | 7 |

**Data checks:** 7 rows → 6 hires (H-104 twice, same details, merged) · no tracker row for Elif's laptop (T06) · Carmen's "3D CAD professional" not in catalog (closest: 2D CAD viewer — not the same) · Noor (Dev's manager) away Mon 11–Fri 15 Jan, cover Not stated · Elif: no buddy named · Farah's workstation adjustment: HR holds the details.

### 1. Cohort readiness

| Hire | Role, site | Start | Call | Red / Amber | Top issue | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| Ben (H-102) | Quality technician, Riverside Plant | Mon 11 Jan | 🔴 Not ready | 1 / 1 | Background check ready Thu 14 Jan, after start | HR |
| Elif (H-105) | Customer service advisor, Remote | Mon 11 Jan | 🔴 Not ready | 1 / 2 | No laptop order; latest start passed Wed 30 Dec | Equipment |
| Dev (H-104) | Finance analyst, Northgate Office | Mon 11 Jan | 🟠 At risk | 0 / 1 | Manager away all of week 1; no cover named | Manager (Noor) |
| Aiko (H-101) | Maintenance planner, Riverside Plant | Mon 18 Jan | 🟠 At risk | 0 / 2 | Plant systems access and badge must start by Fri 8 Jan | IT access |
| Carmen (H-103) | Design engineer, Northgate Office | Mon 25 Jan | 🟠 At risk | 0 / 1 | 3D CAD professional licence not in catalog | IT access |
| Farah (H-106) | Warehouse lead, Riverside Plant | Mon 18 Jan | 🟢 On track | 0 / 0 | None | — |

Going well: Farah On track; all of Dev's day-one gate tasks done or on track (only the cover is missing).

### 2. At-risk items and back-schedule

| # | Hire (start) | Task (owner) | LT (days) | Latest start = S − LT | Status → projected | RAG |
| --- | --- | --- | ---: | --- | --- | --- |
| 1 | Elif (Mon 11 Jan) | Laptop shipped to home (Equipment) | 12 | 11 Jan − 12 = Wed 30 Dec | No tracker row → ready Sat 16 Jan if ordered today | 🔴 Red, 5 days late |
| 2 | Ben (Mon 11 Jan) | Background check (HR) | 10 | 11 Jan − 10 = Fri 1 Jan | Started Mon 4 Jan → ready Thu 14 Jan | 🔴 Red, 3 days late |
| 3 | Ben (Mon 11 Jan) | Safety kit (Equipment) | 5 | 11 Jan − 5 = Wed 6 Jan | Not started | 🟠 Amber, 2 days |
| 4 | Elif (Mon 11 Jan) | Buddy named (Manager) | 5 | 11 Jan − 5 = Wed 6 Jan | Not started | 🟠 Amber, 2 days |
| 5 | Dev (Mon 11 Jan) | Day-1 agenda and welcome (Manager) | 3 | 11 Jan − 3 = Fri 8 Jan | Not started | 🟠 Amber, 4 days |
| 6 | Aiko (Mon 18 Jan) | Plant systems access (IT access) | 10 | 18 Jan − 10 = Fri 8 Jan | Not started | 🟠 Amber, 4 days |
| 7 | Aiko (Mon 18 Jan) | Site badge and safety induction slot (Facilities) | 10 | 18 Jan − 10 = Fri 8 Jan | Not started | 🟠 Amber, 4 days |
| 8 | Elif (Mon 11 Jan) | Buddy intro booked (Buddy) | 2 | 11 Jan − 2 = Sat 9 Jan | Not started | 🟠 Amber, 5 days |
| 9 | Carmen (Mon 25 Jan) | Role licences (IT access) | Unknown | Cannot compute | 3D CAD professional not in catalog | 🟠 Amber, lead time unknown |

Latest start = start date − lead time. Red = latest start passed and not started, or projected ready (started + lead time) after the start date.

### 3. Actions this week by owner

| Owner | Hire | Action (Proposed) | Latest start | Yours / Needs your OK |
| --- | --- | --- | --- | --- |
| HR | Ben | Decide the next step under your background-check policy (ready 14 Jan, start 11 Jan) | Passed (Fri 1 Jan) | Needs your OK — start date |
| IT access | Aiko | Request plant systems access, standard profile | Fri 8 Jan | Needs your OK |
| IT access | Carmen | Ask the licence owner for a source and lead time for 3D CAD professional | Unknown | Needs your OK |
| Equipment | Elif | Order the laptop today; ask about expedited shipping or a loan laptop (Hypothesis) | Passed (Wed 30 Dec) | Needs your OK |
| Equipment | Ben | Issue the safety kit | Wed 6 Jan | Needs your OK |
| Facilities | Aiko | Request the site badge and a safety induction slot | Fri 8 Jan | Needs your OK |
| Manager — Paulo | Elif | Name a buddy | Wed 6 Jan | Needs your OK |
| Manager — Noor | Dev | Send the day-1 agenda and welcome | Fri 8 Jan | Needs your OK |
| Manager — Noor | Dev | Name a week-1 cover before Noor's leave | Fri 8 Jan | Needs your OK |
| Buddy — not named | Elif | Book the buddy intro once named | Sat 9 Jan | Needs your OK |

Human review: HR decides Ben's next step under its policy; this check reports timing only and does not judge check results.

### 4. First week — cohort starting Mon 11 Jan (Ben, Dev, Elif)

| Day | Slot | Item | Owner | Exceptions |
| --- | --- | --- | --- | --- |
| Mon 11 Jan | AM | Welcome and orientation; equipment handover and first sign-in | HR; IT access | Ben: start date pending HR decision · Elif: no laptop yet |
| Mon 11 Jan | PM | Manager welcome 1:1; site safety induction (only Ben) | Manager; Compliance training | Dev: Noor away, cover Not stated |
| Tue 12 Jan | AM, PM | Buddy intro (video call for Elif); team introductions | Buddy; Manager | Elif: buddy not named · Dev: cover Not stated |
| Wed 13 Jan | All day | Role training: core systems and processes | Manager | Dev: cover Not stated |
| Thu 14 Jan | AM | Mandatory e-learning: code of conduct, information security | Compliance training | — |
| Fri 15 Jan | PM | End-of-week check-in: questions and access gaps | Manager | Dev: cover Not stated |

### 5. 30/60/90 goals starter (Proposed — manager edits)

| Hire (role) | Day 30 — Learn | Day 60 — Contribute | Day 90 — Own |
| --- | --- | --- | --- |
| Ben (Quality technician) | Run routine inspections with a mentor | Log quality checks for one line | Own inspections for one line |
| Elif (Customer service advisor) | Handle standard cases with buddy review | Work the standard case queue | Own a queue; suggest one fix |
| Dev (Finance analyst) | Learn the reporting cycle and ledgers | Prepare one monthly report with review | Own the monthly report |
| Aiko (Maintenance planner) | Learn the work-order system and assets | Plan one area's weekly work | Own the weekly maintenance plan |
| Carmen (Design engineer) | Learn design standards and tools | Deliver one design change with review | Own design changes for one product |
| Farah (Warehouse lead) | Learn warehouse flows and safety rules | Lead one shift with support | Lead shifts; agree next goals |

All hires: mandatory training complete by Day 30. Goals describe the work, not the person.

### 6. Welcome message (draft — Needs your OK; not sent)

[Synthetic sample data — fictional]
Hi Dev, welcome to Contoso! We're looking forward to Monday 11 January. Please come to Northgate Office reception (level 2) at 09:00, where the HR team will meet you for orientation and your laptop handover. In your first week you'll meet your buddy Sanna and the finance team and start your core systems training. If anything comes up before then, just reply here.
Noor, Finance manager

Draft — Needs your OK; not sent.

**Data readiness**
Used: 4 sample files (7 hire rows, 72 tracker rows, 32 template rows, 8 licences); bundled script · Delivered: dates, status and calls Confirmed; recovery options Hypothesis · Missing: Dev's week-1 cover, Elif's buddy, the 3D CAD professional lead time · Would unlock: those two answers could move Dev and Carmen to On track.

**Next best actions**
- Draft the IT and equipment requests as one email
- Show Ben's full plan from day −10 to day 90
- Build the onboarding pack: tracker workbook + manager checklist doc + week-1 calendar holds
