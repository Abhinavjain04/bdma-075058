# Data Cleaning and Validation Log

## Scope

The dataset is synthetic and represents a small retail shop during October 2026. The raw version contains controlled data-quality issues for demonstration. It is not real customer or sales data.

## Before-and-after document counts

| Collection | Raw documents | Clean documents | Change | Explanation |
|---|---:|---:|---:|---|
| customers | 9 | 8 | -1 | Duplicate business key C003 removed; one profile retained. |
| products | 8 | 8 | 0 | No product rows removed; category label standardised. |
| orders | 17 | 14 | -3 | Duplicate O1008, invalid O1015 and broken-reference O1016 removed. |
| **Total** | **34** | **30** | **-4** | Counts across the three collections. |

## Issues found and actions

| Check | Raw finding | Cleaning action | Clean result |
|---|---|---|---|
| Duplicate customer business ID | C003 appeared twice. | Retained one record for the business ID. | 8 unique customer documents. |
| Duplicate order business ID | O1008 appeared twice. | Retained one order for the business ID. | 14 unique order documents. |
| Category case/spelling variant | Product P007 (Coffee) used `beverages`. | Standardised to `Beverages`. | All product categories use the canonical labels. |
| Inconsistent date format | O1012 stored `24/10/2026 12:00` as text. | Parsed DD/MM/YYYY HH:mm and stored as BSON Date `2026-10-24T12:00:00Z`. | All order dates are BSON Date values. |
| Status case variant | O1013 used `Completed`. | Converted status to lowercase. | O1013 status is `completed`. |
| Invalid quantity | O1015 contained quantity 0. | Removed the order because the line fails the positive-quantity rule. | All retained quantities are positive whole numbers. |
| Broken customer reference | O1016 referred to C999, not present in customers. | Removed the invalid order; no customer was invented. | Every order references an existing customer. |
| Order total mismatch | O1002 stored INR 230; line calculation is 145 + (2 × 45) = INR 235. | Recalculated `totalAmount` from embedded items. | O1002 total is INR 235. |
| Optional null | C007 has `phone: null`. | Retained the value because phone is optional. | One valid null phone; required fields remain populated. |

## Validation checks after cleaning

The cleaned dataset was checked for duplicate primary IDs, missing required order fields, broken customer references, broken product references, non-positive quantities/prices and order-total mismatches. The expected result for each defect check is zero invalid records. A zero result is reported as a successful validation; it does not mean the check was unnecessary.

## Reconciliation and limitations

The cleaned counts are 8 customers, 8 products and 14 orders. There are 23 embedded product line items across the 14 orders. The cleaned status distribution is: completed 9, shipped 2, cancelled 1, pending 1 and returned 1. The data is intentionally small and synthetic; it cannot establish real-world retail patterns.
