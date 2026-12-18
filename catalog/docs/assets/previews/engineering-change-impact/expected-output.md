*Adventure Works Cycles · ECR-2027-014: FST-M6-12-ZN → FST-M6-12-SS · as of Wed 13 Jan 2027 08:00 plant time · requested effectivity Wed 24 Feb 2027 · Synthetic sample data — fictional company · Calculations: bundled script*

**Bottom line:** 🟠 Ready with conditions — the screw also sits in the MB-410 motor mount bracket, two levels down inside the DU-400 drive unit and missing from the ECR, and 24 Feb is not feasible because Litware Precision Components is ready only on 17 Mar, Fabrikam's 500/wk cannot cover 660/wk alone and validation ends 26 Feb. Recommend a serial cut-in effective Wed 17 Mar 2027 (TR-500 from serial 4771, CT-300 from 8366) with MB-410 added and the surplus old-screw orders cut; board decision: Needs your OK.

| Call | Assemblies affected (not on request) | Weekly usage | Recommended effectivity | Worst-case exposure |
|---|---|---:|---|---:|
| 🟠 Ready with conditions | 3 (1) | 660/wk | C — Wed 17 Mar 2027 | $5,347.20 |

### 1. Where-used impact

| # | Direct parent | Path | Level | Qty/assy | Part usage/wk | On request |
|---|---|---|---:|---:|---:|---|
| 1 | FA-120 Fender assembly | TR-500 > FA-120; CT-300 > FA-120 | 1 | 2 | 200 | Yes |
| 2 | RA-210 Rear rack assembly | TR-500 > RA-210 | 1 | 4 | 160 | Yes |
| 3 | MB-410 Motor mount bracket | TR-500 > DU-400 > MB-410; CT-300 > DU-400 > MB-410 | 2 | 3 | 300 | 🔴 No |

Extended quantity: TR-500 = 4 + 2 + 3 = 9; CT-300 = 2 + 3 = 5. Weekly usage = 40 × 9 + 60 × 5 = 660/wk (Confirmed).
MB-410 is fastened at the drive unit cell, whose work instruction would have stayed at the old torque. Not counted: FST-M5-10-ZN and FST-M8-16-ZN (similar numbers, different screws).

### 2. Inventory disposition

| Stock | Qty | Unit cost | Value (qty × cost) | Timing vs effectivity | Disposition | Cost if disposed |
|---|---:|---:|---:|---|---|---:|
| On hand (3,200 stores + 800 line-side) | 4,000 | $0.18 | $720.00 | Used up before 17 Mar | Use up | $0.00 |
| WIP RA-210 racks (4 each) | 90 (360 screws) | — | — | Cover 2.25 wk | Use as is | $0.00 |
| WIP MB-410 brackets (3 each) | 40 (120 screws) | — | — | Cover 0.4 wk | Use as is | $0.00 |
| PO-27014 Fabrikam | 3,000 | $0.18 | $540.00 | Due 22 Jan — before requested date | Keep 1,460; reduce by 1,540 — Needs your OK | $277.20 |
| PO-27031 Fabrikam | 5,000 | $0.18 | $900.00 | Due 26 Feb — after requested date | Cancel — Needs your OK | $900.00 |
| PO-27045 Litware | 4,000 | $0.18 | $720.00 | Due 5 Mar — after requested date | Cancel — Needs your OK | $720.00 |

Need to 17 Mar = 660 × 9.0 − 480 in WIP = 5,460 = 4,000 on hand + 1,460 from PO-27014. Worst case if no order can be cancelled: $1,897.20; best case: $0.00. The two late orders alone are 9,000 screws, $1,620.00.

### 3. Supplier impact

| Supplier | Share | Requalification | Ready date | vs requested | Capacity/wk | Action |
|---|---:|---|---|---:|---:|---|
| Litware Precision Components | 40% | PPAP level 3 | Wed 17 Mar 2027 | 21 days late | 400 | Ask whether 9 weeks can shorten |
| Fabrikam Fasteners | 60% | PPAP level 3 | Wed 17 Feb 2027 | 7 days early | 500 | Ask for 660/wk bridge capacity |

Ready by 24 Feb: 500/wk vs usage 660/wk → fail. Ready by 17 Mar: 900/wk → pass.

### 4. Effectivity options and recommendation

| Option | Effective date | Feasible | Scrap $ | Surplus orders $ | Delay $ | Worst case $ |
|---|---|---|---:|---:|---:|---:|
| A Date at requested | Wed 24 Feb 2027 | 🔴 No — 500/wk < 660/wk; validation expected 26 Feb | 93.60 | 2,160.00 | 0.00 | 2,253.60 |
| B Date at earliest feasible | Wed 17 Mar 2027 | 🟢 Yes — 900/wk ≥ 660/wk; validation expected 26 Feb | 0.00 | 1,897.20 | 3,450.00 | 5,347.20 |
| C Serial cut-in | Wed 17 Mar 2027 | 🟢 Yes — as B; serials tracked | 0.00 | 1,897.20 | 3,450.00 | 5,347.20 |
| D Use-up | Fri 2 Apr 2027 | 🟢 Yes — both suppliers ready by 17 Mar | 0.00 | 1,620.00 | 6,078.57 | 7,698.57 |

Delay = weeks after 24 Feb × $1,150 a week (ECR finance estimate, Assumption). Use-up = (4,000 + 3,000 + 480) ÷ 660 = 11.33 weeks → Fri 2 Apr 2027.

**Recommended (Proposed):** C — serial cut-in effective Wed 17 Mar 2027, TR-500 from serial 4771 and CT-300 from 8366: the lowest feasible cost, tied with B, and serials tell service which bikes have stainless screws. Board decision: Needs your OK.
Phasing one bike first is not practical: FA-120, DU-400 and MB-410 are shared by both bikes and would need temporary part numbers.

### 5. Documents to update and validation

| Item | Type | Rev now | Action | Owner role |
|---|---|---|---|---|
| DWG-FA-120, DWG-FST-M6-12, DWG-MB-410 | Drawing | D, C, A | New screw callout and 8.5 N·m torque; supersede the part drawing | Design engineering |
| DWG-RA-210 | Drawing | C | Same change on rev C (BOM cites rev B — correct the BOM) | Design engineering |
| SPEC-PUR-FST-M6 | Purchase specification | B | Supersede | Purchasing |
| WI-FA-120-020, WI-MB-410-010, WI-RA-210-030 | Work instruction | 2, 3, 4 | Torque 10.0 → 8.5 N·m with lubricant; no mixed bins | Manufacturing engineering |
| CP-FA-120, CP-MB-410, CP-RA-210 | Control plan | 1, 2, 2 | Update torque characteristic | Quality engineering |
| SM-CT-300, SM-TR-500 | Service manual | 2, 3 | Update torque table and part number | Service and aftermarket |
| FST-M6-12-SS drawing and specification | New | — | Create | Design engineering |
| Torque-tension, 720 h salt spray, first article | Validation | — | Expected Fri 26 Feb (lab estimate) — gates the date | Quality engineering |
| PPAP level 3, both suppliers | Validation | — | Expected 17 Feb and 17 Mar (stated lead times) — gates the date | Supplier quality |
| Galvanic check, RA-210 and MB-410 | Validation | — | Stainless screws in aluminium parts (Hypothesis) | Design engineering |

13 documents change plus 2 new; DWG-DU-400 is unchanged (it cites MB-410, not the screw).

### 6. Sign-off list and decision

| Role | Signs for | Status |
|---|---|---|
| Change coordinator | ECR record and serial cut-in | Pending |
| Design engineering | Drawings, material, galvanic check | Pending |
| Manufacturing engineering — rack and fender | WI-RA-210-030, WI-FA-120-020 | Pending |
| Manufacturing engineering — drive unit cell | WI-MB-410-010 (not on the ECR) | Pending |
| Quality engineering | Control plans and validation | Pending |
| Supplier quality | PPAP at Fabrikam and Litware | Pending |
| Purchasing | PO-27014, PO-27031, PO-27045 | Pending |
| Production and materials planning | Use-up, bin segregation, cut-in | Pending |
| Finance | +$8,236.80 a year | Pending |
| Service and aftermarket | Service manuals | Pending |

Request: RA-210 and FA-120 affected · Data: also MB-410 · Partly supported. Request: +$4,490 a year · Data: 660 × 52 × $0.24 = $8,236.80 · Not supported, and above the $5,000 finance threshold (Assumption).
Decision for the change board (Needs your OK): approve option C effective Wed 17 Mar 2027 with conditions 1 add MB-410 and its documents, 2 both PPAPs and validation complete by 17 Mar, 3 reduce PO-27014 to 1,460 and cancel PO-27031 and PO-27045, 4 correct the BOM to DWG-RA-210 rev C.

**Data readiness**
Used: the six sample files (ECR, BOM, build plan, inventory, suppliers, document register); bundled script.
Delivered: where-used, stock, options and documents Confirmed from the data; delay cost from the ECR estimate (Assumption); galvanic risk Hypothesis.
Missing: cancellation terms for the three orders, Fabrikam bridge capacity, spare-parts demand.
Would unlock: an earlier Litware PPAP date or a Fabrikam bridge could bring the date forward.

**Next best actions**
- Draft the supplier requalification requests for Fabrikam and Litware
- What if Fabrikam supplies 660 a week from 17 Feb?
- Build the change pack: impact workbook + change board deck + sign-off email
