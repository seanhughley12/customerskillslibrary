*Wide World Importers parcel service · late deliveries · Mon 4 Jan – Sun 28 Mar 2027, as of Mon 29 Mar 2027 09:00 · Synthetic sample data — fictional company · Calculations: bundled script*

**Bottom line:** 🔴 Recurring and rising — contain now — late deliveries rose from 0.28% to 0.72% of shipments, concentrated in Columbus DC batch 4 since the week of 15 Feb (top hypothesis: the new 16:00 collection leaves batch 4, packed by 16:30, for the next day; pickup timestamps confirm). Release batch 4 earlier or book a later collection now (Needs your OK); a carrier claim is the transport manager's call and the data do not support one.

| Onset | Rate last week vs baseline | Pinpoint | Repeat customers |
| --- | --- | --- | --- |
| Week of 15 Feb (CH-03) | 0.73% vs 0.28% (2.6×) | Columbus DC × B4: 63.5% of incidents, 8.7% of volume | 31 (18 mostly in the pinpoint) |

### 1. Problem statement (is / is not)

| Dimension | Is | Is not | So what |
| --- | --- | --- | --- |
| What | Late deliveries, 208 in six weeks | Transit: on time at ship 60 → 60 | Before handover |
| Where | Columbus DC batch 4: 132 of 208 | Reno DC 0.30% → 0.29%; Columbus B1–B3 0.26% → 0.29% | One batch, one site |
| When | Week of 15 Feb onward | 4 Jan – 14 Feb: 0.25–0.31% | CH-03 week |
| Stage | Shipped late: 130 of 132 in pinpoint | Outside it: 19 of 74 → 18 of 76 | Missed collection |
| How much | 0.73% last week; 31 repeat customers | Baseline 0.28% | Persisting |

Claim: "… more than doubled since we moved to Northwind Parcel" (operations manager) → size 0.28% vs 0.72% → Supported; cause Reno, same carrier, 0.30% vs 0.29% → Not supported.
Claim: "Most … tickets are coded carrier delay" (customer service lead) → 51.6% vs 88.8% after CH-04's default → Not supported as evidence.
Claim: "The batch 4 team can't keep up" (shift supervisor) → Not testable on people → process question: B4 packing capacity (H3; same schedule and volume: 0.24% before vs 5.26%).
Claim: "We collect at 16:00 every day … on time" (carrier account manager) → Consistent with the data — pickup scan times not in the export.
Code check: "Carrier delay" 51.6% of records reported before CH-04 (1 Mar) vs 88.8% on or after; 98 of those 142 were late at ship by the dates

### 2. Timeline and stratification

Incidents by week (4 Jan → 22 Mar): 14 · 12 · 15 · 13 · 14 · 12 · 31 · 34 · 36 · 34 · 38 · 35
Onset: week of Mon 15 Feb 2027 — 0.64% vs UCL 0.51% (baseline 0.28%); last normal week Mon 8 Feb 2027; above the baseline in all 6 weeks since

| Dimension = category | n before → after | Volume share after % | Lift | Rate before → after % | Share of increase % | Verdict |
| --- | --- | ---: | ---: | --- | ---: | --- |
| Warehouse = Columbus DC | 40 → 170 | 54.2 | 1.5 | 0.26 → 1.09 | 101.6 | Concentrated · carries |
| Pick batch = B4 | 12 → 135 | 15.4 | 4.2 | 0.27 → 3.04 | 96.1 | Concentrated · carries |
| Delay stage = late at ship | 20 → 148 | n/a | n/a | n/a | 100.0 | Share only · carries |
| Carrier = Northwind Parcel | 0 → 208 | 100.0 | 1.0 | n/a → 0.72 | 162.5 | Time-confounded |
| Warehouse = Reno DC | 40 → 38 | 45.8 | 0.4 | 0.30 → 0.29 | −1.6 | Comparison |

Tie: 300 records − 12 duplicates = 288 incidents; baseline 80 (6 weeks) + after onset 208 (6 weeks) = 288
Pinpoint: warehouse=Columbus DC × pick_batch=B4 — 132 of 208 after-onset incidents (63.5%) on 8.7% of volume (lift 7.3); rate 0.24% → 5.26%; 98% of the increase
Confounded: carrier=Northwind Parcel — 100% of after-onset incidents, 0% before; changed with time, never rank on it
Repeats: 31 customer_id values with ≥ 2 incidents within 30 days (162 incidents); 18 mostly in the pinpoint; 34 before de-duplication

![Weekly late-delivery rate with baseline limit, onset and logged changes](timeline-chart.png)

### 3. Hypotheses

| # | Hypothesis (mechanism; event, date) | T / Is / Is-not = score | Evidence for | Evidence against | Confirming test (pass/fail) |
| --- | --- | --- | --- | --- | --- |
| H1 | 16:00 collection leaves Columbus B4 (packed by 16:30) for next day; CH-03, 15 Feb | 2 / 2 / 2 = 6 | Onset week; 130 of 132 shipped late; Reno B4 (packed 15:30) 0.31% → 0.16% | Pickup times not in the export | Two weeks of B4 pack and pickup times: ≥ 80% packed after 16:00 confirms |
| H2 | Northwind Parcel slower in transit; CH-03, 15 Feb | 2 / 1 / 0 = 3 | Same week as the onset | Transit 2.37 → 2.29 days; Reno 0.30% → 0.29%; split confounded with time | Carrier scans: ≥ 0.3 day slower confirms |
| H3 | Columbus B4 packing capacity short (supervisor claim as process) | 0 / 2 / 0 = 2 | Pinpoint is B4 | Same schedule and volume (2,486 vs 2,511) at 0.24% before 15 Feb | Pack-complete times before vs after 15 Feb |

Also scored: H4 WMS upgrade CH-02 1/1/0 = 2 — Not supported (8 Feb week 0.25%; B1–B3 0.26% → 0.29%); H5 cartons CH-01 1/1/0 = 2 — Not supported (two normal weeks after it).

### 4. 5 whys and fishbone

Why 1: Orders arrive late because they ship late — Confirmed (late at ship 20 → 148; on time 60 → 60).
Why 2: They ship late from Columbus DC batch 4 — Confirmed (132 of 208 on 8.7% of volume).
Why 3: Batch 4 packs until 16:30; collection moved to 16:00 on 15 Feb — Confirmed (notes, CH-03; Reno B4, packed by 15:30, 0.31% → 0.16%).
Why 4: The change went live without re-timing the batch plan — Hypothesis.
Evidence stops here — test: review the CH-03 checklist (not shared).

| Bone | Items (status — evidence) |
| --- | --- |
| Process & method | B4 packs until 16:30, collection 16:00 — Supported (H1) |
| Systems & tools | WMS upgrade CH-02 — Not supported (B1–B3 flat) |
| Suppliers & inputs | Northwind transit, cartons CH-01 — Not supported (2.37 → 2.29 days) |
| Policies & handoffs | Carrier-change checklist lacks batch timing — Untested (not shared); B4 staffing plan — Untested (no data) |
| Measurement & data | CH-04 code default — Supported (51.6% → 88.8%); 12 duplicates — Supported |
| Demand & environment | Volume flat, 4,767–4,837 per week — Not supported |

### 5. Root cause, containment and fixes

Probable root cause (Hypothesis until the timestamp test passes): collection moved to 16:00 without re-timing Columbus batch 4, packed until 16:30.
Contributing: "Carrier delay" default hid the pattern (98 of 142 shipped late); 12 duplicates inflated counts; 18 repeat customers use batch 4.

| # | Action | Type | Owner (role) | When | Approval |
| --- | --- | --- | --- | --- | --- |
| 1 | Release batch 4 an hour earlier, or book a 17:30 collection | Containment | DC manager; transport manager | This week | Needs your OK |
| 2 | Daily at-risk B4 orders list for repeat customers | Containment | Customer service lead | This week | Needs your OK |
| 3 | Compare B4 pack and pickup times, two weeks | Confirming test | Transport analyst | This week | — |
| 4 | Re-time the batch plan or collect later | Permanent fix | Transport manager | After action 3 | Needs your OK |
| 5 | Add batch timing to the carrier-change checklist; drop the code default | Prevent recurrence | Transport manager; service lead | This month | Needs your OK |

For people to decide: batch time or collection cost (DC, transport managers); carrier claim (commercial owner; not supported); credits (customer service lead); no disciplinary or individual finding — the method does not assess people.

### 6. Verification plan

| Metric | Baseline | Target | Now |
| --- | --- | --- | --- |
| Weekly late-delivery rate | 0.28% | Below 0.51% for 4 weeks | 0.73% |
| Columbus B4 rate | 0.24% | ≤ 0.48% for 4 weeks | 5.16% last week |
| Shipped-late share of incidents | 25% | ≤ 25% | 71% |
| Repeat customers | — | No new one in 30 days | 21 active |

**Data readiness**
Used: four sample files; 12 duplicates removed (email and portal copies): INC-27029, 27100, 27131, 27133, 27138, 27149, 27164, 27167, 27178, 27179, 27204, 27249; bundled script.
Delivered: Confirmed — onset, pinpoint, stage, ruled-out claims; Hypothesis — H1, root cause.
Missing: pickup scan and pack-complete times (confirm H1); CH-03 checklist; customer credits Not stated.
Would unlock: timestamps confirm or kill H1.

**Next best actions**
- Build the RCA pack: report + evidence workbook + review invite
- Plan the confirmation test for the Columbus batch 4 hypothesis
- Draft the containment request to the Columbus DC manager
