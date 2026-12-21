*Litware, Inc. · RFQ LIT-RFQ-27-078 · horizontal flow-wrapper, line 3 · 3 quotes · as of Mon 1 Feb 2027 · decision Fri 12 Feb 2027 · need date Fri 28 May 2027 · USD; EUR 1.0850 USD per EUR, 29 Jan 2027, Litware treasury planning rate · 5-year TCO · Synthetic sample data — fictional company · Calculated with the bundled script*

**Bottom line:** 🟠 Recommend Contoso with conditions at USD 361.6K–368.6K over 5 years — Proseware's cheapest headline (USD 262.5K) loses once its excluded installation, ex-works freight, second-year warranty and higher running costs are added. Before award, Contoso must extend its quote (it expires Wed 10 Feb, two days before the decision) and confirm the UL 508A panel; Fabrikam is the fallback if it can meet the need date — Needs your OK.

| Lowest headline | Lowest TCO | Recommendation | Open items | Risk flags (H / M / L) |
| --- | --- | --- | --- | --- |
| Proseware USD 262.5K | Contoso USD 361.6K–368.6K | 🟠 Contoso, with conditions | 2 (Proseware, Contoso) | 1 / 4 / 1 |

### 1. Scope coverage matrix

| # | Requirement | Contoso | Fabrikam | Proseware |
| --- | --- | --- | --- | --- |
| R1 | Flow-wrapper, 120 packs/min, 2 format sets (Must) | ✅ Included | ✅ Included | ✅ Included |
| R2 | Delivered DAP Litware plant (Must) | ✅ Included | ✅ Included | ❌ Excluded — EXW; buyer adder: freight |
| R3 | Installation and commissioning (Must) | ✅ Included (USD 18,500) | ✅ Included (EUR 21,000) | ❌ Excluded — open item |
| R4 | Training, 3 days (Should) | ✅ Included | ✅ Included | ✅ Included |
| R5 | Warranty 24 months (Must) | ✅ Included | ✅ Included | ❌ Excluded — 12 months; option USD 7,900 |
| R6 | UL 508A panel (Must, certification) | ❓ Unclear — "built to NFPA 79"; open item | ❌ Excluded — option EUR 6,500 | ✅ Included |
| R7 | Spares price (Should) | ✅ Per quarter | ✅ Per year | ✅ Per 1,000 h |
| R8 | Preventive maintenance (Should) | ✅ Included | ✅ Included | ✅ Included |
| R9 | Remote support, 24 h (Should) | ✅ Included | ✅ Included | ❓ Unclear — response time not stated |

Musts fully included: Contoso 4 of 5, Fabrikam 4 of 5, Proseware 2 of 5. No supplier includes every requirement as quoted; Contoso and Fabrikam cover every Scope requirement.

### 2. Normalized TCO (USD, 5 years)

| Line | Contoso | Fabrikam | Proseware |
| --- | --- | --- | --- |
| Headline as quoted | USD 284,900 | EUR 268,000 | USD 262,500 |
| Headline in USD | 284,900 | 290,780 | 262,500 |
| Options and adders | 0 | +7,053 UL 508A panel | +7,900 warranty year 2; +4,800 freight |
| Running × 5 years | 73,400 | 67,830 | 75,240 |
| Cost of money | 3,297 | 7,011 | 2,193 |
| Open items (range) | 0–7,053 | 0 | 18,500–22,785 |
| **TCO low–high** | **361,597–368,650** | **372,673** | **371,133–375,418** |
| Rank (TCO high) | 1 | 2 | 3 |

1. FX: EUR 268,000 × 1.0850 = USD 290,780; option EUR 6,500 × 1.0850 = USD 7,053.
2. Units: Contoso spares USD 1,700 per quarter × 4 = USD 6,800/year; Proseware spares USD 1,250 per 1,000 h × 4,000 h ÷ 1,000 = USD 5,000/year.
3. Energy: Proseware 1.50 kWh per 1,000 packs × 7,200 packs/h ÷ 1,000 = 10.8 kW × 4,000 h × USD 0.140 = USD 6,048/year (Contoso 8.0 kW = USD 4,480; Fabrikam 9.5 kW = USD 5,320).
4. Cost of money (Fabrikam): USD 297,833 × 8% × (30% × 172 + 60% × 88 + 10% × 30 days early) ÷ 365 = USD 7,011.
5. Incoterms: Proseware EXW → + USD 4,800 freight (Litware rate card, Assumption) and + 7 days transit → delivery Fri 30 Apr 2027.

Headline order Proseware < Contoso < Fabrikam; TCO order Contoso < Fabrikam < Proseware. Fabrikam would tie Contoso at 1.0721 USD per EUR (−1.2%).

![TCO by supplier, lowest first](tco-chart.png)

### 3. Open items and what could change the ranking

- Proseware R3 installation, ❌ Excluded: USD 18,500–22,785 (Contoso and Fabrikam prices; Assumption — range from other quotes, not a price).
- Contoso R6 UL 508A, ❓ Unclear: USD 0–7,053 (Fabrikam's option; Proseware includes it).
- Contoso vs Fabrikam: break-even USD 11,076 vs range 0–7,053 → Contoso stays ahead across the range.
- Proseware vs Contoso: break-even USD 16,017 vs range 18,500–22,785 → Proseware stays behind across the range.
- Contoso vs Proseware: break-even USD 13,821 vs range 0–7,053 → Contoso stays ahead across the range.
- Proseware vs Fabrikam: break-even USD 20,041 → could swing: Proseware is second only if installation comes in below USD 20,041.

No open item changes first place.

### 4. Risk flags

| Severity | Supplier | Flag | Evidence | Effect if not cleared |
| --- | --- | --- | --- | --- |
| 🔴 High | Fabrikam | Lead time (scored in Delivery) | "16 weeks after order" → Fri 4 Jun 2027, 7 days late | Line 3 start-up at risk |
| 🟠 Medium | Contoso | Certification | "control panel built to NFPA 79"; UL 508A not stated | Panel may need an upgrade |
| 🟠 Medium | Contoso | Validity | "Valid until Wed 10 Feb 2027", before the decision | Price can lapse before award |
| 🟠 Medium | Fabrikam | Commercial | 30% with order + 60% before shipment; no guarantee stated | USD 268.0K paid before delivery |
| 🟠 Medium | Proseware | Commercial | "subject to documented raw-material surcharges"; no cap | Price can rise at shipment |
| 🟡 Low | Contoso | Single-source | "Sealing jaws and cutting knives: OEM supply only" | Spares locked to one supplier |

Positive signals: tie-outs — all quotes tie to their totals; full Scope coverage — Contoso, Fabrikam; delivery slack — Proseware +28 days, Contoso +21 days.

### 5. Weighted scorecard

Weights: Default (Assumption — the RFQ sets none): TCO 40 · Delivery 20 · Scope 20 · Risk 20

| Rank | Supplier | TCO | Delivery | Scope | Risk | Weighted |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Contoso | 100.0 | 100 | 100.0 | 65 | 93.0 |
| 2 | Fabrikam | 98.9 | 75 | 100.0 | 85 | 91.6 |
| 3 | Proseware | 98.2 | 100 | 58.3 | 85 | 87.9 |

Sensitivity: moving 10 points from TCO to Risk puts Fabrikam first (90.2 vs 89.5); the other shifts and equal weights keep Contoso first.

### 6. Recommendation and clarification questions (drafts — not sent)

**Proposed — Needs your OK:** 🟠 award to Contoso, lowest TCO at both ends of every range and on time for the need date.
Conditions: Contoso extends validity in writing before Wed 10 Feb 2027 (buyer); Contoso confirms UL 508A or prices the upgrade — it stays first up to USD 11,076 (buyer with the line 3 engineer).
Fallback: Fabrikam, if it can deliver by Fri 28 May 2027 and offers an advance-payment guarantee.

| Supplier | Question (draft — we are asking …) | Why it matters | Affects ranking or award |
| --- | --- | --- | --- |
| Contoso | to extend quote validity to at least Fri 26 Feb 2027, in writing | Quote lapses before the decision | Yes |
| Contoso | to confirm the panel is UL 508A listed, or price the upgrade | Open item up to USD 7,053 | Yes |
| Contoso | for 5-year prices of OEM-only sealing jaws and knives | Single-source spares | No |
| Fabrikam | whether delivery to site by Fri 28 May 2027 is possible | 7 days late as quoted | Yes |
| Fabrikam | for an advance-payment guarantee on the 90% paid before delivery | Payment exposure | No |
| Proseware | to price installation and commissioning for line 3 | Open item USD 18,500–22,785 | Yes |
| Proseware | to cap or remove the raw-material surcharge clause | Price can rise | Yes |
| Proseware | to confirm the remote-support response time | R9 unclear | No |

**Data readiness**
Used: RFQ and three quotes, all lines read; bundled script · Delivered: coverage, conversions, TCO and flags Confirmed; FX rate, freight estimate, default weights and open-item ranges Assumption · Missing: Proseware installation price, Contoso UL 508A status, evaluation weights · Would unlock: those two answers turn both TCO ranges into single figures.

**Next best actions**
- Draft the clarification emails to each supplier
- Build the award pack: comparison workbook + approval memo + supplier notification drafts
- Re-run the scorecard with risk weighted at 30 points
