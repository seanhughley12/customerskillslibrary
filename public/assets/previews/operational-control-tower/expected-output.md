_Synthetic sample data — fictional company · Adventure Works Manufacturing · Riverside Plant (L1–L4) and DC East · As of Mon 14 Dec 2026 07:00 · Horizon 72 h · Sources: 6 sample files · Mode: Sample · Script_

**Bottom line:** $858.5K across 70 orders (14 Tier A) is past due or will miss its promise in the next 72 h; Line 3's bearing failure ($409.9K) and Contoso Express's missed pickups at DC East ($184.6K) are 69.2% of it. Approve two moves by 10:00 — Line 3's AX-100 work to Lines 1–2 and Northwind Freight's extra trucks — to put $217.6K back on time; quality rules on lot 4471 (7 orders, $95.8K) at 10:00.

| OTIF 7-day | Past-due orders | Throughput vs plan | Quality holds | At-risk value (72 h) |
| --- | --- | --- | --- | --- |
| 🔴 Off track 88.6% | 🔴 Off track 23 | 🟠 Watch 91.0% | 🟠 Watch 7 | 🔴 Off track $858.5K |
| ≥ 95% · week before 95.8% | ≤ 5 · yesterday 19 | ≥ 95% · L3 70.0%, L4 84.3% | ≤ 2 · yesterday 0 | ≤ $100K · yesterday $410.9K |

OTIF = 310 ÷ 350 shipped (7–13 Dec); throughput = 9,555 ÷ 10,500 units. Due 17:00 and 24 h lead time: **Confirmed** (shift notes · Standing rules).

### 1. Priority queue

9 P1 · 47 P2 · 14 P3. All P1, then the top P2; full list on request.

| Order | Customer (tier) | Due | Value | Blocker · score | Action (**Proposed**) |
| --- | --- | --- | --- | --- | --- |
| SO-42531 | Wide World Importers (A) | Sat 12 Dec · late | $26,450 | Line 3, DX-400 · 12 | Re-promise; earliest ship Thu 17 Dec |
| SO-46865 | Wide World Importers (A) | Mon 14 Dec | $35,600 | Line 3, DX-400 · 12 | Re-promise; earliest ship Thu 17 Dec |
| SO-44625 | Northwind Traders (A) | Mon 14 Dec | $30,000 | Lot 4471 hold · 12 | Ships today if released at 10:00 |
| SO-48569 | Northwind Traders (A) | Fri 11 Dec · late | $16,800 | Contoso Express · 11 | First on Monday's Northwind Freight truck |
| SO-48495 | Northwind Traders (A) | Mon 14 Dec | $33,100 | Line 3, AX-100 · 10 | Re-promise; no line can finish by 17:00 |
| SO-43111 | Wide World Importers (A) | Tue 15 Dec | $32,250 | Line 3, AX-100 · 10 | Move to L1/2 now → on time |
| SO-48901 | Northwind Traders (A) | Sun 13 Dec · late | $14,450 | Line 3, AX-100 · 9 | Re-promise; earliest ship Thu 17 Dec |
| SO-48949 | Wide World Importers (A) | Mon 14 Dec | $24,950 | HX-200 castings · 9 | First late order in Tuesday's castings → ships Wed |
| SO-45807 | Northwind Traders (A) | Wed 16 Dec | $36,600 | Line 3, AX-100 · 9 | Move to L1/2 → on time |
| SO-42074 | Wingtip Toys (B) | Fri 11 Dec · late | $13,450 | HX-200 castings · 8 | Waits for Friday's castings → Sat 19 Dec |

Score = value + tier + urgency + penalty points, e.g. SO-42531 = 3 + 3 + 4 + 2.

### 2. What's driving the risk

![What's driving the risk — at-risk value by cause with cumulative share](pareto-chart.png)

| Cause (source) | Orders | At-risk value | Already missed | Tier A | Cumulative |
| --- | --- | --- | --- | --- | --- |
| Line 3 down, bearing (EV-2041) | 28 | $409.9K | $73.1K | 9 | 47.7% |
| Contoso Express no-shows, DC East (EV-2038) | 19 | $184.6K | $85.3K | 2 | 69.2% |
| HX-200 castings short (EV-2033) | 11 | $129.8K | $38.2K | 1 | 84.4% |
| Quality hold lot 4471 (EV-2042) | 7 | $95.8K | $14.6K | 2 | 95.5% |
| No blocker recorded | 5 | $38.5K | $33.7K | 0 | 100.0% |
| **Total** | **70** | **$858.5K** | **$244.8K** | **14** |  |

Values rounded; totals tie on exact values. **Hypothesis:** Line 3 was failing before 02:10 — it ran 70.0% of plan last week after a vibration alarm on Thu 10 Dec (EV-2036). Root cause is outside this skill.

### 3. Recommended interventions

| Cause | Recommended move (**Proposed**) | Trade-off: time · cost · risk | Owner · by when | Value protected |
| --- | --- | --- | --- | --- |
| Line 3 | Move the 7 AX-100 orders due Tue–Wed to L1/2: 1,285 of ~1,500 frames. Re-promise 7 DX-400 orders ($106.6K; DX-400 runs only on L3) and 14 late or Monday orders ($185.1K). | Today · L2 2nd-shift overtime (rate not stated); AX-100 work due Fri+ slips · needs the 12% absence backfilled | Production planner; plant manager approves · 09:00 | $118.2K, 7 orders (2 P1) |
| Contoso Express | Northwind Freight: 2 trucks Mon (13 orders), 2 Tue (6 orders); 19 of ~40 slots. Contoso gives no recovery date. | Same day · +12% on standard rate (base not stated) · new carrier | DC East dispatcher; logistics manager approves · 10:00 | $99.4K, 11 orders; $85.3K late orders recovered |
| HX-200 castings | Tuesday's ~734 castings (60% of 1,224; ready Wed 10:00): first the 6 orders still savable (496), then SO-48949 and SO-42643. 7 orders wait for Friday → re-promise Sat 19 Dec. | Tuesday · no added cost · relies on Friday's delivery | Materials planner · 12:00 | $29.3K, 2 orders (+$39.3K due Thu–Fri); $32.3K ships Wed, late |

Together: $246.8K of the $613.7K not yet due goes back on time. Rejected: waiting for Contoso (no date); Line 3 overtime after restart (Tue 20:00 + 24 h = Wed 20:00, after Wednesday's cut-off).

### 4. Escalations and decisions needed

- **Lot 4471 release or hold** — plant quality manager, 10:00 lab result. Released: 7 orders ship on Northwind Freight or Litware, 6 on time ($81.2K). Held: no replacement DX-400 until Line 3 is back (ready Wed 20:00 at best); re-promise all 7. No release recommendation from this skill.
- **Line 3 restart time** — maintenance lead, 09:00. Event log Tue 12:00 vs shift notes about Tue 20:00; the bearing arrives 14:00, so 12:00 cannot be right. Used 20:00; 6 orders ($101.4K) depend on it.
- **Spend** — plant manager: L2 overtime and deferring AX-100 work due Fri+ (09:00). Logistics manager: Northwind Freight +12% (10:00).
- **Tier A customers** — customer-service lead, before 12:00, after the 10:00 decisions: Wide World Importers 8 orders ($195.9K, 4 P1); Northwind Traders 6 orders ($161.0K, 5 P1).
- **Safety** — nothing to decide: no injuries; Line 3 locked out until maintenance signs off.

### 5. Next 72 hours, what changed, what's working

| Day | Open due | At risk | At-risk value | Main drivers |
| --- | --- | --- | --- | --- |
| Past due | 23 | 23 | $244.8K | Contoso 8, Line 3 6, HX-200 4, no blocker 4 |
| Mon 14 Dec | 30 | 20 | $239.6K | Line 3 8, Contoso 5, QA 3, HX-200 3 |
| Tue 15 Dec | 30 | 16 | $211.3K | Line 3 8, Contoso 4, QA 2, HX-200 2 |
| Wed 16 Dec | 32 | 11 | $162.8K | Line 3 6, HX-200 2, Contoso 2, QA 1 |

- **Watchlist (due Thu–Fri, same blockers):** Line 3, 8 orders ($77.5K) — at risk if Line 3 is not back by Wed 17:00. HX-200, 4 orders ($39.3K) — already miss on Friday's delivery unless Tuesday's castings go to them (as above).
- **Gating items:** Line 2 2nd-shift staffing (12% absent) gates the Line 3 move; SO-49352 sits on Line 3 with no promise date.
- **Since Sun 07:00:** 38 new ($520.6K; Line 3 25, QA hold 7; 6 new P1) · 6 resolved ($73.0K, shipped Sunday) · 14 worse ($137.9K; 5 newly past due; SO-48949 now P1) · 13 still past due ($149.2K).
- **What's working:** Lines 1–2 at 104.0% of plan — the capacity behind the Line 3 move; Litware Logistics back on schedule (EV-2037 closed); 45 of 92 orders due Mon–Wed on track.

### 6. Stand-up brief

1. $858.5K, 70 orders at risk through Wednesday; OTIF 88.6%; past due 19 → 23.
2. Line 3 back about Tue 20:00: AX-100 to L1/2 today, DX-400 re-promised.
3. DC East: Northwind Freight trucks Mon–Tue once +12% is approved.
4. Decisions: 09:00 Line 3 time and overtime · 10:00 freight and lot 4471 · 12:00 Tier A calls.
5. Watch: Tuesday castings, L2 staffing, Line 3 orders due Thu–Fri.

**Data checks**
- 207 rows → 205 orders: SO-48551 duplicated (counted once); SO-48363 kept as Shipped (latest).
- 4 open orders lack a promise date ($52.2K), excluded; SO-49352 is on Line 3.
- 6 stale (> 48 h), 4 of them at risk; **Hypothesis:** SO-43275 and SO-45967 shipped without a scan.
- 0 impossible statuses.
- Conflict: Line 3 recovery (section 4); on 12:00 the total would be 64 orders, $757.1K.

**Data readiness**
- Used: all 6 sample files (orders Mon and Sun, targets, events, 14-day KPIs, shift notes).
- Delivered: KPIs, queue, causes, value-protected actions, escalations, outlook, change.
- Missing: freight base rate, overtime cost, customer acceptance of partials, 4 promise dates.
- Would unlock: cost against value per move; split shipments for HX-200.

**Next best actions**
1. Build the stand-up pack: 3 slides + Teams post + escalation emails
2. Re-run with Line 3 back at noon today
3. Draft the note to Wide World Importers
