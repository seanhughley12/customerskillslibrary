**Synthetic sample data — fictional company**

*Relecloud · INC-20714 "Card payments failing" · as of Thu 14 Jan 2027, 10:40 UTC · sources: 25 chat lines, 9 alert rows (8 unique), 5 changes · zones: UTC (chat, alerts), PT = UTC−8 (change log) · sample mode*

**Bottom line:** Proposed: approve the rollback of CHG-4471 to v2.13.2 now — it completed at 09:05 UTC, 40 min before the first alert, it explains the us-west-only pool exhaustion, and the tested 15-minute rollback is staged. Raise it to Sev1, send the three overdue updates, and give the CHG-4473 hold an owner before it starts at 11:00 UTC.

| Severity | Impact now | Impact so far | Time to detect | Updates overdue |
|---|---|---|---|---|
| Sev2 declared → **Sev1 Proposed** | 31.5% us-west (A-108); 12% all regions (Marco) | 60 min since 09:40 | 5 min | 3 of 3 |

**Signal conflict:** "deploy at 01:05, more than 8 hours before the alerts" (Marco 09:58) vs change log 01:05 PT = 09:05 UTC, 40 min before the first alert. Used 09:05 UTC; 5 min lost.
**Signal conflict:** about 40% of customers can't pay (Aisha 10:15, calls) vs 12% of attempts, all regions (Marco 10:18, dashboard) and 31.5% us-west (A-108). Used measured figures; confirm with Marco.

### 1 Decision needed now

| Option | What it does | Time to effect | Risk | Criteria |
|---|---|---|---|---|
| **A Roll back** (Proposed) | Redeploy v2.13.2, undoing CHG-4471 | ~15 min (Tomas 10:09); staged 10:27 | Loses v2.14 changes; their need Not stated | R1 ✓ R2 ✓ R3 ✓ R4 ✓ — tested 12 Jan, no DB migration |
| B Fix forward | Hotfix the pool maximum back to 200 | ~45 min with review | Not tested; keeps 3 retries per call | — |

**Proposed:** A — all four rollback criteria met; errors clearing would also confirm H1. Decision owner: Dana (incident commander) with Marco (service owner) — Assumption, no change authority named; Tomas executes. Decide by: now. **Needs your OK.**
Decision pending: 10:40 − 10:09 = **31 min** since the rollback was offered.
Fallback: if card errors are not under 5% within 30 min of the go, test H2 with Woodgrove and weigh B.
Risks (ROAM): CHG-4473 lands on orders-db at 11:00 — 🔴 Not ROAMed · rollback fails — Mitigated (staging-tested; B as fallback) · notification duty unknown — 🔴 Not ROAMed.

### 2 Impact and severity

- Users: card-paying customers, mostly in North America (Aisha 10:38); the 40% estimate is not supported by telemetry.
- Services: payment-service, card-processor-client, checkout-web and orders-db firing in us-west; the eu-west payment check is healthy (A-106, 10:05).
- Business: value at risk = 210 failed payments × $380 average booking = **$79.8K** by 10:18 (Assumption: not every failed payment is a lost booking; still rising).
- Severity: Sev1 (Proposed) = Impact High (customers cannot pay in a whole region) × Urgency High (7.8% → 31.5% in 35 min, no workaround) · declared Sev2 at 09:55. **Needs your OK.**

### 3 Hypotheses

| # | Hypothesis | For | Against | T·S·E·C | Score | Status |
|---|---|---|---|---|---|---|
| H1 | CHG-4471 pool and retry change exhausts connections | Done 35 min before impact; us-west only; pool 50 of 50 (A-105); max cut 200 → 50 plus 3 retries (Tomas 10:09) | None | 3·3·3·0 | 9 | Leading |
| H2 | Woodgrove processor outage (raised first, 09:50) | Upstream timeouts 312/min (A-107) | eu-west check via the same gateway passes (A-106); Woodgrove status normal (Aisha 10:08) | 1·0·2·2 | −1 | Weakened |
| H3 | orders-db slowdown | Latency 620 ms (A-104) | Starts 09:56, after impact; CPU normal, retry connections (Kenji 10:06) | 0·1·2·2 | −1 | Effect |

Suspect change: CHG-4471 completed 01:05 PT = 09:05 UTC = 35 min before impact start, 40 min before the first alert · touches payment-service and card-processor-client in us-west · rollback: v2.13.2, tested · DB migration: None.
Also checked: CHG-4469 (415 min before impact start, eu-west only — other region).
Ties: H2 and H3 at −1; status order puts Weakened before Effect.

### 4 Timeline

| Time (UTC) | Source | Event |
|---|---|---|
| 09:05 | Change log | CHG-4471 v2.14.0 completes (01:05 PT) |
| 09:40 | A-101 | Impact start: card error breach begins |
| 09:45 | A-101 | First alert: card errors 7.8% |
| 09:50 | Marco | Processor hypothesis raised |
| 09:55 | Dana | Sev2 declared; Leah runs comms |
| 10:02 | A-105 | Connection pool saturated, 50 of 50 |
| 10:03 | Tomas | Deploy was 09:05 UTC, us-west only |
| 10:05 | A-106 | eu-west check via Woodgrove passes |
| 10:09 | Tomas | Rollback (15 min) or hotfix (45 min) offered |
| 10:20 | A-108 | Card errors 31.5% in us-west |

Clock: TTD = 09:45 − 09:40 = **5 min** · time to declare = 09:55 − 09:45 = **10 min** · change → first alert = 09:45 − 09:05 = **40 min** · impact so far = 10:40 − 09:40 = **60 min** · TTM: not yet. Full timeline (39 events) available as a workbook.

### 5 Actions and roles

| # | Action | Owner | Due | Status |
|---|---|---|---|---|
| 1 | Approve the status page text | Proposed: Dana | Now | 🔴 Unowned (Leah 10:24) |
| 2 | Hold CHG-4473 orders-db index rebuild (03:00 PT = 11:00 UTC) | Proposed: Kenji holds, Dana approves | Before 11:00 | 🔴 Unowned (Kenji 10:10) |
| 3 | Route the regulator and card-scheme question | Proposed: Omar with compliance | Not stated | 🔴 Unowned (Omar 10:21) |
| 4 | Send the exec one-liner | Leah | 10:10 | 🔴 Overdue 30 min |
| 5 | Post the status page | Leah | 10:25 | 🔴 Overdue 15 min |
| 6 | Post the bridge update | Leah | 10:30 | 🔴 Overdue 10 min |
| 7 | Give Tomas the rollback go | Dana | Now | 🟠 Waiting for decision |
| 8 | Confirm the impact figure (40% vs 12%, us-west share) | Proposed: Marco | Not stated | 🟠 Open |

Accepted / done: pool and retry metrics (Kenji, accepted 10:32) · Woodgrove ticket WG-55821, low priority (Marco, done 10:36).

Roles: IC Dana (09:55) · comms Leah (09:56) · service owner Marco · implementer Tomas · exec sponsor Omar (Assumption) · tech lead, scribe, status approver Not stated.

### 6 Updates — drafts, not sent

> **Exec one-liner (Teams chat to Omar):**
> [Synthetic sample data — fictional company]
> Sev1 proposed: card payments failing since 09:40 UTC — 31.5% in our us-west region. Rollback of this morning's payment release proposed now, about 15 minutes. Next: 11:40 UTC.

> **Status page:**
> [Synthetic sample data — fictional company]
> Investigating — Card payments. Since 09:40 UTC some customers, mainly in North America, may see card payments fail at checkout. We are working on a fix. Next update by 11:10 UTC.

> **Teams bridge post (incident channel):**
> [Synthetic sample data — fictional company]
> 10:40 UTC · Sev1 proposed (declared Sev2). Impact: card errors 31.5% in us-west; eu-west healthy. Since last post: processor theory weakened; CHG-4471 (09:05 UTC) is the leading cause. Decision: roll back to v2.13.2, staged — Needs your OK (Dana). Unowned: hold CHG-4473 before 11:00. Next post 11:10.

Cadence (Sev1, from 09:55): bridge 10:00 + 30 = 10:30, overdue 10 min · status 09:55 + 30 = 10:25, overdue 15 min · exec 09:55 + 15 = 10:10, overdue 30 min; then 30 · 30 · 60 min.
Needs your OK: the rollback, Sev1, the CHG-4473 hold and owner, the status approver, all drafts.

### 7 Post-incident review starter

- Detection: change landed 40 min before the first alert; no post-deploy check caught it.
- Validation: the pool cut (200 → 50) plus retries passed staging; why?
- Decision speed: rollback waiting 31 min; the time-zone misreading cost 5 min.

Full PIR: say 'Build the post-incident pack'.

**Data readiness**
Used: chat 25 lines, alerts 9 rows (1 duplicate), 5 changes (PT); script.
Delivered: decision, Sev1, ranked hypotheses, 10 actions, three drafts.
Missing: mitigation time · incident channel name · status page approver · notification duty owner.
Would unlock: time to mitigate, a confirmed root cause, the full PIR.

**Next best actions**
- Post the bridge update to the INC-20714 channel
- What if the rollback doesn't clear the errors?
- Build the post-incident pack: PIR doc + timeline workbook + review invite
