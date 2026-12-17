# Evidence Checklist

The professor asks for reproducible artefacts, not screenshots alone. Keep the scripts, raw/clean JSON, dictionary, relationship model and cleaning log in the repository. Screenshots are supporting proof of your own Compass session.

## Recommended selected screenshots

Use screenshots already captured in MongoDB Compass where possible; do not re-run all queries just to recreate images.

- `database_collections_counts.png` — raw and clean collection counts (9/8/17 and 8/8/14).
- `raw_duplicate_findings.png` — duplicate customer C003 and duplicate order O1008.
- `raw_quality_issues.png` — P007 category, O1012 text date and O1013 status case.
- `raw_invalid_order_checks.png` — O1015 zero quantity, O1016 broken customer reference and O1002 total mismatch.
- `cleaned_query_examples.png` — selected Compass results for one basic query, one aggregation and one `$lookup`.
- `before_after_counts.png` — before/after comparison printed from the Compass shell.

If these were captured as separate images, place them in this folder with clear filenames. You do not need one screenshot per every single pipeline if the runnable scripts and expected results are included.

## Evidence integrity

Only place screenshots actually captured from your own MongoDB Compass session in this folder. Do not create mock screenshots or label a result as verified unless it was run.
