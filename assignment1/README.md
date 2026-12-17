# BDMA — Assignment 1: MongoDB Basics \& Data Preparation

**Domain:** Retail order management  
**Student:** Abhinav Jain  
**Roll number:** 075058
**Dataset:** Synthetic educational data; no real customers or transactions are represented.

## Assignment checklist

This folder contains the dataset, model description, field dictionary, cleaning/validation trail, and runnable MongoDB scripts required for Assignment 1.

|Brief requirement|Where it is addressed|
|-|-|
|Create a dataset and state what a document represents|`data/raw/`, `data/cleaned/`, and `docs/dataset\_generation.md`|
|Explain entities, identifiers, links, embedding and referencing|`docs/relationship\_model.md`|
|Provide field meaning, type, units, allowed values and null rules|`docs/data\_dictionary.md`|
|Check quality, document fixes and before/after counts|`scripts/raw\_quality\_checks.js`, `scripts/clean\_from\_raw.js`, `docs/cleaning\_log.md`|
|Show filters, projections, sorting, counts and relationship-aware queries|`scripts/cleaned\_queries.js` and `docs/query\_guide.md`|
|Give setup, run order, expected results and limitations|This README|

## Dataset structure

* `customers`: one document per customer.
* `products`: one document per catalogue product.
* `orders`: one document per order; line items are embedded in `items`.
* One customer can have many orders (`orders.customerId` references `customers.\_id`).
* One product can appear in many order lines (`items.productId` references `products.\_id`).

The data represents a small retail shop for October 2026. All names, identifiers, dates and amounts are synthetic. The raw data was deliberately prepared with a small number of controlled quality issues to make the cleaning process reproducible.

## Folder guide

* `data/raw/`: original source-like synthetic records, including duplicate business `\_id` values. Do not import these three original files directly because MongoDB requires `\_id` to be unique.
* `data/raw\_import\_ready/`: staging copies with the original business IDs stored in `sourceCustomerId`, `sourceProductId` and `sourceOrderId`. Import these into the raw staging database.
* `data/cleaned/`: clean final JSON datasets.
* `scripts/raw\_quality\_checks.js`: runs the eight raw data-quality checks.
* `scripts/clean\_from\_raw.js`: reproducibly rebuilds the clean database from the staging database.
* `scripts/cleaned\_queries.js`: runs core MongoDB queries and relationship joins on the clean database.
* `docs/`: report support documents and query guide.
* `screenshots/`: add selected screenshots captured from your own MongoDB Compass session; do not use fabricated screenshots.

## Setup and execution order

### A. Import raw staging data in MongoDB Compass

1. Create database `bdma\_assignment1\_raw` with first collection `customers\_raw`.
2. Create collections `products\_raw` and `orders\_raw`.
3. Import the matching JSON files from `data/raw\_import\_ready/`:

   * `customers\_raw\_import.json` → `customers\_raw`
   * `products\_raw\_import.json` → `products\_raw`
   * `orders\_raw\_import.json` → `orders\_raw`
4. Expected raw document counts: 9 customers, 8 products, 17 orders.

The `source...Id` fields preserve duplicate business IDs while MongoDB generates a unique `\_id` for every staging row.

### B. Run raw quality checks

Run `scripts/raw\_quality\_checks.js` in `mongosh` after connecting to the same MongoDB deployment. The expected findings are documented in `docs/cleaning\_log.md` and in comments in the script.

### C. Rebuild the clean database from raw

Run `scripts/clean\_from\_raw.js` in `mongosh`. **This script drops and recreates only `bdma\_assignment1`; it does not modify `bdma\_assignment1\_raw`.** It removes duplicate business keys, standardises the category and status, parses the text date, excludes the zero-quantity order and broken-customer order, and recalculates the O1002 total.

Expected clean counts: 8 customers, 8 products and 14 orders. The script also prints post-clean integrity checks; broken references and total mismatches should be zero.

The final JSON files in `data/cleaned/` are also provided for direct Compass import when a script-based rebuild is not being demonstrated. If using direct import, create `bdma\_assignment1` and import the three matching files.

### D. Run the clean queries

Run `scripts/cleaned\_queries.js` in `mongosh`, or adapt the corresponding pipeline examples in `docs/query\_guide.md` to the Compass Filter, Project, Sort and Aggregations fields.

Expected headline results:

* Clean counts: 8 customers, 8 products, 14 orders.
* Completed orders: 9.
* Product line items after `$unwind`: 23.
* Status groups: completed 9, shipped 2, cancelled 1, pending 1, returned 1.
* Highest order value: O1011, INR 640.

## Screenshots and evidence

Use the screenshots you personally captured in Compass and place the selected evidence in `screenshots/`. A short recommended set is listed in `docs/evidence\_checklist.md`. The runnable scripts and data files are the primary reproducible evidence; screenshots are supporting evidence only.

## Limitations

This is a small synthetic dataset designed to demonstrate MongoDB fundamentals. It cannot support claims about real retail demand, customer behaviour or market performance. The sample contains only October 2026 records, and its controlled issues were intentionally introduced for the cleaning exercise.

## AI-use disclosure

An AI assistant was used to help structure the synthetic dataset, draft and check MongoDB query patterns, and organise documentation. The student must review and understand each transformation, verify results in their own MongoDB environment, and be able to explain the model, cleaning decisions and query outputs during assessment.

## Security

No MongoDB connection string, password, API key or `.env` file should be committed. If a connection string is required locally, keep it outside the repository and add `.env` to `.gitignore`.

