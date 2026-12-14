# SEO Phase 4 cold-load comparison

SEO baseline e2d2afa compared with implementation 80e2a67. Values are medians of three cold runs. Local production builds, Lighthouse 13.7.0, identical installed dependencies. Laboratory results do not establish real-user INP or device performance.

| Route | Profile | Performance | LCP ms | CLS | TBT ms | Bytes |
|---|---|---:|---:|---:|---:|---:|
| catalogue | mobile | 99.000 → 100.000 | 1534.190 → 1508.506 | 0.000 → 0.000 | 0.000 → 0.000 | 285084.000 → 286513.000 |
| catalogue | desktop | 100.000 → 100.000 | 326.601 → 355.454 | 0.000 → 0.000 | 0.000 → 0.000 | 256418.000 → 257847.000 |
| catalogue | slow4g | 100.000 → 100.000 | 1363.694 → 1366.553 | 0.000 → 0.000 | 0.000 → 0.000 | 285084.000 → 286513.000 |
| home | mobile | 100.000 → 100.000 | 910.795 → 907.335 | 0.001 → 0.001 | 79.000 → 15.500 | 474367.000 → 474513.000 |
| home | desktop | 100.000 → 100.000 | 386.225 → 404.561 | 0.001 → 0.001 | 0.000 → 0.000 | 431771.000 → 425457.000 |
| home | slow4g | 100.000 → 100.000 | 992.048 → 952.093 | 0.001 → 0.001 | 38.281 → 17.221 | 474367.000 → 474513.000 |
| manufacturing | mobile | 100.000 → 100.000 | 1505.187 → 1506.884 | 0.000 → 0.000 | 7.000 → 0.000 | 332226.000 → 332799.000 |
| manufacturing | desktop | 100.000 → 100.000 | 349.037 → 345.517 | 0.000 → 0.000 | 0.000 → 0.000 | 319904.000 → 320477.000 |
| manufacturing | slow4g | 100.000 → 100.000 | 1255.396 → 1253.543 | 0.000 → 0.000 | 0.000 → 0.000 | 332226.000 → 332799.000 |
| products_hand-showers | mobile | 100.000 → 100.000 | 906.573 → 905.416 | 0.000 → 0.000 | 0.000 → 0.000 | 263837.000 → 265809.000 |
| products_hand-showers | desktop | 100.000 → 100.000 | 403.393 → 410.110 | 0.000 → 0.000 | 0.000 → 0.000 | 262367.000 → 264339.000 |
| products_hand-showers | slow4g | 100.000 → 100.000 | 883.611 → 898.737 | 0.000 → 0.000 | 0.000 → 0.000 | 263837.000 → 247027.000 |
