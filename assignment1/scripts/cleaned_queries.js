// BDMA Assignment 1 — query demonstrations on the cleaned database
const a1 = db.getSiblingDB("bdma_assignment1");

print("COLLECTION COUNTS");
printjson({ customers: a1.customers.countDocuments({}), products: a1.products.countDocuments({}), orders: a1.orders.countDocuments({}) });

print("Q1 FILTER — completed orders");
printjson(a1.orders.find({ status: "completed" }, { _id: 1, customerId: 1, totalAmount: 1 }).toArray());

print("Q2 PROJECTION — selected order fields");
printjson(a1.orders.find({}, { _id: 1, customerId: 1, totalAmount: 1 }).toArray());

print("Q3 SORT — highest order values first");
printjson(a1.orders.find({}, { _id: 1, status: 1, totalAmount: 1 }).sort({ totalAmount: -1, _id: 1 }).toArray());

print("Q4 COUNT — completed orders");
print(a1.orders.countDocuments({ status: "completed" }));

print("Q5 AGGREGATION — count by status");
printjson(a1.orders.aggregate([
  { $group: { _id: "$status", orderCount: { $sum: 1 } } },
  { $sort: { orderCount: -1, _id: 1 } }
]).toArray());

print("Q6 RELATIONSHIP — order with customer details");
printjson(a1.orders.aggregate([
  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },
  { $unwind: "$customer" },
  { $project: { _id: 1, customerId: 1, status: 1, totalAmount: 1, customerName: "$customer.fullName", city: "$customer.city" } },
  { $sort: { _id: 1 } }
]).toArray());

print("Q7 RELATIONSHIP — order line items with product details");
printjson(a1.orders.aggregate([
  { $unwind: "$items" },
  { $lookup: { from: "products", localField: "items.productId", foreignField: "_id", as: "product" } },
  { $unwind: "$product" },
  { $project: { _id: 1, productId: "$items.productId", productName: "$product.productName", category: "$product.category", quantity: "$items.quantity", unitPrice: "$items.unitPrice" } },
  { $sort: { _id: 1 } }
]).toArray());

print("POST-CLEAN VALIDATION — expected counts are all zero");
printjson({
  brokenCustomerReferences: a1.orders.aggregate([
    { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "c" } },
    { $match: { $expr: { $eq: [ { $size: "$c" }, 0 ] } } },
    { $count: "count" }
  ]).toArray(),
  brokenProductReferences: a1.orders.aggregate([
    { $unwind: "$items" },
    { $lookup: { from: "products", localField: "items.productId", foreignField: "_id", as: "p" } },
    { $match: { $expr: { $eq: [ { $size: "$p" }, 0 ] } } },
    { $count: "count" }
  ]).toArray()
});
