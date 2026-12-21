_Synthetic sample data — fictional company · Return request → refund paid · As of Tue 5 Jan 2027 08:00 · 80 cases (48 closed, 32 open) · Sources: sample-return-events.csv, sample-workshop-notes.md, sample-current-sop.md · Mode: Sample · Goal: lead time · Script_

**Bottom line:** A refund takes a median 17.1 days from request and 10.2 days after the item arrives — not the 3 days the team believes — and the largest block (41.9%) is waiting for the twice-weekly refund approval, where 17 refunds sit now. Approve refunds daily first (−6.4 days per case); with portal RMA checks and the hold-shelf loop closed, median lead time halves to about 8.5 days (Scenario).

| Lead time, request → paid | Item received → refund paid | SOP target: 5 business days | Re-inspected | Refund-approval queue |
| --- | --- | --- | --- | --- |
| 17.1 days median · p85 22.0 | 10.2 days median · notes say 3 | 🔴 Not met · 18 of 48 (37.5%) | 🟠 Watch · 12 of 65 (18.5%) | 🔴 17 cases · $1,255 · oldest 24.8 days |

### 1. Current-state map

| # | Step | Lane | Wait before (median) | Touch (median) | What happens |
| --- | --- | --- | --- | --- | --- |
| 1 | Return requested | Customer (portal) | — | — | Web form |
| 2 | RMA approval | ⇄ Customer service | 1.6 days | 10 min | 80 of 80 approved |
| 3 | Label issued | Customer service | 3.2 h | 7 min | Made by hand |
| 4 | Item received | ⇄ Returns warehouse | 6.8 days (external) | 8 min | Customer ships |
| 5 | Inspection | Returns warehouse | 23.9 h | 20 min | ↺ 12 inspected twice |
| 6 | Refund approval | ⇄ Finance | 8.3 days | 12 min | Tue/Thu batches |
| 7 | Refund paid | ⇄ Accounts payable | 2.4 h | 2 min | 17:00 run |

Handoffs: 4. Of 48 closed cases 41 go straight through, 6 loop at inspection, 1 (RT-10015) loops and skips approval. Touch is 1.0 h per case — 0.2% of lead time; value-adding work (inspection, payment) 0.1%.

### 2. Where time and cost are lost

| Waste | Where | Evidence | Size | Label |
| --- | --- | --- | --- | --- |
| Waiting | Before refund approval | Tue/Thu batches, max 5; sessions skipped | 8.3 days median; 41.9% of lead time | Confirmed |
| Approvals | RMA approval | 80 of 80 approved | 1.6 days median; 9.6% | Confirmed |
| Rework, motion/search | Inspection (hold shelf) | 12 of 65 inspected twice | +3.3 days per case (2.5% of lead time); 4.6 h touch | Confirmed |
| Over-processing, handoffs | Label issued | Re-keyed from portal data | 3.2 h median; 1.4% | Confirmed |
| Defects (control gap) | Refund paid | RT-10015 paid $246.63 without approval | 1 case | Must fix |

Touch cost is $38.90 per closed case ($1,867 ÷ 48; rates from the notes, **Assumption**): small next to 17 days of waiting, so the case for change is service time, not labour.
**Root constraints:** approval wait — policy, batch and capacity (**Confirmed**: one approver, Tue/Thu, ≤ 5 per session); RMA approval — policy (**Confirmed**: three rule checks, never rejects); re-inspection — order number missing at receipt (**Hypothesis**: record a reason code for two weeks).

### 3. The bottleneck: refund approval

```
Refund approval   ██████████ 41.9%  ← bottleneck
Item received     █████████░ 38.1%  (customer shipping, external)
RMA approval      ██░░░░░░░░  9.6%
Inspection        ██░░░░░░░░  8.1%
Label issued      ░░░░░░░░░░  1.4%
Refund paid       ░░░░░░░░░░  0.6%
```
Chart: share of lead time waiting before each step — included in the improvement-plan deck.

- **Confirmed:** largest internal wait, 8.3 days median, more than customer shipping.
- Flow over 7.6 weeks: 65 ready (8.6 a week), 47 approved (6.2 a week); oldest waiting since Fri 11 Dec.
- Mechanism: approvals only Tue and Thu at 14:00, at most 5; each missed session (1 Dec, 24 Dec – 1 Jan) adds queue.
- Clearing the queue this week: 8.6 + 17 ≈ 26 approvals (about 5 h).

### 4. Ranked improvement backlog

| # | Improvement (**Proposed**) | Waste removed | Impact · Effort · Risk | Score | Type | Owner role |
| --- | --- | --- | --- | --- | --- | --- |
| ! | Block payments without an approval ID; review RT-10015 | Control gap | Must fix | — | — | Finance controller |
| 1 | Approve refunds daily (about 20 min); clear the 17 queued | Waiting | 5 (−6.4 days, 36.5%) · 1 · Low | 25 | Quick win | Finance supervisor (after OK) |
| 2 | Portal runs the three RMA checks and issues the label | Approvals, over-processing | 3 (−1.9 days, 11.1%) · 3 · Medium | 8 | Project | E-commerce operations manager |
| 3 | RMA number on the label, scanned at receipt; hold-shelf owner | Rework, search | 2 (−0.4 days, 2.5%, +1 rework) · 2 · Low | 8 | Fill-in | Returns warehouse lead |
| 4 | Measure receipt-to-refund weekly against the SOP target | Keep the gains | 1 · 1 · Low | 5 | Fill-in | E-commerce operations manager |
| 5 | Auto-approve small refunds with a weekly sample check | Approvals | 1 (incremental; Hypothesis) · 3 · High | 0 | Park | Finance controller |

Sorted by Score, then Impact, then Effort. Start item 1 this week after the OK, with 3 and 4; item 2 after sign-off. Item 3 costs each affected customer 3.3 days.

### 5. Future state and controls to keep

| # | Step | Lane | Change |
| --- | --- | --- | --- |
| 1 | Return requested; portal applies the three SOP rules | Customer (portal) | RMA and label automatic; exceptions to customer service |
| 2 | Item received; RMA barcode scanned | Returns warehouse | No order search |
| 3 | Inspection and grade | Returns warehouse | Hold shelf owned, cleared daily |
| 4 | Refund approval, every working day | Finance | Same approver, same rule |
| 5 | Refund paid, 17:00 run | Accounts payable | Run blocks refunds with no approval ID |

- **Scenario:** median 17.1 → 8.5 days (mean 17.5 → 8.7): RMA and label steps removed, approval wait capped at 24 h, no re-inspection; daily approval alone gives 10.7. First-order; queue effects not modelled.
- **Controls kept:** finance approves every refund; approver is not the grader (SOP 6); eligibility rules, now in the portal with a weekly sample; 7-year records (SOP 9). **Added:** payment-run approval check.

### 6. RACI (future state)

| Activity | E-commerce ops manager | Customer service lead | Warehouse lead | Finance supervisor | AP lead | Finance controller |
| --- | --- | --- | --- | --- | --- | --- |
| Portal rules and RMA exceptions | A | R | I | – | – | C |
| Receipt scan and hold shelf | I | C | A/R | – | – | – |
| Daily refund approval | I | – | – | A/R | I | C |
| Payment run with approval check | I | – | – | C | R | A |
| Weekly receipt-to-refund measure | A/R | I | I | I | – | – |

**Claims tested**

| Claim (source) | Data | Verdict |
| --- | --- | --- |
| Refunds take 3 days once the item is back (process owner) | Median 10.2 days; 4 of 48 within 3 | Not supported |
| RMA approval catches the bad ones (customer service lead) | 80 of 80 approved | Not supported |
| We inspect the same day (warehouse lead) | 23.9 h median wait | Not supported |
| Hold-shelf boxes are "not many" (warehouse lead) | 12 of 65 re-inspected (18.5%) | Not supported |
| Paid within 5 business days of receipt (SOP 8) | 18 of 48 (37.5%) | Not met |
| The problem is slow customer shipping (process owner) | Shipping 38.1% vs approval wait 41.9% | Partly |
| I approve every refund myself (finance supervisor) | 47 of 48; RT-10015 not approved | Partly |
| Inspection is the quick part (warehouse lead) | 20 min touch, but 23.9 h wait, 18.5% repeated | Partly |
| 60 refund-status contacts a month (customer service lead) | Not in the log | Not testable — TBD |
| 20-minute inspection; Tue/Thu sessions, ≤ 5, about an hour; month-end slip; 17:00 run; ~40 a month | 20 min; 10 sessions, 5 × 12 min; none 1 Dec; 48 of 48 at 17:00; 80 in two months | Confirmed |

**Needs human review**
- Finance controller: RT-10015 ($246.63) paid without approval — confirm; approve the payment block.
- Process owner and finance controller: item 2 replaces manual RMA approval (SOP 2) with rules — sign-off needed.
- Finance supervisor's manager: item 1 changes the role's daily routine — Needs your OK.
- Finance controller: item 5 removes approval for a class of payments — parked until sign-off.

**Data checks:** 1 duplicate removed (RT-10012) · 1 end before start (RT-10027; touch excluded) · 1 closed case without approval (RT-10015) · 11 open cases idle > 14 days: 3 never shipped (RT-10021, RT-10042, RT-10056), 8 in the approval queue (RT-10045, RT-10051, RT-10053, RT-10054, RT-10055 +3 more).

**Data readiness**
- Used: 484 event rows (80 cases), notes, SOP v3.2; script.
- Delivered: measured times, rework, bottleneck, scenarios.
- Missing: re-inspection reasons; contact counts; time spent finding orders.
- Would unlock: two weeks of re-inspection reason codes test the order-number Hypothesis and size item 3.

**Next best actions**
1. Build the kickoff pack: slides + Teams post + Excel improvement tracker
2. Show the impact if approvals drop to one step
3. Turn the backlog into a 4-slide improvement plan
