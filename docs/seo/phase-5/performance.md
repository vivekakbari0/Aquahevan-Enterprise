# SEO Phase 5 cold-load comparison

Phase 4 baseline 56aae31 compared with implementation dba1e5f. Values are medians of three cold runs. Local production builds, Lighthouse 13.7.0, identical installed dependencies. Laboratory results do not establish real-user INP or device performance.

| Route | Profile | Performance | LCP ms | CLS | TBT ms | Bytes |
|---|---|---:|---:|---:|---:|---:|
| home | mobile | 99.000 → 100.000 | 908.798 → 907.170 | 0.001 → 0.001 | 104.500 → 4.000 | 474513.000 → 474517.000 |
| home | desktop | 100.000 → 100.000 | 389.582 → 393.348 | 0.001 → 0.001 | 0.000 → 0.000 | 425457.000 → 425461.000 |
| home | slow4g | 100.000 → 100.000 | 1045.672 → 952.766 | 0.001 → 0.001 | 26.035 → 27.719 | 474513.000 → 474517.000 |
| products | mobile | 100.000 → 100.000 | 908.640 → 908.418 | 0.000 → 0.000 | 69.000 → 18.500 | 330197.000 → 332138.000 |
| products | desktop | 100.000 → 100.000 | 420.932 → 444.989 | 0.000 → 0.000 | 0.000 → 0.000 | 375877.000 → 377818.000 |
| products | slow4g | 98.000 → 100.000 | 953.351 → 931.780 | 0.000 → 0.000 | 170.435 → 7.905 | 292775.000 → 294716.000 |
| products_brass-door-handles | mobile | 99.000 → 99.000 | 1958.032 → 1960.734 | 0.000 → 0.000 | 16.500 → 11.000 | 354196.000 → 354878.000 |
| products_brass-door-handles | desktop | 100.000 → 100.000 | 481.964 → 428.124 | 0.000 → 0.000 | 0.000 → 0.000 | 385128.000 → 385810.000 |
| products_brass-door-handles | slow4g | 100.000 → 100.000 | 1774.687 → 1787.277 | 0.000 → 0.000 | 0.000 → 0.000 | 330014.000 → 330696.000 |
| products_hand-showers | mobile | 100.000 → 100.000 | 908.284 → 905.190 | 0.000 → 0.000 | 33.000 → 0.000 | 265809.000 → 266200.000 |
| products_hand-showers | desktop | 100.000 → 100.000 | 404.638 → 332.544 | 0.000 → 0.000 | 0.000 → 0.000 | 264339.000 → 264730.000 |
| products_hand-showers | slow4g | 100.000 → 100.000 | 1063.972 → 904.735 | 0.000 → 0.000 | 0.000 → 0.000 | 247027.000 → 247418.000 |
