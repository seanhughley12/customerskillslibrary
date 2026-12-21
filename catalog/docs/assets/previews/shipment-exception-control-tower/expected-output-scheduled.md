*Exception sweep · bundled synthetic sample (test run) · scheduled run Tue 12 Jan 2027 13:00 CT · 120 loads · previous 07:00 CT*

**Bottom line:** 14 loads are late, up from 12 at 07:00, with 6 Act now. First decisions: the Fabrikam Columbus dock work-in before 15:00 ET, Lamna's 20:00 MT slot by 15:00 CT, then Contoso's $1,450 re-power and 21:00 ET slot by 16:00 CT.

**What changed since 07:00 CT**
- New late: WWI-24031 (Contoso, 6.5 h, breakdown), WWI-24112 (Adventure Works, 9.5 h, I-80 closed), WWI-24072 (Contoso, 1.5 h), WWI-24045 (Adventure Works, 0.5 h — ETA was in Central time).
- Worse: WWI-24086 4.0 → 9.0 h, WWI-24087 4.0 → 10.0 h, WWI-24088 4.0 → 11.0 h (Fabrikam Columbus DC dock), WWI-24140 10.5 → 14.5 h, WWI-24095 2.0 → 3.5 h.
- Better / resolved: WWI-24101 6.5 → 5.5 h; WWI-24027 back on time; WWI-24004 left the export (delivered — Assumption).
- New stale: WWI-24076 (Lamna, 7.2 h), WWI-24055, WWI-24109.

**Decide now** (Proposed; Needs your OK)
1. Ask Fabrikam Columbus DC receiving to work in WWI-24086–88 before doors reopen at 15:00 ET; detention so far $1,125.
2. Confirm the 20:00 MT receiving slot for WWI-24019 (Lamna) — by 15:00 CT.
3. Approve the $1,450 re-power and ask for the 21:00 ET slot for WWI-24031 (Contoso) — by 16:00 CT.

| # | Load | Customer (tier) | Carrier | h late | Score | Cause |
| --- | --- | --- | --- | ---: | --- | --- |
| 1 | WWI-24031 | Contoso (A) | Proseware Freight | 6.5 | 58.5 🔴 Act now | Equipment |
| 2 | WWI-24112 | Adventure Works (B) | Litware Carriers | 9.5 | 57.0 🔴 Act now | Weather |
| 3 | WWI-24088 | Fabrikam (B) | Woodgrove Haulage | 11.0 | 44.0 🔴 Act now | Consignee dock |
| 4 | WWI-24087 | Fabrikam (B) | Woodgrove Haulage | 10.0 | 40.0 🔴 Act now | Consignee dock |
| 5 | WWI-24019 | Lamna Healthcare (A) | Litware Carriers | 4.0 | 36.0 🔴 Act now | Carrier |

**Watch**
- ⚪ WWI-24076 (Lamna, Tier A): looks on time, but a 10-hour break started at 05:50 → likely 3.0 h late (Hypothesis); check call by 14:00 CT.
- WWI-24139 is due at the Fabrikam Columbus DC dock 16:00 ET behind three waiting trucks (Hypothesis).
- Proseware and Litware: 7 of 8 carrier-controllable delays; Woodgrove's 3 are the dock, not the carrier.

Data readiness: Used: 13:00 and 07:00 exports, 27 notes; bundled script · Missing: WWI-24140 re-power cost · Drafts only — nothing was sent or posted.

**Next best actions**
- Show the full exception sweep
- Send the delay updates to affected customers as drafts
- Post the exception queue to the ops Teams channel
