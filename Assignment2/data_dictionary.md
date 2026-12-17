# Data dictionary

| Field | Type | Meaning |
|---|---|---|
| instant | Integer | Unique record index |
| dteday | Date | Rental date; ISO date in Compass |
| season | Integer | Season code 1–4; see source Readme |
| yr | Integer | 0=2011, 1=2012 |
| mnth | Integer | Month 1–12 |
| hr | Integer | Hour 0–23 |
| holiday | Integer | Holiday flag 0/1 |
| weekday | Integer | Day of week 0–6 |
| workingday | Integer | 1 if neither weekend nor holiday |
| weathersit | Integer | Weather class 1–4 |
| temp | Decimal | Temperature, normalized by 41 |
| atemp | Decimal | Feeling temperature, normalized by 50 |
| hum | Decimal | Humidity divided by 100 |
| windspeed | Decimal | Wind speed divided by 67 |
| casual | Integer | Casual rental count |
| registered | Integer | Registered rental count |
| cnt | Integer | Total rental count |
