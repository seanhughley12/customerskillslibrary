*Synthetic sample data — fictional company · Fabrikam FB-220 sensor mounting bracket · DS-FB220 Rev B (approved, controls) vs Rev C (draft) · RN-0412 · VR-220-02 vibration, VR-220-03 thermal · as of Mon 11 Jan 2027 09:00 · review DR-3 Thu 14 Jan 2027 10:00 · Checks: bundled script*

**Bottom line:** 🔴 Hold — 2 of 6 requirements are Not met (Z-axis vibration 4.62 g at 250 Hz vs ≤ 4.0 g; flatness 0.08 mm vs ≤ 0.05 mm) and 2 are Not verified (thermal test run at 23.0 °C, not 40 ± 2 °C; no corrosion evidence), and draft Rev C loosens flatness to ≤ 0.10 mm without declaring it. Use DR-3 to choose fix paths and retests, not to sign off; engineering sign-off stays with the review board (Needs your OK).

| Readiness | Met / Not met / Not verified | Spec changes (undeclared) | Limit exceedances | High risks |
|---|---|---|---|---|
| 🔴 Hold | 2 / 2 / 2 | 4 (1) | 1 of 36 points | 3 |

### 1. Requirement traceability (approved Rev B limits control)

| Req | Requirement | Clause · limit (Rev B) | Evidence | Result → margin | Status |
|---|---|---|---|---|---|
| R-01 | Vibration within sensor range | 6.2 · ≤ 4.0 g, 10–500 Hz, each axis | VR-220-02, P-07, 36 points | Z 4.62 g at 250 Hz → −0.62 g (−15.5%) | 🔴 Not met |
| R-02 | Mounting face cool at worst ambient | 6.3 · ≤ 85 °C at 40 ± 2 °C ambient | VR-220-03 T1, P-08 | 71.5 °C at 23.0 °C ambient | ⚪ Not verified — test conditions |
| R-03 | Survive thermal cycling | 6.4 · ≥ 80 % preload, no cracks | VR-220-03 T2, P-08 | 91 %, no cracks → +11 points (+13.8%) | 🟢 Met |
| R-04 | Flat mounting face | 3.4 · ≤ 0.05 mm | VR-220-03 pre-test, 1 part | 0.08 mm → −0.03 mm (−60.0%) | 🔴 Not met |
| R-05 | Within mass budget | 5.1 · ≤ 85 g | VR-220-03 pre-test, 1 part | 75.0 g → +10.0 g (+11.8%) | 🟢 Met |
| R-06 | Resist washdown corrosion | 6.5 · ≥ 240 h salt spray | None found | Not stated | ⚪ Not verified — no evidence |

Missing evidence (5): 1 R-01 the FEA report behind the 340 Hz prediction · 2 R-02 steady-state test at 40 ± 2 °C ambient · 3 R-04 flatness on more than one part · 4 R-06 salt spray ≥ 240 h on Type III hardcoat parts · 5 approval of RN-0412.

### 2. Spec diff — approved Rev B → draft Rev C

| Clause | Parameter | Rev B (approved) | Rev C (draft) | Direction | Declared in RN-0412? |
|---|---|---|---|---|---|
| 3.2 | Rib thickness | 2.0 mm ±0.10 | 2.5 mm ±0.10 | Nominal changed | Yes |
| 3.4 | Mounting-face flatness | ≤ 0.05 mm | ≤ 0.10 mm | Loosened | 🔴 No (undeclared) |
| 3.6 | Surface finish | Anodize Type II, black | Anodize Type III hardcoat, black | Changed (text) | Yes |
| 5.1 | Mass | ≤ 85 g | ≤ 90 g | Loosened | Yes |

Clause 3.1 (material) differs only in formatting. RN-0412 says "No other changes", yet approving Rev C would turn R-04 from Not met to Met through the undeclared 3.4 change; reason: Not stated.

### 3. Test evidence against limits

| Check | Measured | Limit (Rev B) | Formula → margin | Result |
|---|---|---|---|---|
| Vibration Z, worst of 12 | 4.62 g at 250 Hz | ≤ 4.0 g | 4.0 − 4.62 = −0.62 g (−15.5%) | 🔴 Not met |
| Vibration Y, worst of 12 | 4.00 g at 160 Hz | ≤ 4.0 g | 4.0 − 4.00 = 0.00 g (0.0%) | 🟠 Met — low margin (at limit) |
| Vibration X, worst of 12 | 2.82 g at 315 Hz | ≤ 4.0 g | 4.0 − 2.82 = +1.18 g (+29.5%) | 🟢 Met |
| Thermal T1, as tested | 71.5 °C at 23.0 °C ambient | ≤ 85 °C at 40 ± 2 °C | 85 − 71.5 = +13.5 °C | ⚪ Not verified — ambient outside 38–42 °C |
| Thermal T1, ambient-adjusted (Hypothesis) | 71.5 + (40 − 23.0) = 88.5 °C | ≤ 85 °C | 85 − 88.5 = −3.5 °C (−4.1%) | 🔴 Would fail |
| Preload after 500 cycles | 91 % | ≥ 80 % | 91 − 80 = +11 points | 🟢 Met |

![Vibration response vs the 4.0 g limit](vibration-vs-limit.png)

Conditions: the sweep covers 10–500 Hz on X, Y and Z at 1.0 g input, as clause 6.1 requires (Confirmed); 35 of 36 points are within the limit. Claims tested: RN-0412 "rib raises the first resonance above 300 Hz (FEA 340 Hz)" — Not supported (Z peak at 250 Hz); lab "all thermal tests PASS" — Not supported for T1 (23.0 °C vs 40 ± 2 °C).

### 4. Open risks

| # | Risk | Evidence | Severity | Owner (role) | Next step (Proposed) |
|---|---|---|---|---|---|
| 1 | Z-axis resonance near 250 Hz exceeds the limit | 4.62 g vs ≤ 4.0 g; FEA predicted 340 Hz | 🔴 High | Design engineer | Choose a fix (stiffen, damp or move the mode) and retest |
| 2 | Thermal margin unproven at worst-case ambient | Adjusted 88.5 °C vs ≤ 85 °C (Hypothesis) | 🔴 High | Validation engineer | Retest in a chamber at 40 ± 2 °C |
| 3 | Flatness fails Rev B; draft loosens it silently | 0.08 mm vs ≤ 0.05 mm; draft ≤ 0.10 mm | 🔴 High | Design and quality engineers | Restore 0.05 mm and fix the process, or declare and justify the change |
| 4 | Y axis sits at the limit | 4.00 g at 160 Hz, zero margin | 🟠 Medium | Design engineer | Check the R-01 fix does not push Y over |
| 5 | Declared mass loosening not needed by data | Measured 75.0 g vs approved ≤ 85 g; draft ≤ 90 g ("about 4 g" estimate) | 🟠 Medium | Design engineer | Keep ≤ 85 g unless a reason is given |
| 6 | Corrosion unproven after the finish change | No salt-spray evidence; finish now Type III | 🟠 Medium | Quality engineer | Run ≥ 240 h salt spray on Type III parts |

### 5. DFM/DFA questions (for the manufacturing engineer — questions, not verdicts)

1. Clause 3.2: does the 2.5 mm rib need new tooling, a fixture change or a new first-article inspection?
2. Clause 4.2: is there tool access to torque the M6 fasteners to 9.0 N·m past the thicker rib?
3. Clause 3.4: can the current machining hold ≤ 0.05 mm flatness after anodizing, given P-08 measured 0.08 mm? What would a face-finishing step cost?
4. Clause 3.6: does the 6.6 mm +0.10/−0 mounting hole (3.5) allow for Type III hardcoat build-up, or will the holes be masked?
5. Can the bracket be fitted rotated 180°? Is a locating feature needed?

### 6. Review agenda and decisions needed — DR-3, Thu 14 Jan 2027 10:00

| # | Item | Decision needed | Owner (role) | Time |
|---|---|---|---|---|
| 1 | Readiness and evidence status | Confirm Hold; no sign-off at DR-3 | Program engineering manager | 5 min |
| 2 | R-01 Z-axis exceedance | Choose the fix path and retest article | Design engineer | 15 min |
| 3 | R-02 thermal retest | Approve a chamber retest at 40 ± 2 °C (Needs your OK) | Validation engineer | 10 min |
| 4 | Clause 3.4 undeclared loosening | Restore ≤ 0.05 mm or declare it with justification (Needs your OK) | Design and quality engineers | 10 min |
| 5 | Medium risks: Y at limit, mass limit, corrosion | Assign salt spray; keep or loosen the mass limit | Quality and design engineers | 10 min |
| 6 | Declared changes 3.2 and 3.6 | Accept the rib and finish changes, or not | Review board | 5 min |
| 7 | DFM/DFA questions and next gate | Assign answers; set the next review date | Manufacturing engineer | 5 min |

Times are Proposed and fill 60 minutes (meeting length Not stated).
Prior actions (DR-2, 10 Dec 2026): A1 claimed closed — not supported (Z peak still at 250 Hz) · A2 closed on paper — corrosion evidence missing · A3 claimed closed — not supported (run at 23.0 °C).
Engineering sign-off: Needs your OK — this review recommends; the review board decides.

**Data readiness**
Used: Rev B, draft Rev C, RN-0412, VR-220-02 (36 points), VR-220-03; bundled script · Delivered: limit checks, diff and statuses (Confirmed); ambient-adjusted 88.5 °C (Hypothesis) · Missing: chamber thermal data, salt-spray report, flatness on more parts, FEA report · Would unlock: R-02 and R-06 statuses and a fair test of the 340 Hz prediction

**Next best actions**
- Build the review pack: traceability workbook + review deck + action-item email
- Send the DR-3 agenda and pre-read to the reviewers
- Show which statuses change if draft Rev C is approved
