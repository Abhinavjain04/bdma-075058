// BDMA Assignment 1 — raw-data quality checks
// Run after importing *_raw_import.json into bdma_assignment1_raw:
// customers_raw, products_raw, orders_raw.
const raw = db.getSiblingDB("bdma_assignment1_raw");

print("RAW COLLECTION COUNTS");
printjson({
  customers: raw.customers_raw.countDocuments({}),
  products: raw.products_raw.countDocuments({}),
  orders: raw.orders_raw.countDocuments({})
});

print("1. Duplicate customer business IDs (expected C003, count 2)");
printjson(raw.customers_raw.aggregate([
  { $group: { _id: "$sourceCustomerId", recordCount: { $sum: 1 } } },
  { $match: { recordCount: { $gt: 1 } } }
]).toArray());

print("2. Duplicate order business IDs (expected O1008, count 2)");
printjson(raw.orders_raw.aggregate([
  { $group: { _id: "$sourceOrderId", recordCount: { $sum: 1 } } },
  { $match: { recordCount: { $gt: 1 } } }
]).toArray());

print("3. Category spelling/case variant (expected P007, Coffee)");
printjson(raw.products_raw.find(
  { category: "beverages" },
  { _id: 0, sourceProductId: 1, productName: 1, category: 1 }
).toArray());

print("4. Text-formatted date (expected O1012)");
printjson(raw.orders_raw.find(
  { orderDate: { $type: "string" } },
  { _id: 0, sourceOrderId: 1, orderDate: 1 }
).toArray());

print("5. Status case variant (expected O1013)");
printjson(raw.orders_raw.find(
  { status: "Completed" },
  { _id: 0, sourceOrderId: 1, status: 1 }
).toArray());

print("6. Non-positive quantity (expected O1015, quantity 0)");
printjson(raw.orders_raw.aggregate([
  { $unwind: "$items" },
  { $match: { "items.quantity": { $lte: 0 } } },
  { $project: { _id: 0, sourceOrderId: 1, productId: "$items.productId", quantity: "$items.quantity" } }
]).toArray());

print("7. Broken customer reference (expected O1016 -> C999)");
printjson(raw.orders_raw.aggregate([
  { $lookup: {
      from: "customers_raw",
      localField: "customerId",
      foreignField: "sourceCustomerId",
      as: "matchedCustomer"
  }},
  { $match: { $expr: { $eq: [ { $size: "$matchedCustomer" }, 0 ] } } },
  { $project: { _id: 0, sourceOrderId: 1, customerId: 1 } }
]).toArray());

print("8. Order total mismatch (expected O1002: stored 230, calculated 235)");
printjson(raw.orders_raw.aggregate([
  { $project: {
      sourceOrderId: 1,
      storedTotal: "$totalAmount",
      calculatedTotal: {
        $sum: {
          $map: {
            input: "$items",
            as: "item",
            in: { $multiply: ["$$item.quantity", "$$item.unitPrice"] }
          }
        }
      }
  }},
  { $match: { $expr: { $ne: ["$storedTotal", "$calculatedTotal"] } } },
  { $project: { _id: 0, sourceOrderId: 1, storedTotal: 1, calculatedTotal: 1 } }
]).toArray());
