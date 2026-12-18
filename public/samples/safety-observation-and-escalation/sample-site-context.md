# SYNTHETIC SAMPLE DATA — fictional, for demonstration only

# Contoso Riverside Plant — site safety context (sample)

- **As of:** Fri 19 Feb 2027 06:30 plant time (the sample clock; read "today", "this shift" and "overdue" against it, never the real date)
- **Plant:** Contoso Riverside Plant — metal stamping, assembly and painting; about 260 people on three shifts.
- **Observation log:** `sample-observations.csv` — 120 rows from Sat 9 Jan 2027 to the as-of time, exported from the plant's observation form. One row per observation; corrective actions sit on the row that raised them.
- **Shifts:** 1st 06:00–14:00 · 2nd 14:00–22:00 · 3rd 22:00–06:00 (a 3rd-shift row dated after midnight keeps its calendar date). Saturday runs the 1st shift only; Sunday is closed.
- **Areas:** Warehouse Aisle 7 · Warehouse Aisle 3 · Loading dock · Press line · Assembly line 2 · Paint shop · Maintenance shop.
- **Shift-start brief:** weekdays 06:30 in the plant's safety channel. **Weekly trend review:** Fridays 13:00 with the safety coordinator and area managers.

## Escalation routing (roles only)

| Trigger | Route to | When |
|---|---|---|
| Serious-injury potential (SIF potential) or a stop-work | EHS manager and the area manager | Same shift |
| Logged severity High (no SIF potential, no stop-work) | EHS manager | Within 24 hours |
| Emerging pattern | Safety coordinator (safety lead) and the area manager | Friday trend review; sooner if a linked action is overdue |
| Overdue corrective action | The action owner, copy the area manager | Next working day |

## Area managers (roles)

| Area | Area manager role |
|---|---|
| Warehouse Aisle 7, Warehouse Aisle 3, Loading dock | Warehouse area manager |
| Press line, Assembly line 2 | Production area manager |
| Paint shop | Paint shop supervisor |
| Maintenance shop | Maintenance manager |

## House rules

- Observations describe conditions and behaviours, never named people. Discipline is outside the observation process.
- Recordability, regulatory reporting and injury classification are decided by the EHS manager only.
