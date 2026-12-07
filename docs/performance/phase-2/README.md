# Responsive image validation

Both production builds ran on the same machine using Vite preview, cold browser profiles, Chromium 156 and Lighthouse 13.7.0. The reference is commit 6ea2f3c. Local hosting removes Vercel edge latency and preview authentication from the comparison. Timing is laboratory data.

## Lighthouse medians

Each cell shows before → after across three runs per build, route and profile. Mobile and desktop use the Lighthouse presets. Slow 4G uses applied DevTools throttling at 1,600 Kbps down, 750 Kbps up, 150 ms latency and 4× CPU slowdown. Request transfers include headers and the document.

| Route | Profile | Score | LCP (s) | CLS | TBT (ms) | Initial transfer (KiB) |
|---|---|---:|---:|---:|---:|---:|
| products | slow4g | 100 → 100 | 0.938 → 0.899 | 0.000 → 0.000 | 28 → 0 | 1236.7 → 294.6 |
| products | mobile | 100 → 100 | 1.056 → 1.055 | 0.000 → 0.000 | 66 → 18 | 2103.4 → 331.1 |
| products | desktop | 100 → 100 | 0.570 → 0.287 | 0.003 → 0.003 | 0 → 0 | 2103.4 → 375.8 |
| catalogue | slow4g | 100 → 100 | 1.374 → 0.971 | 0.020 → 0.020 | 0 → 0 | 384.8 → 334.2 |
| catalogue | mobile | 100 → 100 | 1.657 → 1.283 | 0.020 → 0.020 | 0 → 6 | 384.8 → 334.2 |
| catalogue | desktop | 100 → 100 | 0.405 → 0.308 | 0.001 → 0.001 | 0 → 0 | 384.8 → 318.3 |
| brass-door-handles | slow4g | 98 → 100 | 2.412 → 1.248 | 0.000 → 0.000 | 0 → 0 | 559.4 → 393.3 |
| brass-door-handles | mobile | 98 → 100 | 2.407 → 1.805 | 0.000 → 0.000 | 0 → 0 | 559.4 → 393.3 |
| brass-door-handles | desktop | 100 → 100 | 0.505 → 0.388 | 0.013 → 0.013 | 0 → 0 | 559.4 → 417.2 |

## Products grid

Three cold 390 × 844 visits per build at 2× DPR used the same applied Slow 4G and CPU settings. Both first-row product images intersected the viewport. The first-viewport result includes image decoding, measured from navigation start. The last initial request uses Resource Timing responseEnd before scrolling. The full listing result brings all 48 cards into view and awaits decoding.

| Metric | Before | After |
|---|---:|---:|
| First viewport images decoded (s) | 4.20 | 0.76 |
| Last initial response (s) | 7.18 | 2.72 |
| All 48 card images transferred (KiB) | 3,555.14 | 371.97 |
| Complete scrolled route (KiB) | 3,788.75 | 609.40 |

## Transfer by route

Single paired, unthrottled cold visit at 390 × 844 and 2× DPR, ending at network idle without scrolling. These CDP totals include bytes observed by the page session. Embedded cross-origin iframe traffic can escape that session. See the Lighthouse table for repeated, throttled measurements.

| Route | Before (bytes) | After (bytes) |
|---|---:|---:|
| `/` | 530,680 | 523,829 |
| `/products` | 1,266,398 | 301,675 |
| `/catalogue` | 393,989 | 342,243 |
| `/about` | 356,899 | 358,556 |
| `/manufacturing` | 391,004 | 392,661 |
| `/contact` | 263,087 | 264,743 |
| `/products/overhead-showers` | 1,296,081 | 293,899 |
| `/products/hand-showers` | 834,432 | 314,446 |
| `/products/health-faucets` | 603,478 | 262,688 |
| `/products/brass-door-handles` | 572,807 | 414,216 |

## Quality and functionality

Verified all 48 product cards, detail images and enlargement controls, plus brand filtering and search. No live form submissions. All 15 existing tests passed after the production build. The viewport sweep covered 320, 360, 390, 430, 768 and 1440 CSS px with device pixel ratios from 1 to 3. Compared element dimensions before and after, decoded all grid photos, and visually checked the screenshot pairs.

The inventory covers 226 derivatives. It records encoded sizes and RGB error against the source resized with Lanczos. Median RGB RMS was 1.87 and maximum was 5.49 on a 0–255 scale. All five derivatives from alpha-bearing source images preserved the reference alpha channel exactly. Originals remain available for detail and enlargement. The existing cinematic hero and its responsive sources are unchanged.

| Screenshots | Mobile, 390 px at 3× | Desktop, 1440 px at 1× |
|---|---|---|
| products | [Before and after](products-390.webp) | [Before and after](products-1440.webp) |
| catalogue | [Before and after](catalogue-390.webp) | [Before and after](catalogue-1440.webp) |
| brass-door-handles | [Before and after](brass-door-handles-390.webp) | [Before and after](brass-door-handles-1440.webp) |

[Image inventory](image-inventory.csv) · [All Lighthouse runs](lighthouse-runs.csv) · [Products scrolling runs](products-scroll-runs.csv) · [Route transfers](initial-route-bytes.csv)

## Asset choices and remaining costs

The grid, profile swatches, related thumbnails and collection rail use responsive WebP. The two catalogue covers retain their original aspect ratios. The first cover receives high fetch priority. The Brass hero serves AVIF through a picture element with a responsive WebP fallback. The existing showroom photographs remain the detail and enlargement sources. The generator skips upscaling, near-duplicate widths and WebP encodes with less than 13% byte savings. The largest source in this set is 1080 pixels wide, so a 1280-pixel derivative would add no detail.

The 230,728-byte AquaDual shower becomes 6,454 bytes at 320 pixels or 10,388 bytes at 480 pixels. The 78,802-byte Brass hero becomes 42,365 bytes even at its full 719-pixel width. The slow-4G Lighthouse browser selected the 21,526-byte Aquahevan cover and the 23,544-byte Masterpiece cover. Their originals are 38,000 and 60,734 bytes respectively.

The shared JavaScript entry still transfers about 90 KiB, the two common fonts about 69 KiB, and the Masterpiece logo about 57 KiB. About, Manufacturing and Contact each gained about 1.6 KiB on the cold page-session inventory. Catalogue simulated-mobile median blocking time rose from 0 to 6 ms. All nine median Lighthouse scores held or improved, and median CLS was stable to three decimal places. The original production Brass slow-4G audit recorded 2.917 seconds. Use the matched local baseline of 2.412 seconds to quantify the change.
