_Synthetic sample data — fictional company (Litware Logistics) · As of Tue 5 Jan 2027 07:00 · Floor 12% (Assumption) · Sources: sample-open-loads.csv (61 rows), sample-open-loads-previous.csv (Mon 07:00), sample-lane-signals.csv, sample-desk-notes.txt · Mode: Sample · Script_

**Bottom line:** Cover LW-50417 first — Northwind Traders' Fresno → Seattle reefer picks up at 10:00 with no carrier and carries the board's best GP ($1,150, 28.9%) — then push Fresno → Seattle, Chicago → Atlanta and Salinas → Denver, which hold $6.3K of the $11.7K expected GP still to cover. Laredo → Chicago is a capacity problem, not a push lane — 1 truck for 5 loads, with Fabrikam's Tier A load picking up at 15:00 — so the South desk carrier sales manager must source trucks by 11:00 and the customer sales rep should update Fabrikam now.

| Loads to cover | Expected GP to cover | Service risk | Below floor | Leakage |
| --- | --- | --- | --- | --- |
| 43 (25 within 48 h) | $11.7K | 🔴 At risk 3 · 🟠 Watch 5 | 🟠 Watch 2 loads | $359 |
| Uncovered 28 · Quoted 9 · Pending 6 (adds to 43) | of $17.6K unweighted GP | all 3 new since Mon | floor 12% (Assumption) | 3 loads |

### 1. Cover first — ranked loads (by priority, highest first)
| # | Load · customer (tier) | Lane | Pickup | GP → Exp. GP | Priority | Why now |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | LW-50417 · Northwind Traders (B) | L07 Fresno → Seattle reefer | Tue 10:00 | $1,150 → $831 | $1,329 | 🔴 3 h · no carrier · 28.9% margin |
| 2 | LW-50376 · Northwind Traders (B) | L12 Salinas → Denver reefer | Wed 13:00 | $850 → $765 | $995 | Carrier offered, not confirmed |
| 3 | LW-50374 · Coho Winery (B) | L07 Fresno → Seattle | Thu 06:00 | $690 → $499 | $648 | 47 h · no carrier |
| 4 | LW-50428 · Contoso (B) | L01 Chicago → Atlanta | Wed 08:00 | $450 → $419 | $544 | 25 h · no carrier |
| 5 | LW-50414 · Wingtip Toys (C) | L01 Chicago → Atlanta | Wed 13:00 | $460 → $428 | $513 | 30 h · no carrier · 20.5% margin |
| 6 | LW-50373 · Contoso (B) | L01 Chicago → Atlanta | Wed 07:00 | $380 → $353 | $495 | 🟠 24 h · no carrier |
| 7 | LW-50421 · Coho Winery (B) | L12 Salinas → Denver | Fri 09:00 | $960 → $806 | $484 | 74 h · half weight, post early |
| 8 | LW-50402 · Fabrikam (A) | L01 Chicago → Atlanta | Wed 09:00 | $380 → $342 | $479 | Tier A · carrier not confirmed |
| 9 | LW-50435 · Coho Winery (B) | L12 Salinas → Denver | Thu 14:00 | $830 → $697 | $418 | 55 h · no carrier |
| 10 | LW-50346 · Adventure Works (B) | L09 Kansas City → Dallas flatbed | Wed 10:00 | $380 → $258 | $336 | 27 h · no carrier |

- Formula: Exp. GP = GP × p × c; priority = Exp. GP × (1 + (urgency + tier points) ÷ 10) × today factor; Pending p 0.90 (Assumption). #1: $1,150 × 0.85 (L07 cover rate) × 0.85 (Adequate: 4 trucks for 4 loads) = $830.9; × (1 + (4 + 2) ÷ 10) = $1,329.
- Tie: 43 ranked + 16 covered + 1 not ranked = 60 unique loads; the top 10 hold $5.4K of the $11.7K. Full list on request.

### 2. Service risk
- 🔴 **LW-50417** Northwind Traders (B) · Fresno → Seattle reefer · 10:00 (3 h) · no carrier since Monday — carrier sales rep, West desk: call the lane's 4 available trucks now; customer sales rep updates Northwind by 08:30 if none is confirmed (**Proposed**).
- 🔴 **LW-50388** Fabrikam (A) · Laredo → Chicago · 15:00 (8 h) · gap lane — carrier sales manager, South desk: source trucks by 11:00 (**Proposed · Needs your OK**). Fabrikam wants an update on any load uncovered 24 h before pickup (desk notes): due since Mon 15:00.
- 🔴 **LW-50396** Wide World Importers (B) · Laredo → Chicago · Wed 07:00 (24 h) · gap lane — same escalation.
- 🟠 **Watch:** LW-50420 (Trey Research) carrier pending, pickup 11:00 — confirm by 08:00; LW-50358 and LW-50373 uncovered at 23–24 h; LW-50409 and LW-50424 on Laredo → Chicago, Wed 13:00 and 17:00. LW-50379, LW-50387 and LW-50428 turn 🟠 Watch at 08:00.
- **Conflict:** desk notes say six carriers are confirmed on Laredo → Chicago; lane signals show 1 truck for 5 loads. Used the signal; the carrier sales manager confirms. If the claim holds: L06 Gap → Adequate, lane expected GP $677 → $1,644, top 3 L07, L06, L01.

### 3. Lanes to push today (by lane priority, highest first)
| Lane | Class | To cover | Exp. GP | Priority | Owner role · first move |
| --- | --- | --- | --- | --- | --- |
| L07 Fresno → Seattle reefer | Push | 5 | $2,088 | `██████████` $2,650 | Carrier sales rep, West desk + customer sales rep · LW-50417 now, then LW-50374 |
| L01 Chicago → Atlanta | Push | 5 | $1,960 | `█████████░` $2,261 | Carrier sales rep, Midwest desk + customer sales rep · confirm Fabrikam's LW-50402, then LW-50373 and LW-50428 |
| L12 Salinas → Denver reefer | Push | 3 | $2,269 | `███████░░░` $1,897 | Carrier sales rep, West desk · confirm LW-50376, post the two Coho Winery loads for Thu–Fri |

**Lane to fix:** L06 Laredo → Chicago — Source capacity, 1 truck for 5 loads, $2,940 GP at stake (expected GP only $677 because c = 0.35) — carrier sales manager, South desk by 11:00, with the customer sales rep for Fabrikam and Wide World Importers (**Proposed · Needs your OK**).

### 4. Margin floor and leakage
| Load · customer | Lane | Rate − cost = GP (GM) | Issue | Leakage | Owner role |
| --- | --- | --- | --- | --- | --- |
| LW-50379 · Tailspin Toys (C) | L04 Memphis → Columbus | $1,890 − $1,770 = $120 (6.3%) | Below floor; target $170 (10.6%) over market $1,600 | $170 | Carrier sales manager · walk-away $1,663 |
| LW-50433 · Coho Winery (B) | L07 Fresno → Seattle | $2,950 − $2,700 = $250 (8.5%) | Below floor; customer rate thin (resets 1 Feb, desk notes) | $104 | Pricing lead + customer sales rep · walk-away $2,596 |
| LW-50362 · Proseware (C) | L05 Atlanta → Charlotte | $960 − $785 = $175 (18.2%) | Booked $85 (12.1%) over market $700; covered; commitment stands — review only | $85 | Carrier sales manager (review) |

Leakage $359 = $170 + $104 + $85 (per load, the larger of floor shortfall and amount over market). **Hypothesis:** the overnight target raise on LW-50379 means Memphis → Columbus is moving above $1,600; check before buying above $1,663.

### 5. Since Mon 07:00 and what's working
- **Change:** New 12 · Covered since 10 · Left the board 9 · Still uncovered 34 · Newly at risk 3 (LW-50417, LW-50388, LW-50396 — all on Monday's board, uncovered).
- **Margin moves:** LW-50379 $250 → $120 (fell below floor) · LW-50362 $240 → $175 (covered above target) · LW-50376 $750 → $850 (offer $100 under target).
- **Top lanes:** L07, L01, L06 → L07, L01, L12; L06's gap widened (on today's lane signals).
- **What's working:** 10 loads covered overnight; L03, L05 and L10 have ample trucks and 95–96% cover rates.

### 6. Drafts (not sent)
**Carrier outreach — LW-50417:** "Synthetic sample data — fictional company. Reefer Fresno CA → Seattle WA (905 miles), pickup today 10:00. Can you cover it? Please reply with truck availability and your rate. Rate: [carrier sales rep to enter]."
_Internal · LW-50417: target $2,830 · walk-away $3,502 · above target is your call; above walk-away needs the carrier sales manager._

**Customer update — Fabrikam:** "Synthetic sample data — fictional company. LW-50388 (Laredo TX → Chicago IL, pickup today 15:00) is not yet covered. Capacity on this lane is short this week; we are asking more carriers now. We will update you by 11:00. LW-50402 (Wed 09:00) has a carrier offer awaiting confirmation; LW-50391 (Wed 14:00) is covered." Draft — for customer sales rep to review. Not sent.

**Data checks:** Duplicate LW-50455 — kept the Tue 06:20 row (Pending, pay $1,160), not Mon 17:40 · LW-50461 Alpine Ski House: no pickup time, not ranked (GP $610) — customer sales rep to get it · Notes vs data: L06 "six carriers" conflicts; Tailspin target raise, Memphis market $1,600 and Coho's thin rate match.

**Data readiness**
- Used: Tue and Mon exports, lane signals, desk notes; script.
- Delivered: ranking, service risk, lanes, leakage, change since Monday, two drafts.
- Missing: company margin floor (12% assumed); carrier replies since 07:00; pickup time for LW-50461.
- Would unlock: a confirmed L06 truck count decides whether Laredo → Chicago is a gap or a push lane.

**Next best actions**
1. Build the 1pm huddle pack: lane priority slide + Teams post + carrier emails
2. Draft carrier outreach for the top 5 uncovered loads
3. Re-run with Laredo → Chicago at 6 trucks available
