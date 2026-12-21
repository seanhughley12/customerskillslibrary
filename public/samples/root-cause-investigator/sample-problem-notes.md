# Problem notes — Wide World Importers late deliveries

SYNTHETIC SAMPLE DATA — fictional, for demonstration only.
Wide World Importers is a fictional company. As of: Mon 29 Mar 2027 09:00 (sample clock — read "last week" and "since" against this time).

## Problem as reported

Customers of Wide World Importers' parcel service report late deliveries and repeat complaints. The service promise is delivery two calendar days after the planned ship date. The incident log covers 4 Jan - 28 Mar 2027 (12 full weeks). Shipment volumes come from the transport report; average transit days come from carrier scans (pickup to delivery).

## What people said

- Operations manager, Fri 26 Mar: "Late deliveries have more than doubled since we moved to Northwind Parcel — the new carrier is the problem."
- Customer service lead, Thu 25 Mar: "Most late-delivery tickets are coded carrier delay, so the data says it's the carrier."
- Columbus DC shift supervisor, Fri 26 Mar: "The batch 4 team can't keep up — they're too slow."
- Northwind Parcel account manager, Wed 24 Mar: "We collect at 16:00 every day at both sites, on time."

## Pick-batch schedule (unchanged since 2026)

| Warehouse | Batch | Release | Pack-complete target |
|---|---|---|---|
| Columbus DC | B1 | 06:00 | 09:30 |
| Columbus DC | B2 | 09:00 | 12:00 |
| Columbus DC | B3 | 11:30 | 14:30 |
| Columbus DC | B4 | 14:30 | 16:30 |
| Reno DC | B1 | 06:00 | 09:00 |
| Reno DC | B2 | 08:30 | 11:30 |
| Reno DC | B3 | 11:00 | 13:30 |
| Reno DC | B4 | 13:00 | 15:30 |

Carrier collection: Fabrikam Freight 17:30 daily (until Fri 12 Feb 2027); Northwind Parcel 16:00 daily (from Mon 15 Feb 2027), both warehouses.

## Open items

- No pack-complete timestamps per order in this export (only the schedule above).
- No staffing or labour data in this export.
- Customer credits for late deliveries: not stated.
- The carrier-change checklist (CH-03) has not been shared.
