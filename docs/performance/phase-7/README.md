# Homepage cinematic runtime audit

Phase 6 baseline b41c2b4. Production builds on one host using Chromium 156. Four scenarios, three cold traces per build per scenario. Frame sampling starts after fonts and the optional motion module settle. Each scripted trajectory contains a slow forward pass, faster reversals and multiple crossings of all three chapter boundaries. The desktop used 1440 × 844 without CPU throttling. Mobile used 390 × 844 with applied 1,600/750 Kbps and 150 ms latency. Reduced motion used 4× CPU. Timings are desktop emulation.

## Frame distribution

Median of the three runs. Threshold counts are frames per trajectory. Missed percentage estimates unobserved 60 Hz opportunities from rAF intervals; this is not a hardware presentation counter. The 16.7 ms threshold is sensitive to clock rounding.

| Scenario | Median ms | p95 ms | >16.7 ms | >33.3 ms | Estimated missed % | Long animation frames |
|---|---:|---:|---:|---:|---:|---:|
| desktop | 16.70 → 16.70 | 16.70 → 16.80 | 53 → 46 | 1 → 1 | 1.4 → 1.4 | 1 → 0 |
| mobile4 | 16.70 → 16.70 | 16.80 → 16.70 | 32 → 33 | 2 → 1 | 2.0 → 2.1 | 0 → 1 |
| mobile6 | 16.70 → 16.70 | 33.30 → 16.80 | 35 → 28 | 10 → 2 | 13.4 → 1.4 | 3 → 1 |
| reduced | 16.70 → 16.70 | 16.80 → 16.70 | 43 → 31 | 2 → 0 | 6.2 → 0.0 | 0 → 0 |

## Browser work

Layout and style counts and scripting durations are CDP metric deltas. Paint is summed trace Paint duration. Layer counts are peak reported layer-tree size, not GPU memory. Forced-layout duration is the browser attribution in long animation frames only; a zero cannot rule out shorter forced layouts.

| Scenario | Showcase rect reads | Script ms | Layout count | Style recalculations | Layout ms | Paint ms | Long tasks | Long-task ms | Forced ms | Peak layers |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| desktop | 0 → 0 | 49.8 → 48.6 | 6 → 6 | 224 → 222 | 2.0 → 1.8 | 84.0 → 91.9 | 0 → 0 | 0.0 → 0.0 | 0.0 → 0.0 | 24 → 24 |
| mobile4 | 137 → 19 | 153.6 → 149.8 | 5 → 5 | 233 → 230 | 5.8 → 6.7 | 305.3 → 296.0 | 1 → 0 | 56.0 → 0.0 | 0.0 → 2.6 | 17 → 17 |
| mobile6 | 120 → 19 | 257.7 → 219.3 | 4 → 5 | 207 → 232 | 6.2 → 8.4 | 459.5 → 457.8 | 3 → 0 | 173.0 → 0.0 | 9.6 → 0.0 | 17 → 20 |
| reduced | 0 → 0 | 122.0 → 95.4 | 0 → 0 | 34 → 33 | 0.0 → 0.0 | 346.7 → 322.5 | 2 → 0 | 173.0 → 0.0 | 0.0 → 0.0 | 11 → 11 |

## Repeated navigation

Ten full Home → Products → Catalogue → Manufacturing → Contact → Home cycles per build in one browser context. The measurement-only motion response exposed GSAP’s registered trigger and timeline counts. That interception disables HTTP cache, so repeat initialization time measures repeat navigation in that instrumented context. Heap and detached-root counts were collected after explicit GC. These are document navigations, and not proof against leaks in every bfcache implementation.

| Build | Triggers / timelines on Home | DOM listeners first → last | Heap MiB first → last | Detached roots first → last | Cold init ms | Repeat init median ms |
|---|---|---:|---:|---:|---:|---:|
| before | [(1, 1)] | 234 → 234 | 3.32 → 3.51 | 2 → 3 | 695 | 314 |
| after | [(1, 1)] | 233 → 233 | 3.32 → 3.49 | 2 → 3 | 318 | 127 |

## Cold-load medians

Three Lighthouse 13.7.0 runs per route, build and profile.

| Route | Profile | Score | LCP (s) | CLS | TBT (ms) |
|---|---|---:|---:|---:|---:|
| home | mobile | 100 → 100 | 0.911 → 0.911 | 0.0015 → 0.0015 | 0 → 0 |
| home | desktop | 100 → 100 | 0.402 → 0.395 | 0.0014 → 0.0014 | 0 → 0 |
| home | slow4g | 100 → 100 | 0.914 → 0.960 | 0.0015 → 0.0015 | 7 → 16 |
| manufacturing | mobile | 100 → 100 | 1.508 → 1.506 | 0.0000 → 0.0000 | 0 → 0 |
| manufacturing | desktop | 100 → 100 | 0.348 → 0.347 | 0.0000 → 0.0000 | 0 → 0 |
| manufacturing | slow4g | 100 → 100 | 1.249 → 1.259 | 0.0000 → 0.0000 | 0 → 0 |

## Visual comparisons

Cinematic composition captured at 0%, 51% and 86% of the measured trigger range. Small raster differences can occur while the fixed header overlaps the capture.

| Width | Chapter | Before | After | Mean absolute RGB difference (0–255) |
|---:|---|---|---|---:|
| 390 | 01 | [Before](before-390-01.png) | [After](after-390-01.png) | 0.00 |
| 390 | 02 | [Before](before-390-02.png) | [After](after-390-02.png) | 0.00 |
| 390 | 03 | [Before](before-390-03.png) | [After](after-390-03.png) | 0.00 |
| 1440 | 01 | [Before](before-1440-01.png) | [After](after-1440-01.png) | 0.00 |
| 1440 | 02 | [Before](before-1440-02.png) | [After](after-1440-02.png) | 0.37 |
| 1440 | 03 | [Before](before-1440-03.png) | [After](after-1440-03.png) | 0.19 |

## Runtime findings

The cinematic GSAP timeline animates the product transform and progress scale, with discrete visibility switches at one third and two thirds. The trigger's geometry-dependent end is evaluated on refresh. The desktop showcase has two additional scrubbed triggers, including a clip-path reveal. The static product drop-shadow, chapter transforms, eases and reveal durations were retained. A Web Animations and IntersectionObserver controller handles one-time editorial reveals. No new animation library or persistent layer promotion was introduced.

The Phase 6 mobile controller scheduled an animation frame for every scroll and called getBoundingClientRect on the showcase even while the visitor was viewing the hero. The Phase 7 controller observes the showcase with a 150 CSS pixel lead-in, adds a passive scroll listener only while nearby, and updates once on entry and exit. Multiple intersection records use the latest state. Desktop no longer registers the no-op showcase scroll or resize scheduler. Overlay pause, pagehide and destruction remove the proximity-driven listener. Destruction marks the controller inactive so a queued observer callback cannot recreate it. The original ScrollTrigger refresh path, history restoration and context cleanup remain in place.

Forward and reverse sampling at nine visible showcase positions produced identical shift, drift and mask values in both builds. The chapter checks ran at 320, 360, 390, 430, 768, 1024 and 1440 CSS pixels. Chromium and WebKit checked the sequence in both directions and checked portrait → landscape → portrait at 390 px. Reduced motion reverted to the static layout. Blocking the optional module left readable content and a keyboard-operable collection link. Delaying it kept the hero visible and then initialized the animation. Chromium touch input moved through the track. Back/forward, preference changes and a CDP freeze/resume round trip preserved usable animation state. Headless tab switching continued to report visible; actual OS backgrounding remains a device check. Firefox was retried and timed out during headless compositor initialization.

The build and all 19 tests passed, including the 18 prior regressions and a new proximity, pause and destruction regression. The original catalog imagery, bundle and cache configuration, optimized fonts, map facade and verified business metadata remain in place. The product grid still rendered 48 items, and search, enlargement, dialog close and Contact's initial zero-iframe state were exercised. Enquiry regression tests used mocks. The preview redirected anonymous requests to Vercel SSO. Effective authenticated asset cache headers remain an outstanding release check.

## Trace files and limitations

One full compressed Chrome trace per scenario and build is included alongside numerical results for every run. Decompress a .json.gz file and load it in Chrome DevTools Performance or Perfetto. The full trace retains rendering and compositor events. Measurements include the instrumentation cost in both builds. rAF samples represent callback delivery at an assumed 60 Hz. They cannot establish physical display frames, GPU utilization, GPU memory, battery impact or a guaranteed 60 FPS. Cross-document navigation and forced GC cannot rule out leaks during indefinite use. All results are from browser emulation.

[Baseline traces and frame counters](before-runs.json) · [Phase 7 frame counters](after-runs.json) · [Baseline lifecycle](before-lifecycle.json) · [Phase 7 lifecycle](after-lifecycle.json) · [Cold and repeat navigation](home-navigation.json) · [Browser matrix](browser-results.json) · [Showcase parity](showcase-parity.json) · [Lighthouse runs](lighthouse.csv)

## Owner device checks

1. On an Android phone and iPhone, open the protected preview from a signed-in browser. Record device model, OS, browser, refresh rate, reduced-motion preference and whether battery saver is active.
2. From a fresh visit, slowly drag Precision → Craftsmanship → Design, then reverse. Check the title and chapter label switch together, the metal finish stays sharp, and scrolling remains native.
3. Flick rapidly down to the product showcase and back. Check for a blank chapter, a jump in product position, clipping that stays closed, or a sticky scroll position.
4. Rotate halfway through chapter two and again at the showcase. Open and close the mobile menu, background the browser, then resume. Confirm the chapter matches the current position and touch scrolling responds immediately.
5. Repeat the Home → Products → Catalogue → Manufacturing → Contact → Home circuit. Open and enlarge a product, use Back and Forward, and return to the animation. Leave enquiry forms unsubmitted.
6. Enable Reduce Motion, reload and use the collection link. Confirm there is a readable static hero, no scroll-scrubbed animation, and working navigation. Restore the preference and verify normal motion returns.

## Homepage navigation with browser caching enabled

One cold visit and ten subsequent visits per build, reported in milliseconds from navigation start. Localhost Chromium, unthrottled.

| Build | Cold FCP | Repeat median FCP | Cold cinematic init | Repeat median init |
|---|---:|---:|---:|---:|
| before | 216 | 78 | 290 | 76 |
| after | 248 | 66 | 306 | 65 |

## Downloadable Chrome traces

| Scenario | Baseline | Candidate |
|---|---|---|
| desktop | [Trace](before-desktop.json.gz) | [Trace](after-desktop.json.gz) |
| mobile4 | [Trace](before-mobile4.json.gz) | [Trace](after-mobile4.json.gz) |
| mobile6 | [Trace](before-mobile6.json.gz) | [Trace](after-mobile6.json.gz) |
| reduced | [Trace](before-reduced.json.gz) | [Trace](after-reduced.json.gz) |

The reduction in offscreen geometry reads is directly attributable to the implementation. Host load and scheduling varied between runs, particularly on the 6× baseline. The whole frame-time difference cannot be attributed to this change. The 4× and desktop frame distributions were largely stable.
