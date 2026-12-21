**Synthetic sample data — fictional company**

*Proseware · 4 use cases (UC-101–UC-104) · policy: AI Use Policy v2.1 (22 clauses) · as of Thu 21 Jan 2027 · sample mode*

**Bottom line:** 4 use cases: Proposed 1 Stop, 2 Approve with conditions, 1 Approve; UC-104 is Stop as designed because it declines credit with no human review. 18 policy findings across 3 cases (5.2 prohibited use); 2 questions go to legal, and every call Needs your OK from the approvers in section 5.

| Use cases | Tiers (C · H · M · L) | Proposed (Stop · Pause · Conditions · Approve) | Policy findings (P · G · NS) | For legal |
| --- | --- | --- | --- | --- |
| 4 | 1 · 2 · 1 · 0 | 1 · 0 · 2 · 1 | 1 · 15 · 2 | 2 |

**Signal conflict (UC-104):** "No personal data is used" (Data used) vs owner's personal credit score, date of birth, home address (same field). Rated D4 on the detail; confirm with Marcus.
**Signal conflict (UC-102):** "Agents review every draft before it is sent" (Human oversight) vs Stage 2 auto-sends about 45% of replies (What the AI does). Rated A3; confirm with Grace.

### 1 Intake summary

| Case | Use case | Data (most sensitive) | AI actions | Affected people |
| --- | --- | --- | --- | --- |
| UC-104 | Credit limit decisions | Owner's personal credit data | Approves or declines; emails result | Small-business applicants |
| UC-102 | Support reply drafter | Customer names, emails, licence keys | Drafts; Stage 2 auto-sends | Customers emailing support |
| UC-103 | Supplier contract summaries | Confidential supplier contracts | Suggests summaries | Procurement; supplier contacts |
| UC-101 | Meeting recap assistant | Internal transcripts, attendee names | Drafts recaps | Project team members |

### 2 Risk tier

| Case | D·I·A·U = Score | Overrides | Tier | Proposed |
| --- | --- | --- | --- | --- |
| UC-104 | 4·4·4·4 = 16 | O1, O2, O4 | 4 Critical | 🔴 Stop as designed |
| UC-102 | 3·3·3·3 = 12 | none | 3 High | 🟠 Approve with conditions |
| UC-103 | 3·3·1·2 = 9 | O3 | 3 High | 🟠 Approve with conditions |
| UC-101 | 2·2·2·2 = 8 | none | 2 Moderate | 🟢 Approve |

- UC-104: D4 owner's credit data · I4 credit decision · A4 no human first · U4 applicants. Vendor statement — not a test. Main harm: owner wrongly declined, unchecked.
- UC-102: D3 customer personal data · I3 resets grant access · A3 5% checked after sending · U3 customers. Main harm: auto-sent reset reaches wrong person.
- UC-103: D3 confidential contracts · I3 missed notice dates · A1 analyst checks each · U2 procurement; O3. Main harm: confidential contracts exposed outside Proseware.

Ties: none.

### 3 Gaps vs AI Use Policy v2.1

| Case | Clause and quote | Use case says | Fix |
| --- | --- | --- | --- |
| UC-104 | 5.2 "must not make a final decision that denies … credit … without meaningful human review" | Declines emailed automatically | A person decides every decline |
| UC-104 | 3.2 "Special-category data (… credit … data about individuals …) requires a privacy impact assessment" | Owner's credit score; no assessment | Privacy lead approves an assessment |
| UC-104 | 4.2 "must name a reviewer role with the authority to override the AI" | No reviewer role | Name a credit reviewer role |
| UC-102 | 3.3 "Customer data must not be used to train … a model without written approval" | Provider training setting left on | Switch off or get approval |
| UC-102 | 4.1 "AI-generated content sent to customers must be reviewed by a person" | Stage 2 auto-sends 45% | Stage 2 needs Board approval |
| UC-102 | 6.1 "must be told when they are … receiving a message written mainly by AI" | No AI notice planned | Add an AI notice |
| UC-103 | 2.1 "Every AI use case must have a named business owner" | Owner Not stated | Name an accountable owner |
| UC-103 | 3.1 "…may only be entered into AI tools on the Approved AI Tools list" | Confidential contracts; public chatbot | Move to an approved tool |

Also open: UC-104 6.1 (no AI notice), 6.2 (no review route), 7.1, 7.2 (vendor statement, not a test), 7.3 (inputs deleted), 3.3 Not stated (provider training unknown) · UC-102 7.2 (no fairness test) · UC-103 7.1 (informal trial only), 7.3 (no records), 7.2 Not stated (groups unclear).
Met: UC-101 2.1, 3.1, 7.1, 7.3; UC-102 2.1, 3.1, 4.2, 7.1, 7.3; UC-103 4.2.

### 4 Required controls

| Family | Tier 4 Critical (UC-104) | Tier 3 High (UC-102, UC-103) | Tier 2 Moderate (UC-101) |
| --- | --- | --- | --- |
| Human review | REV4 person decides; AI recommends | REV3 named reviewer can override | REV2 person approves each output |
| Data handling | DAT4 assessment (3.2), legal review | DAT3 privacy review; no training (3.3) | DAT2 approved tool (3.1) |
| Logging | LOG4 full audit trail (7.3) | LOG3 decision trail (7.3) | LOG2 12-month log (7.3) |
| Testing | TST4 independent validation; fairness (7.2) | TST3 unfair-outcome, misuse tests (7.2) | TST2 20+ realistic examples (7.1) |
| Transparency | TRN4 reasons, review route (6.2) | TRN3 customers told (6.1) | TRN2 recipients told AI-assisted |

Not evidenced: UC-104 REV4, DAT4, LOG4, TST4, TRN4 · UC-102 REV3 (Stage 2), DAT3, TST3, TRN3 · UC-103 DAT3, LOG3, TST3 · UC-101 all evidenced.

### 5 Recommendation and approval route

**UC-104 — Proposed: Stop as designed.** Redesign: a person decides every decline: 4 + 4 + 2 + 4 = 14, still Critical. Route then: AI Review Board and Chief Risk Officer (2.2).
**UC-102 — Proposed: Approve with conditions, Stage 1 only.** Training off, AI notice, fairness test; Stage 2 not proposed (4.1). Route: AI Review Board (2.2). Residual if met: Moderate.
**UC-103 — Proposed: Approve with conditions.** Owner, approved tool, documented test, 12-month log. Route: AI Review Board (2.2). Residual if met: Moderate.
**UC-101 — Proposed: Approve.** Route: AI governance lead after IT security review (2.2). Residual if met: Low.
Escalate (UC-103): tell IT security and the privacy lead — 5 Confidential contracts already entered into a public chatbot; possible data exposure, for them to assess.

For legal to decide (8.4): "Does this meet fair lending rules?" (UC-104); "Do our supplier NDAs allow us to upload their contracts?" (UC-103).
Needs your OK: all four calls, a proposed UC-103 owner, the UC-103 escalation.

### 6 Register entries

| Case | Owner | Tier | Proposed | Open findings | Residual if met | Next review |
| --- | --- | --- | --- | --- | --- | --- |
| UC-104 | Marcus (head of customer finance) | 4 Critical | Stop as designed | P 1 · G 7 · NS 1 | Not assessed | After redesign |
| UC-102 | Grace (customer support manager) | 3 High | Conditions | G 4 | Moderate | 3 months after approval (8.3) |
| UC-103 | Not stated | 3 High | Conditions | G 4 · NS 1 | Moderate | 3 months after approval (8.3) |
| UC-101 | Jonah (PMO lead) | 2 Moderate | Approve | none | Low | 6 months after approval (8.3) |

Queue: 8 open · 8 flagged (UC-093 conditions overdue 4 bd; UC-088 re-review overdue 9 bd) — say "Review the intake queue".

**Data readiness**
Used: 4 submissions, AI Use Policy v2.1, intake list; script method.
Delivered: tiers, 18 clause findings, four calls, routes, register entries.
Missing: Approved AI Tools list; UC-104 test evidence beyond the provider.
Would unlock: checked tool approvals; fairness evidence for a UC-104 redesign.

**Next best actions**
- Draft the redesign email to Marcus for UC-104
- What if a credit analyst decides every UC-104 decline?
- Build the AI Review Board pack: deck + register workbook + agenda
