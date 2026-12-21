*Synthetic sample data — fictional company · Adventure Works Cycles · Bothell assembly plant · Lines 1–3, test cell, outbound dock · 10-week horizon w/c 8 Feb – w/c 12 Apr 2027 · as of Fri 5 Feb 2027 · Engine: bundled script*

**Bottom line:** Line 2 (mountain bikes) is the binding constraint: overloaded in 5 of 10 weeks from w/c 15 Mar (structural), peaking at 175% in w/c 12 Apr; with the Line 3 overhaul (w/c 1 Mar) and test-cell overloads (w/c 29 Mar–12 Apr), 386 units are at risk without action. Proposed Plan B (Needs your OK): a second Line 2 shift from w/c 29 Mar (L2-SHIFT), 45 e-bikes pre-built (L3-PRE), the Line 1 fixture, a subcontractor and overtime for $27.3K with nothing uncovered; the first decisions are L2-SHIFT and L3-PRE, both by Mon 15 Feb.

| Load (std h) | Capacity (h) | Overloaded resource-weeks | Peak utilisation | Units at risk without action |
| ---: | ---: | ---: | --- | ---: |
| 2,094.5 | 2,719.2 | 9 of 50 | L2 175% w/c 12 Apr | 386 |

### 1. Load vs capacity by resource

| Resource | Load (h) | Capacity (h) | Net gap (h) | Utilisation | Overloaded weeks | Peak (w/c) |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| L2 mountain line | 432.9 | 360.0 | −72.9 | 120.2% | 🔴 5 of 10 | 175% w/c 12 Apr |
| L3 touring and e-bike line | 525.1 | 639.2 | +114.1 | 82.1% | 🔴 1 of 10 | 173% w/c 1 Mar |
| TEST cell | 597.4 | 720.0 | +122.6 | 83.0% | 🔴 3 of 10 | 108% w/c 5 Apr |
| DOCK outbound | 218.7 | 320.0 | +101.3 | 68.3% | 🟠 0 of 10 | 88% w/c 12 Apr |
| L1 road line | 320.4 | 680.0 | +359.6 | 47.1% | ⚪ 0 of 10 · 6 idle | 56% w/c 12 Apr |

Tie: 432.9 + 525.1 + 597.4 + 218.7 + 320.4 = 2,094.5 h load ✓
Tie: 360.0 + 639.2 + 720.0 + 320.0 + 680.0 = 2,719.2 h capacity ✓
Overload in overloaded weeks: 121.7 h (the net gap of +624.8 h hides it).
Data checks: duplicate T-300 w/c 15 Mar (64) dropped (Assumption); K-100 160 units, no routing, not loaded (Assumption).

### 2. Utilisation heatmap

🔴 Overloaded > 100% · 🟠 Tight 85–100% · 🟢 Balanced 50–<85% · ⚪ Idle < 50% · cell = load ÷ capacity

| Week (w/c) | L2 | L3 | TEST | DOCK | L1 | Bottleneck |
| --- | --- | --- | --- | --- | --- | --- |
| 8 Feb | 🟢 83% | 🟢 61% | 🟢 62% | 🟢 53% | ⚪ 41% | L2 |
| 15 Feb | 🟠 88% | 🟢 64% | 🟢 64% | 🟢 55% | ⚪ 42% | L2 |
| 22 Feb | 🟠 92% | 🟢 67% | 🟢 67% | 🟢 56% | ⚪ 40% | L2 |
| 1 Mar | 🟠 96% | 🔴 173% | 🟢 70% | 🟢 59% | ⚪ 44% | L3 |
| 8 Mar | 🟠 98% | 🟢 72% | 🟢 72% | 🟢 61% | ⚪ 46% | L2 |
| 15 Mar | 🔴 113% | 🟢 79% | 🟢 81% | 🟢 67% | ⚪ 47% | L2 |
| 22 Mar | 🔴 133% | 🟠 88% | 🟠 94% | 🟢 76% | 🟢 50% | L2 |
| 29 Mar | 🔴 158% | 🟠 91% | 🔴 104% | 🟢 83% | 🟢 52% | L2 |
| 5 Apr | 🔴 167% | 🟠 89% | 🔴 108% | 🟠 85% | 🟢 53% | L2 |
| 12 Apr | 🔴 175% | 🟠 90% | 🔴 107% | 🟠 88% | 🟢 56% | L2 |

L2 w/c 12 Apr: capacity = (1 × 1 shift × 8 h × 5 days = 40.0 h − 0.0 h downtime) × 90% = 36.0 h; load = 210 M-500 × 0.3 h = 63.0 h; gap −27.0 h (175%).
L3 w/c 1 Mar: capacity = (1 × 2 shifts × 8 h × 5 days = 80.0 h − 48.0 h overhaul) × 85% = 27.2 h; load = 58 E-700 × 0.45 h + 60 T-300 × 0.35 h = 47.1 h; gap −19.9 h (173%).
Bottleneck by week: L2 in every week except w/c 1 Mar (L3, overhaul).

![Chart: utilisation by resource and week](utilisation-heatmap-sample.png)

### 3. Constraints and units at risk

| Resource | Overloaded weeks | Overload (h) | Products through it | Units at risk (binding here) | Pattern |
| --- | --- | --- | --- | --- | --- |
| L2 | w/c 15 Mar–12 Apr | 88.5 | M-500 | 295 | Structural |
| L3 | w/c 1 Mar | 19.9 | E-700, T-300 | 50 | One-off (planned downtime) |
| TEST | w/c 29 Mar–12 Apr | 13.3 | E-700, M-500, R-200, T-300 | 41 | Peak |

Binding constraint: L2 — 88.5 h over 5 weeks. Units at risk by product: M-500 295, E-700 41, T-300 34, R-200 16; K-100 not loaded (no routing).
L1 idle in 6 weeks — 230.8 h spare; the lever that uses it is capped at 15 M-500 a week (L2-ALT).

### 4. Options compared

| Option | Relieves | First week (lead) | Covers alone (h) | Cost in horizon | Cost per covered h |
| --- | --- | --- | --- | --- | --- |
| L2-ALT M-500 → L1 | L2 | w/c 22 Feb (2 wk) | 22.5 | $2.7K | $12 |
| L2-SUB outsource M-500 | L2 | w/c 8 Mar (4 wk) | 22.5 | $2.1K | $93 |
| L2-OT overtime | L2 | w/c 8 Feb (0 wk) | 26.1 | $2.7K | $102 |
| L2-SHIFT extra shift | L2 | w/c 22 Mar (6 wk) | 84.0 | $28.9K (then $6.1K/wk) | $169 |
| L3-PRE pre-build E-700 | L3 | w/c 8 Feb (0 wk) | 20.3 | $256 | $9 |
| TEST-OT overtime | TEST | w/c 8 Feb (0 wk) | 13.3 | $1.0K | $78 |
| TEST-RIG rent a rig | TEST | w/c 22 Mar (6 wk) | 13.3 | Not stated | Not stated |

L2-ALT is the cheapest L2 lever, but its fixture cap (4.5 h a week) limits it.

### 5. Plan — Needs your OK

Plan A (no shift change): $7.6K, 28.8 h uncovered on L2 in w/c 29 Mar–12 Apr (96 M-500 at risk) · Plan B (L2-SHIFT from w/c 29 Mar): $27.3K, 0.0 h uncovered → Plan B by the rule, at $205 more per bike protected — compare with your margin.
- L2-SHIFT: second shift, +36.0 effective h a week — w/c 29 Mar–12 Apr — $22.8K, then $6.1K/wk — 🟠 Decide by Mon 15 Feb — Needs your OK
- L3-PRE: build 45 E-700 early (19 in w/c 15 Feb, 26 in w/c 22 Feb) — $256 — 🟠 Decide by Mon 15 Feb — Needs your OK
- L2-SUB: subcontract 15 M-500 — w/c 22 Mar — $420 — 🟢 Decide by Mon 22 Feb — Needs your OK
- L2-ALT: 30 M-500 on L1 — w/c 15–22 Mar — $2.5K — 🟢 Decide by Mon 1 Mar — Needs your OK
- L2-OT: 3.3 h overtime — w/c 22 Mar — $307 — 🟢 Decide by Mon 22 Mar — Needs your OK
- TEST-OT: 14.8 h overtime — w/c 29 Mar–12 Apr — $1.0K — 🟢 Decide by Mon 29 Mar — Needs your OK

After the plan: L2 stays the constraint (7 of 10 weeks at or above 85%); no slack on L2 in w/c 15–22 Mar or TEST in w/c 29 Mar–12 Apr.
Human review: shift crew and consultation stay with the plant manager and HR; the subcontract with procurement; any shortfall allocation with sales and operations.

### 6. Notes tested against the data

| Claim (role) | What the data says | Verdict |
| --- | --- | --- |
| Production manager: Line 2 is our only bottleneck | L2 binds; L3 (w/c 1 Mar) and TEST (w/c 29 Mar–12 Apr) also overload | Partly supported |
| Plant manager: Saturday overtime covers the ramp | L2-OT adds 5.4 h a week vs up to 27.0 h overload | Not supported |
| Maintenance lead: overhaul takes two days | Calendar 48 h (3 days × 2 shifts), not 32 h; overloaded either way | Not supported — calendar used; maintenance lead to confirm |
| Sales operations lead: promotion adds about 15% | E-700, w/c 29 Mar–5 Apr: 165 → 195 (+18.2%) | Partly supported |
| Logistics lead: dock has plenty of room | Never overloaded; Tight 85–88% w/c 5–12 Apr; K-100 not loaded (no routing) | Partly supported |
| Sales operations lead: K-100 at 40 a week from w/c 22 Mar | In the demand file; no routing to test its load | Not testable |

Since last week (Fri 29 Jan): TEST newly overloaded w/c 29 Mar–5 Apr; L2 worse both weeks; L2 w/c 8 Mar resolved.

**Data readiness**
Used: 7 sample files, as of 5 Feb, 2 fixes, bundled script · Delivered: Confirmed figures; fixes are Assumptions · Missing: K-100 routing, TEST-RIG cost · Would unlock: K-100 routing completes dock and test load.

**Next best actions**
- Build the capacity pack: workbook + plant manager email + Teams post
- Re-run with the L1 fixture limit at 30 frames a week
- Draft the quote request for the third test rig
