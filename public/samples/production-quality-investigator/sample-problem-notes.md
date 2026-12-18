SYNTHETIC SAMPLE DATA — fictional, for demonstration only

# Problem notes — PH-220 bore scrap, Cell 3

As of: Mon 15 Feb 2027 07:00 plant time (sample clock; read "today", "last week" and "since" against this time)
Company: Contoso Machining, Plant 2 (fictional)
Prepared by: quality engineer, Cell 3 (role)

## Part and process

- Part: PH-220 pump housing, aluminium casting supplied by Fabrikam Castings.
- Characteristic: Op 30 finish bore diameter, 32.000 mm ± 0.025 mm (LSL 31.975, USL 32.025). Customer-critical characteristic; capability target Cpk ≥ 1.33 (Assumption — customer requirement not on file).
- Machine: horizontal machining centre HMC-3 with two fixtures, F-07 and F-08, used alternately.
- Shifts: A 06:00–14:00 and B 14:00–22:00, Monday to Friday.
- In-process SPC: air gauge at the machine, 3 consecutive parts per fixture per shift (file sample-measurements.csv).
- Final inspection: 100% bore check at final gauge FG-2 (unchanged in the period; GR&R 8% of tolerance, Oct 2026); leak test LT-1.
- Finished housings ship to the customer, Litware Inc., every Friday: 29 Jan, 5 Feb and 12 Feb were shipping days in the period. Quantities shipped per fixture are not recorded here.

## Files

- sample-defect-log.csv — defect records from final inspection, 4 Jan – 12 Feb 2027.
- sample-measurements.csv — Op 30 bore SPC readings.
- sample-production.csv — produced quantity per date, shift and fixture.
- sample-cost-rates.csv — unit cost per defect code (scrap or rework).
- sample-change-log.csv — logged changes to material, people, maintenance and measurement.

## What people have said

- Production manager, Fri 12 Feb: "Bore scrap on PH-220 has more than doubled. It started when we switched to the new Fabrikam casting lot — please confirm so we can push back on the supplier."
- Line lead, Thu 11 Feb: "Since the air gauge swap on 1 Feb the bore readings look high. I think the new gauge reads high."
- Maintenance technician, WO-5523 close-out, Wed 27 Jan: "Clamp cylinder replaced, locating pin re-set, first-off part OK."

## Open items

- GR&R on air gauge AG-15: not yet done.
- 40 castings from the old lot 25-4471 are still in stores (retained).
- Containment: none recorded yet.
