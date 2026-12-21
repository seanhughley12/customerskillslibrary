*Synthetic sample data — fictional company (Coho Winery) · As of Fri 8 Jan 2027 · Actuals Jan 2024–Dec 2026 · Horizon Jan–Dec 2027 · Measure: net revenue · Target $4,800.0K (CFO note) · Mode: Sample · script*

**Bottom line:** Base FY2027 net revenue is $4,558.2K (range $4,258.7K–$4,897.7K), +8.4% on a like-for-like last 12 months (−4.6% vs reported $4,779.6K). The $4,800.0K target is a stretch — it needs Alpine Ski House signed by June and wine club cases 2.8% above base; plan on base and confirm both, FP&A lead with the sales director (Needs your OK).

| Base | Downside | Upside | vs last 12 months (clean) | Target gap | Method fit |
| --- | --- | --- | --- | --- | --- |
| $4,558.2K | $4,258.7K | $4,897.7K | +8.4% | −$241.8K | MAPE 1.5–4.1% |

### 1. Drivers and baseline (by base revenue)

| Segment | Driver formula | Method (holdout MAPE) | Last 12 months (clean) | Base | Change |
| --- | --- | --- | ---: | ---: | ---: |
| Wine club | cases × $254.80; +4% price from Mar (E1) | Seasonal naive with growth (1.5%) | $1,615.6K | $1,859.7K | +15.1% |
| Wide World Importers | cases × $116.71 | Seasonal naive with growth (2.4%) | $1,364.6K | $1,445.1K | +5.9% |
| Tasting room | cases × $289.07 | Seasonal naive with growth (4.1%) | $1,222.9K | $1,253.4K | +2.5% |
| Northwind Traders | lost — 0 (no orders since Jul 2026) | — | $444.4K | $0.0K | −100.0% |

- Total = Σ segment cases × price per case; seasonality from 36 months of history; no volume response to price (Assumption).
- Holdout (last 6 months), tasting room: carry-forward 21.8%, 12-month average 20.7%, seasonal 4.1% — the seasonal pattern repeats, so it is used.

### 2. Scenarios — what changes from base

| Lever (label · source) | Downside | Base | Upside |
| --- | --- | --- | --- |
| Volume band (Assumption · holdout error) | −3.0% club and WWI, −4.1% tasting room | method | +3.0% / +4.1% |
| E1 wine club price +4% from Mar (Confirmed · approved) | on | on | on |
| E2 WWI drops two sparkling wines, −15% cases from May (Assumption · stated risk) | on (−$153.5K at base volume) | off | off |
| E3 Alpine Ski House, 300 cases a month at $105 from Jul (Hypothesis · unsigned) | off | off | on (+$189.0K) |
| Northwind Traders (Confirmed · lost) | 0 | 0 | 0 |
| Price response (Assumption · not stated) | none | none | none |
| **Total** | **$4,258.7K** | **$4,558.2K** | **$4,897.7K** |
| vs last 12 months (clean $4,203.2K) | +1.3% | +8.4% | +16.5% |
| vs target $4,800.0K | −$541.3K | −$241.8K | +$97.7K |

### 3. Sensitivity — tornado (by swing)

| Driver (flex) | Low | High | Swing |  |
| --- | ---: | ---: | ---: | --- |
| Wine club cases ±10% | $4,372.2K | $4,744.2K | $371.9K | ██████████ |
| Wide World Importers cases ±10% | $4,413.7K | $4,702.7K | $289.0K | ████████░░ |
| Tasting room cases ±10% | $4,432.9K | $4,683.5K | $250.7K | ███████░░░ |
| E3 Alpine Ski House on/off | $4,558.2K | $4,747.2K | $189.0K | █████░░░░░ |
| Wine club price ±5% | $4,465.2K | $4,651.2K | $186.0K | █████░░░░░ |
| E2 WWI range loss on/off | $4,404.7K | $4,558.2K | $153.5K | ████░░░░░░ |

6 of 8 rows shown (the two smaller price rows are in the workbook). Flex sizes ±10% cases and ±5% price are Assumptions.

### 4. Sanity checks

- **Bridge:** reported $4,779.6K − Northwind $444.4K − one-off $132.0K = clean $4,203.2K; + volume $271.8K + price carried over $22.2K + E1 $61.0K = base. Tie: $4,779,554 − $444,389 − $132,000 + $271,815 + $22,189 + $61,040 = $4,558,209 ✓
- **Naive run-rate:** Oct–Dec × 4 = $5,067.4K reported vs $4,539.4K clean — the one-off alone would overstate the year by $528.0K.
- **Exit vs entry growth:** +9.1% (Oct–Dec 2026) vs +9.0% (Jan–Mar 2027, before events) — 🟢 Consistent.
- **Implied growth:** +8.4% vs history +6.7% and +7.9% — 🟢 Within history.
- **Prior forecast (FY2026):** MAPE 9.7%, bias +5.8% (ran high); first half 1.9% vs second half 17.4%; likely cause: it still held Northwind Traders after June (Hypothesis).

### 5. What must be true — target $4,800.0K (gap $241.8K)

- Wine club cases +13.0% above base alone → +25.7% vs the last 12 months (best seen +11.5%) — 🔴 Beyond history.
- Wine club price +13.0% alone, no volume loss (largest step seen +6.0%) — 🔴 Beyond history.
- Alpine Ski House signs and starts in July as stated: +$189.0K = 78.2% of the gap; $52.8K left.
- Alpine plus wine club cases +2.8% above base → +14.4% vs the last 12 months — 🟠 Stretch.
- **Verdict:** A stretch — it needs an unsigned contract and the club's best year by about 3 points.

### 6. Triggers and decision memo

| Signal | Threshold | Action | Owner role |
| --- | --- | --- | --- |
| Wine club members (leading) | growth below +11.3% a year (now 2,795, +12.7%) | Check club volume in base | Wine club manager |
| Jan–Mar 2027 total actuals | below $914.8K (midpoint of base and downside) | Re-plan on the downside | FP&A lead |
| Jan–Mar 2027 continuing actuals | above $944.9K | Consider upside volume | FP&A lead |
| E2 range decision | confirmed by Apr 2027 | Move −15% WWI into the plan | Sales director |
| E3 Alpine Ski House contract | signed by Jun 2027 | Add 300 cases a month from Jul | Sales director |

**Decision memo (draft — Needs your OK; not sent)**
Synthetic sample data — fictional company
To: CFO · Subject: FY2027 forecast — plan basis and the $4.8M target
- Decision needed: which FY2027 number goes into the board pack.
- Recommendation: plan on base $4,558.2K and hold $4,800.0K as a stretch goal. Base excludes Northwind Traders ($444.4K last year) and the $132.0K one-off.
- Range: $4,258.7K if Wide World Importers drops the sparkling wines; $4,897.7K if Alpine Ski House signs.
- Target route: Alpine signed by June and wine club cases 2.8% above base (🟠 Stretch).
- Asks: we are asking the sales director to confirm both decisions by April and June, and the FP&A lead to re-plan if Jan–Mar lands below $914.8K.
Draft — Needs your OK; not sent.

**Data checks:**
- 144 rows: one exact duplicate removed (Wide World Importers, Aug 2025); tasting room Feb 2024 missing, filled (Assumption; outside the method's window).
- Confirmed: Northwind Traders no orders since Jul 2026 (sales director); distributor prices +6.0% from Apr 2026 (FP&A lead).
- Tasting room Nov 2026: 882 cases vs 283 a year earlier (×3.12) — the stated one-off (600 cases, $132,000) removed.
- "Wine club grows about 3% a month" (wine club manager) vs data +0.9% a month — using the data; if it held, base +$523.5K; FP&A lead to confirm.

**Data readiness**
- Used: four sample files (144 rows, 36 months) and notes; script.
- Delivered: base, range, bridge and checks from data; band, flex sizes and flat price are Assumptions.
- Missing: event probabilities, a price response, distributor depletions.
- Would unlock: probabilities give a P10–P90 range and the chance of the target.

**Next best actions**
1. Build the forecast pack: scenario workbook + CFO email + review invite
2. Show a P10–P90 range from 5,000 random draws
3. Turn the decision memo into a one-page Word brief
