*Synthetic sample data — fictional company · Woodgrove Bank · IT portfolio, plan year 2027 · as of Mon 4 Jan 2027 · budget $4,000.0K (Confirmed — steering committee) · weights 25/30/20/10/15 (Confirmed) · floor 2.50 (Confirmed) · 3 teams · Method: bundled script*

**Bottom line:** Fund 10 of 22 demands (1 duplicate merged) for $3,930.0K of $4,000.0K (mandatory $950.0K first); the cut line falls at rank 5 D-14 Customer self-service portal and Data & Integration is the binding constraint (900/900 days). Defer 8, stop D-19 and D-22, and decide whether to buy Data & Integration days, because a 10% larger budget funds only D-10.

| Demands 🟢/🟠/🔴/⚪ | Funded $K of budget | Headroom $K | Tightest limit | Cut line |
| --- | --- | --- | --- | --- |
| 10 / 8 / 2 / 1 | 3,930.0 of 4,000.0 | 70.0 | Data & Integration 900/900 days | Rank 5 D-14 (3.60) |

### 1. Funded portfolio — above the cut line

| # | Demand | Score | Cost $K | Cum. $K | Verdict | Why |
| --- | --- | --- | --- | --- | --- | --- |
| M | D-01 Liquidity reporting changes | 3.45 | 420.0 | 420.0 | 🟢 Fund — mandatory | Regulatory — RN-2026-14, due 30 Jun 2027 |
| M | D-02 Server OS upgrade | 3.10 | 380.0 | 800.0 | 🟢 Fund — mandatory | Vendor support ends 31 Oct 2027 |
| M | D-03 Payments gateway fix | 3.15 | 150.0 | 950.0 | 🟢 Fund — mandatory | Critical finding PT-2026-07 |
| 11 | D-09 Event streaming platform | 2.85 | 260.0 | 1,210.0 | 🟢 Fund — pulled in | Prerequisite of D-17 |
| 1 | D-17 Real-time fraud scoring | 4.25 | 420.0 | 1,630.0 | 🟢 Fund | Highest score; fraud losses −$1.1M a year |
| 2 | D-12 Payments hub modernisation | 4.10 | 610.0 (remaining) | 2,240.0 | 🟢 Fund | In flight; instant payments |
| 3 | D-07 Data platform migration | 3.95 | 520.0 (remaining) | 2,760.0 | 🟢 Fund | In flight; data centre exit |
| 4 | D-04 Mobile banking app redesign | 3.90 | 650.0 | 3,410.0 | 🟢 Fund | Top strategic fit and value |
| 6 | D-06 Contact centre telephony | 3.45 | 300.0 | 3,710.0 | 🟢 Fund — fill-in | Fits; only 20 Data days |
| 8 | D-16 Endpoint detection rollout | 3.35 | 220.0 | 3,930.0 | 🟢 Fund — fill-in | Needs no Data days |

Funded $3,930.0K = mandatory $950.0K + ranked $2,200.0K + pulled-in prerequisites $260.0K + fill-in $520.0K; budget $4,000.0K; headroom $70.0K.
Demands: 10 Fund + 8 Defer + 2 Stop + 1 Needs info + 1 Duplicate = 22 in register.
Capacity: Applications 1,140/1,600 days (71.2%) · Data & Integration 900/900 (100.0%) · Infrastructure & Security 990/1,200 (82.5%).
Chart: funding walk with the budget line — offered in the workbook.

### 2. Below the cut line

| Rank | Demand | Score | Cost $K | Verdict | Short on | What would move it |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | D-14 Self-service portal | 3.60 | 380.0 | 🟠 Defer — blocked | Budget, Data | With D-05 ($860.0K): +$790.0K, +40 Data, +20 Infrastructure days |
| 7 | D-05 Customer identity platform | 3.45 | 480.0 | 🟠 Defer | Budget, Data | +$410.0K and +40 Data days |
| 9 | D-10 Branch network refresh | 3.10 | 340.0 | 🟠 Defer | Budget | +$270.0K; enters at +10% budget |
| 10 | D-15 Data quality tooling | 3.05 | 140.0 | 🟠 Defer | Budget, Data | +$70.0K and +120 Data days |
| 12 | D-08 Loan document intake | 2.80 capped (3.40 uncapped) | 350.0 | 🟠 Defer | Budget, Data | Benefit basis, then +$280.0K, +180 Data days |
| 13 | D-18 Treasury spreadsheets | 2.65 | 180.0 | 🟠 Defer | Budget, Data | +$110.0K and +40 Data days |
| 14 | D-11 Board dashboard | 2.60 | 90.0 | 🟠 Defer | Budget, Data | +$20.0K and +70 Data days |
| 15 | D-13 HR system upgrade | 2.60 | 210.0 | 🟠 Defer | Budget, Data | +$140.0K and +20 Data days |
| — | D-20 Open banking API layer | 3.35 | Not stated | ⚪ Needs info | Cost estimate | Cost estimate from the architecture team |

\* value capped at 3: no stated benefit basis.

### 3. Dependencies, stops and data checks

| Check | Finding | Treatment |
| --- | --- | --- |
| Hidden dependency | D-17: "Requires D-09 to be live before build starts"; column blank | D-09 (rank 11) pulled in, $260.0K; Hypothesis until the chief data officer confirms |
| Hidden dependency | D-14: "Go-live needs the customer identity platform in place first"; column blank. Note 4 says the portal is independent | D-14 held with D-05; ask the head of digital |
| Mandatory claim | D-11: "Executive request", no reference (note 1 says mandatory) | Scored as discretionary (2.60); accepting it pauses in-flight D-07 and drops D-06 and D-16 |
| Value cap | D-08 value 5 → 3, basis "Not stated"; note 6 claims payback inside a year, no figures | 2.80 capped (3.40 uncapped); still short on Data days at 3.40 |
| Note mismatch | D-07: note 2 says "only $300K left"; register shows $520.0K of $900.0K remaining | Register used; ask the PMO lead to reconcile |
| Duplicate | D-21 repeats D-06 (second sponsor) | Merged; $300.0K not counted twice |
| Stop | D-19 legacy intranet, in flight, 1.60 vs floor 2.50 | Releases $160.0K remaining (outside the funded total) |
| Stop | D-22 meeting rooms, 2.45 vs floor 2.50, just below the floor | Stop; sponsor may rescore |
| Notes that match | Note 3 (900 Data days), note 5 ($4.0M budget), note 7 (D-17 ranks first) | Confirmed |

### 4. What moves if the budget changes

| Scenario | Budget $K | Funded $K | Headroom $K | Moves in | Moves out | Tightest limit |
| --- | --- | --- | --- | --- | --- | --- |
| −10% | 3,600.0 | 3,410.0 | 190.0 | none | D-06, D-16 | Data & Integration 97.8% |
| Base | 4,000.0 | 3,930.0 | 70.0 | — | — | Data & Integration 100.0% |
| +10% | 4,400.0 | 4,270.0 | 130.0 | D-10 | none | Data & Integration 100.0% |

+10% budget ($400.0K more) funds $340.0K more (D-10); −10% drops D-06, D-16.
Every higher-ranked deferred demand needs Data & Integration days; 150 extra Data days alone move nothing in, because the $70.0K headroom then binds.

### 5. Decisions — Needs your OK

- Stop D-19 and release $160.0K remaining (Proposed) — head of internal communications and PMO lead — before the plan is approved — Needs your OK.
- Treat D-11 as discretionary unless a qualifying reference exists (Proposed) — compliance owner and chief of staff — before the plan is approved — Needs your OK.
- Confirm D-17 needs D-09 and D-14 needs D-05 (Proposed) — chief risk officer, head of digital — before the plan is approved — Needs your OK.
- Fund D-14 with D-05 only with +$790.0K and +40 Data days, else keep both deferred (Proposed) — IT steering committee — before the plan is approved — Needs your OK.

**Data readiness**
Used: sample register (22 demands), team capacity (3 teams), planning notes (settings and 7 notes); bundled script.
Delivered: verdicts, cut line and scenarios from the files (Confirmed); two hidden dependencies Hypothesis; D-08 cap Assumption.
Missing: D-20 cost estimate; D-08 benefit basis; owner confirmation of both dependencies.
Would unlock: D-20's cost decides whether it displaces fill-in D-16 (both score 3.35).

**Next best actions**
- Build the steering pack: deck + portfolio workbook + sponsor email drafts
- Add 150 Data & Integration days and 10% budget — what moves?
- Which projects should we stop to fund D-14?
