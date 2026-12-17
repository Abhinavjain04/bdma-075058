# MongoDB Query Guide and Expected Results

Run these on the cleaned database `bdma_assignment1`. The consolidated runnable versions are in `scripts/cleaned_queries.js`.

## 1. Filter — completed orders

```javascript
{ status: "completed" }
```

Expected count: **9 orders**. Filters return matching documents without changing stored data.

## 2. Projection — selected order fields

```javascript
{ _id: 1, customerId: 1, totalAmount: 1 }
```

Expected: 14 documents, displaying only order ID, customer ID and total amount.

## 3. Sorting — highest-value orders

```javascript
{ totalAmount: -1, _id: 1 }
```

Expected leading records: O1011 (INR 640), O1004 (INR 475), O1003 (INR 450), O1001 (INR 444).

## 4. Count — completed orders

```javascript
db.orders.countDocuments({ status: "completed" })
```

Expected result: **9**.

## 5. Aggregation — order counts by status

```javascript
[
  { $group: { _id: "$status", orderCount: { $sum: 1 } } },
  { $sort: { orderCount: -1, _id: 1 } }
]
```

Expected: completed 9, shipped 2, cancelled 1, pending 1, returned 1 (14 total).

## 6. Relationship — orders with customer details

```javascript
[
  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },
  { $unwind: "$customer" },
  { $project: { _id: 1, customerId: 1, customerName: "$customer.fullName", city: "$customer.city", status: 1, totalAmount: 1 } }
]
```

Expected: 14 orders can be enriched with their customer name and city.

## 7. Relationship — order line items with product information

```javascript
[
  { $unwind: "$items" },
  { $lookup: { from: "products", localField: "items.productId", foreignField: "_id", as: "product" } },
  { $unwind: "$product" },
  { $project: { _id: 1, productId: "$items.productId", productName: "$product.productName", category: "$product.category", quantity: "$items.quantity", unitPrice: "$items.unitPrice" } }
]
```

Expected: 23 line-item rows. `$unwind` turns each embedded item into a row; `$lookup` attaches the matching catalogue product.

## Query interpretation

The filter identifies completed transactions; projection reduces displayed fields; sorting ranks orders by value; count measures completed volume; aggregation summarises order status; and `$lookup` demonstrates the references between orders, customers and products.
