SYNTHETIC SAMPLE DATA — fictional, for demonstration only
Sample: Contoso (fictional distributor) · change "Contoso Sales Hub" CRM go-live — replaces the legacy sales CRM for 600 sellers in three regions · readiness checkpoint 3 · as of Mon 8 Feb 2027, 09:00 CT
All times are Central Time (CT). Files in this sample: sample-go-live-brief.md (this file), sample-readiness-tracker.csv, sample-defects.csv, sample-cutover-plan.csv

## Key dates
- As of: 2027-02-08 09:00
- Prior checkpoint: 2027-02-01 09:00
- Go/no-go meeting: 2027-02-11 15:00
- Cutover window start: 2027-02-12 20:00
- Cutover window hours: 36
- Go-live: 2027-02-15 07:00

## Exit criteria (approved by the go/no-go board, 11 Jan 2027)
1. Every blocking criterion in the readiness tracker is met, with evidence no older than 30 days.
2. Defects: open S1 = 0; open S2 at most 2, each with an approved workaround; open S3 at most 10. Open = every status except Closed and Deferred – approved. Fixed – awaiting retest counts as open.
3. Training: at least 85% of users trained in every region.
4. Cutover: the plan fits the window on dress-rehearsal timings; a buffer under 20% of the window is a warning, not a blocker.
5. Rollback: steps documented with owners, rehearsed end to end, and complete inside the window when started after the last cutover step; legacy backup restore tested; triggers and decision owners named.

## Rollback
- Triggers: reconciliation below 99.5% at checkpoint 1 (C07), or any S1 defect found in business validation (C09).
- Decision owners: Jon (cutover manager) with Elena (business sponsor).
- Steps R01–R03 are in sample-cutover-plan.csv. Rollback must be complete by the end of the window so the weekend order desk can reopen on the legacy CRM.

## Go/no-go board
Elena (VP sales operations, business sponsor, chair) · Jon (cutover manager) · Hana (training lead) · Ravi (data migration lead) · Priya (test lead) · Mei (integration lead) · Sam (infrastructure lead) · Owen (service desk manager) · Tariq (change and communications manager)

## Status meeting notes — checkpoint 3, Mon 8 Feb 2027
[08:30] Jon (cutover manager): Checkpoint 3. Go/no-go is Thursday at 15:00 and cutover starts Friday at 20:00.
[08:32] Hana (training lead): Training is at 90% overall, basically done. North is catching up and will hit 85% by Wednesday.
[08:36] Ravi (data migration lead): Reconciliation is green after dress rehearsal 2. We expect 99.5% by Thursday with the last address fixes.
[08:40] Priya (test lead): All open Sev2s have workarounds, so the defect gate is fine. DEF-2031 is the only S1 and the fix is in.
[08:42] Mei (integration lead): The DEF-2031 fix went to the test environment on Saturday; the retest is booked for Wednesday 10 Feb.
[08:44] Jon (cutover manager): Dress rehearsal 2 finished with time to spare. We didn't get to the rollback, there was no environment slot this week.
[08:47] Sam (infrastructure lead): The performance test passed in January. I've booked a re-run on Wednesday 10 Feb against the final build.
[08:50] Owen (service desk manager): The hypercare roster for weeks 1–2 is done. Weekend level-2 cover for go-live weekend is still open, someone needs to own it.
[08:53] Elena (VP sales operations): The date is fixed for the sales kickoff on the 15th. If North isn't ready, could we start with South and West and bring North on a week later?
[08:55] Elena (VP sales operations): I need a clear go or no-go recommendation in writing for Thursday.
