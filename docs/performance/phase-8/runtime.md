# Cumulative runtime comparison

Three traces per scenario per build. Median values. Frame intervals are rAF callback delivery, and missed percentage estimates 60 Hz opportunities rather than physical presentation.

| Scenario | p95 ms | Estimated missed % | Showcase reads | Script ms | Paint ms | Long tasks |
|---|---:|---:|---:|---:|---:|---:|
| desktop | 16.80 → 16.70 | 0.00 → 0.00 | 0.00 → 0.00 | 49.61 → 47.88 | 83.72 → 82.26 | 0.00 → 0.00 |
| mobile4 | 16.80 → 16.80 | 1.36 → 1.36 | 136.00 → 18.00 | 178.89 → 164.48 | 303.76 → 304.12 | 0.00 → 0.00 |
| mobile6 | 16.80 → 16.80 | 2.05 → 2.05 | 135.00 → 19.00 | 264.40 → 284.04 | 430.33 → 463.53 | 0.00 → 0.00 |
| reduced | 16.70 → 16.80 | 0.00 → 0.00 | 0.00 → 0.00 | 103.52 → 102.60 | 312.83 → 353.64 | 0.00 → 0.00 |

## Ten navigation-cycle memory check

After explicit garbage collection. Normal fluctuation and cross-document navigation constrain leak inference.

| Build | Heap MiB first / last | Listeners first / last | Detached roots first / last | Trigger / timeline counts |
|---|---:|---:|---:|---|
| before | 3.27 / 3.47 | 228 / 228 | 2 / 3 | {(1, 1)} |
| after | 3.34 / 3.49 | 233 / 233 | 2 / 3 | {(1, 1)} |