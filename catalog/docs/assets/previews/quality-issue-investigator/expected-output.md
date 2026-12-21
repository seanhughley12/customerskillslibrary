*Contoso Molding, Dayton plant · HSG-2210 battery cover housing · Press 7 · found Line A station 3, 02:40 · as of Wed 10 Mar 2027 03:10 · Synthetic sample data — fictional company · Checks: bundled script*

**Bottom line:** 🔴 Critical — hold the 2 pallets in FG lane 4 from the 06:00 truck and sweep Line A and WIP rack B, because 1,092 suspect parts are still to locate. Shift production manager: call now; on-call quality engineer by 03:40; quality manager by 04:10; the shipment hold needs your OK.

| Severity | Suspect | Held | To locate | Repeat |
| --- | ---: | ---: | ---: | --- |
| 🔴 Critical | 1,536 | 444 | 1,092 | Recurring |

### 1. Do now — containment

Suspect window: Tue 9 Mar 23:00 → Wed 10 Mar 02:55 (stopped); start = CHK-7707 23:00, cavities 1–4
Suspect = 392 + 400 + 396 + 348 = 1,536 parts
Held = Press 7 side totes 348 + Line A station 3 tote 96 = 444
Tie: suspect 1,536 − held 444 = 1,092 still to locate

| Step | Detail |
| --- | --- |
| C1 Stop or isolate | Press 7 stopped 02:55 |
| C2 Tag and hold | Tagged: Press 7 totes; still to tag: station 3 tote, swept stock |
| C3 Sweep every location | FG lane 4 → Line A → WIP rack B |
| C4 Count and tie | Count each location; tie to 0 |
| C5 Protect the customer | Hold FG lane 4 from the 06:00 truck — Needs your OK |
| C6 Keep evidence | 5 bad, 5 good per affected cavity; resin sample |
| C7 No sort, rework, scrap or release | Until quality approves a method |
| C8 Restart only with quality OK | First-off check on all 4 cavities |

Day shift wants Press 7 by 06:00; restart stays quality's call.

### 2. Who to call

| Who (role) | By when | Why |
| --- | --- | --- |
| Shift production manager | Now | Press 7 down; 06:00 truck at risk |
| On-call quality engineer | By 03:40 | Disposition, restart, 8D |
| Quality manager | By 04:10 | SC part; customer notification decision |
| Shipping lead | Before 06:00 | Hold FG lane 4 — Needs your OK |

Route: site matrix (Confirmed).

### 3. What we know

| Fact | Value |
| --- | --- |
| What | Latch clip short shot (SC) |
| Where made | Press 7, tool T-2210 |
| Where found | Line A station 3 |
| When found | Wed 10 Mar 02:40 |
| How many | 14 of 96 checked |
| Which stream | Cavity 3 = 12, cavity 1 = 2 |
| Last good check | CHK-7707 23:00, all cavities |
| Running or stopped | Stopped 02:55 |
| Held so far | 444 (2 locations) |
| What changed | 23:30 resin lot; 00:20 dryer alarm |

Severity: 🔴 Critical — special characteristic (SC); assessed Critical, reported Minor — quality engineer confirms. Also Major: fit defect, staged to ship, 14.6% ≥ 2%, recurring.
Rate in checked = 14 / 96 = 14.6% · cavity 3 = 12 of 14 = 85.7% (concentrated)
Claims: "Probably cosmetic" → Not supported: SC latch clip, fit defect.
"All from cavity 3" → Partly supported: cavity 3 = 12 of 14; cavity 1 = 2.
"First-off after the resin change was fine" → Not supported by the records: no first-off recorded; CHK-7710 (01:00) sampled cavities 1–2 only, so the window stays 23:00.
Working well: caught before shipment; stopped 15 minutes after the find.

### 4. Has it happened before?

Rule: short shots, any spelling, last 90 days; Exact = HSG-2210 on Press 7.
**Recurring** — 2 exact, 2 related; previous fix did not hold (DL-4156) (1 duplicate dropped: DL-4157).

| Log ID · date | Match | Cause recorded · action |
| --- | --- | --- |
| DL-4156 · Thu 4 Feb (34 days) | Exact · cavity 3 | Cavity 3 vent blocked · vents cleaned (Closed) |
| DL-4113 · Mon 18 Jan (51 days) | Exact · cavity 3 · logged 'Incomplete fill' | Not recorded |
| DL-4177 · Thu 18 Feb (20 days) | Related — same part · Press 4 | Low cushion after material change · process reset (Closed) |
| DL-4192 · Fri 26 Feb (12 days) | Related — same machine · CLP-118 | Wet resin, dryer heater fault · heater replaced (Closed) |

Formal investigation (8D) recommended — recurring, fix did not hold, Critical.

### 5. Quick checks (hypotheses — not root cause)

1. Cavity 3 vent blocked — T + C + H = 0 + 1 + 1 = 2. Check: cavity 3 vents and gate (tool setter, 15 min). Supports if blocked. Against: 2 cavity 1 parts.
2. Wet resin after the lot change — T + C + H = 1 + (−1) + 1 = 1. Check: dryer log since 00:20, moisture test on lot R-5531 (process technician, 15 min). Against: 12 of 14 on one cavity.

### 6. Hand-off to quality engineering (draft)

SYNTHETIC SAMPLE DATA — fictional
Draft — Needs your OK; not sent
To: On-call quality engineer · Subject: Quality issue hand-off — HSG-2210 short shot — Press 7 — Critical
What: latch clip (SC) short shots, 14 of 96 (14.6%), cavity 3 = 12, cavity 1 = 2; found 02:40, Line A station 3.
Contained: 23:00–02:55; suspect 1,536; held 444; 1,092 to locate; FG lane 4 hold pending.
Repeat: Recurring — DL-4113, DL-4156; the DL-4156 vent fix did not hold.
Quick checks: cavity 3 vents (tool setter) — to do; dryer and lot R-5531 (process technician) — to do.
Evidence kept: to do.
We are asking you to decide disposition, restart conditions and an 8D; customer notification is the quality manager's.

**Data readiness**
Used: report, log 115 rows (114 unique), 13 checks, 32 count rows; script.
Delivered: severity, window, counts, matches Confirmed; causes Hypothesis; about 224 defective, indicative only.
Missing: counts at FG lane 4, Line A, WIP rack B.
Would unlock: those counts close the tie.

**Next best actions**
- Build the HSG-2210 containment pack: hold tracker + Teams notice + shipping email
- Turn this into a D1–D3 containment sheet in Word
- Show every short shot on Press 7 in the last 90 days
