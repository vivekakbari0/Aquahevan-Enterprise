# Contact map performance

Cold local production builds of 04b48e6 and 93e2e4c. Three runs per build and profile with Chromium 156 and Lighthouse 13.7.0. Applied slow 4G used 1,600 Kbps down, 750 Kbps up, 150 ms latency and 4× CPU. Standard profiles use Lighthouse simulation for paint metrics. The last response is observed network time. Separate Vercel preview requires authentication.

| Median before → after | Mobile | Desktop | Applied slow 4G |
|---|---:|---:|---:|
| KiB | 771.455 → 315.996 | 777.348 → 315.996 | 714.379 → 258.846 |
| external_KiB | 455.816 → 0 | 461.709 → 0 | 455.891 → 0 |
| requests | 28 → 10 | 28 → 10 | 27 → 9 |
| external_requests | 17 → 0 | 17 → 0 | 17 → 0 |
| LCP | 0.906 → 0.908 | 0.251 → 0.247 | 1.083 → 1.084 |
| FCP | 0.906 → 0.908 | 0.251 → 0.247 | 1.083 → 1.084 |
| CLS | 0 → 0 | 0 → 0 | 0 → 0 |
| TBT | 0 → 7 | 0 → 0 | 0 → 0 |
| last_response | 2.547 → 0.115 | 2.755 → 0.121 | 4.373 → 2.051 |
| performance | 100 → 100 | 100 → 100 | 100 → 100 |
| accessibility | 100 → 100 | 100 → 100 | 100 → 100 |
| best-practices | 100 → 100 | 100 → 100 | 100 → 100 |
| seo | 100 → 100 | 100 → 100 | 100 → 100 |

LCP, FCP and last response are seconds. TBT is milliseconds. Transfer sizes include response headers. Cross-origin embed resources are included.

[Waterfalls](waterfalls.csv) · [Individual runs](runs.csv) · [Keyboard, slow and blocked network checks](interaction.json) · [Mobile](map-390.png) · [Desktop](map-1440.png)

All seven widths passed initial request, keyboard activation, single iframe, no horizontal overflow and fixed frame height checks. The external directions link opened independently. A 13-second delayed embed displayed the slow-loading fallback. A blocked cross-origin frame can still emit a browser load event, so Get Directions stays accessible in every state. The median time from activation to the iframe load event was 2.04 seconds in three mobile page-level DevTools slow-4G checks. This measures the load event rather than completion of every Google tile or background request.

The build and all 16 tests passed. The former requirement for an embed URL in the initial HTML was updated to verify the configured business identifier and the absence of a prerendered iframe. Metadata and sitemap matched Phase 3. The largest remaining standard mobile transfers were the shared entry script (90 KiB), the three WOFF2 files (92 KiB combined), and the footer Masterpiece logo (57 KiB).
