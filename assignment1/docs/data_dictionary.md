# Data Dictionary

All monetary values are in Indian Rupees (INR). Values in this sample are whole rupees. MongoDB imports may represent whole-valued numeric fields as Int32; use numeric operators rather than relying on a specific numeric subtype.

| Collection / path | Field | BSON/data type | Meaning | Allowed values / validation | Missing allowed? |
|---|---|---|---|---|---|
| customers | `_id` | String | Customer identifier | Unique ID such as C001 | No |
| customers | `fullName` | String | Customer display name | Non-empty text | No |
| customers | `city` | String | Customer city | Delhi, Noida, Gurugram, Faridabad in this sample | No |
| customers | `customerSegment` | String | Simple customer grouping | New, Regular, Occasional | No |
| customers | `phone` | String or null | Masked demo phone placeholder | Masked text; null is permitted | Yes |
| products | `_id` | String | Product identifier | Unique ID such as P001 | No |
| products | `productName` | String | Product name | Non-empty text | No |
| products | `category` | String | Product category | Staples, Dairy, Beverages, Bakery, Produce | No |
| products | `unit` | String | Pack size / selling unit | Non-empty text | No |
| products | `unitPrice` | Numeric | Catalogue price per unit | INR; greater than 0 | No |
| products | `active` | Boolean | Whether product is active | true or false | No |
| orders | `_id` | String | Order identifier | Unique ID such as O1001 | No |
| orders | `customerId` | String | Reference to `customers._id` | Must match an existing customer | No |
| orders | `orderDate` | BSON Date | Date/time order was placed | Valid date; October 2026 in this sample | No |
| orders | `status` | String | Current order status | pending, completed, shipped, cancelled, returned | No |
| orders | `items` | Array of objects | Embedded order line items | At least one item | No |
| orders.items | `productId` | String | Reference to `products._id` | Must match an existing product | No |
| orders.items | `productName` | String | Product name snapshot at order time | Non-empty text | No |
| orders.items | `quantity` | Int32 / whole number | Units ordered | Positive integer | No |
| orders.items | `unitPrice` | Numeric | Price charged per unit at order time | INR; greater than 0 | No |
| orders | `totalAmount` | Numeric | Order total before returns | Must equal sum of quantity × unit price | No |

## Missing-value rule

`customers.phone` may be null because the field is optional in this sample. A missing customer ID, order date, status, item, product reference or order total is not valid.
