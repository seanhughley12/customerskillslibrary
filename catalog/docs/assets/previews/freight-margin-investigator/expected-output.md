_Synthetic sample data — fictional company (Litware Logistics) · As of Mon 1 Feb 2027 07:00 · Period: delivered 4–31 Jan 2027 · Floor 12% (Assumption) · Sources: sample-delivered-loads.csv (2,000 rows), sample-customer-terms.csv, sample-fuel-table.csv, sample-lane-plan.csv, sample-billing-notes.txt · Mode: Sample · Script_

**Bottom line:** January's 1,994 delivered loads earned $280.9K GP, $70.0K (19.9%) below the $350.9K they should have earned; spot buys (−$48.8K, $33.7K of it on Ontario → Phoenix and Savannah → Nashville) and fuel billed on the superseded 2026 table (−$22.3K) explain most of it. $27.9K is billable now — the billing lead should start today with Northwind Traders, whose 21-day rebill window is already closing (Needs your OK).

| Actual GP (GM %) | Expected GP | Gap | Billable now | Policy change at stake |
|---|---|---|---|---|
| $280.9K (11.2%) | $350.9K | −$70.0K | $27.9K | $68.5K per 4 weeks |
| 1,994 loads · 6 duplicate rows removed | GM 14.0% expected | −19.9% of expected | inside rebill windows · $2,024 past window | ≈ $890.5K a year (Assumption) |

### 1. Margin bridge — expected → actual
Plan GP $364.7K (2,028 loads) − $6,115 volume + $1,444 mix − $9,096 rate and cost vs plan = expected GP $350.9K (1,994 loads).

| Step | Formula | Effect |
|---|---|---|
| Expected GP | Σ agreed linehaul + table fuel + billable accessorials − target buy − accessorials paid | $350.9K |
| Sell rate vs agreed rate | Σ (linehaul billed − agreed) | $0 |
| Fuel surcharge vs stated table | Σ (fuel billed − miles × FSC-2027 $/mi) | −$22.3K |
| Unbilled detention | − Σ billable detention billed $0 | −$7,613 |
| Other accessorial billing | Σ (billed − billable), rest | $0 |
| Spot buy premium | − Σ (paid − target), spot buys | −$48.8K |
| Contract buy variance | − Σ (paid − target), contract buys | +$8,676 |
| Actual GP | | $280.9K |

- Tie: $350,949.60 + $0 − $22,275.25 − $7,612.50 + $0 − $48,789.00 + $8,676.00 = $280,948.85 (gap −$70,000.75). Versus plan: −$83.8K.
- Chart: margin bridge, expected to actual GP — offered in the 3-slide review.

### 2. Leakage findings (by value at stake, highest first)
| # | Finding | Loads | Value | Severity | Fix type | Owner role |
|---|---|---|---|---|---|---|
| 1 | Fourth Coffee negative after accessorials: detention and lumpers not billable under its terms | 209 | $30.8K | 🔴 High | Policy change | Account manager, pricing lead |
| 2 | Fuel billed on superseded FSC-2026 table, pickups 28 Dec–17 Jan | 966 | $22.3K | 🔴 High | Billable now | Billing lead |
| 3 | Spot exposure Savannah GA → Nashville TN (60.1% spot vs 16.6% network) | 86 spot | $16.9K | 🔴 High | Policy change | Carrier sales manager, pricing lead |
| 4 | Spot exposure Ontario CA → Phoenix AZ (64.4% spot) | 103 spot | $16.8K | 🔴 High | Policy change | Carrier sales manager, pricing lead |
| 5 | Billable detention not billed | 45 | $7,613 | 🔴 High | Billable now | Billing lead, customer sales rep |

- Findings overlap (one load can sit in several); the bridge above is the additive view.
- **Hypothesis:** every mismatch has a pickup before Mon 18 Jan and none after, so billing likely switched to FSC-2027 that week — the billing lead to confirm.

### 3. Customers and lanes below floor (GM % ascending)
| Customer | Loads | GP before acc. | Acc. net | GP | GM % (expected) | Cause |
|---|---|---|---|---|---|---|
| Fourth Coffee | 209 | $21.9K | −$30.8K | −$8,885 | −4.5% (−3.2%) | Non-billable accessorials |
| Wide World Importers | 213 | $16.1K | +$525 | $16.6K | 6.1% (15.6%) | 61.5% spot buys, $23.3K premium |
| Tailspin Toys | 158 | $19.3K | +$578 | $19.9K | 11.7% (15.3%) | Spot buys (22.8%), fuel |
| Wingtip Toys | 182 | $24.8K | −$3,950 | $20.8K | 11.8% (12.9%) | Detention not billable (terms) |

- Lanes explained by Fourth Coffee: Jacksonville → Miami 2.8% → 15.0%, Allentown → Baltimore 4.6% → 14.0%, Atlanta → Charlotte 5.8% → 12.7% without it (**Confirmed**). Ontario → Phoenix 6.0% and Savannah → Nashville 6.2%: spot buys. Columbus → Pittsburgh 12.0% is at the floor.

### 4. Recovery estimate
- **Billable now $27.9K** = fuel $20.5K + detention $7,388 — loads inside each customer's rebill window at Mon 1 Feb.
- **Past window $2,024** = fuel $1,799 + detention $225 — all Northwind Traders (62 loads, 21-day window, delivered 4–10 Jan); account manager and finance lead decide ask or write-off.
- **Policy change $68.5K per 4 weeks** = spot premium on the two lanes $33.7K + non-billable accessorials of below-floor customers $34.8K (Fourth Coffee $30.8K, Wingtip Toys $3,950); ≈ $890.5K a year (Assumption).
- **Deadlines within 14 days:** Northwind Traders 78 items $3,624 from today; Fourth Coffee 94 items $1,585 from Wed 3 Feb.
- Tie: $27,863.95 + $2,023.80 = $29,887.75 under-billed (fuel $22,275.25 + detention $7,612.50).

### 5. Trend and what's working
- Gap by delivered week: −$20.7K → −$21.8K → −$15.6K → −$11.9K; the fuel leak stopped for pickups from 18 Jan, spot and detention did not.
- 🟢 **Working:** linehaul billed at agreed rates on every load; contract buys $8,676 under target; every pass-through lumper billed at cost (**Confirmed**).

### 6. Actions
| # | Action | Owner role | Value | By | Status |
|---|---|---|---|---|---|
| 1 | Rebill Northwind Traders items due within 14 days | Billing lead | $3,624 | Mon 1 Feb | Proposed · Needs your OK |
| 2 | Rebill Fourth Coffee fuel items | Billing lead | $1,585 | Wed 3 Feb | Proposed · Needs your OK |
| 3 | Rebill remaining fuel and detention | Billing lead, customer sales reps | $22.7K | Fri 12 Feb | Proposed · Needs your OK |
| 4 | Source contract capacity, Ontario → Phoenix and Savannah → Nashville | Carrier sales manager, pricing lead | $33.7K per 4 weeks | Not stated | Proposed · Needs your OK |
| 5 | Review Fourth Coffee detention and lumper terms | Account manager, pricing lead | $30.8K per 4 weeks | Not stated | Proposed · Needs your OK |
| 6 | Stop duplicate rows in the load export | TMS administrator | data | Not stated | Proposed |

**Data checks:**
- 2,000 rows − 6 duplicate rows = 1,994 loads: five exact copies; LT-270021 differs in detention billed ($0 → $112.50); the kept later row bills it, so it is not unbilled. Double counting would add $7,719 revenue.
- Finance analyst's note "all January invoices on the 2027 table" vs data: 966 loads billed at FSC-2026; data used; if the claim held, fuel driver −$22.3K → $0. Billing lead to confirm.
- Branch manager's note "Ontario → Phoenix about 20% spot" vs data 64.4%; if it held, premium $16.8K → ≈ $5.2K. Carrier sales manager to confirm.
- Lumper and Wingtip Toys detention notes match the data (**Confirmed**).

**Data readiness**
- Used: five sample files; script.
- Delivered: bridge with plan line, five findings, recovery split, below-floor list, actions.
- Missing: detention sign-in times to support rebills; contract capacity by lane.
- Would unlock: confirmed rebill amounts; avoidable spot premium per lane.

**Next best actions**
1. Draft the accessorial rebill request to the billing team
2. Build the margin pack: leakage workbook + leadership email + pricing review invite
3. What if Savannah → Nashville spot share fell to 17%?
