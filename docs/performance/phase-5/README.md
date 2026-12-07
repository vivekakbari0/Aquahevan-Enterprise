# Route bundle validation

Three cold Lighthouse 13.7.0 runs per build, route and profile. Local production builds used Chromium 156. Slow 4G used applied DevTools throttling at 1,600/750 Kbps, 150 ms latency and 4× CPU. Standard mobile and desktop used the corresponding presets. Values are medians. Timings are laboratory observations.

| Route | Profile | Score | LCP (s) | FCP (s) | CLS | TBT (ms) | Speed Index (s) | Main thread (ms) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| manufacturing | mobile | 95 → 100 | 1.582 → 1.509 | 0.920 → 0.759 | 0.000 → 0.000 | 244 → 0 | 1.079 → 0.759 | 1540 → 516 |
| manufacturing | desktop | 100 → 100 | 0.347 → 0.346 | 0.247 → 0.206 | 0.000 → 0.000 | 0 → 0 | 0.336 → 0.211 | 211 → 116 |
| manufacturing | slow4g | 100 → 100 | 1.244 → 1.237 | 1.211 → 0.953 | 0.000 → 0.000 | 0 → 0 | 1.303 → 1.038 | 606 → 505 |
| products | mobile | 97 → 100 | 0.907 → 0.906 | 0.907 → 0.906 | 0.000 → 0.000 | 208 → 4 | 1.045 → 0.909 | 1424 → 609 |
| products | desktop | 100 → 100 | 0.331 → 0.353 | 0.249 → 0.250 | 0.000 → 0.000 | 0 → 0 | 0.249 → 0.308 | 207 → 182 |
| products | slow4g | 100 → 100 | 1.168 → 0.947 | 1.168 → 0.947 | 0.000 → 0.000 | 14 → 0 | 1.192 → 0.980 | 683 → 728 |

## Initial route delivery

Cold 390 px Chromium captures with reduced motion. Transfer sizes include response headers. Coverage is initial script character ranges and matched CSS rule ranges. Uncovered handlers, media queries and dialogs remain available when needed.

| Route | JS KiB | CSS KiB | JS + CSS requests |
|---|---:|---:|---:|
| / | 89.8 → 81.7 | 19.3 → 16.2 | 2 → 6 |
| /products | 89.8 → 80.9 | 19.3 → 15.8 | 2 → 7 |
| /catalogue | 89.8 → 74.5 | 19.3 → 15.9 | 2 → 6 |
| /about | 89.8 → 73.9 | 19.3 → 12.1 | 2 → 3 |
| /manufacturing | 89.8 → 73.9 | 19.3 → 12.1 | 2 → 3 |
| /contact | 89.8 → 82.1 | 19.3 → 12.1 | 2 → 6 |
| /products/overhead-showers | 89.8 → 80.9 | 19.3 → 15.8 | 2 → 7 |
| /products/hand-showers | 89.8 → 80.9 | 19.3 → 15.8 | 2 → 7 |
| /products/health-faucets | 89.8 → 80.9 | 19.3 → 15.8 | 2 → 7 |
| /products/brass-door-handles | 89.8 → 80.9 | 19.3 → 15.8 | 2 → 7 |

## Navigation and interaction

Three visits per build through Home, Products, Catalogue, Manufacturing and Contact, then back and forward through all five. Each first pass started in a fresh browser context. The second pass revisited the same pages. Timings below use navigation-start to first contentful paint. Product timings include automation observation latency.

| Metric (ms) | Baseline | Phase 5 |
|---|---:|---:|
| First circuit FCP | 96.0 | 108.0 |
| Repeat circuit FCP | 84.0 | 80.0 |
| Products search | 10.3 | 9.8 |
| First detail dialog | 318.6 | 315.3 |

## Implementation and limits

The Phase 4 entry imported all page families and the profile dialog. Five Vite entries now hydrate static HTML with a common React shell. All product collections share the Products entry, while About and Manufacturing share a corporate entry. Prerendering emits static dependencies as module preloads and critical styles in the document head. The corporate document includes 4.48 kB of raw inline CSS (about 1.47 kB gzip in isolation), in addition to the external CSS in the delivery table. The shared shell includes React, navigation, footer, overlay state and icons. The speculatively prefetched navigation links and CDN settings are unchanged. The same module URL is reused across entries. The existing motion import remains asynchronous; the reduced-motion transfer table excludes GSAP. The full motion chunk is about 47 kB gzip.

The full product dataset is still needed by the Contact form for its category choices. Shared brand constants no longer require initializing the catalogue. Product details, the profile and enquiry dialogs load on interaction. No dependency was removed based on initial coverage. Grouping icons removed several tiny module requests seen in the first splitting trial. A separate corporate stylesheet in that trial increased slow-4G LCP to about 1.44 s. Inlining that stylesheet and lowering corporate hydration-script priority brought the final median back to 1.237 s.

The larger number of requests is a trade-off. Static dependencies start from HTML; warm circuit FCP improved by 4 ms while first circuit FCP increased by 12 ms. Products desktop LCP increased by 22 ms, and Products slow-4G main-thread time increased by 45 ms. CPU comparisons, especially standard mobile, can be influenced by other activity on the audit host. Asset savings are more reproducible than CPU timing differences.

The production build and 17 tests passed, including a new direct-route asset regression test. All ten routes passed Chromium checks at widths 320, 360, 390, 430, 768, 1024 and 1440 px. Sampled heading, grid and shell geometry matched. All 48 detail/enlargement views, brand filtering, search and the Contact facade passed. Blocking the detail chunk exercised the existing error boundary and refresh recovery. A delayed Products entry retained styled prerendered content until hydration. Firefox and WebKit executables were unavailable. Form regression tests used mocks.

[Chunk dependency graph](chunk-graph.json) · [Raw and gzip asset sizes](asset-sizes.csv) · [All Lighthouse measurements](lighthouse.csv) · [Request waterfalls](waterfalls.csv) · [Route coverage](coverage-and-transfers.json) · [Navigation timings](navigation.json)

| Comparison | Before | After |
|---|---|---|
| Products mobile | [Screenshot](before-products-390.png) | [Screenshot](after-products-390.png) |
| Products desktop | [Screenshot](before-products-1440.png) | [Screenshot](after-products-1440.png) |
| Manufacturing mobile | [Screenshot](before-manufacturing-390.png) | [Screenshot](after-manufacturing-390.png) |
| Manufacturing desktop | [Screenshot](before-manufacturing-1440.png) | [Screenshot](after-manufacturing-1440.png) |
