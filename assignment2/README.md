# BDMA Assignment 2 – Bike Sharing
Student: Abhinav Jain
Roll number: 075058

## Source and reproducibility
Hadi Fanaee-T (2013), UCI Bike Sharing Dataset, https://doi.org/10.24432/C5W894 ; https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset . CC BY 4.0. Original hourly CSV and source Readme included. Capital Bikeshare, Washington DC, 2011–2012. One row per observed hour.

1. In Compass create bike_sharing / hourly_rentals and import data/hour.csv once as CSV. Use numeric types for numeric fields and a date for dteday; use an empty collection to avoid duplicate imports.
2. In Aggregations text mode paste the contents of an individual JSON file in queries/ and run; alternatively use mongosh with queries/run_all.js on the connected cluster.
3. Run python verify_source.py from the folder for independent full-source checks and result reconciliation (standard library only).
4. See results/verified_results.md and results/source_verification.json for exact outputs and evidence/ for original Compass screenshots.

The two business questions concern peak hourly rental volume and average hourly rental demand by weather. The report contains stakeholder decisions, metrics, findings, limitations and evidence. No database credentials are included.

AI disclosure: ChatGPT helped explain the queries, prepare documentation and independently calculate CSV checks. The student performed the Compass import and queries.
