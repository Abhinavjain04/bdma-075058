# Relationship Model

## Entities and links

| Entity | Identifier | Relationship |
|---|---|---|
| Customer | `customers._id` | One customer can place many orders. `orders.customerId` references this ID. |
| Product | `products._id` | One product can appear in many order lines. `orders.items.productId` references this ID. |
| Order | `orders._id` | One order belongs to one customer and contains one or more embedded line items. |

## Embed versus reference

Customer profiles and product catalogue records are stored in separate collections because they are reusable across many orders. Orders reference customers by `customerId`. Each order embeds its `items` array because the line items are normally read together with the order and do not need to be managed as standalone documents in this exercise. Each item also references a product, while retaining `productName` and `unitPrice` as order-time snapshots.

## Relationship sketch

```text
customers (1)  --------  (many) orders
                              |
                              | embeds one or more
                              v
                         orders.items[]
                              |
                              | productId reference
                              v
                         products (1)

One product can be referenced by many embedded order line items.
```

## Sample documents (illustrative)

Customer:
```javascript
{ _id: "C001", fullName: "Aditi Sharma", city: "Delhi", customerSegment: "Regular", phone: "+91-98XXXXXX01" }
```

Product:
```javascript
{ _id: "P001", productName: "Rice", category: "Staples", unit: "5 kg bag", unitPrice: 320, active: true }
```

Order (shortened):
```javascript
{
  _id: "O1001",
  customerId: "C001",
  status: "completed",
  items: [{ productId: "P001", productName: "Rice", quantity: 1, unitPrice: 320 }],
  totalAmount: 444
}
```
