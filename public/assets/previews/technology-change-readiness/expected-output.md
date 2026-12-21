**Synthetic sample data — fictional company**

*Contoso · "Sales Hub" CRM go-live, checkpoint 3 · as of Mon 8 Feb 2027, 09:00 CT · go/no-go Thu 11 Feb 15:00 (3 days) · sources: 20 criteria, 31 defect rows, 14 cutover and rollback steps, 10 note lines · sample mode*

**Bottom line:** Proposed: Hold — the rollback is unrehearsed and runs 1.5 h past the cutover window, and North training and open S2 defects are off track. A Conditional go needs, by Thu 11 Feb 15:00, a rehearsed rollback 1.5 h shorter (or a longer window), two more S2s closed plus a DEF-2041 workaround, and 43 more North users trained or North started a week later.

| Call | Blocking met | Gaps no plan · off · on track | Rollback ready | To go/no-go |
| --- | --- | --- | --- | --- |
| 🔴 Hold (Proposed) | 12 of 19 | 2 · 2 · 3 | 🔴 No — 3 of 5 | 3 days |

**Claim check:** "Training is at 90% overall" (Hana 08:32) vs 497 of 600 = 82.8%; North 170 of 250 = 68.0% (TRN-01–03). Contradicted.
**Claim check:** "Reconciliation is green" (Ravi 08:36) vs 99.2% against ≥ 99.5% (DAT-01, 7 Feb); the tracker's Green conflicts with its own figure. Contradicted.
**Claim check:** "All open Sev2s have workarounds" (Priya 08:40) vs DEF-2041, workaround N. Contradicted.
**Claim check:** "Finished with time to spare" (Jon 08:44) vs 30.5 of 36.0 h: buffer 15.3%, under 20%, and the rollback no longer fits. Partly true.

### 1 Go / no-go call

| Option | What it means | Blocking gaps left | Risk |
| --- | --- | --- | --- |
| **A Hold the 12 Feb cutover** (Proposed) | Re-test every gap at Thursday's go/no-go | 7 today | Sales kickoff 15 Feb at risk |
| B Stagger: North a week later | Waives TRN-01 for this go-live (Elena 08:53) | 6 → still Hold | North dates and parallel running Not stated |
| C Go as planned | Cutover Fri 12 Feb 20:00 | 7 | Untested rollback ends 09:30, past the window |

**Proposed:** A — the rule gives Hold (2 gaps with no plan, 2 off track); B alone still leaves CUT-02, CUT-RB and DEF-S2. Decision owner: the go/no-go board, Elena chairing; decide by Thu 11 Feb 15:00. **Needs your OK.**
To reach Conditional go by 11 Feb 15:00: (1) rehearse the rollback and recover ≥ 1.5 h (shorter rollback, earlier last step, or a window ≥ 37.5 h); (2) close or downgrade 2 more open S2s and agree a DEF-2041 workaround; (3) train 43 more North users, 14.3 a day vs 5.7 now, or take option B.
Date pressure ("the date is fixed", Elena 08:53) is a risk of A; it does not change the rule.

### 2 Readiness by workstream

| Workstream | Met | Score | Blocking gaps |
| --- | --- | --- | --- |
| Cutover and rollback | 1 of 4 | 25.0% | CUT-02, CUT-RB |
| Testing and defects | 3 of 6 | 50.0% | DEF-S1, DEF-S2 |
| Data migration | 2 of 3 | 66.7% | DAT-01 |
| Training | 3 of 4 | 75.0% | TRN-01 |
| Technical | 3 of 4 | 75.0% | TEC-02 |
| Business readiness | 1 of 2 | 50.0% | — |
| Support and hypercare | 2 of 2 | 100.0% | — |

Overall 15 of 25 = 60.0%; blocking 12 of 19; met and holding: security sign-off, backup restore, UAT, integration test 98.0%.
Training by region: North 170 of 250 = 68.0% · South 184 of 200 = 92.0% · West 143 of 150 = 95.3%.
Since checkpoint 2 (1 Feb): tracker blocking met 6 → 11 of 15; resolved TRN-02, DAT-03, TST-01, TST-02, CUT-01, SUP-02; new gap TEC-02 (stale); worse TST-03 97.0% → 96.5%.

### 3 Blocking gaps and close-out

Sort: No plan → Off track → On track, then criteria order.

| # | Gap | Evidence | Close-out test (by 11 Feb) | Owner |
| --- | --- | --- | --- | --- |
| 1 | CUT-02 Rollback rehearsed end to end | No — "no environment slot" (Jon 08:44) | No date | Jon |
| 2 | CUT-RB Rollback fits the window | 30.0 + 7.5 = 37.5 h > 36.0 h | No shorter rollback or longer window stated | Proposed: Jon |
| 3 | TRN-01 North trained ≥ 85% | 68.0% (170 of 250) | (68 − 52) ÷ 7 = 2.3 a day → 16 Feb; owner said Wednesday | Hana |
| 4 | DEF-S2 Open S2 ≤ 2, with workarounds | 4 open; DEF-2041 has none | 1 of 2 needed dated by 11 Feb; DEF-2041 fix 16 Feb | Proposed: Priya |
| 5 | DAT-01 Reconciliation ≥ 99.5% | 99.2%, reported Green | (99.2 − 98.3) ÷ 7 = 0.13 a day → 11 Feb | Ravi |
| 6 | DEF-S1 Open S1 = 0 | DEF-2031 fixed, awaiting retest | Retest 10 Feb (Assumption) | Mei |
| 7 | TEC-02 Performance evidence current | Passed 2.4 s, but dated 5 Jan (34 days) | Re-run 10 Feb (Assumption) | Sam |

### 4 Defects vs exit criteria

| Severity | Open | Limit | Without workaround | Fix date by 11 Feb | Result |
| --- | --- | --- | --- | --- | --- |
| S1 | 1 | 0 | 1 (DEF-2031) | 1 | 🔴 Not met · On track |
| S2 | 4 | ≤ 2, each with workaround | 1 (DEF-2041) | 1 (DEF-2038) | 🔴 Not met · Off track |
| S3 | 9 | ≤ 10 | — | — | 🟢 Met |

Last 7 days: S2 opened 3, closed 2; open S2 rose 3 → 4 since 1 Feb.
DEF-2044 listed twice, counted once (31 rows → 30 defects); DEF-2031 "Fixed – awaiting retest" counts as open.

### 5 Cutover and rollback

- Duration: plan 26.0 h; rehearsal timings 30.5 h (C09 not rehearsed — planned 4.0 h used, Assumption). Window Fri 12 Feb 20:00 → Sun 14 Feb 08:00 = 36.0 h.
- Buffer: 36.0 − 30.5 = 5.5 h = 15.3% — 🟠 under 20% (plan showed 10.0 h = 27.8%). Biggest overruns: C03 +1.5 h, C04 +1.5 h, C02 +1.0 h.
- Point of no return: C08 ERP order-sync switch ends Sat 13 Feb 21:00; checkpoint 1 (C07) ends Sat 19:00.
- Rollback: RB1 ✓ RB2 ✗ RB3 ✗ RB4 ✓ RB5 ✓ → 🔴 Not ready. RB3: 30.0 + 7.5 = 37.5 h > 36.0 h, ending Sun 09:30 (plan: 25.5 + 7.5 = 33.0 h fits).
- Unowned step: C10 enable user access and single sign-on.

### 6 Actions and Needs your OK

Sort: Unowned → No plan → Off track → Open by due date.

| # | Action | Owner | Due |
| --- | --- | --- | --- |
| 1 | Name an owner for C10 user access and sign-on | Proposed: Jon | 11 Feb |
| 2 | Own weekend level-2 cover for go-live weekend | Proposed: Owen | 11 Feb |
| 3 | Book a rollback rehearsal; recover ≥ 1.5 h | Jon | 11 Feb 15:00 |
| 4 | Train 43 more North users, or decide on a later North start | Hana; start date Elena | 11 Feb |
| 5 | Workaround for DEF-2041; open S2 down to 2 | Proposed: Priya with Mei | 11 Feb |
| 6 | Send the T-7 go-live notice (BUS-02) | Tariq | 9 Feb |
| 7 | Retest DEF-2031 | Mei | 10 Feb |
| 8 | Re-run the performance test (TEC-02) | Sam | 10 Feb |

Needs your OK: the Hold call, option B, the proposed owners (Jon, Owen, Priya) and any change to the window or rollback plan.

**Data readiness**
Used: 20 criteria, 31 defect rows, 14 steps, 10 notes; script.
Delivered: Hold call, 7 gaps tested, rollback check, 8 actions.
Missing: rollback step timings · C09 rehearsal time · North start-date plan.
Would unlock: a Conditional go test at Thursday's go/no-go.

**Next best actions**
- Build the go/no-go deck for Thursday's board
- What if North goes live a week later?
- Build the go/no-go pack: deck + condition tracker + board email
