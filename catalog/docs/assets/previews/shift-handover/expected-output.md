**Synthetic sample data — fictional company**

*Fabrikam Northgate packaging hall · Late → Night handover · as of Wed 10 Mar 2027 21:45 (Night starts 22:00) · shift log 20 rows (19 unique); line status; previous handover 13:45 · Synthetic sample data — fictional company · Checks: bundled script*

**Bottom line:** Three conditions carry into the Night shift, led by the open handrail and permit above Line 4 (SC-07), dropped from the Late notes, and held batch QH-118, although a note says it can go. The Night shift lead checks SC-07 and the Line 2 lockout on the floor, keeps the 12 held pallets in lane 4 until the Quality technician releases them, and assigns owners to EQ-301, L4-GLUE and UT-04 (Needs your OK).

| Carry-over conditions | Open items | To acknowledge | Vague notes | Since last handover |
| ---: | ---: | ---: | ---: | --- |
| 3 | 8 (4 new) | 7 | 4 | 4 new · 2 resolved · 1 worse · 1 dropped |

### 1. Status by line (Late shift, 14:00–22:00)

| Line | State at handover | Output vs plan (units) | Downtime (min) | Open items |
| --- | --- | --- | ---: | --- |
| Line 1 | 🟢 Running | 1,150 / 1,200 = 95.8% | 15 | QH-118 |
| Line 2 | 🔴 Down | 520 / 1,000 = 52.0% | 230 | L2-TUN |
| Line 3 | 🟠 Running with issue | 905 / 1,100 = 82.3% | 75 | EQ-301 |
| Line 4 | 🟢 Running | 812 / 800 = 101.5% | 0 | L4-GLUE |
| Palletiser | 🟢 Running | No plan | 40 | — |
| Total (lines with a plan) | — | 3,387 / 4,100 = 82.6% | 360 | 4 |

Other areas: Mezzanine above Line 4 (SC-07); Compressor house (UT-04); All lines (PPL-01); Dispatch lane 2 (DSP-12).

### 2. Carry-over conditions — never dropped

| Item | Where | Condition now | Since (age) | Clears only when | Owner role |
| --- | --- | --- | --- | --- | --- |
| SC-07 | Mezzanine above Line 4 | Handrail section off above Line 4; barricade in place; permit WP-0412 open — **Dropped from the outgoing notes; carried forward as open** | Tue 9 Mar 15:10 (4 shifts · 30.8 h) | Guard or handrail refitted and checked; any permit closed by the issuer | Maintenance supervisor |
| QH-118 | Line 1 | Batch 2703-L1-14 on hold, 12 pallets (1,440 cases), lane 4 — **conflict: L-115 (Line 1 team leader, "sorted", "I think", "can go") vs L-107 (Quality technician) — hold stands** | Wed 10 Mar 09:20 (2 shifts · 12.7 h) | Released in writing by the quality role | Quality technician |
| L2-TUN | Line 2 | Tunnel isolated and locked out (LOTO tag 2-117), Line 2 down | Wed 10 Mar 18:10 (1 shift · 3.8 h) | Work finished and tested; lock removed by the lock holder | Maintenance technician |

Releases and restarts stay with the Quality technician (QH-118), the lock holder (tag 2-117) and the permit issuer (WP-0412). Oldest: SC-07, Tue 15:10 → Wed 22:00 = 30.8 h; shift starts Tue 22:00, Wed 06:00, 14:00, 22:00 = 4 shifts.

### 3. Open issues — owner and next step

| Pri | Item | Issue | Owner role | Next step · by | Age | Flags |
| --- | --- | --- | --- | --- | --- | --- |
| 🔴 P1 | SC-07 (Safety) | Handrail section off above Line 4 | Maintenance supervisor | Refit handrail and close permit WP-0412 · Thu 11 Mar | 4 shifts · 30.8 h | Dropped; Guarding; Aged |
| 🔴 P1 | QH-118 (Quality) | Batch 2703-L1-14 on hold, 12 pallets (1,440 cases), lane 4 | Quality technician | Retest 5 samples; QA decides release · 23:00 | 2 shifts · 12.7 h | Conflict L-115 — hold stands; Vague: L-115 |
| 🔴 P1 | L2-TUN (Equipment) | Line 2 shrink tunnel heater bank 3 failed at 18:05 | Maintenance technician | Fit element, test, remove LOTO (lock holder only) · Thu 11 Mar 06:00 | 1 shift · 3.8 h | Isolation; Line down |
| 🟠 P2 | EQ-301 (Equipment) | Case packer infeed jams | Not stated | Not stated | 3 shifts · 23.3 h | Aged; Recurring 4 · 6 · 9; Worse 6 → 9; No owner; Vague: L-117 |
| 🟠 P2 | L4-GLUE (Equipment) | Glue pot temperature about 5°C high | Not stated | Check glue pot temperature each hour · Not stated | 2 shifts · 14.5 h | No owner; Vague: L-113 |
| 🟠 P2 | UT-04 (Equipment) | Compressor 2 pressure dropping a bit | Not stated | Not stated | 1 shift · 1.2 h | No owner; Vague: L-116 |
| ⚪ P3 | PPL-01 (People) | 2 of 9 Night shift operators on leave | Production planner | Run Lines 1 and 3 tonight; Line 4 unstaffed · Not stated | 1 shift · 0.5 h | — |
| ⚪ P3 | DSP-12 (Production) | Trailer T3 for Wingtip Toys not collected | Dispatch lead | Load trailer T3 at 23:30 · 23:30 | 1 shift · 0.7 h | — |

Open items 8 = P1 3 (act at shift start) + P2 3 (this shift) + P3 2 (track).
- Hypothesis: L-103 (03:10, Line 1 sealing jaw temperature alarm at 03:05) preceded QH-118 — Quality technician to check.
- L-110 blames a crew; restated: check Line 3 guide settings at start-up (Hypothesis).

### 4. What changed since the last handover (Wed 13:45)

| Change | Item | Was → now |
| --- | --- | --- |
| Dropped | SC-07 | Open → Open — not mentioned in the outgoing notes; carried forward |
| Worse | EQ-301 | Monitoring → Monitoring; 6 → 9 events per shift |
| New | L2-TUN, UT-04, DSP-12, PPL-01 | — → open |
| Still open | QH-118 | On hold → On hold — conflict L-115 |
| Still open | L4-GLUE | Monitoring → Monitoring |
| Resolved | L4-LBL | Open → Closed (L-111 15:30, Maintenance technician) |
| Resolved | PAL-03 | Open → Closed (L-112 16:40, Maintenance technician) |

Previous handover 6 open = 2 resolved + 1 worse + 2 still open + 1 dropped. In scope 10 = 6 from the previous handover + 4 new.
Working well: L-114 (L2-TUN) is a complete note (owner, next step, time); L-111 and L-112 closed with evidence.

### 5. Notes that need specifics

| Entry | Item | Vague words | Missing | Ask the outgoing lead |
| --- | --- | --- | --- | --- |
| L-113 17:00 | L4-GLUE | "should be ok" | owner · by when · limit | Who owns it? By when? What reading or count means stop or call out? |
| L-115 19:30 | QH-118 | "I think" | none at item level | Confirm with the Quality technician; hold stands. |
| L-116 20:50 | UT-04 | "a bit", "someone" | owner · next step · by when · limit | Who owns it? What is the next step? By when? What reading or count means stop or call out? |
| L-117 21:00 | EQ-301 | "keep an eye" | owner · next step · by when · limit | Who owns it? What is the next step? By when? What reading or count means stop or call out? |

Asks are drafts for the Late shift lead — Needs your OK; not sent.

### 6. Acknowledge and read back

| Ack | Item | What the Night shift lead accepts |
| --- | --- | --- |
| ☐ | SC-07 | Dropped — confirm on the floor before start-up; guarding stays until cleared (section 2) |
| ☐ | QH-118 | Hold stands despite L-115; only the quality role releases |
| ☐ | L2-TUN | Line 2 down; isolation stays until cleared (section 2) |
| ☐ | EQ-301 | No owner — assign (Needs your OK) |
| ☐ | L4-GLUE | No owner — assign (Needs your OK) |
| ☐ | UT-04 | No owner — assign (Needs your OK) |
| ☐ | PPL-01 | Staffing: 2 of 9 Night shift operators on leave |

Acknowledge 7 = P1 3 + other conditions 0 + no owner 3 + people 1.

Read-back — expected answer after the dash:
☐ 1 Conditions: where, and what keeps each safe? — SC-07 Mezzanine above Line 4 (guarding); QH-118 Line 1 (hold); L2-TUN Line 2 (isolation)
☐ 2 Holds: what, where, and who releases? — QH-118 Line 1; only the Quality technician releases
☐ 3 Faults: what is down or faulty, and the limit? — Down: Line 2; faults with no limit stated: EQ-301, L4-GLUE, UT-04 — ask
☐ 4 Timed: what happens at a set time this shift? — 23:00 QH-118; 23:30 DSP-12; Thu 11 Mar 06:00 L2-TUN
☐ 5 Owners: who owns each open item? — No owner yet: EQ-301, L4-GLUE, UT-04
☐ 6 Staffing: who is on, and what is not staffed? — PPL-01: 2 of 9 Night shift operators on leave; Run Lines 1 and 3 tonight; Line 4 unstaffed

**Data readiness**
Used: shift log (L-118 duplicate counted once), line status, previous handover 13:45; bundled script.
Delivered: 3 conditions, 8 open items (Confirmed); 2 Hypotheses (L-103, L-110).
Missing: owners and limits for EQ-301, L4-GLUE, UT-04.
Would unlock: the four answers give owners and limits.

**Next best actions**
- Build the shift-start pack: handover sheet + carry-over register + Teams post
- Draft the clarification asks for the 4 vague notes
- Show the EQ-301 history across the last three shifts
