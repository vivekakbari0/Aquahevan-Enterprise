# Font delivery and layout stability

Reference 4946aa0 and implementation 79b3099. Both production builds ran locally in Chromium 156. Each value is the median of three cold Lighthouse 13.7.0 runs. Mobile and desktop used the default presets. Applied Slow 4G used 1,600 Kbps down, 750 Kbps up, 150 ms latency and 4× CPU. Local results exclude Vercel edge latency.

| Route | Profile | Score before → after | LCP (s) | CLS | TBT (ms) |
|---|---|---:|---:|---:|---:|
| manufacturing | desktop | 97 → 100 | 0.344 → 0.346 | 0.1099 → 0.0000 | 0 → 0 |
| manufacturing | mobile | 100 → 100 | 1.587 → 1.582 | 0.0005 → 0.0000 | 6 → 2 |
| manufacturing | slow4g | 100 → 100 | 1.222 → 1.247 | 0.0003 → 0.0000 | 6 → 0 |
| products | desktop | 100 → 100 | 0.350 → 0.311 | 0.0029 → 0.0000 | 0 → 0 |
| products | mobile | 100 → 100 | 1.058 → 0.907 | 0.0000 → 0.0000 | 18 → 12 |
| products | slow4g | 100 → 100 | 1.305 → 1.132 | 0.0000 → 0.0000 | 21 → 2 |

## Products waterfall

In a cold 1350 px browser capture, the baseline font stylesheet started at 14 ms and finished at 23 ms. The serif and sans fonts started at 47–48 ms and both finished at 128 ms. With the two anonymous Latin font preloads, both started at 25 ms and finished at 41–48 ms. The application stylesheet contains the font declarations. Original WOFF2 files and their Unicode ranges are retained. The prior production outlier was intermittent. These measurements establish removal of its stylesheet dependency, rather than a guarantee about future network latency.

[Individual Lighthouse runs](lighthouse.csv) · [Browser font waterfalls and CLS](browser-waterfalls.json) · [Additional viewport checks](additional-widths.json)

## Screenshots

Each pair was captured after fonts settled.

| Page | Width | Baseline | Optimized |
|---|---:|---|---|
| products | 390 | [Before](before-products-390.png) | [After](after-products-390.png) |
| products | 1350 | [Before](before-products-1350.png) | [After](after-products-1350.png) |
| manufacturing | 390 | [Before](before-manufacturing-390.png) | [After](after-manufacturing-390.png) |
| manufacturing | 1350 | [Before](before-manufacturing-1350.png) | [After](after-manufacturing-1350.png) |

## Resilience

All ten routes rendered headings without horizontal overflow across 320, 360, 390, 430, 768, 1350 and 1440 px. Products and Manufacturing also ran with font requests delayed by 1500 ms or aborted, at 390 and 1350 px. Manufacturing desktop measured 0.109 → 0.000 CLS normally, 0.079 → 0.004 with delayed fonts and zero on both builds with failed fonts. Browser CLS values sum observed initial-load shifts. Font-failure results depend on locally installed fallback faces.
