*Synthetic sample data — fictional company (Tailspin Toys) · TT-RH-220 rotor housing · 480,000 a year · 3-year horizon · as of Mon 11 Jan 2027 · decision Fri 29 Jan 2027 · weights Locked · Calculated with the bundled script*

**Bottom line:** 🟠 Recommend with conditions: Contoso Polymers as single source — score 87.5 on the locked weights and $2,894.8K risk-adjusted over 3 years, $108.8K more than the status quo (Fabrikam Plastics single source, $2,786.0K). The premium buys 150 instead of 1,450 ppm, 98.4% instead of 86.0% on time and Low instead of High supply risk; before award, Contoso must confirm Tailspin Toys owns the mould (H4); fallback Proseware Moulding 60 / Contoso Polymers 40 (85.3) — Needs your OK.

| Options (Q · V · E) | Status quo, risk-adjusted | Recommended | Cheapest risk-adjusted | Break-even chance |
| --- | --- | --- | --- | --- |
| 4 (Q 2 · V 1 · E 1) | $2,786.0K | Contoso single source — 🟠 with conditions | Proseware 60 / Fabrikam 40, $2,772.4K | 27.3% (used 20%) |

### 1. Requirement screen and data checks

| Option (region) | Hard requirements not passed | Capacity, % of volume |
| --- | --- | --- |
| Fabrikam Plastics (Offshore, incumbent) | none | 125.0% |
| Proseware Moulding (Nearshore) | none | 62.5% |
| Contoso Polymers (Domestic) | H4 Unknown — quote silent on mould ownership | 145.8% |
| Litware Injection (Offshore) | H2 Fail: ISO 9001 expired 2026-11-30; H4 Unknown | 104.2% |

- Data check: Contoso history is on the TT-BX-105 battery cover, not this part → used as a proxy (Assumption).
- Data check: Fabrikam on time — options file 91.0% (2025 scorecard) vs 2026 history 86.0% (172 of 200) → history used; "never missed a ship date" does not hold.
- Data check: Proseware capacity — signed statement 300,000 a year vs "can run the full 480k" on a call → statement used.
- Data check: Litware's "renewal audit is booked" does not change H2; the certificate is expired on the decision date.

### 2. Option scores

Weights: Locked (sourcing council, 20 Nov 2026, before quotes): Cost 40 · Quality 25 · Delivery 20 · Risk 15

| Option | Loaded $/unit | Cost | Quality | Delivery (n, confidence) | Risk | Weighted |
| --- | --- | --- | --- | --- | --- | --- |
| Proseware Moulding | 1.7826 | 83.9 | 77.5 | 100.0 (9, Low) | 60.0 | 81.9 |
| Contoso Polymers | 1.9361 | 39.5 | 92.5 | 98.4 (64, High) | 90.0 | 72.1 |
| Fabrikam Plastics | 1.7270 | 100.0 | 27.5 | 86.0 (200, High) | 30.0 | 68.6 |
| Litware Injection — Excluded | 1.5802 | 100.0 | 55.0 | 50.0 (no history, Low) | 60.0 | 72.8, not ranked |

Unit TCO Contoso: 1.78 + 0.03 + 0% duty + 150 ÷ 1,000,000 × $8.00 + 22% × 1.81 × 12 days ÷ 365 = 1.8243; loaded 1.8243 + $53,667 ÷ 480,000 = 1.9361.
Cheapest unit price: Litware $1.24 — Excluded on H2, so it never enters a structure.

### 3. Sourcing structures

| Rank | Structure | TCO $K | Disruption $K | Risk-adjusted $K | Score | Note |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Contoso single source | 2,788.0 | 106.8 | 2,894.8 | 87.5 | Verify H4 |
| 2 | Proseware 60 / Contoso 40 | 2,758.5 | 101.1 | 2,859.6 | 85.3 | Verify H4 |
| 3 | Proseware 60 / Fabrikam 40 | 2,595.5 | 177.0 | 2,772.4 | 80.5 | Tie, ranked first |
| 4 | Contoso 80 / Fabrikam 20 | 2,832.0 | 79.8 | 2,911.7 | 80.7 | Tie; Verify H4 |
| 5 | Fabrikam single source | 2,486.9 | 299.1 | 2,786.0 | 67.6 | Status quo |

- Tie: Proseware 60 / Fabrikam 40 (80.45) and Contoso 80 / Fabrikam 20 (80.72) are within 0.5 points → lower risk-adjusted cost ($2,772.4K vs $2,911.7K) ranks Proseware 60 / Fabrikam 40 first.
- Infeasible: Proseware single source — capacity 300,000 < 480,000.
- Disruption, recommended: 5% × 8.57 wk × 480,000 ÷ 52 × $9.00 = $35,604 a year.
- Disruption, status quo: 20% × 6.00 wk × 480,000 ÷ 52 × $9.00 = $99,692 a year.

Chart: risk-adjusted cost by structure — can be added to the decision deck if you build it.

### 4. Trade-offs

- **Status quo:** Fabrikam is cheapest before risk ($2,486.9K) and carries the largest expected disruption ($299.1K); Contoso adds $12.6K a year and $71.0K one-time, so no payback — Fabrikam stays cheaper risk-adjusted unless its disruption chance exceeds 27.3% a year (20% used, High rating, Assumption).
- **Cheapest risk-adjusted:** Proseware 60 / Fabrikam 40 at $2,772.4K; the recommendation costs $122.4K more and buys Quality 92.5 vs 57.5 and Risk 90.0 vs 48.0.
- **Single vs dual:** the best dual, Proseware 60 / Contoso 40, is $35.2K cheaper but scores 2.2 lower; it cuts disruption only $5.7K because Proseware's Medium risk adds exposure, and needs a second mould ($72.0K).
- **Top-scoring option:** Proseware (81.9) can take only 62.5% of volume; its best structure is the fallback.
- **Make vs buy:** none — no make option.

### 5. Sensitivity and weights record

- Cost +10: Contoso single source — unchanged.
- Cost −10: Contoso single source — unchanged.
- Equal weights: Contoso single source — unchanged.
- Weights scenario (proposed after scoring — not the record): Cost 60 · Quality 15 · Delivery 15 · Risk 10 (finance business partner, 8 Jan) → Proseware 60 / Fabrikam 40 (87.6) — changes the leader; the locked weights stand unless the sourcing council records a reason.

### 6. Recommendation (Proposed — Needs your OK)

**Proposed — Needs your OK**
- 🟠 Recommend with conditions: Contoso Polymers as single source for TT-RH-220.
- Condition: Contoso confirms in writing that Tailspin Toys owns the mould (H4) before the council on Fri 29 Jan 2027 — owner: category manager.
- Fallback: Proseware 60 / Contoso 40 (85.3, $35.2K cheaper) — same H4 condition; Proseware's 100% on time rests on 9 trial shipments (Low confidence).
- Would change it: if Contoso cannot confirm H4, the first structure without Contoso is Proseware 60 / Fabrikam 40 (80.5).
- Hypothesis: Fabrikam's 1,450 ppm comes from wear on the 2023 mould — check before reusing it in any split.

Transition from the data: new mould and qualification at Contoso ($71.0K) before the first shipment; Fabrikam keeps supplying until then; its $0.12 freight is fixed only to 30 Jun 2027 (Assumption that it holds).

**Data readiness**
Used: four sample files (4 options, 27 history rows, 10 notes); bundled script. Delivered: screen, history checks, scores, 5 structures, recommendation — Confirmed from the files; rating-based chances, Contoso proxy history and Fabrikam freight after 30 Jun 2027 are Assumptions. Missing: Contoso H4. Would unlock: H4 confirmed turns the status to 🟢 Recommend.

**Next best actions**
- Build the council pack: decision deck + evaluation workbook + verification email
- Re-run with a 30% disruption chance at Fabrikam
- Draft a Teams note on the late weights proposal
