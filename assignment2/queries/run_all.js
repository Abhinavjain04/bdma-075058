const c = db.getSiblingDB("bike_sharing").getCollection("hourly_rentals");
const pipelines = {
  "count": [
    {
      "$count": "total_records"
    }
  ],
  "arithmetic": [
    {
      "$group": {
        "_id": null,
        "total_records": {
          "$sum": 1
        },
        "incorrect_totals": {
          "$sum": {
            "$cond": [
              {
                "$eq": [
                  {
                    "$add": [
                      "$casual",
                      "$registered"
                    ]
                  },
                  "$cnt"
                ]
              },
              0,
              1
            ]
          }
        }
      }
    },
    {
      "$project": {
        "_id": 0,
        "total_records": 1,
        "incorrect_totals": 1
      }
    }
  ],
  "missing": [
    {
      "$match": {
        "$expr": {
          "$or": [
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$dteday",
                    null
                  ]
                },
                null
              ]
            },
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$hr",
                    null
                  ]
                },
                null
              ]
            },
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$temp",
                    null
                  ]
                },
                null
              ]
            },
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$hum",
                    null
                  ]
                },
                null
              ]
            },
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$casual",
                    null
                  ]
                },
                null
              ]
            },
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$registered",
                    null
                  ]
                },
                null
              ]
            },
            {
              "$eq": [
                {
                  "$ifNull": [
                    "$cnt",
                    null
                  ]
                },
                null
              ]
            }
          ]
        }
      }
    },
    {
      "$count": "missing_records"
    }
  ],
  "duplicates": [
    {
      "$group": {
        "_id": "$instant",
        "count": {
          "$sum": 1
        }
      }
    },
    {
      "$match": {
        "count": {
          "$gt": 1
        }
      }
    },
    {
      "$count": "duplicate_records"
    }
  ],
  "invalid": [
    {
      "$match": {
        "$expr": {
          "$or": [
            {
              "$lt": [
                "$hr",
                0
              ]
            },
            {
              "$gt": [
                "$hr",
                23
              ]
            },
            {
              "$lt": [
                "$season",
                1
              ]
            },
            {
              "$gt": [
                "$season",
                4
              ]
            },
            {
              "$lt": [
                "$weathersit",
                1
              ]
            },
            {
              "$gt": [
                "$weathersit",
                4
              ]
            },
            {
              "$lt": [
                "$temp",
                0
              ]
            },
            {
              "$gt": [
                "$temp",
                1
              ]
            },
            {
              "$lt": [
                "$hum",
                0
              ]
            },
            {
              "$gt": [
                "$hum",
                1
              ]
            },
            {
              "$lt": [
                "$casual",
                0
              ]
            },
            {
              "$lt": [
                "$registered",
                0
              ]
            },
            {
              "$lt": [
                "$cnt",
                0
              ]
            }
          ]
        }
      }
    },
    {
      "$count": "invalid_records"
    }
  ],
  "peak_hours": [
    {
      "$group": {
        "_id": "$hr",
        "total_rentals": {
          "$sum": "$cnt"
        },
        "average_rentals": {
          "$avg": "$cnt"
        },
        "total_records": {
          "$sum": 1
        }
      }
    },
    {
      "$sort": {
        "total_rentals": -1
      }
    },
    {
      "$limit": 5
    }
  ],
  "all_hours": [
    {
      "$group": {
        "_id": "$hr",
        "total_rentals": {
          "$sum": "$cnt"
        },
        "average_rentals": {
          "$avg": "$cnt"
        },
        "total_records": {
          "$sum": 1
        }
      }
    },
    {
      "$sort": {
        "_id": 1
      }
    }
  ],
  "weather": [
    {
      "$group": {
        "_id": "$weathersit",
        "total_rentals": {
          "$sum": "$cnt"
        },
        "average_rentals": {
          "$avg": "$cnt"
        },
        "total_records": {
          "$sum": 1
        }
      }
    },
    {
      "$sort": {
        "average_rentals": -1
      }
    }
  ],
  "reconciliation": [
    {
      "$group": {
        "_id": null,
        "total_records": {
          "$sum": 1
        },
        "total_rentals": {
          "$sum": "$cnt"
        },
        "casual_rentals": {
          "$sum": "$casual"
        },
        "registered_rentals": {
          "$sum": "$registered"
        }
      }
    }
  ]
};
for (const [name,pipeline] of Object.entries(pipelines)) { print(name); printjson(c.aggregate(pipeline).toArray()); }
