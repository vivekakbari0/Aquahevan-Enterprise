# Final release-readiness audit

**CONDITIONALLY READY — VERIFICATION REQUIRED.**

The original production baseline is 6ea2f3c1f39f3bcc301395a4385afc4b6f49c14f. The optimized application audited is 3b61d45b193d44ae1f2c6ec1afab42d72162d112, including Phase 7 implementation 7008b33bb73673734a20ab30aa76b039b709c6c9. The working tree was clean before the audit. Remote main remains at the production baseline. No application code, production deployment, business details, environment values or permissions were changed during Phase 8.

[Performance table](performance.md) and [individual runs](individual-runs.csv) contain the cumulative original-versus-final comparison across ten routes and three profiles. [Navigation](navigation.md), [raw navigation](navigation.json), [browser results](browsers.json), [chapter checks](browser-results.json), [product checks](products.json), [map checks](interaction.json), [mocked enquiry](enquiry.json), [dependency audit](npm-audit.json), [changed files](changed-files.txt), and [release and rollback plan](release-plan.md) provide supporting evidence.

## Method and practical limits

Both commits used the same installed dependencies and identical lockfiles, Vite production build procedure, Chromium and Lighthouse 13.7.0. Production builds were served by Vite preview on separate local ports. Three cold runs per route per profile per build yield 180 runs. Standard profiles used Lighthouse defaults. Applied slow 4G used DevTools throttling, 1600/750 Kbps, 150 ms latency and 4× CPU slowdown. Some early browser QA activity overlapped Lighthouse work on the shared host, so small timing differences should be interpreted cautiously. The later navigation repeat ran after the load and runtime suites. Local server transfer and response timings do not model Vercel edge geography, public internet variability or production compression. Resource transfer categories and each network request are in the individual Lighthouse JSON archive.

These are laboratory results. TBT does not measure real-user INP. Browser-emulated frame delivery does not establish real-device FPS or GPU utilization. No physical Android or iPhone was available. WebKit is not an actual iPhone Safari test. Automated accessibility results do not establish WCAG 2.2 AA compliance.

## Functionality and visual evidence

The production build and all 19 regression tests passed. All ten routes were opened directly. All 48 product dialogs opened and closed, original photographs loaded and enlargement worked. Search was exercised by the existing regression and earlier phase checks; the audit independently exercised each product. Ten first/repeat navigation circuits included browser back and forward. Screenshot captures cover six primary routes at 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels for both builds. The chapter matrix additionally covers both builds in Chromium and WebKit. WebKit checked all ten routes at all eight widths with 2× device scale. No horizontal overflow appeared. Chapter comparisons at equivalent positions are included.

The intentional visible difference is Contact's interaction-based map facade. Responsive image and logo variants preserve the source assets. Business/enquiry/SEO source files and the lockfile have no cumulative changes. Phase 3 Manufacturing CLS is measured independently in the load tables. Maps made zero requests before interaction in the dedicated checks. Load Interactive Map, Get Directions, keyboard activation, blocked loading and slow loading passed while map dimensions stayed stable.

The test-only enquiry build used a sentinel access key and intercepted API requests. A single mocked successful response produced a centered 344 × 415 px success dialog in a 390 × 844 px viewport, then Continue exploring closed it. Excess black height was resolved at that viewport. No enquiry or WhatsApp message was sent. The normal local builds lack the production environment key, so they correctly report configuration failure. Existing tests cover API contracts, input validation, genuine success handling, error behavior and configuration privacy. Full manual screen-reader announcement, all mobile touch targets, 200%/400% zoom, every invalid form combination, and device focus behavior remain owner verification items.

## SEO and security

All ten final routes have unique page titles, one H1 and alt attributes on every rendered image. Canonicals point to the production domain. Sitemap and robots configuration remain intact. Source changes do not alter verified name, address, phone, email or business location. The protected preview cannot be accessed anonymously and is not used as the canonical domain. No claim is made about Google rankings or indexing.

npm audit found zero known vulnerabilities at execution time. The built output contains no source maps. A bounded scan of source found no private-key, GitHub-token or AWS-key patterns. This is not an exhaustive secret or penetration audit. The Web3Forms access key is intentionally a browser-facing provider credential and must retain its production configuration.

Production HEAD responses confirmed CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy. Production HTML is public, max-age=0, must-revalidate. The existing CSP restricts base-uri, object-src, frame ancestors and form actions, but does not implement a strict script-src allowlist. A stricter CSP is an optional separate hardening project requiring integration testing. Client validation remains a usability measure; server/provider validation remains necessary. No forced dependency fixes or major upgrades were performed.

## Outstanding findings

| Classification | Finding and release action |
|---|---|
| Critical release blocker | No confirmed critical defect was identified in the completed automated checks. |
| High-priority issue | No confirmed new high-priority vulnerability was identified. |
| Verification pending | Authenticated optimized Vercel asset headers and browser-cache reuse. Anonymous documents and asset requests reach Vercel sign-in. Login headers cannot verify the application. Use the owner procedure in the release plan. |
| Verification pending | Vercel dashboard production-branch, build settings, environment scopes and deployment-retention behavior. No authenticated connection was available. |
| Verification pending | Physical low-end Android, mid-range Android and iPhone Safari scrolling, rotation, background/resume and enquiry dialog focus. |
| Verification pending | Firefox compositor startup fails with RenderCompositorSWGL/default-framebuffer and user-namespace errors after retry. It is not marked passed. |
| Verification pending | Manual assistive-technology testing, full zoom/text-resize matrix, public 404 HTTP behavior and deployment-crossing stale-chunk recovery on an authenticated preview. Prior automated chunk-recovery tests passed, but they do not prove every Vercel deployment-retention case. |
| Minor issue | Laboratory timings vary by host load. Route-specific increases remain visible in the numerical comparison. |
| Optional future improvement | Strict CSP allowlist and field Core Web Vitals monitoring with approved privacy and reporting settings. |

## Owner device checklist

1. Sign in to the protected preview on low-end Android, a mid-range Android phone and iPhone Safari. Record device, OS, browser, reduced-motion preference and battery-saver mode.
2. Slowly scroll all cinematic chapters, reverse, flick rapidly, rotate, background and resume. Confirm sharp products, responsive native scrolling and correct chapter restoration.
3. Search and filter products, open and enlarge several products, close with Escape or the close button, and verify focus and scroll restoration.
4. Navigate all ten routes using the menu, refresh, Back and Forward. Check footer, catalogue covers, logos and the Contact form.
5. Use mocked enquiry responses only. Check required/invalid fields, failure and success, duplicate-click prevention, visible focus and compact dialog layout.
6. Load the interactive map and test Get Directions. Verify no map requests before activation.
7. Check 200% and 400% zoom, enlarged text and a screen reader. Confirm accessible names, validation announcements and dialog focus containment/restoration.
8. Complete the authenticated cache-header and dashboard checks in the release plan before requesting a production merge.

The protected preview for the audited application is https://aquahevan-enterprise-8do63faij-vivekakbari0s-projects.vercel.app. This audit prepares an owner decision. Production release remains subject to explicit owner approval and the pending checks above.

## Measured trade-offs and final interpretation

See [bandwidth](bandwidth.md) and [runtime](runtime.md) for cumulative totals and runtime distributions. Standard-mobile cold transfer summed across ten routes fell from 8,038,684 to 3,176,604 bytes, a reduction of approximately 60.5%. This cold-route sum includes repeated shared resources and is not one cached browsing session.

The isolated navigation repeat retained small route-specific regressions. Products first-navigation median rose from 100.9 to 111.4 ms and repeat median from 98.5 to 104.7 ms. Repeat Catalogue median rose from 74.7 to 94.5 ms while p90 improved from 113.0 to 100.3 ms. Contact repeat median improved from 104.8 to 84.6 ms. These are local laboratory results, and no universal faster-navigation claim is justified. Measurements include intent hover and a 175 ms settling interval before clicking, which precedes the click-to-visible timing. Raw navigation waterfalls include cache-hit counts and chunk completion. A full prediction-accuracy/wasted-prefetch-byte study across real user journeys remains verification pending.

Fresh 6× CPU runtime traces showed scripting increasing from 264.4 to 284.0 ms and paint from 430.3 to 463.5 ms, while p95 stayed at 16.8 ms. At 4×, scripting decreased from 178.9 to 164.5 ms and p95 stayed at 16.8 ms. Showcase measurements fell from 136 to 18 at 4× and 135 to 19 at 6×. Reduced-motion paint time also increased in this run. These measurements do not support broad frame-rate improvement. No long tasks were recorded in the median sampled trajectory. Three matched traces are a narrow scripted sample.

No application implementation changes were made in Phase 8. Only this evidence and release documentation were added. Full changed files from original baseline are listed separately. Raw Lighthouse JSON includes individual audit findings and waterfalls, including all resource response timings. Full compressed Chrome traces can be opened with DevTools after decompression.

Visual review sampled representative homepage and Contact comparisons. Captures at every requested width are provided for owner sign-off. Exhaustive human review of every screenshot and every interactive state remains verification pending.
