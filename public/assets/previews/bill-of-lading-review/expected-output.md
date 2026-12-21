*Coho Winery → Northwind Traders Europe B.V. · Draft BL WWIL27OAK00458 (booking WWB2701458) · HARBOR STAR 701E, Oakland → Rotterdam · as of Thu 7 Jan 2027 08:00 Pacific · approval due Fri 8 Jan 2027 12:00 Pacific · Synthetic sample data — fictional company · Checks: bundled script · Reviewer: shipper's export desk (Assumption)*

**Bottom line:** 🔴 Not ready — 5 Critical and 1 Major findings, all on the carrier's draft: a container number that fails its check digit, a wrong seal, the wrong notify party, a missing letter-of-credit phrase, an unreadable originals count and a total weight 450 kg too high. Your SI, invoice and packing list agree, so send one amendment request to Wide World Importers Line today (Needs your OK) and approve only a corrected draft, after LC desk sign-off, before Fri 8 Jan 12:00 Pacific.

| Call | Critical | Major | Minor | Unread fields |
| --- | ---: | ---: | ---: | ---: |
| 🔴 Not ready | 5 | 1 | 1 | 1 |

### 1. Discrepancy matrix (priority order)

BL issuer = Wide World Importers Line documentation desk.

| # | Field | Draft BL | Source value (document) | Severity | Downstream impact | Fix (owner) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Notify party | NORTHWIND TRADERS INC., … SEATTLE, WA, USA | NORTHWIND TRADERS EUROPE B.V., HAVENWEG 210, 3089 ROTTERDAM, NETHERLANDS (SI; LC: "notify applicant") | 🔴 Critical | Arrival notice goes to the US office: late clearance, demurrage; LC refusal | Change to the SI wording (BL issuer; LC desk confirms) |
| 2 | Container no. (box 3) | WWLU 457595 2 — check digit fails (should be 7) | WWLU 547595 2 (SI, packing list) | 🔴 Critical | Filing won't match the box: customs hold, amendment fee after issue | Change to WWLU 547595 2 (BL issuer) |
| 3 | Seal (WWLU 525785 8) | WWL5094551 | WWL5094515 (SI, packing list) | 🔴 Critical | Inspection, integrity dispute, customs hold | Change to WWL5094515 (BL issuer) |
| 4 | Cargo description | … 12 X 750 ML BOTTLES PER CASE, LC NO. WGB-DC-26-0457 | Adds "AS PER PROFORMA INVOICE NO. CW-PI-2611" (SI; LC-required wording) | 🔴 Critical | Bank may refuse: payment delay, discrepancy fees | Insert the phrase before "LC NO." (BL issuer; LC desk confirms) |
| 5 | Number of originals | [ILLEGIBLE] | THREE (3); LC: full set 3/3 (SI) | 🔴 Critical — not verified | LC refusal; release problems | Ask for a readable draft showing THREE (3) (BL issuer; LC desk confirms) |
| 6 | Total gross weight | 49,837.0 kg | 49,387.0 kg (BL container rows, SI, invoice, packing list) | 🟠 Major | Manifest and customs mismatch; documents inconsistent for the LC | Correct the total to 49,387.0 kg (BL issuer; LC desk confirms) |
| 7 | Port of loading | OAKLAND, USA (USOAK) | OAKLAND, CA, USA (USOAK) (SI) | 🟡 Minor | Formatting only; same UN/LOCODE | Align while amending (BL issuer) |

### 2. Container and seal checks (ISO 6346)

| Container (BL) | Check digit expected / shown | Result | Seal: BL vs SI and packing list |
| --- | --- | --- | --- |
| WWLU 869577 6 | 6 / 6 | 🟢 Pass | WWL9753506 — match |
| WWLU 525785 8 | 8 / 8 | 🟢 Pass | WWL5094551 vs WWL5094515 — 🔴 differs |
| WWLU 457595 2 | 7 / 2 | 🔴 Fail | WWL6106065 — match |
| WWLU 413718 5 | 5 / 5 | 🟢 Pass | WWL2125766 — match |

Sum line, WWLU 457595 2: 35 + 70 + 92 + 256 + 64 + 160 + 448 + 640 + 2,304 + 2,560 = 6,629; 6,629 mod 11 = 7 → expected 7, shown 2. All SI and packing-list numbers pass. Box 3 swaps the first two serial digits of WWLU 547595 2 (Hypothesis: typing error; same seal, weight and cases).

### 3. Tie-outs

| Tie | Values | Δ | Result |
| --- | --- | --- | --- |
| BL total gross = sum of BL container rows | 49,837.0 vs 12,514.0 + 12,250.0 + 12,338.0 + 12,285.0 = 49,387.0 kg | +450.0 kg (+0.91%) | 🔴 Fail (internal tie) |
| BL total gross vs SI, invoice, packing list | 49,837.0 vs 49,387.0 kg | +450.0 kg (+0.91%; tolerance 0.5%) | 🔴 Fail — Major |
| Container gross, BL vs packing list | 4 of 4 equal | 0 | 🟢 Pass |
| Packages | 40 pallets / 3,000 cases: BL rows, BL total, SI, invoice, packing list | 0 | 🟢 Pass |
| Measurement | 72.360 m³: BL rows, BL total, SI, packing list | 0 | 🟢 Pass |

Only the BL total line is wrong; 49,837 looks like 49,387 with two digits transposed (Hypothesis).

### 4. Items for human review (LC desk; not decided here)

- LC wording: "CALIFORNIA RED WINE" and "LC NO. WGB-DC-26-0457" are present. "AS PER PROFORMA INVOICE NO. CW-PI-2611" is missing (row 4).
- LC clause (full set 3/3 clean on board, to order of Woodgrove Bank, freight prepaid, notify applicant): consignee and FREIGHT PREPAID match; LC-sensitive rows 1, 4, 5 and 6 are open.
- At issue: on-board date on or before 20 Jan 2027 (LC latest shipment); the draft says "to be added at loading".
- No dangerous goods indicated (SI: non-hazardous still wine); DG review not triggered. Sanctions screening is out of scope — confirm your compliance check is complete.

### 5. Unread fields and what passed

- **Unread:** number of original BLs ([ILLEGIBLE] on the scan) — not verified; the LC needs a full set.
- **Passed:** shipper, consignee, booking, vessel/voyage, port of discharge, freight prepaid (consistent with CIF), HS code 2204.21, marks, packages, measurement, 3 of 4 check digits.
- **Pending at issue:** on-board date; place and date of issue.

### 6. Correction plan and amendment request (draft — Needs your OK; not sent)

- Proposed: send the amendment request below (rows 1–7) — export coordinator — today. Needs your OK.
- Proposed: LC desk reviews rows 1, 4, 5, 6 and section 4 — trade-finance desk — today. Needs your OK.
- Proposed: re-check the corrected draft; approve only with 0 Critical and 0 Major — documentation supervisor — before Fri 8 Jan 12:00 Pacific.
- If no corrected draft arrives in time, do not approve this one; ask the carrier how a late correction affects loading.

> **To:** Wide World Importers Line — documentation desk
> **Subject:** Draft BL WWIL27OAK00458 / booking WWB2701458 — corrections before approval
> We cannot approve this draft. Please correct:
> 1. Notify party → NORTHWIND TRADERS EUROPE B.V., HAVENWEG 210, 3089 ROTTERDAM, NETHERLANDS.
> 2. Container 3: WWLU 457595 2 → WWLU 547595 2 (fails check digit; per SI).
> 3. Seal for WWLU 525785 8: WWL5094551 → WWL5094515.
> 4. Description: add "AS PER PROFORMA INVOICE NO. CW-PI-2611" before "LC NO. WGB-DC-26-0457".
> 5. Number of originals: unreadable on the draft; must read THREE (3).
> 6. Total gross weight: 49,837.0 → 49,387.0 KGS (sum of container weights).
> 7. Port of loading: OAKLAND, CA, USA (USOAK), as per SI.
> Please send a corrected draft before the approval cut-off, Fri 8 Jan 2027 12:00 Pacific.
> Coho Winery export desk

**Data readiness**
Used: draft BL (1 field unreadable), SI with LC extract, invoice, packing list; bundled script · Delivered: check digits, ties, comparison (Confirmed); transposition causes (Hypothesis) · Missing: full LC text, booking, VGM · Would unlock: the full LC, to test every clause

**Next best actions**
- Build the correction pack: amendment email + discrepancy workbook + customer update
- Post the hold notice to the docs team in Teams
- List the LC clauses the LC desk must confirm
