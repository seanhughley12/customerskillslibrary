*Fabrikam Beverages Plant 2 · L1–L4, two shifts · Mon 1 – Sun 14 Feb 2027 · as of Mon 15 Feb 2027 06:00 · Synthetic sample data — fictional company · bundled script · small stops < 5 min and standards 25 min product / 45 min size change (Confirmed, plant notes)*

**Bottom line:** Plant OEE is 80.5%: L1 is best at 86.1% but its largest loss is rejects (575 min, 230,086 bottles, quality 95.0%), L3 is lowest at 72.4% because of changeovers (2,791 min), and L2's 'Other' code hides capper stops. Start with a SMED event on L3 changeovers (about 95,641 units a week, Scenario), then L1 rejects and the L2 capper.

| Plant OEE | Best line | Lowest line | Largest loss | Top 3 recoverable (units/wk) |
| --- | --- | --- | --- | --- |
| 80.5% | L1 86.1% | L3 72.4% | L3 changeovers 2,791 min | 194,913 (Scenario) |

### 1. OEE by line

| Line | Availability | Performance | Quality | OEE | Tie (fully productive ÷ planned min) | Biggest loss |
| --- | --- | --- | --- | --- | --- | --- |
| L1 | 94.7% | 95.8% | 95.0% | 86.1% | 10,853.7 ÷ 12,600 | Rejects 575 min |
| L2 | 88.1% | 92.3% | 99.3% | 80.7% | 10,173.0 ÷ 12,600 | Capper stops 835 min |
| L3 | 76.8% | 95.6% | 98.6% | 72.4% | 9,123.8 ÷ 12,600 | Changeovers 2,791 min |
| L4 | 91.3% | 92.0% | 99.0% | 83.1% | 8,979.8 ÷ 10,800 | Slow cycles 682 min |
| Plant | 87.6% | 93.9% | 97.8% | 80.5% | 39,130.3 ÷ 48,600 | L3 changeovers |

Planned = shift time − planned breaks and no-demand time · ICT = 1 ÷ rated filler speed (min per unit) · A = run ÷ planned · P = Σ total × ICT ÷ run · Q = Σ good × ICT ÷ Σ total × ICT · OEE = A × P × Q.
Excluded: L4 JU-250-MANGO — no ideal rate; 1,800 planned min, 256,092 units (9–12 Feb). L4 OEE covers 85.7% of its planned time. Not guessed. Stops on excluded rows (13, 181 min) stay in the Pareto, not in the loss tree.

### 2. Where the minutes go — six big losses (min)

| Loss | L1 | L2 | L3 | L4 | Plant |
| --- | --- | --- | --- | --- | --- |
| Changeovers | 121 | 394 | 2,791 | 382 | 3,688 |
| Unplanned stops | 550 | 1,101 | 130 | 555 | 2,336 |
| Small stops | 208 | 313 | 141 | 111 | 773 |
| Slow cycles | 292.1 | 546.3 | 284.3 | 682.1 | 1,804.7 |
| Production rejects | 569.3 | 62.8 | 74.3 | 83.0 | 789.4 |
| Startup rejects | 5.9 | 10.0 | 55.6 | 7.1 | 78.6 |
| Fully productive | 10,853.7 | 10,173.0 | 9,123.8 | 8,979.8 | 39,130.3 |
| Planned (tie) | 12,600 ✓ | 12,600 ✓ | 12,600 ✓ | 10,800 ✓ | 48,600 ✓ |

L1's quality loss (575 min, 230,086 bottles) is its largest loss — the best-OEE line leaks product, not time.

### 3. Downtime Pareto by reason (6,978 counted minutes)

| # | Reason | Stops | Minutes | % | Cum % | Biggest line |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Changeover | 100 | 3,811 | 54.6 | 54.6 | L3 2,791 |
| 2 | Breakdown | 33 | 919 | 13.2 | 67.8 | L2 373 |
| 3 | Minor stop | 324 | 790 | 11.3 | 79.1 | L2 313 |
| 4 | Jam | 50 | 609 | 8.7 | 87.8 | L4 278 |
| 5 | Other | 41 | 583 | 8.4 | 96.2 | L2 583 |

Vital few: rows 1–4; +2 more (266 min). By count Minor stop leads (324 stops), so short stops hide behind the minutes view.
'Other' on L2: 41 stops, 583 min (32.2% of L2 stops, its largest reason); comments name the capper on 36 stops / 529 min (Hypothesis: recurring capper jam), rising from 13 in week 1 to 23 in week 2; 5 unassigned (3 blank). Code it "Jam – capper".
Overlap: DT-00111 overlaps DT-00110 by 15 min on L4, 3 Feb — counted once (6,993 → 6,978 min).
Chart: downtime Pareto by reason (bars = minutes, line = cumulative %).

### 4. Changeovers and small stops

| Line | Changeovers | Avg (min) | Longest (ID, min) | Over standard | Gap (min) |
| --- | --- | --- | --- | --- | --- |
| L1 | 6 | 20.2 | DT-00393, 24 | 0 | 0 |
| L2 | 14 | 28.1 | DT-00502, 32 | 11 | 45 |
| L3 | 63 | 44.3 | DT-00556, 95 | 62 | 656 |
| L4 | 17 | 29.7 | DT-00387, 34 | 16 | 80 |

- L3 by type: 35 product changes average 34.0 vs 25 (gap 315); 28 size changes average 57.2 vs 45 (gap 341).
- SMED cues: DT-00556 +50 and DT-00383 +37 "waited for QA release of first bottles"; DT-00218 +43 "guide rails for 500 mL not at line, searched stores"; DT-00475 +27 "label reels not staged at line". Stage parts and reels before the stop; take the QA sample in parallel — never skip the release.
- Small stops: L2 capper 47 of 89 (52.8%) in hour 1 of the shift (Hypothesis: start-up cap feed). Other lines: no timing pattern.
- 🟢 L1 changeovers all within standard.

### 5. Shifts and trend (conditions, not people)

| Line | Shift A OEE | Shift B OEE | Gap (pts) | What explains it | Week over week |
| --- | --- | --- | --- | --- | --- |
| L1 | 84.8% | 87.5% | 2.6 | Under 3 pts; A runs all 6 changeovers | 85.3% → 87.0% 🟢 Better |
| L2 | 84.0% | 77.4% | 6.6 | B runs all 14 changeovers (93% of the stop gap) | 82.3% → 79.2% 🔴 Worse (capper) |
| L3 | 79.0% | 65.8% | 13.2 | B runs all 28 size changes; product changes 34.1 vs 33.6 min | 73.3% → 71.6% 🔴 Worse |
| L4 | 80.8% | 86.4% | 5.7 | A runs 13 of 17 changeovers | 83.0% → 83.4% ⚪ Flat |

### 6. Top three actions (ranked by recoverable units per week)

| # | Action (Proposed) | Line | Units/wk | Min/wk | Owner role | Label |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Run a SMED event on changeovers | L3 | 95,641 | 328.0 | Production manager with CI lead | Confirmed; Scenario |
| 2 | Find and fix the reject cause | L1 | 57,522 | 143.8 | Quality engineer | Confirmed; Scenario |
| 3 | Fix the capper jam and recode 'Other' | L2 | 41,750 | 208.8 | Maintenance lead | Partly Hypothesis; Scenario |

1. Σ(minutes − standard) over 62 of 63 changeovers = 656 min ÷ 2 wk = 328.0 min/wk × 291.6/min = 95,641.
2. (227,735 production + 2,351 startup) rejects × 0.5 ÷ 2 wk = 57,522 (143.8 min/wk at 400/min).
3. 835 min (36 'Other' by comment, 13 coded jams, 89 small stops) × 0.5 ÷ 2 wk = 208.8 min/wk × 200/min = 41,750.

**Claims tested**

| Claim (notes) | Data | Verdict |
| --- | --- | --- |
| L1 best at 80%+ OEE, nothing to fix | OEE 86.1%, best; quality 95.0% vs ≥ 98.6% elsewhere | Partly |
| L2 downtime mostly "other"; jams rare | 'Other' 32.2%; 36 of 41 comments name the capper | Not supported |
| L3 changeovers about 25 min | Average 44.3 (product 34.0, size 57.2) | Not supported |
| B shift slower; crew needs retraining | B does all size changes; same type 33.6 vs 34.1 min | Not supported — mix, not crew |
| L4 steady since filler repair 7 Feb | Filler 6 stops / 248 min → 1 / 20; OEE 83.0% → 83.4% | Partly — filler yes, line flat |

**Needs human review**
- Any training or shift-pattern idea for L3 → production manager with the people manager; the data points to mix. Needs your OK.
- Moving the QA release sample → quality and food-safety lead sign-off. Needs your OK.
- L1 reject root cause → quality engineer (Production Quality Investigator; quality-check stops cite fill level, Hypothesis). Needs your OK.
- L2 capper spares or capital → maintenance lead, then plant manager and finance. Needs your OK.

**Data checks**
- Overlap DT-00110/DT-00111 counted once; no duplicates; logged minutes match times.
- JU-250-MANGO excluded until process engineering confirms its rated speed.
- 'Other' on L2 is 32.2% of its stop minutes: a coding gap.

**Data readiness**
Used: 4 sample files, 175 production rows, 567 stops, bundled script · Delivered: measured OEE, losses, Pareto, changeovers, shifts, trend; capper and fill-level links Hypothesis · Missing: mango rated speed, reject reasons, a capper code · Would unlock: L4 OEE on all planned time and an L1 reject Pareto.

**Next best actions**
- Build the performance pack: OEE workbook + 3-slide review + kaizen meeting invite
- Draft the changeover improvement proposal for line 3
- Drill into line 2: losses by asset and day
