*Contoso, Ltd. · sample-spend-lines.csv (3,445 lines), sample-contracts.csv, sample-procurement-notes.txt · 1 Jan–31 Dec 2026 · as of Mon 4 Jan 2027 · Synthetic sample data — fictional company · Figures: bundled script · USD*

**Bottom line:** $875.7K run-rate ($540.5K–$1.21M) identified in $42.9M of addressable spend; $499.0K lands in 2027, 41.6% of the $1.2M target. Start with MRO contract compliance and the MRO and carton price gaps ($319.0K mid together); MRO is 44.0% on contract since July, not the 90% the notes claim.

| Addressable spend | Suppliers (after merge) | Off contract | Pipeline mid (range) | In-year vs target |
| --- | --- | --- | --- | --- |
| $42.9M | 106 (110 names) | $4.62M (16.2% of contracted) | $875.7K ($540.5K–$1.21M) | $499.0K = 41.6% of $1.2M |

### 1. Data checks and tie-out

- TIE 1: Σ 14 categories = $44,110,713.51 vs total $44,110,713.51 → ties. TIE 2: Σ 106 suppliers after merging = $44,110,713.51 → ties.
- TIE 3: price harmonisation $2.73M + off-contract $2.95M + consolidation $6.20M + tail $0.60M + not in a lever $30.46M = $42.94M addressable → ties; each line counted once.
- 110 names → 106 suppliers: Fabrikam Industrial Supply (3 names, vendor ids V3001, V3187, V3342; $1.96M), Northwind Packaging (2 names; $2.56M), Proseware Industrial (2 names; $0.69M).
- Possible duplicate, not merged: "Fabrikam Industial Supply" (V3409, $62.7K, similarity 0.98). If confirmed, that spend moves on contract and O1 falls by $3.1K–$6.3K (Hypothesis).
- 5 possible duplicate invoice lines ($50.5K); 12 credit lines (−$15.8K, kept); 14 lines without a category ($40.1K, Unclassified).

### 2. Where the money goes

| Category | Spend ($M) | Share | Cum. | Suppliers | On contract |
| --- | ---: | ---: | ---: | ---: | --- |
| Raw materials - steel | 12.6 | 28.5% | 28.5% | 2 | 100.0% |
| Resins and plastics | 6.2 | 14.0% | 42.5% | 2 | No contract |
| MRO | 4.3 | 9.8% | 52.3% | 32 | 45.2% |
| Freight and logistics | 3.8 | 8.6% | 60.9% | 3 | 92.3% |
| Packaging | 3.6 | 8.2% | 69.1% | 3 | 70.8% |
| Electrical components | 3.1 | 7.1% | 76.1% | 9 | No contract |
| Professional services | 2.4 | 5.5% | 81.6% | 14 | No contract |
| Other 7 categories | 8.1 | 18.4% | 100.0% | — | — |

- 16 of 104 addressable suppliers (15.4%) make 80.7% of addressable spend.
- Tail = 88 suppliers (84.6% of suppliers) · $8.28M (19.3% of addressable spend) · 1,831 lines (53.5% of addressable lines).
- Chart: Pareto of spend by category; 7 of 14 categories make 80% of spend.
- Holding: Raw materials - steel 100.0%, IT software 97.2%, Freight and logistics 92.3% on contract.

### 3. Leakage findings

| # | Finding | Evidence (both values) | Size | Label |
| --- | --- | --- | --- | --- |
| 1 | ❌ MRO claim not supported | Notes: "about 90% … since the June catalog relaunch" vs data 44.0% on contract Jul–Dec (46.7% Jan–Jun) | $2.37M off contract | Confirmed |
| 2 | Off-contract spend | MRO 45.2% on contract (Fabrikam Industrial Supply), Packaging 70.8% (Northwind Packaging), Temporary labour 69.3% (Adventure Works Staffing) | $4.62M | Confirmed |
| 3 | Three prices for one carton | CTN-2418: contract 1.12/EA (Northwind Packaging, C-PKG-01) vs 1.27 (Alpine Packaging, Columbus) and 1.39 (Wingtip Containers, Reno); Alpine still buying in Q4, shortage ended Q1 | $114.4K gap | Confirmed |
| 4 | MRO items above contract | BRG-6205: contract 4.80/EA (Fabrikam Industrial Supply) vs 6.10 (Litware Tools, Proseware Industrial) and 7.45 (10 suppliers: Alpine Fasteners, Alpine Seals +8 more); GLV-NIT and FLT-HYD too | $150.6K gap | Confirmed |
| 5 | Best-price gaps, no contract | ELC-RLY24: best 11.20/EA (Wide World Electric) vs 11.60 (Coho Electric), 13.90 (Trey Electric) and 14.50 (5 suppliers); CBL-12AWG 96.00 vs 104.00/ROLL (Coho Electric); LAP-14 1,180 vs 1,265/EA (Woodgrove Devices) | $110.8K gap | Confirmed |
| 6 | Fragmented categories | MRO 32 suppliers (top 45.2%), Professional services 14 (21.9%), Facilities 18 (19.3%), Electrical 9 (34.0%) | $11.3M | Confirmed |
| 7 | Non-PO spend | Professional services 48.0% of category non-PO; Facilities 32.8%; all categories $3.65M (8.5% of addressable) | $1.16M | Confirmed |
| 8 | Contract coverage gap | Resins and plastics: no contract in the register; notes say price letters sit with the category manager | $6.2M | Question |
| 9 | Q4 worse than Q3 | On-contract share 85.9% → 81.0%; 8 new suppliers ($288.1K); non-PO 7.7% → 8.8% | $288.1K new | Confirmed |

Not a variance: 28.00/BDL25 = 1.12/EA each (CTN-2418); 18.50/BOX100 = 0.1850/EA each (GLV-NIT).

Other claims: utilities paid without POs by design (0 of 25 lines have a PO) ✅; professional-services frameworks expired (none in the register) ✅.

### 4. Opportunity pipeline

| ID | Opportunity | Formula | Low–high (mid) | Ease | In-year mid |
| --- | --- | --- | --- | --- | --- |
| O1 | Off-contract — MRO | $1.60M × 5–10% | $80.1K–$160.2K ($120.2K) | 🟢 Easy | $100.1K |
| O2 | Price — MRO (BRG-6205, GLV-NIT, FLT-HYD) to contract | gap $150.6K × 50–100% | $75.3K–$150.6K ($113.0K) | 🟢 Easy | $94.1K |
| O3 | Price — Packaging (CTN-2418) to contract | gap $114.4K × 50–100% | $57.2K–$114.4K ($85.8K) | 🟢 Easy | $71.5K |
| O4 | Off-contract — Temporary labour (from April) | $718.5K × 5–10% | $35.9K–$71.9K ($53.9K) | 🟢 Easy | $40.4K |
| O5 | Off-contract — Freight and logistics | $292.0K × 5–10% | $14.6K–$29.2K ($21.9K) | 🟢 Easy | $18.3K |
| O6 | Price — Electrical (ELC-RLY24, CBL-12AWG) to best supplier | gap $93.4K × 50–100% | $46.7K–$93.4K ($70.1K) | 🟠 Medium | $40.9K |
| O7 | Tail aggregation — all categories | $600.2K × 2–5% | $12.0K–$30.0K ($21.0K) | 🟠 Medium | $12.3K |
| O8 | Consolidation — Professional services | $2.41M × 3–8% | $72.4K–$192.9K ($132.7K) | 🔴 Hard | $33.2K |
| O9 | Consolidation — Electrical components | $2.31M × 3–8% | $69.3K–$184.7K ($127.0K) | 🔴 Hard | $31.7K |
| O10 | Consolidation — Facilities | $1.48M × 3–8% | $44.4K–$118.4K ($81.4K) | 🔴 Hard | $20.4K |

- Other (6 rows below $17.5K, led by off-contract Packaging $15.3K): mid $48.9K, in-year $36.2K.
- Total run-rate: low $540.5K · mid $875.7K · high $1.21M (each line counted once).
- In-year mid $499.0K (Easy from month 3, Medium month 6, Hard month 10; temporary labour from month 4 after the consultation). Rates and start months are Assumptions.
- Target $1.2M: in-year covers 41.6%, run-rate mid 73.0%; in-year gap $701.0K. Starting the three consolidation events in month 6 instead of 10 adds $113.7K in-year; resins ($6.2M) are not sized until the price letters are shared.

### 5. Cash and one-time items (not P&L savings)

- Payment terms below Net 60: $1.49M cash released once, worth $119.5K a year at 8%. C1 Easy: Northwind Packaging Columbus lines on Net 30 against contract C-PKG-01 Net 60 ($70.2K). C2 Medium: 27 suppliers without contracts, led by Fabrikam Polymers on Net 45 ($523.8K). C3 Hard: five contracts that state shorter terms, led by Trey Steel Service Net 30, ending 31 Mar 2027 ($899.7K).
- Possible duplicate payments: $50.5K on 5 lines (Hypothesis until accounts payable checks).
- Finance counts only price × volume reductions (notes, item 4), so neither item counts toward the $1.2M.

### 6. Decisions and human review

- Finance business partner validates the baseline, rates and start months before any figure enters the target report (Proposed).
- MRO category manager: plan to move off-contract MRO buying and the BRG-6205, GLV-NIT and FLT-HYD buys to the Fabrikam Industrial Supply contract — Needs your OK (changes requesters' buying).
- Packaging category manager with the Columbus and Reno plants: buy CTN-2418 from Northwind Packaging at the contract price and apply Net 60 at Columbus — Needs your OK.
- Temporary labour moves wait until the union consultation ends in March 2027 (HR director) — Needs your OK.
- Accounts payable checks the 5 duplicate lines; the vendor master owner confirms V3409.

**Data readiness**
Used: three sample files, 3,445 lines, Jan–Dec 2026, bundled script.
Delivered: totals, shares and gaps Confirmed; rates and start months Assumptions; duplicates Hypotheses.
Missing: payment dates, an item master, the resin price letters.
Would unlock: payment dates size early-payment discounts; the letters size resins.

**Next best actions**
- Build the savings pack: pipeline workbook + CPO deck + finance note
- What must be true to hit the $1.2M target?
- Drill into MRO: suppliers, prices and contract share
