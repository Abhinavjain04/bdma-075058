// BDMA Assignment 1 — reproducible raw-to-clean transformation
// Prerequisite: import the three *_raw_import.json files into bdma_assignment1_raw.
// Safety: this script rebuilds ONLY bdma_assignment1. It does not modify bdma_assignment1_raw.
// Run in mongosh after connecting to the same MongoDB deployment as Compass.

const rawDB = db.getSiblingDB("bdma_assignment1_raw");
const cleanDB = db.getSiblingDB("bdma_assignment1");
const requiredRawCollections = ["customers_raw", "products_raw", "orders_raw"];
const missingCollections = requiredRawCollections.filter(name => !rawDB.getCollectionNames().includes(name));
if (missingCollections.length) {
  throw new Error("Missing raw collections: " + missingCollections.join(", ") + ". Import the raw staging JSON files first.");
}

function keepFirstBy(rows, keyName) {
  const chosen = new Map();
  for (const row of rows) {
    const key = row[keyName];
    if (key && !chosen.has(key)) chosen.set(key, row);
  }
  return Array.from(chosen.values());
}

function normaliseCategory(value) {
  const key = String(value || "").trim().toLowerCase();
  const canonical = {
    staples: "Staples",
    dairy: "Dairy",
    beverages: "Beverages",
    bakery: "Bakery",
    produce: "Produce"
  };
  return canonical[key] || String(value).trim();
}

function parseOrderDate(value, orderId) {
  if (value instanceof Date && !isNaN(value.getTime())) return value;
  if (typeof value === "string") {
    const m = value.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/);
    if (!m) throw new Error("Unrecognised date for " + orderId + ": " + value);
    // Source format is DD/MM/YYYY HH:mm; stored as UTC for consistent analysis.
    return new Date(Date.UTC(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5])));
  }
  throw new Error("Missing/invalid date for " + orderId);
}

const rawCustomers = rawDB.customers_raw.find().toArray();
const rawProducts = rawDB.products_raw.find().toArray();
const rawOrders = rawDB.orders_raw.find().toArray();

// 1) Remove duplicate business keys while retaining the first source row.
const customerRows = keepFirstBy(rawCustomers, "sourceCustomerId");
const productRows = keepFirstBy(rawProducts, "sourceProductId");
const orderRows = keepFirstBy(rawOrders, "sourceOrderId");

const customers = customerRows.map(c => ({
  _id: c.sourceCustomerId,
  fullName: c.fullName,
  city: c.city,
  customerSegment: c.customerSegment,
  phone: c.phone === undefined ? null : c.phone
}));
const customerIds = new Set(customers.map(c => c._id));

// 2) Standardise category labels. Product rows are retained.
const products = productRows.map(p => ({
  _id: p.sourceProductId,
  productName: p.productName,
  category: normaliseCategory(p.category),
  unit: p.unit,
  unitPrice: Number(p.unitPrice),
  active: Boolean(p.active)
}));
const productIds = new Set(products.map(p => p._id));

// 3) Remove invalid order rows, standardise dates/status, and recalculate totals.
const orders = [];
const removedOrders = [];
for (const o of orderRows) {
  if (!customerIds.has(o.customerId)) {
    removedOrders.push({ orderId: o.sourceOrderId, reason: "customer reference does not exist" });
    continue;
  }
  if (!Array.isArray(o.items) || o.items.length === 0) {
    removedOrders.push({ orderId: o.sourceOrderId, reason: "order has no line items" });
    continue;
  }
  const validItems = o.items.every(item =>
    productIds.has(item.productId) &&
    Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0 &&
    Number.isFinite(Number(item.unitPrice)) && Number(item.unitPrice) > 0
  );
  if (!validItems) {
    removedOrders.push({ orderId: o.sourceOrderId, reason: "invalid quantity/price or product reference" });
    continue;
  }
  const items = o.items.map(item => ({
    productId: item.productId,
    productName: item.productName,
    quantity: Number(item.quantity),
    unitPrice: Number(item.unitPrice)
  }));
  const calculatedTotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  orders.push({
    _id: o.sourceOrderId,
    customerId: o.customerId,
    orderDate: parseOrderDate(o.orderDate, o.sourceOrderId),
    status: String(o.status).trim().toLowerCase(),
    items: items,
    totalAmount: calculatedTotal
  });
}

// Replace only the clean target database; raw evidence remains unchanged.
cleanDB.dropDatabase();
cleanDB.createCollection("customers");
cleanDB.createCollection("products");
cleanDB.createCollection("orders");
cleanDB.customers.insertMany(customers);
cleanDB.products.insertMany(products);
cleanDB.orders.insertMany(orders);
cleanDB.orders.createIndex({ customerId: 1 });
cleanDB.orders.createIndex({ "items.productId": 1 });

print("Raw document counts:");
printjson({ customers: rawCustomers.length, products: rawProducts.length, orders: rawOrders.length });
print("Clean document counts:");
printjson({
  customers: cleanDB.customers.countDocuments({}),
  products: cleanDB.products.countDocuments({}),
  orders: cleanDB.orders.countDocuments({})
});
print("Removed invalid orders:");
printjson(removedOrders);
print("O1002 after total recalculation:");
printjson(cleanDB.orders.findOne({ _id: "O1002" }, { _id: 1, totalAmount: 1 }));

// Post-clean checks: each should return 0.
const brokenCustomers = cleanDB.orders.aggregate([
  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "c" } },
  { $match: { $expr: { $eq: [ { $size: "$c" }, 0 ] } } },
  { $count: "count" }
]).toArray();
const brokenProducts = cleanDB.orders.aggregate([
  { $unwind: "$items" },
  { $lookup: { from: "products", localField: "items.productId", foreignField: "_id", as: "p" } },
  { $match: { $expr: { $eq: [ { $size: "$p" }, 0 ] } } },
  { $count: "count" }
]).toArray();
const totalMismatches = cleanDB.orders.aggregate([
  { $project: {
      totalAmount: 1,
      calculatedTotal: { $sum: { $map: { input: "$items", as: "i", in: { $multiply: ["$$i.quantity", "$$i.unitPrice"] } } } }
  }},
  { $match: { $expr: { $ne: ["$totalAmount", "$calculatedTotal"] } } },
  { $count: "count" }
]).toArray();
print("Post-clean validation counts (all expected to be 0):");
printjson({
  brokenCustomerReferences: brokenCustomers.length ? brokenCustomers[0].count : 0,
  brokenProductReferences: brokenProducts.length ? brokenProducts[0].count : 0,
  totalMismatches: totalMismatches.length ? totalMismatches[0].count : 0
});
