*Synthetic sample data — fictional company · Wide World Importers in-transit loads · as of Tue 12 Jan 2027 13:00 CT · 120 loads (121 rows) · in-transit export, 07:00 CT export, 27 check-call notes · Checks: bundled script · stale > 4 h*

**Bottom line:** 14 of 120 loads are late (6 Act now); Contoso's Atlanta load WWI-24031 (Tier A) ranks first at 58.5 after a tractor breakdown. Decide the $1,450 re-power plus 21:00 ET slot by 16:00 CT and Lamna's 20:00 MT slot by 15:00 CT; Lamna's WWI-24076 looks on time but tracking is 7.2 h old.

| In transit | Late | Act now | Stale (> 4 h) | On time % |
| ---: | ---: | ---: | ---: | ---: |
| 120 | 14 | 6 | 3 | 85.0% |

Since last run (07:00 CT): 4 new late · 5 worse · 1 better · 2 resolved · 3 new stale (stale and no-ETA loads excluded from on time).

### 1. Exception queue (score = impact × hours late × value points; appointments Tue 12 Jan)

| # | Load | Customer (tier) | Carrier | Appt → ETA (h late) | Score | Cause |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | WWI-24031 | Contoso (A) | Proseware Freight | 18:00 → Wed 00:30 ET (6.5) | 3 × 6.5 × 3 = 58.5 🔴 Act now | Equipment — breakdown |
| 2 | WWI-24112 | Adventure Works (B) | Litware Carriers | 20:00 → Wed 05:30 MT (9.5) | 2 × 9.5 × 3 = 57.0 🔴 Act now | Weather — I-80 closed |
| 3 | WWI-24088 | Fabrikam (B) | Woodgrove Haulage | 08:00 → 19:00 ET (11.0) | 2 × 11.0 × 2 = 44.0 🔴 Act now | Consignee — no doors |
| 4 | WWI-24087 | Fabrikam (B) | Woodgrove Haulage | 07:00 → 17:00 ET (10.0) | 2 × 10.0 × 2 = 40.0 🔴 Act now | Consignee — no doors |
| 5 | WWI-24019 | Lamna Healthcare (A) | Litware Carriers | 16:00 → 20:00 MT (4.0) | 3 × 4.0 × 3 = 36.0 🔴 Act now | Carrier — late dispatch |
| 6 | WWI-24086 | Fabrikam (B) | Woodgrove Haulage | 06:00 → 15:00 ET (9.0) | 2 × 9.0 × 2 = 36.0 🔴 Act now | Consignee — no doors |
| 7 | WWI-24140 | Alpine Ski House (C) | Proseware Freight | 08:00 → 22:30 CT (14.5) | 1 × 14.5 × 1 = 14.5 🟠 Today | Carrier — out of hours |
| 8 | WWI-24118 | Alpine Ski House (C) | Relecloud Transport | 12:00 → 19:00 PT (7.0) | 1 × 7.0 × 2 = 14.0 🟠 Today | Weather — chain control |
| 9 | WWI-24063 | Northwind Traders (B) | Proseware Freight | 15:00 → 18:00 CT (3.0) | 2 × 3.0 × 2 = 12.0 🟠 Today | Carrier — late pickup |
| 10 | WWI-24101 | Alpine Ski House (C) | Proseware Freight | 14:00 → 19:30 MT (5.5) | 1 × 5.5 × 2 = 11.0 🟠 Today | Carrier — missed relay |

Also late (Watch): WWI-24072 9.0 · WWI-24128 8.0 · WWI-24095 7.0 · WWI-24045 2.0. Tie at 36.0: WWI-24019 first on tier. WWI-24140 is latest (14.5 h) but ranks 7th on customer and value.

### 2. Tracking gaps and data checks

- ⚪ Unverified: WWI-24076 (Lamna Healthcare, A; Relecloud Transport) — no update for 7.2 h (05:50 CT, Memphis). ETA 15:30 vs 17:00 CT looks on time, but a 10-hour break started at 05:50: 15:50 + 210 mi ÷ 50 mph = 20:02 CT → likely 3.0 h late (Hypothesis). Check call by 14:00 CT.
- Other stale: WWI-24055 (4.6 h), WWI-24109 (5.3 h); due Wednesday, check next sweep.
- Time zone: WWI-24045 ETA given 16:30 CT (Trey quotes Central) = 17:30 ET vs 17:00 ET → 0.5 h late, not 30 minutes early.
- Same dock (Hypothesis): WWI-24139 (Trey Express, 16:00 ET) queues behind three trucks at about 2 h each → door near 21:00 ET.
- Data: duplicate WWI-24050 removed (kept 12:15 row; the 21:05 row would look 15.9 h stale); WWI-24133 has no ETA; Woodgrove loads coded CARRIER-LATE, check calls say receiver had no doors; Litware's rep says one load late, data shows 4.

### 3. Root causes

| Bucket | Late | Share | Score share | Loads |
| --- | ---: | ---: | ---: | --- |
| Carrier | 7 | 50.0% | 26.2% | 24019, 24140, 24063, 24101, 24072, 24095, 24045 |
| Shipper/consignee | 3 | 21.4% | 34.4% | 24088, 24087, 24086 |
| Weather | 2 | 14.3% | 20.3% | 24112, 24118 |
| Equipment | 1 | 7.1% | 16.8% | 24031 |
| Data gap | 1 | 7.1% | 2.3% | 24128 |

Σ 14 late. By count, Carrier leads; by score, the Fabrikam Columbus DC dock leads.

### 4. Carrier pattern

| Carrier | Loads (share) | Late (share) | Ratio | Controllable late | Read |
| --- | --- | --- | ---: | ---: | --- |
| Proseware Freight | 24 (20.0%) | 5 (35.7%) | 1.79 | 4 | 🔴 Concentrated |
| Litware Carriers | 20 (16.7%) | 4 (28.6%) | 1.71 | 3 | 🔴 Concentrated |
| Woodgrove Haulage | 12 (10.0%) | 3 (21.4%) | 2.14 | 0 | 🟠 Not carrier-driven — all 3 at Fabrikam Columbus DC dock |
| Trey Express | 30 (25.0%) | 1 (7.1%) | 0.29 | 1 | 🟢 In line |
| Relecloud Transport | 34 (28.3%) | 1 (7.1%) | 0.25 | 0 | 🟢 In line |

Proseware + Litware = 9 of 14 late (64.3%) from 36.7% of loads; 7 of 8 carrier-controllable (87.5%). One sweep — a pattern to review, not a verdict.

Chart: share of loads vs late and controllable late by carrier.

### 5. Recovery options and escalations (Needs your OK)

| Load | Option | Cost | Effect | Decide by | Call |
| --- | --- | --- | --- | --- | --- |
| WWI-24086–88 | Dock work-in at Fabrikam Columbus DC | Not stated | Doors from 15:00 ET | Before 15:00 ET | Recommended — Needs your OK |
| WWI-24019 | Re-appointment 20:00 MT | Not stated | On time vs new slot | 15:00 CT | Recommended — Needs your OK |
| WWI-24019 | Hot-shot 4 priority pallets | $2,100 | Arrive 17:30 MT (1.5 h late) | Not stated | Alternative — Needs your OK |
| WWI-24031 | Re-power + 21:00 ET slot | $1,450 | ETA 20:30 ET, on time vs 21:00 | 16:00 CT | Recommended — Needs your OK |
| WWI-24031 | Wed 06:00 ET slot only | Not stated | Next-day delivery | 16:00 CT | Alternative — Needs your OK |
| WWI-24112 | Re-appointment Wed 07:00 MT | Not stated | On time vs new slot; re-route: no gain (08:30 note) | Not stated | Recommended — Needs your OK |
| WWI-24140 | Re-power; new slot (DC closes 17:00 CT) | Not stated | ETA 22:30 CT, after close | Not stated | Price it first — ask Proseware dispatch |

- Detention (Woodgrove, $75/h, 2 free h): (6.0 + 5.0 + 4.0) h × $75 = $1,125 accrued; to release $2,250 (door + 2 h unload). Exposure only; who pays is not decided.
- Record correction: recode WWI-24086–88 from CARRIER-LATE to consignee before the carrier scorecard — Needs your OK.
- Tier A: Contoso and Lamna updates go to the account team first.

### 6. Customer updates (drafts — Needs your OK; not sent)

SYNTHETIC SAMPLE DATA — fictional

**Contoso** — Hello Contoso logistics team, load WWI-24031 for your Atlanta DC (Tue 18:00 ET) had a tractor breakdown near Chattanooga; the current estimate is 00:30 ET Wednesday. We are asking for a relief truck and a 21:00 ET receiving slot which could bring it in tonight. WWI-24072 (Louisville, 16:00 ET) is about 1.5 hours late. Next update by 16:30 CT.

**Lamna Healthcare** — Hello Lamna Healthcare logistics team, load WWI-24019 for your Denver DC (16:00 MT) left late; the current estimate is 20:00 MT. We are asking your receiving team to hold a 20:00 MT slot, and four priority pallets can come earlier if you need them. We are also confirming the position of WWI-24076 (Nashville, 17:00 CT). Next update by 15:30 CT.

- **Adventure Works** — WWI-24112 (Salt Lake City, 20:00 MT) is held by an I-80 closure; estimate 05:30 MT Wednesday. WWI-24045 (Atlanta) is about 30 minutes late. We are asking for your Wed 07:00 MT slot.
- **Fabrikam** — WWI-24086, WWI-24087 and WWI-24088 are waiting at your Columbus DC, which has no open doors until 15:00 ET; WWI-24139 (16:00 ET) may queue behind. We are asking receiving to work them in.
- **Northwind Traders** — WWI-24063 (Kansas City) is about 3 hours late after a late pickup; WWI-24095 (Minneapolis) about 3.5 hours; WWI-24128 (Chicago) 2 hours. We are asking for firm times.
- **Alpine Ski House** — WWI-24140 (Dallas) now estimates 22:30 CT, after your 17:00 close. WWI-24118 (Reno) is held by chain controls; WWI-24101 (Denver) estimates 19:30 MT. We are asking for a new Dallas slot.

**Data readiness**
Used: 121 rows (120 loads), 07:00 export, 27 notes; bundled script · Delivered: queue, causes, carriers (Confirmed); WWI-24076, WWI-24139 timing (Hypothesis) · Missing: WWI-24140 re-power cost and slot · Would unlock: five weekday sweeps for a fair carrier review

**Next best actions**
- Send the delay updates to affected customers as drafts
- Build the carrier review pack: scorecard workbook + carrier email + review meeting invite
- Re-rank if the WWI-24031 re-power is approved
