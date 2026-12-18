_Synthetic sample data — fictional company (Litware Logistics) · LW-60218 Stockton, CA → Phoenix, AZ · 53 ft reefer, 55 F · pickup Thu 14 Jan 08:00 · As of Tue 12 Jan 2027 09:00 · Weights: default · Benchmark $2,450 (Litware 90-day average, load file) · Mode: Sample · script_

**Bottom line:** Tender LW-60218 to Fabrikam Freight Lines at its $2,470 quote (score 79.6, 26 loads — High), with Contoso Cold Chain as backup — the two tie at 79.6 and Fabrikam's higher on-time (95.5 vs 93.5) decides. Northwind Reefer scores highest (91.0) but its cargo insurance expired Fri 8 Jan per your carrier file, so it is excluded; the tender needs your OK by Tue 15:00.

| Candidates | Excluded by gates | Recommended | Backup | Quote vs benchmark |
|---|---|---|---|---|
| 8 carriers (9 rows) | 🔴 Excluded 4 · 🟠 Verify 1 | 🟢 Fabrikam Freight Lines · 79.6 | 🟢 Contoso Cold Chain · 79.6 | $2,470 (+0.8%) vs $2,450 |

### 1. Gate check (per your data)
| Carrier | Gate | Your data says | Effect | Fix (owner role) |
|---|---|---|---|---|
| Northwind Reefer | G1 Insurance | Cargo expired Fri 8 Jan 2027 (checked Mon 11 Jan) | 🔴 Excluded | Carrier compliance team records a current certificate |
| Proseware Express | G4 Safety | Conditional; policy needs approval | 🔴 Excluded | Carrier procurement manager decides (**Needs your OK**) |
| Relecloud Logistics | G2 Compliance flag | "Under review - authority change reported" | 🔴 Excluded | Carrier compliance team clears or keeps the flag |
| Woodgrove Carriers | G3 Equipment | Dry van only; load needs reefer | 🔴 Excluded | None for this load |
| Trey Transport | Record age | Compliance checked Fri 20 Nov 2026 (53 days) | 🟠 Verify | Carrier compliance team re-checks |

Passed all four gates per your data (checked Mon 11 Jan): Fabrikam Freight Lines, Contoso Cold Chain, Wingtip Haulage.

### 2. Ranking (weighted score, highest first; ties within 0.5 → on-time, acceptance, lower quote, ID)
| Carrier | Score | On-time · Accept | Claims /100 | Quote vs bench | Loads (conf.) | Status |
|---|---|---|---|---|---|---|
| Northwind Reefer | `█████████░` 91.0 | 97.5 · 95.7 | 0.0 | $2,380 (−2.9%) | 46 — High | 🔴 Excluded — insurance |
| Wingtip Haulage | `█████████░` 88.5 | 100.0 · 100.0 | 0.0 | $2,450 (0.0%) | 3 — Low | 🟠 Low confidence |
| Proseware Express | `█████████░` 85.4 | 94.5 · 90.9 | 0.0 | $2,430 (−0.8%) | 18 — Medium | 🔴 Excluded — safety |
| Relecloud Logistics | `████████░░` 81.5 | 90.5 · 83.3 | 0.0 | $2,400 (−2.0%) | 9 — Medium | 🔴 Excluded — flag |
| Fabrikam Freight Lines | `████████░░` 79.6 | 95.5 · 90.0 | 3.8 | $2,470 (+0.8%) | 26 — High | 🟢 Recommended |
| Contoso Cold Chain | `████████░░` 79.6 | 93.5 · 91.7 | 0.0 | $2,520 (+2.9%) | 31 — High | 🟢 Backup |
| Trey Transport | `████████░░` 78.3 | 89.0 · 52.4 | 4.2 | $2,210 (−9.8%) | 24 — High | 🟠 Verify |
| Woodgrove Carriers | `████████░░` 75.8 | 92.5 · 85.0 | 0.0 | $2,650 (+8.2%) | 15 — Medium | 🔴 Excluded — equipment |

- Weights (default): On-time 30 · Acceptance 25 · Claims 15 · Cost 20 · Capacity/recency 10.
- Fabrikam Freight Lines: (30 × 95.5 + 25 × 90.0 + 15 × 61.5 + 20 × 45.9 + 10 × 100) ÷ 100 = 79.6.
- Tie: Fabrikam Freight Lines 79.6 and Contoso Cold Chain 79.6 are within 0.5; higher on-time (95.5 vs 93.5) puts Fabrikam first.

### 3. Recommendation and backup
- 🟢 **Recommended: Fabrikam Freight Lines** — clear on all four gates per your data, 26 loads on the lane (High), 95.5% on-time, 2 trucks offered for Thursday, last load Tue 5 Jan; quote $2,470 is $20 over benchmark (**Proposed · Needs your OK**).
- 🟢 **Backup: Contoso Cold Chain** — clear per your data, 31 loads (High), no claims, 91.7% acceptance, 1 truck offered; tender it if Fabrikam declines or has not confirmed by your reply-by time (Not stated — set one).
- 🟠 **Trial candidate: Wingtip Haulage** — 88.5 on 3 loads (Low); Proposed: offer it a lower-risk load to build history.
- **What would change the pick:** Northwind Reefer would rank first at $2,380 ($90 under Fabrikam) if a current cargo certificate is recorded in your carrier file; Proseware Express would become the pick at $2,430 if its Conditional rating is approved. Both **Needs your OK** (carrier compliance team; carrier procurement manager).

### 4. Cautions
- **Cheapest quote:** Trey Transport $2,210 is $260 under Fabrikam; at 52.4% acceptance (11 of 21) the expected saving is $136 with a 47.6% chance of rejection two days before a Thursday 08:00 pickup — and its compliance record is 53 days old (Verify).
- **Sample size:** Wingtip Haulage's 88.5 rests on 3 loads — perfect so far, too few to rank it above carriers with 26–31 loads.
- **Pick risks:** Fabrikam had 1 claim in 26 loads (3.8 per 100, above 2) — the reason it ties rather than leads; Contoso has none. Contoso's cargo insurance expires Fri 5 Feb 2027 (24 days), valid through delivery per your data; ask for the renewal before its next tender.
- **Notes vs data:** a West desk carrier rep notes Northwind's renewed certificate "went out Monday" — your carrier file (checked Mon 11 Jan) still shows 8 Jan; used the file; carrier compliance team confirms. Another rep notes Trey "will take every load" — data shows 52.4% acceptance over 180 days; used the data; carrier sales manager confirms.
- **Hypothesis:** Trey has trucks (3 offered for Thursday) but declines lower-paying tenders on this lane; check its last five rejections before relying on it.

### 5. Tender drafts (not sent)
**Tender — Fabrikam Freight Lines:** "Synthetic sample data — fictional company. Tender for load LW-60218: Stockton, CA → Phoenix, AZ, 53 ft reefer, bottled wine, 20 pallets, 38,000 lb. Pickup Thu 14 Jan 08:00; delivery Fri 15 Jan 06:00 (appointment). 55 F continuous; pulp temperature checked at pickup; temperature download required at delivery. Rate: $2,470 all-in, per your quote of 11 Jan. Please confirm you accept this load and send driver and truck details." **Proposed · Needs your OK** — tendering commits Litware Logistics to this rate. Draft — not sent.

**Backup notice — Contoso Cold Chain:** "Synthetic sample data — fictional company. We are asking whether you could hold a 53 ft reefer for Stockton, CA → Phoenix, AZ, pickup Thu 14 Jan 08:00, delivery Fri 15 Jan 06:00, 55 F continuous. If our plans change we may tender it to you at your $2,520 quote of 11 Jan. How long can you hold a truck?" **Needs your OK** — standby request, no rate committed. Draft — not sent.

**Data checks:** 9 rows → 8 carriers: Trey Transport listed twice — kept the 11 Jan quote ($2,210), dropped 4 Jan ($2,260) · Trey's compliance record is 53 days old → Verify · all percentages within 0–100; accepted ≤ offered for every carrier.

**Data readiness**
- Used: sample-load.txt, sample-lane-carriers.csv (9 rows), sample-lane-notes.txt; script.
- Delivered: gates, ranking, pick and backup, cautions, two drafts; scores Confirmed from the file; weights default (Assumption).
- Missing: a carrier reply-by time; Trey's current compliance record; Northwind's renewed certificate in the file.
- Would unlock: an updated compliance export could reopen Northwind Reefer (91.0, $2,380).

**Next best actions**
1. Build the lane pack: carrier scorecard workbook + tender emails + quarterly review invite
2. Post the carrier ranking to the ops Teams channel
3. Re-rank if Northwind Reefer's renewed certificate is recorded
