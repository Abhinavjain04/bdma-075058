# Dataset Generation and Scope

## Domain and period

The dataset models a small retail order-management process for October 2026. All records were synthetically authored for this assignment. No customer or transaction data was collected from a real business.

## What one document represents

- `customers`: one customer profile.
- `products`: one product in a catalogue.
- `orders`: one order placed by one customer. An order contains an embedded `items` array with one or more product line items.

## Generation rules

The sample includes eight distinct customer profiles, eight catalogue products and fourteen valid orders in its cleaned state. The raw version intentionally contains eight controlled data-quality conditions: duplicate customer business ID, duplicate order business ID, one category case variant, one text-formatted date, one status case variant, one zero-quantity line, one order referring to a non-existent customer and one incorrect order total. The raw documents also retain one valid null phone value to demonstrate that not every missing value is an error.

The raw and cleaned JSON files are both supplied. `data/raw_import_ready/` contains import-compatible staging copies that preserve repeated business IDs in ordinary `source...Id` fields because MongoDB enforces uniqueness on `_id`.
