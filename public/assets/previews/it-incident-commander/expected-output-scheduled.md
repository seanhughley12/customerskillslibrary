**Synthetic sample data — fictional company**

*Scheduled run · Active-incident update · INC-20714 · Thu 14 Jan 2027, 10:40 UTC · sources: bridge chat, alert log, change log (PT converted) · since 10:10 · sample*

**Bottom line:** The rollback of CHG-4471 (completed 09:05 UTC, 40 min before the first alert) is staged and still waiting for a go after 31 minutes — Proposed: approve it now. All three updates are overdue, and the CHG-4473 orders-db rebuild starts at 11:00 UTC with no owner for the hold.

| Severity | Impact now | Impact so far | Updates overdue |
|---|---|---|---|
| Sev2 declared → **Sev1 Proposed** | 31.5% card errors in us-west (A-108) | 60 min since 09:40 | 3 of 3 |

What changed since 10:10: **New 6** (upstream timeouts 312/min, A-107 10:12; impact estimates 40% vs 12%, 10:15–10:18; Omar's exec ask and notification question 10:21; status page approver question 10:24; rollback staged 10:27; Woodgrove ticket 10:36) · **Worse 3** (card errors 7.8% → 31.5%; exec, status and bridge updates now overdue; CHG-4473 now 20 min away) · **Resolved 0** · **Reversed 0**

**Signal conflict:** about 40% of customers can't pay (Aisha 10:15) vs 12% of attempts in all regions (Marco 10:18) and 31.5% in us-west (A-108). Used the measured figures; confirm with Marco.

**Decision pending:** roll back to v2.13.2 (tested, about 15 min, no DB migration) vs hotfix (about 45 min, untested). Proposed: roll back. Dana decides with Marco; Tomas executes. Pending 31 min — **Needs your OK.**

**Overdue and unowned**

| # | Action | Owner | Status |
|---|---|---|---|
| 1 | Hold CHG-4473 before 11:00 UTC (03:00 PT) | Proposed: Kenji, Dana approves | 🔴 Unowned |
| 2 | Regulator and card-scheme question | Proposed: Omar with compliance | 🔴 Unowned |
| 3 | Approve the status page text | Proposed: Dana | 🔴 Unowned |
| 4 | Exec one-liner (due 10:10) | Leah | 🔴 Overdue 30 min |
| 5 | Status page (due 10:25) | Leah | 🔴 Overdue 15 min |
| 6 | Bridge post (due 10:30) | Leah | 🔴 Overdue 10 min |

> **Teams bridge post (incident channel) — draft, not sent:**
> [Synthetic sample data — fictional company]
> 10:40 UTC · Sev1 proposed (declared Sev2). Impact: card errors 31.5% in us-west; eu-west healthy. Since last post: processor theory weakened; CHG-4471 (09:05 UTC) is the leading cause. Decision: roll back to v2.13.2, staged — Needs your OK (Dana). Unowned: hold CHG-4473 before 11:00. Next post 11:10.

Exec and status page drafts ready on request. Next run: 11:10 UTC.

**Next best actions**
- Show the full incident picture
- Draft the exec update email to Omar
- Draft the hold request for CHG-4473
