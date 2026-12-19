# Bike sharing results

- [Verified results](verified_results.md): hour-of-day demand, weather categories, and reconciliation.
- [Source verification](source_verification.json): independently calculated CSV results; reproduce with `../verify_source.py`.
- [Visual results](BDMA_075058_Assignment2_Charts.pdf): two charts drawn from the verified tables, not exported from MongoDB Charts.
- [Compass evidence](../evidence/): original screenshots. Some validation screenshots show stage previews rather than full execution.

The highest-volume hour is 17:00 (336,860 rentals). Average demand is 204.87 rentals/hour in clear or partly cloudy weather versus 111.58 in light rain or snow. The severe-weather group contains only three observations. Operations teams can use the observed patterns to prioritise readiness and monitor actual demand. Historical associations do not establish causation.

AI assistance was used to prepare the visualisations and documentation from this assignment's own results.
