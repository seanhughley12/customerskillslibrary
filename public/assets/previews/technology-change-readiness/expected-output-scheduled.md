**Synthetic sample data — fictional company**

*Scheduled run · Readiness pulse · Contoso "Sales Hub" CRM go-live · Mon 8 Feb 2027, 09:00 CT · sources: the four sample files · since Fri 5 Feb 08:00*

**Bottom line:** Proposed: Hold — dress rehearsal 2 left the rollback unrehearsed and 1.5 h too long for the window, and a new S2 (DEF-2047) took open S2s to 4. Before Thursday's 15:00 go/no-go, the board needs dated plans for the rollback, two S2 closures and 43 more North users trained.

| Call | Blocking met | Gaps no plan · off · on track | Rollback ready | To go/no-go |
| --- | --- | --- | --- | --- |
| 🔴 Hold (Proposed) | 12 of 19 | 2 · 2 · 3 | 🔴 No — 3 of 5 | 3 days |

What changed since Fri 5 Feb: New 3 (DEF-2047 S2, 7 Feb · DEF-2046 S3, 6 Feb · rollback not rehearsed in DR2, 7 Feb) · Worse 1 (TST-03 96.5%, 6 Feb) · Resolved 2 (DEF-2035 S2 closed, 6 Feb · CUT-01 DR2 complete, 7 Feb) · Reversed 0. Previous call: not in the evidence.
**Claim check:** "Training is at 90% overall" (Hana 08:32) vs 497 of 600 = 82.8%; North 68.0%. Contradicted.
**Claim check:** "All open Sev2s have workarounds" (Priya 08:40) vs DEF-2041, workaround N. Contradicted.

**Gaps needing action**

| # | Gap | Close-out test (by 11 Feb) | Owner |
| --- | --- | --- | --- |
| 1 | CUT-02 Rollback rehearsed | No date — no environment slot | Jon |
| 2 | CUT-RB Rollback fits the window | 30.0 + 7.5 = 37.5 h > 36.0 h; no change stated | Proposed: Jon |
| 3 | TRN-01 North trained ≥ 85% | (68 − 52) ÷ 7 = 2.3 a day → 16 Feb | Hana |
| 4 | DEF-S2 Open S2 ≤ 2, with workarounds | 1 of 2 needed dated; DEF-2041 fix 16 Feb | Proposed: Priya |

On track: DAT-01, DEF-S1, TEC-02 (projection or owner dates 10–11 Feb).
Cutover and rollback: buffer 36.0 − 30.5 = 5.5 h = 15.3% (under 20%); RB1 ✓ RB2 ✗ RB3 ✗ RB4 ✓ RB5 ✓ → 🔴 Not ready.
Needs your OK: the Hold call and the proposed owners (Jon, Priya). Unowned: C10 user access and sign-on; weekend level-2 cover.

**Next best actions**
- Show the full readiness review
- What if North goes live a week later?
- Post the readiness update to the project channel
