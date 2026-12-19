# Retail dataset results

The figures below were independently recalculated from the three cleaned JSON files in `../data/cleaned/`. They corroborate the expected query results in `../docs/query_guide.md`; they are not a new MongoDB shell execution log. Original Compass evidence remains in `../screenshots/`.

| Collection | Raw documents | Clean documents |
|---|---:|---:|
| Customers | 9 | 8 |
| Products | 8 | 8 |
| Orders | 17 | 14 |
| Total | 34 | 30 |

## Order status grouping

| Status | Orders |
|---|---:|
| cancelled | 1 |
| completed | 9 |
| pending | 1 |
| returned | 1 |
| shipped | 2 |

## Highest-value orders

| Order ID | Amount (INR) |
|---|---:|
| O1011 | 640 |
| O1004 | 475 |
| O1003 | 450 |
| O1001 | 444 |

The cleaned orders contain 23 embedded line items. There are 14 valid customer references and 23 valid product references. Completed orders account for 9 of 14 orders. This is a small synthetic dataset and is not evidence of a real retailer's performance.

Independent checks found zero duplicate IDs, unmatched customer/product references, non-positive or non-integer quantities and order total discrepancies. See [machine-readable results](independent_checks.json) and [cleaning log](../docs/cleaning_log.md). AI assistance was used to calculate these independent checks and prepare this summary.
