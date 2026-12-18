*Contoso Machining, Plant 2, Cell 3 · PH-220 pump housing, Op 30 bore 32.000 ± 0.025 mm (LSL 31.975, USL 32.025) · Mon 4 Jan – Fri 12 Feb 2027, as of Mon 15 Feb 2027 07:00 · Synthetic sample data — fictional company · Calculations: bundled script*

**Bottom line:** 🔴 Out of control — contain now: bore-oversize scrap hit 46 parts last week (baseline 1.7/week) and fixture F-07 has drifted oversize since Wed 27 Jan shift A, right after maintenance WO-5523 (top hypothesis; a locator re-check and 10-part run will confirm). Run Op 30 on F-08 only and quarantine F-07 stock today (Needs your OK); the quality manager decides on the 2,882 F-07 parts made since the onset, including three Friday shipments to Litware.

| Status | Onset | BO-01 last week vs baseline | COPQ 6 weeks (known rates) | Capability now |
|---|---|---|---|---|
| 🔴 Out of control | F-07, Wed 27 Jan shift A | 46 vs 1.7/week | 14,248 USD (+ HD-01 not costed) | F-07 Ppk 0.69 (indicative, n 30) |

### 1. Problem statement (is / is not)

| Dimension | Is | Is not | So what |
|---|---|---|---|
| What | Bore oversize BO-01 at Op 30 | Other codes: flat | One characteristic, one direction |
| Where | F-07: 50 of 51 BO-01 since 27 Jan | F-08: no signal in 60 subgroups | Something on F-07 only |
| When | From 27 Jan shift A; drifting +0.0011 mm/day; shifts A +0.0091, B +0.0107 mm | Before 27 Jan; not one shift | Starts with WO-5523 |
| How much | 46 scrapped last week (8,496 USD); last 5 subgroups +0.0151 mm, 62% of half-tolerance | Weeks 1–3: 2, 2, 1 | Getting worse |

Claim: "Bore scrap … has more than doubled" (production manager) → 1.7/week (weeks 1–3) vs 24.5/week (weeks 5–6) → Supported (understated).
Claim: "It started when we switched to the new Fabrikam casting lot" (production manager) → 4 in-control F-07 subgroups after the lot change; F-08 same lot +0.0003 mm (0.1 SE) → Not supported.
Claim: "The new gauge reads high" (line lead) → F-08 31.9992 before vs 31.9996 mm after 1 Feb (+0.0004, 0.2 SE) → Not supported; GR&R still needed.

### 2. Pareto and cost of poor quality

| Defect (code) | Count | Rank by count | Cost USD | Rank by cost | Cum % (cost) | Note |
|---|---:|---:|---:|---:|---:|---|
| Bore oversize (BO-01) | 56 | 3 | 9,184 | 1 | 64.5 | Vital few; #3 by count |
| Leak test failure (LK-01) | 9 | 6 | 2,790 | 2 | 84.0 | Vital few; last by count |
| Burr on cross-hole (BU-01) | 219 | 1 | 876 | 3 | 90.2 | #1 by count |
| Chatter marks (CH-01) | 73 | 2 | 876 | 4 | 96.3 | Cost tie with BU-01 |
| Thread reject (TH-01) | 29 | 4 | 522 | 5 | 100.0 | — |
| Handling dent (HD-01) | 12 | 5 | Not stated | — | — | No cost rate |

Tie: 219 + 73 + 56 + 29 + 12 + 9 = 398 defects; COPQ 14,248 USD (known rates; HD-01 not costed).
Burrs lead by count (55.0%) but cost 876 USD; bore oversize leads by cost (64.5%) and leads the work. Leak LK-01 is chronic, separate: flat by week, 5 old lot vs 4 new.
BO-01 by week: 2 · 2 · 1 · 2 · 3 · 46.

### 3. Signals and capability

| Stream | Period | n (class) | Mean (mm) | σ within | Cpk or Ppk (95%) | Signals |
|---|---|---|---|---|---|---|
| F-07 | Before onset | 102 (reportable) | 32.0002 | 0.00381 | Cpk 2.17 (1.87–2.48) | None |
| F-07 | After onset | 78 (indicative) | 32.0102 | 0.00553 | Ppk 0.75 | 18 (R2, then R1) |
| F-07 | Last week | 30 (indicative) | 32.0145 | 0.00519 | Ppk 0.69 | 10 of 10 beyond 3σ |
| F-08 | All | 179 (reportable) | 31.9993 | 0.00455 | Cpk 1.78 (1.59–1.97) | None |
| F-08 | Last week | 29 | — | — | Not reported (n < 30) | None |

Onset: F-07 Wed 27 Jan shift A (first point of the run); first signal Mon 1 Feb shift A (7 in a row one side); last good Tue 26 Jan shift B.
Ppk (F-07, last week) = min(32.025 − 32.0145, 32.0145 − 31.975) / (3 × 0.00505) = 0.0105 / 0.01515 = 0.69 (measurement system not verified).

![F-07 and F-08 subgroup means with baseline limits, onset and logged changes](control-chart.png)

### 4. Root-cause hypotheses

| # | Hypothesis (event, when) | T / I / M = score | Evidence for | Evidence against | Confirming test (pass/fail) | Status |
|---|---|---|---|---|---|---|
| 1 | F-07 clamp or locator set wrong (WO-5523, Wed 27 Jan 05:30) | 2 / 2 / 1 = 5 | Onset is the first subgroup after; only F-07 moved; both shifts | First-off part checked OK | Re-indicate locating pin, check clamp pressure, run 10 parts: mean within 0.0022 mm (1 SE) of CL 32.0003 confirms | Hypothesis |
| 2 | Casting lot 26-0119 machines differently (lot change, Mon 25 Jan 06:00) | 1 / 0 / 1 = 2 | Two days before onset; all 51 BO-01 since 27 Jan on the new lot | 4 in-control F-07 subgroups on it; F-08 same lot no step; split confounded with time — all output after 27 Jan is on 26-0119 | Run 10 retained old-lot castings on F-07: still oversize rules the lot out | Coincides, does not explain |
| 3 | Shift B setup method after setter rotation (Mon 25 Jan 14:00) | 1 / 0 / 1 = 2 | Two days before onset | 3 in-control subgroups between; both shifts drift; F-08 shift B no step | Only if 1 and 2 fail: compare shift-A and shift-B setups | Not supported |
| 4 | Air gauge AG-15 reads high (swap, Mon 1 Feb 06:00) | 0 / 0 / 1 = 1 | Swap day is when the rule first fired; no GR&R yet | 6 subgroups after the onset; F-08 on AG-15 +0.0004 mm | 10 retained parts on AG-15 and FG-2: bias above 0.005 mm (10% of tolerance) confirms | Not supported (gate open) |

Measurement gate: open — AG-15 has no GR&R since its 1 Feb install; the unchanged final gauge FG-2 also rejected the oversize parts, so a measurement-only cause is unlikely; cross-check 10 parts on AG-15 and FG-2 this week.

### 5. Containment and corrective actions

| # | Action | Type | Owner (role) | When | Approval |
|---|---|---|---|---|---|
| 1 | Run Op 30 on F-08 only until F-07 is re-set | Containment | Production lead | Today | Needs your OK |
| 2 | Quarantine F-07 parts made since 27 Jan shift A still on site | Containment | Quality engineer | Today | Needs your OK |
| 3 | 10-part cross-check, AG-15 vs FG-2 | Measurement gate | Metrology technician | This week | Needs your OK |
| 4 | Re-indicate F-07 locator, check clamp pressure, 10-part run | Confirming test | Maintenance technician | Today | Needs your OK |
| 5 | Re-set F-07 to drawing; add a 5-part SPC check after fixture maintenance | Permanent | Maintenance planner | After test 4 | Needs your OK |
| 6 | 20 subgroups no signal; Cpk ≥ 1.33 on ≥ 100 parts; BO-01 ≤ 2/week for 2 weeks | Verification | Quality engineer | From restart | — |

Suspect parts = 655 + 1,117 + 1,110 = 2,882 on F-07, 27 Jan shift A to 12 Feb.
For people to decide: release or hold of the 2,882 suspect parts, all passed 100% FG-2 check (quality manager); notifying Litware about the 29 Jan, 5 Feb and 12 Feb shipments, quantity Not stated (quality manager); root-cause sign-off (8D lead).

### 6. 8D starter

| D | Content | Status |
|---|---|---|
| D1 Team | Quality engineer (lead), production lead, maintenance, metrology, supplier quality | Proposed |
| D2 Problem | Op 30 bore oversize on F-07 since 27 Jan shift A, drifting, both shifts; F-08 unaffected | Drafted |
| D3 Containment | Actions 1–2; quality manager decides on 2,882 parts | Proposed — Needs your OK |
| D4 Root cause | WO-5523 clamp or locator; test 4; measurement gate open | Open — hypothesis |
| D5 Permanent action | Action 5 | Proposed — after D4 |
| D6–D8 | Verification (action 6); post-maintenance check in the PM procedure and PFMEA; close-out | Not started |

**Data readiness**
Used: six sample files; duplicate DL-0179 (BO-01, qty 1) removed; excluded row 324 (F-08, 9 Feb shift B, 3.2003, decimal slip); HD-01 (12) not costed; bundled script · Delivered: onset, Pareto, capability Confirmed; causes Hypothesis · Missing: AG-15 GR&R, shipped quantities, HD-01 cost rate · Would unlock: cross-check closes the gate; shipments size customer exposure.

**Next best actions**
- Post the containment alert to the Cell 3 Teams channel
- Plan the confirmation tests for the top two hypotheses
- Build the 8D pack: investigation doc + data workbook + review invite
