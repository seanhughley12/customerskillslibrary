**Synthetic sample data — fictional company**

*Adventure Works · WI-WLD-014 Rev D (Approved, effective Mon 1 Jun 2026) · as of Thu 14 Jan 2027 (sample clock) · Full review · Sample: 4 files · You: supervisor or process engineer (Assumption)*

**Bottom line:** WI-WLD-014 Rev D needs owner action now: 2 stop items — step 12 grinding lacks the face shield and hearing protection in SAF-PPE-01 row 7, and step 10 says 8 N·m where drawing Rev F says 10 N·m ± 0.5 N·m. Until the process engineer revises it, cell 2 stops and asks before step 10 and grinds with row 7 PPE (Proposed; Needs your OK); 4 fixes are due at the review, already 45 days overdue.

| Steps | ⚠️ Safety-critical | ✓ CTQ | Gaps 🔴 / 🟠 / 🟢 | Questions ✅ / ⚠️ / ❓ | Review |
| ---: | ---: | ---: | ---: | ---: | --- |
| 14 | 7 | 5 | 2 / 4 / 1 | 1 / 2 / 1 | 45 days overdue |

**Data checks:** (a) review due Mon 30 Nov 2026, 45 days overdue · (c) cites drawing Rev E; Rev F provided (Mon 7 Dec 2026, ECN-2291); WS-03 not provided · (e) step 10 torque differs; four values match · (f) Q2's 12 L/min is the pre-Rev C range: an old copy may be in use (Hypothesis) · no other issues

### 1. Gaps and conflicts

| # | Severity | Code | Step | Document says | Evidence | Fix (owner to) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 🔴 Stop | S1 PPE missing | 12 ⚠️ | "Grinding (step 12): safety glasses, leather gloves." | SAF-PPE-01 row 7 also requires a face shield and hearing protection | Add both to the grinding PPE line |
| 2 | 🔴 Stop | Q1 Outdated value | 10 ✓ | "torque each to 8 N·m (drawing AW-RT-220 Rev E, note 4)" | Drawing Rev F note 4: "torque 10 N·m ± 0.5 N·m" (ECN-2291) | Confirm the value against Rev F |
| 3 | 🟠 Fix | S4 Optional wording | 6 ⚠️ | "Operators should keep the hood within 30 cm of the arc." | "should" on a safety control | Make it a requirement |
| 4 | 🟠 Fix | S5 Unmeasurable | 9 ⚠️ | "Allow the frame to cool sufficiently" | No time or temperature; Q4 asks for one | State the cooling condition |
| 5 | 🟠 Fix | Q4 No reaction plan | 7 ⚠️✓, 13 ✓ | "check rear spacing … 135 mm ± 0.5 mm" · "Reject any frame that fails." | No failure action or person named | State what to do and who to tell |
| 6 | 🟠 Fix | D1 Review overdue | — | "Next review due: Mon 30 Nov 2026" | 45 days overdue on Thu 14 Jan 2027 | Review and re-approve |
| 7 | 🟢 Improve | T1 Not listed | 11 | "torque-seal paint" | Not in tools and materials | Add it to the list |

Positive: step 4 puts its warning before the hazard; step 1 names a reaction and who to tell; four values match drawing Rev F.
Revision claims: "PPE list updated for grinding" — Partly (no face shield or hearing protection); "Step 10 torque confirmed against … Rev E" — Confirmed, but Rev F superseded it.

### 2. Answers to the questions

- **Q1** "What torque do the rear dropout inserts get?" — ⚠️ Documents disagree — stop and ask. Step 10: "torque each to 8 N·m"; drawing Rev F note 4: "torque 10 N·m ± 0.5 N·m". Do not choose; before step 10, ask the cell lead for the process engineer's ruling.
- **Q2** "Regulator shows 12 L/min argon. OK to carry on?" — ✅ In the document: no. Step 5: "Set argon flow to 15–18 L/min." 12 L/min is below that range; the document does not say what to do if flow cannot be set — ask the cell lead.
- **Q3** "…just glasses and gloves, or do I need the face shield too?" — ⚠️ Documents differ — wear the stricter PPE. WI Rev D: "safety glasses, leather gloves"; SAF-PPE-01 row 7: "face shield over safety glasses; hearing protection; leather gloves". Wear the row 7 set.
- **Q4** "How long do I leave the frame before opening the clamps?" — ❓ Not in the document — ask the cell lead. Step 9: "Allow the frame to cool sufficiently before opening the clamps and removing it from the fixture." No time or temperature is given (gap 4); do not guess.

### 3. Quick-reference card (Draft — Needs your OK)

[Synthetic sample data — fictional company]
**Quick reference — WI-WLD-014 Rev D · Rear triangle TIG welding, cell 2**
Not the controlled document — follow WI-WLD-014 Rev D. Draft — Needs your OK; release through document control.

**PPE:** all steps: safety glasses, safety shoes · step 2: nitrile gloves · steps 7–9: auto-darkening welding helmet shade 10–13, leather welding gloves, flame-resistant jacket · step 12: safety glasses, leather gloves + face shield, hearing protection (SAF-PPE-01 row 7; missing from the WI, owner to add).
**Tools:** FX-220 and gauge · stainless brush · acetone, wipes · ER4043 rod · torque wrench 2–20 N·m · angle grinder, 120-grit disc · ALUMINIUM bench grinder

1. Check tube set ID and frame size against the traveller; if different, set the kit aside, tell the cell lead.
2. ⚠️ "Brush each joint area with the stainless brush, then wipe with acetone on a lint-free wipe while wearing nitrile gloves. Allow at least 1 minute to flash off."
3. Load tubes into FX-220; seat both dropout locating pins fully; close all six clamps.
4. ⚠️ "WARNING: Switch off the welding power source before changing the tungsten. Grind the tungsten only on the guarded bench grinder marked ALUMINIUM."
5. ✓ Power source AC, 110–130 A, balance 70% EN; argon 15–18 L/min.
6. ⚠️ "Position the fume extraction hood. Operators should keep the hood within 30 cm of the arc." 🟠 "should" — fix due
7. ⚠️ ✓ "Tack-weld each joint at 3 points, then check rear spacing on the fixture gauge: 135 mm ± 0.5 mm." 🟠 No reaction plan
8. ⚠️ ✓ "Weld all joints with a 3 mm fillet in the sequence W1 to W8 shown on the drawing."
9. ⚠️ "Allow the frame to cool sufficiently before opening the clamps and removing it from the fixture." 🟠 No time stated
10. ✓ Fit both dropout inserts and torque. 🔴 Stop and ask the cell lead before this step: 8 N·m (WI Rev D) vs 10 N·m ± 0.5 N·m (drawing Rev F)
11. Mark each insert with torque-seal paint.
12. ⚠️ "Grind weld spatter and blend the weld toes with the angle grinder and 120-grit flap disc." 🔴 Also wear: face shield, hearing protection (SAF-PPE-01 row 7)
13. ✓ Inspect every weld visually against WS-03; reject any frame that fails. 🟠 No reaction plan
14. Record tube set ID, weld start time, operator number on traveller; rack for heat treatment.

**Stop and ask the cell lead:** step 1 mismatch · before step 10 · step 13 failure.
**Coverage:** steps 1–14 of 14 · ⚠️ 7 quoted verbatim · open issues: 2 🔴, 4 🟠

### 4. Release and review

⚠️ Safety-critical steps 2, 4, 6, 7, 8, 9 and 12 are quoted verbatim; follow WI-WLD-014 Rev D — this card is not the controlled document.
Needs your OK: card release; cell 2 stopping before step 10 and using row 7 PPE; change request to the process engineer and the drawing owner.

**Data readiness**
Used: WI-WLD-014 Rev D, AW-RT-220 Rev F, SAF-PPE-01 Rev 6, question log.
Delivered: gaps, answers and card Confirmed from quotes; old-copy link Hypothesis.
Missing: WS-03 weld visual acceptance standard; defect history.
Would unlock: WS-03 adds step 13 criteria to card and competency check.

**Next best actions**
- Draft the change request to the process engineer for 2 stop items
- Build an 8-question competency check from WI-WLD-014 Rev D
- Build the floor pack: Word quick card + Teams post + briefing script
