# Asset delivery and navigation

Phase 5 reference f902cb4. Medians of three cold Lighthouse 13.7.0 production-build runs per route and profile on the same machine. Applied slow 4G used 1,600/750 Kbps, 150 ms latency and 4× CPU. Mobile and desktop used Lighthouse presets. These are lab timings.

| Route | Profile | KiB | LCP (s) | FCP (s) | CLS | TBT (ms) | Score |
|---|---|---:|---:|---:|---:|---:|---:|
| manufacturing | desktop | 362.2 → 312.4 | 0.349 → 0.347 | 0.226 → 0.207 | 0.0000 → 0.0000 | 0 → 0 | 100 → 100 |
| manufacturing | mobile | 362.2 → 324.4 | 1.505 → 1.506 | 0.755 → 0.756 | 0.0000 → 0.0000 | 20 → 0 | 100 → 100 |
| manufacturing | slow4g | 362.2 → 324.4 | 1.250 → 1.229 | 1.018 → 1.063 | 0.0000 → 0.0000 | 20 → 18 | 100 → 100 |
| products | desktop | 364.1 → 365.2 | 0.335 → 0.473 | 0.252 → 0.248 | 0.0000 → 0.0000 | 0 → 0 | 100 → 100 |
| products | mobile | 319.5 → 320.6 | 0.907 → 0.907 | 0.907 → 0.907 | 0.0000 → 0.0000 | 22 → 8 | 100 → 100 |
| products | slow4g | 282.9 → 284.0 | 0.974 → 0.989 | 0.974 → 0.989 | 0.0000 → 0.0000 | 28 → 124 | 100 → 99 |

## Navigation

Ten matched Chromium contexts per build; first and second circuits use native document links. Each circuit value summarizes its six individual page FCPs by median, then aggregates the ten circuit medians. Click-to-paint includes navigation startup. Detail time includes dialog module loading. Back/forward measurements end when the heading is visible. The runner used 175 ms hover intent on links. The local HTTP fixture models published cache rules with gzip and ETags; it does not measure Vercel edge performance. Other benchmark activity can affect CPU and timing variance.

| Circuit FCP (ms) | Phase 5 median / p90 | Phase 6 median / p90 |
|---|---:|---:|
| first | 93.0 / 104.0 | 98.0 / 104.0 |
| repeat | 92.0 / 104.0 | 94.0 / 100.0 |

## Browser caching fixture

Median of ten Manufacturing visits. Transfer bodies exclude headers. Conditional requests can become 304 responses. Browser cache hits are resources with zero transfer size and nonzero decoded size.

| Build | Visit | Wire body KiB | Conditional requests | Fingerprinted conditional requests | Browser hits |
|---|---|---:|---:|---:|---:|
| before | cold | 358.2 | 0 | 0 | 0 |
| before | warm | 0.0 | 13 | 3 | 0 |
| after | cold | 308.4 | 0 | 0 | 0 |
| after | warm | 0.0 | 10 | 0 | 3 |

[Navigation median and p90 by scenario](navigation-percentiles.csv) · [Warm/cold browser and wire waterfalls](cache-waterfalls.json) · [Lighthouse runs](lighthouse.csv) · [Cold-load waterfalls](cold-waterfalls.csv) · [Intent and abandonment probes](intent.json) · [Protected preview responses](preview-responses.json) · [Browser checks](compatibility.json)

## Preview audit and policy scope

All ten anonymous header probes on each immutable deployment URL returned HTTP 302 to Vercel SSO. The observed Cache-Control was `no-store, max-age=0`. No asset ETag, Age, content encoding or edge cache result was exposed. These are authentication-response headers. Effective browser and edge policies for the protected files require authenticated access. No bypass or permission change was made. The per-path observations are in preview-responses.json.

The new Vercel rule matches root-level Vite JS and CSS filenames ending in an eight-character build fingerprint. The build test verifies those emitted files match and every existing public file is excluded. HTML, fonts, photos, responsive images, catalogue covers, logo derivatives, sitemap and robots retain their existing revalidation behavior. No CDN-specific TTL, domain, secret or security header was changed. The local wire fixture uses deterministic ETags and gzip and models browser-side caching only. Its 304 responses avoid body transfers but still incur a round trip.

## Intent and asset delivery

The old static speculation rule watched desktop navigation links. The new rule arms after window load and issues at most one same-origin document hint on sustained mouse hover, keyboard focus or touch-down. There is no navigation interception. Unknown or unsupported speculation-rules engines keep native links. When the Network Information API reports Save-Data, 3G or slower, the hint is skipped. Probes observed one consumed Products prefetch on hover and one on focus, zero with either network gate, and zero on initial load without intent. An abandoned hover wasted 9,443 compressed body bytes versus 9,077 on the baseline. Touch intent was deduplicated. Scenario probes demonstrate behavior; they do not estimate a real visitor abandonment rate.

The original 385 × 161 opaque RGB WebP is retained (58,254 bytes). Lossless WebP encoding of proportionally downsampled 96, 192 and 288 px variants produced 6,194, 18,514 and 36,680 bytes. This saves 89%, 68% and 37% respectively. Full-source lossless re-encoding yielded the same size. The footer renders at 91 CSS px. About and the profile dialog use 96 px; other placements use their own slot hints. The browser can use the original at larger DPR. Resampling changes pixels while retaining the full framing, aspect ratio and original artwork.

| Footer comparison | Before | After |
|---|---|---|
| Mobile 390 px, 2× | [Original](logo-before-390-2x.png) | [Responsive](logo-after-390-2x.png) |
| Desktop 1440 px, 1× | [Original](logo-before-1440-1x.png) | [Responsive](logo-after-1440-1x.png) |
| Desktop 1440 px, 3× | [Original](logo-before-1440-3x.png) | [Responsive](logo-after-1440-3x.png) |

## Compatibility and recovery

Chromium and WebKit each passed ten routes at 320, 360, 390, 430, 768, 1024 and 1440 px. Checks included product count, search, enlargement, overflow and the unrequested map. Both previously missing Playwright executables were downloaded. Extracting missing system libraries into the test workspace enabled WebKit. Firefox still timed out during headless compositor initialization in this sandbox. The build and all 18 regression tests passed. Existing form tests use mocks.

An actual Phase 5 HTML document served against the new asset set retained its 48 prerendered cards and recovered after a manual browser refresh. For documents built with Phase 6, a retired module entry produced a keyboard-accessible reload link above the fixed header. A failed lazy detail chunk reached the existing error boundary. Both retry actions fetched fresh HTML on the original URL and restored controls after connectivity returned, without an automatic reload loop. Previously published HTML cannot acquire the new recovery UI retroactively.

The matched first circuit median was 5 ms slower and repeat median was 2 ms slower. Repeat p90 improved by 4 ms. The first-pass click-to-visible-content medians improved on all five measured transitions. These timings use a six-page circuit and a header-modeling server. The historical Phase 5 108/80 ms figures came from a different five-page circuit.

## Products confirmation

The primary suite overlapped other browser work. We repeated the two affected Products profiles after the navigation and compatibility suites finished. Each cell below is a median of three additional cold runs. The primary runs remain in the report.

| Profile | LCP (s) | TBT (ms) | Score |
|---|---:|---:|---:|
| desktop | 0.472 → 0.451 | 0 → 0 | 100 → 100 |
| slow4g | 0.969 → 0.949 | 31 → 55 | 100 → 100 |

[Individual confirmation runs](products-confirmation.csv)
