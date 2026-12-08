# SEO Phase 6 — Structured data and entity architecture

## Executive decision

**CONDITIONALLY READY — OWNER VERIFICATION REQUIRED.** Phase 6 adds accurate build-time semantic graphs to the existing ten routes. No confirmed critical defect was found. This is a development implementation for owner review, not a production release or an assertion of indexing, rankings or rich-result appearance.

The production branch remains `e2d2afa1ef65aca204f55e2eb93abdc8117ef3b9`. The verified Phase 5 starting point was `3efc914160496a7ce23a515442ed2956b328c2fc`. Implementation commit is `1f9a1b29210f348c54f83934243e4f873a3ca9e6`, on `seo-optimization`. Documentation commits follow it. The final remote head is available through [draft PR #15](https://github.com/vivekakbari0/Aquahevan-Enterprise/pull/15).

[Protected implementation preview](https://aquahevan-enterprise-e46hshix7-vivekakbari0s-projects.vercel.app/) was reported successful by GitHub deployment `8379001813` for the implementation commit. An anonymous request redirects to Vercel SSO with HTTP 302, confirming protection, not successful anonymous page retrieval. Protection was not changed. Canonicals and entity IDs continue to use production URLs.

## Scope and existing audit

Phase 1–5 reports and the Phase 5 48-product verification records were reviewed. Before this change the homepage had one JSON-LD graph containing a Store and WebSite. The other nine routes had none. The existing homepage business identity, address, telephone, email, logo, description and map link were consistent with repository business records. No unsupported product commerce markup or conflicting business entity was found.

The valid Store and WebSite were preserved and connected to page-specific entities. Store already inherits LocalBusiness and Organization in Schema.org. A second Organization or LocalBusiness was therefore unnecessary. Repeating the same definition and stable ID on different documents represents the same entity, not ten different businesses.

Only three implementation files changed.

- `scripts/structured-data.mjs` creates and safely serializes graphs at build time.
- `scripts/prerender.mjs` includes them in all ten initial HTML documents.
- `tests/structured-data.test.js` adds four regression tests.

No client component, stylesheet, product record, original asset, PDF, font, metadata, canonical, sitemap, robots file, security header, caching configuration, enquiry configuration or GSAP timeline changed. Raw body markup on all ten routes and all generated client asset bytes are identical to the Phase 5 baseline. JSON-LD does not trigger any additional network request.

## Before-and-after inventory and payload

[Ten-route schema and uncompressed payload comparison](schema-comparison.md) lists every route, old/new types and byte differences. [Detailed graphs and hydration results](evidence/schema-audit.json) include the actual emitted records. These are JSON-LD UTF-8 bytes, not compressed wire bytes. [Measured transfer medians](performance.md) account for compression in the local production server.

Every route now contains exactly one JSON-LD script. Nested PostalAddress and ContactPoint are counted separately by the vocabulary checker. Brands are included only where visibly mentioned. No Product or BreadcrumbList was introduced.

## Entity architecture

All IDs are absolute and use `https://aquahevan-enterprise.vercel.app/`.

```mermaid
flowchart TD
  S[Store #business] --> A[PostalAddress #address]
  S --> C[ContactPoint #contact-point]
  W[WebSite #website] -->|publisher| S
  P[Canonical page #webpage] -->|isPartOf| W
  P -->|about| S
  P -->|mentions where visible| B[Brand Aquahevan or Masterpiece]
  P -->|mainEntity on listing routes| L[ItemList #catalogue-list]
  L --> N[ListItem position and visible name]
  P -->|hasPart on Catalogue| D[DigitalDocument existing PDF]
```

The homepage, Manufacturing, About and Contact use the business as mainEntity. Products and the four collections use their visible product list. Catalogue uses hasPart for its two linked PDF documents. ContactPoint is a single inline definition with a stable ID. No sameAs was added because official profile verification was not independently completed in this phase.

### Type and property inventory

[Machine-readable property inventory](evidence/vocabulary-validation.json) records every used type/property pair and occurrence count, checked against the current Schema.org vocabulary and inherited domain/range rules.

| Type | Implemented properties beyond @id and @type |
|---|---|
| Store | name, url, image, logo, telephone, email, description, address, hasMap, contactPoint |
| PostalAddress | streetAddress, addressLocality, addressRegion, postalCode, addressCountry |
| ContactPoint | telephone, email, contactType |
| WebSite | name, url, inLanguage, publisher |
| WebPage, CollectionPage, AboutPage, ContactPage | url, name, description, inLanguage, isPartOf, about; mainEntity, mentions or hasPart where applicable |
| Brand | name |
| ItemList | name, numberOfItems, itemListElement |
| ListItem | position, name |
| DigitalDocument | name, url, encodingFormat |

No private configuration is used. JSON serialization escapes `<` to prevent closing a script element while preserving parsed values.

## Business information source ledger

These are established website/repository facts carried forward, not independent legal verification or new owner assertions.

| Information | Emitted value or decision | Supporting source |
|---|---|---|
| Business name | Aquahevan Enterprise | `src/data/companyData.js`, visible header/contact/footer, existing homepage schema |
| Website | Production HTTPS domain | `companyInfo.website`, existing canonicals |
| Telephone | +918511657132 | `companyInfo.phone`, existing visible contact actions |
| Email | aquahevanenterprise@gmail.com | `companyInfo.email`, visible contact information |
| Street | Opposite Apple Gate 2, Plot No. 265, Road No. 2, GIDC Phase 2, Dared | `companyInfo.address`, visible business address |
| Locality | Jamnagar, Gujarat 361004, IN | Same existing address record |
| Logo and business image | Existing `/assets/brand/aquahevan-logo.png` | Existing homepage schema and visible logo |
| Business description | Phase 4 homepage description distinguishing Aquahevan manufacturing and supplied Masterpiece hardware | `src/data/pages.js`, existing metadata and buyer content |
| Map | Existing maps.app.goo.gl business link | `companyInfo.mapUrl`, existing Get Directions action |
| ContactPoint purpose | Customer enquiries | Existing contact/enquiry workflow; no department or opening hours asserted |
| Brand names | Aquahevan and Masterpiece, mentioned on relevant pages | Visible product records, collection content and Phase 5 audit |
| Catalogue names/URLs | Waterweg-branded bathroom fittings; Masterpiece Rare & Unique | Phase 4 PDF review, Phase 5 provenance disclosure and `src/data/catalogues.js` |

No new manufacturing capability, model-level manufacturer, service area, coordinate, hour, certification, identifier, founding date or ownership claim was introduced. An Instagram URL exists in source data but was not automatically promoted to sameAs.

## Product and brand accuracy

[All 48 records and future eligibility matrix](evidence/product-eligibility.json) identifies existing available properties, missing evidence and photoReview restrictions individually. Existing Phase 5 source audit remains authoritative for material, finish, dimensions and reference evidence. This phase does not infer specifications from photographs.

Implemented ItemList counts are 48 on Products, 8 Overhead Showers, 5 Hand Showers, 8 Health Faucets and 3 Brass Door Handles. The remaining supplied hardware records remain discoverable in the main 48-item list. Each ListItem contains only its visible name and position. It does not identify an internal ID as a SKU, MPN or GTIN, and does not invent individual product URLs.

Aquahevan and Masterpiece Brand nodes are page mentions. They assert no ownership or manufacturing relationship. There is no Waterweg Brand, manufacturer, author, publisher or ownership assertion. Both original PDFs and the Waterweg disclosure remain unchanged.

Royal Crest Door Handle, AquaPaddle Hand Shower and AquaPanda Round Hand Shower retain their photoReview flags. Only their existing visible listing labels appear in lists. No Product entity, image association or new model-specific specification is emitted for these records. Owner confirmation must establish exact model identity, photo match and catalogue reference before expanded claims or product-image structured data.

For the other 45 records, existing name, brand and original image associations may support future semantic Product records after page-purpose and evidence review. Only documented descriptions/material/finish/dimensions may be used. Missing values must remain absent. A catalogue model reference is not automatically an MPN or SKU.

## Google eligibility and standards

Official documentation was retrieved on 8 December 2026. Schema.org validity, a Google-supported feature, satisfaction of its eligibility rules and actual appearance are four different outcomes. Valid markup does not guarantee crawling, indexing, rankings or a rich result.

- [Google structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) describes discovery and interpretation.
- [General guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) require accurate, relevant, visible, non-misleading content and appropriate page access.
- [Product snippets](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) require name and at least one of offers, review or aggregateRating, along with applicable property rules. Supported pages focus on one product or variants, not a general collection of unrelated products.
- [Merchant listings](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) concern purchasable product pages with actual offer/pricing information and further requirements.
- [Local business](https://developers.google.com/search/docs/appearance/structured-data/local-business) and [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) describe business understanding and supported properties, not guaranteed feature appearance.
- [Breadcrumb requirements](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb) include at least two ListItems and a meaningful page hierarchy.
- Schema.org definitions consulted include [Store](https://schema.org/Store), [ItemList](https://schema.org/ItemList), [CollectionPage](https://schema.org/CollectionPage) and [DigitalDocument](https://schema.org/DigitalDocument).

The site is enquiry-led, publishes no verified product offers/prices/availability/reviews/ratings and has collection pages rather than individual product landing pages. **None of the 48 records is implemented as Google Product-snippet or merchant-listing markup.** A minimally valid Schema.org Product would not solve these eligibility gaps. CollectionPage, general ItemList, Brand and DigitalDocument have semantic value but do not themselves create a generic Google product carousel or download rich result.

No SearchAction, FAQPage, HowTo, review, aggregate rating, ecommerce offer, shipping or return-policy markup was introduced.

### Breadcrumb decision

BreadcrumbList is deferred. The existing category navigation is real, but there is no explicit visible Home > Products > Collection breadcrumb trail. A future owner-approved compact row below the header could link Home and Products and show the collection label as current text. It would add approximately one text row plus spacing above collection content, require responsive/focus review and then matching BreadcrumbList. It would use only existing canonical URLs. No layout change or speculative hierarchy was introduced here.

## Validation results

| Check | Result |
|---|---|
| JSON syntax, unique definitions and resolved entity references | Pass, all ten routes |
| Current Schema.org types, properties, inherited domain/range checks | Pass, all ten routes; vocabulary hash recorded in evidence |
| Initial HTML versus hydrated graph | Identical, all ten routes |
| Production canonical and ID consistency | Pass, all ten routes |
| Visible listing name/order/count consistency | Pass, all 48 records and four collections |
| Business and brand identity | Consistent with existing source records; no model-level manufacturer assertion |
| Schema Markup Validator, code input | Nine routes completed with zero errors and zero warnings |
| Schema Markup Validator homepage | Verification pending; initial certificate-verifier interruption, subsequent retry encountered HTTP 429 / robot check; no bypass attempted |
| Google Rich Results Test, generated HTML code input | All ten completed with two valid detected items, Local businesses and Organization |
| Google non-critical issue | One Local business issue shown; specific optional field detail was not exposed in captured expanded UI, so no field is guessed or fabricated |
| Google Product/merchant result | Not implemented and not claimed eligible |
| Protected preview URL-based external fetching | Pending authorized access; anonymous fetch redirects to SSO |

[Google code-input results](evidence/google-external-final.json) and [Schema validator results](evidence/schema-external-results.json) preserve route-level observations. Google's two feature groups reflect one Store entity interpreted under two supported groups, not conflicting business definitions. “Valid items” is the tool's finding, not a promise of appearance. No URL Inspection, sitemap submission or indexing request was made.

The external test browser used an HTTPS trust exception for the workspace's certificate-verification environment. This is not a production TLS validation or a change to website security. Google’s CSP was respected. When the initial automation wait method was rejected by CSP, the tests were rerun using normal UI locators. Those automation failures were not schema failures. The Schema.org robot check was not solved or bypassed.

## Regression and visual verification

- Production baseline build and 22 existing tests passed. Candidate production build and all 26 tests passed, including the four new schema tests. Logs are in [evidence](evidence/after-test.log).
- All ten local routes returned HTTP 200, retained unique metadata, one H1, production canonicals and indexable robots directives. Sitemap, robots and body markup were unchanged. [Technical evidence](evidence/technical.json).
- All 48 product dialogs and original-image enlargement checks passed. Search/brand counts remained 21 Aquahevan and 27 Masterpiece, category filtering and mobile menu passed. [Products](evidence/products.json), [interactions](evidence/interactions.json).
- All 48 intercepted enquiry submissions retained product, brand, category and model context where present. Quantity/message and closing the success state passed. A separate mobile success check measured a 344 × 414.75 px dialog within a 390 × 844 px viewport. It is compact rather than full-screen. [Mock evidence](evidence/enquiry-all.json), [mobile result](evidence/enquiry.json).
- Chromium and WebKit each completed all ten routes at 320, 360, 390, 430, 768, 1024 and 1440 px with no horizontal overflow. WebKit used 2× device scale. [Chromium](evidence/chromium-layouts.json), [WebKit and Firefox](evidence/browsers.json).
- Chromium and WebKit cinematic chapters passed forward/reverse positions on both builds at all seven widths, including rotation and reduced-motion checks at 390 px. [Chapter checks](evidence/browser-results.json).
- Maps remained unloaded before interaction; normal, slow and blocked interaction scenarios were exercised separately. No new third-party request was introduced by schema. [Initial network evidence](evidence/network-validation.json).
- No unexpected JavaScript page errors or HTTP errors were observed in the ten-route sweep. [Error sweep](evidence/errors.json).
- Firefox was retried but its headless compositor could not initialize, reporting RenderCompositorSWGL/default-framebuffer and sandbox mapping errors. It is **not passed**. Physical Android/iPhone, real screen-reader and full manual accessibility verification remain unavailable.

[Before/after screenshots](screenshots/) include Home, Products, Catalogue and Contact at 390 and 1440 px, plus equivalent cinematic chapter crops and the mocked mobile success state. Identical body/client asset bytes provide a stronger preservation check than screenshot raster equality under differing animation/font settling.

## Matched performance results

[Before-and-after median table](performance.md), [all individual runs](evidence/individual-runs.json) and [raw Lighthouse reports](evidence/lighthouse-runs.tar.gz) cover Home, Products, Catalogue and Brass Door Handles. There are 72 valid cold runs, three per selected route/profile/build, using Lighthouse 13.7.0, identical dependencies, Chromium executable and local Vite production previews. Standard mobile and desktop presets were supplemented by applied devtools slow 4G, 1.6 Mbps down, 750 Kbps up, 150 ms latency and 4× CPU slowdown. [Exact command script](evidence/lh.sh).

One candidate Home slow-4G run was incomplete and had no Performance score. It was retained separately and rerun with the same settings, rather than scored as zero or silently discarded. Its report is included in the raw archive under incomplete-attempts. The valid final sample is three per cell.

Candidate median Performance is 99–100 and SEO 100. Median CLS remains approximately 0–0.001. The largest candidate median LCP is 1.961 seconds on mobile Brass Door Handles. Measured changes include Products slow-4G LCP +41 ms and TBT +18 ms, Catalogue slow-4G LCP +34 ms, and desktop Brass Door Handles LCP +85 ms. These remain within targets but are reported as measured regressions. No client execution or styles changed, and the shared laboratory host also ran some QA during the broader measurement window, so timing differences cannot confidently be attributed to JSON-LD. Likewise Home mobile improvement from 96 to 100 is not claimed as a causal runtime gain.

Wire bytes increase slightly because graphs are now present. For the selected routes the added measured transfer is 144 bytes Home, 1,151 bytes Products, 518 bytes Catalogue and 543 bytes Brass Door Handles. No added JavaScript/CSS/image/font request is needed. No real-user improvement, INP, indexing or ranking claim follows from these laboratory results.

## Outstanding items and cumulative Phase 4–6 release assessment

| Priority | Finding and owner action |
|---|---|
| Critical release blocker | None confirmed by completed automated/local tests |
| Verification pending | Confirm Waterweg relationship and permitted catalogue attribution; current disclosure and neutral PDF reference remain intact |
| Verification pending | Confirm exact identity/photo/catalogue match for Royal Crest, AquaPaddle and AquaPanda; flags retained |
| Verification pending | Complete homepage Schema validator when external access is normal, and inspect Google's optional Local business issue through code-input testing; add only verified information if appropriate |
| Verification pending | Owner sign-in and review of protected preview; effective protected-preview cache headers still require authorized access |
| Verification pending | Physical-device, Firefox and manual accessibility checks remain outstanding, not passed |
| Minor measured regression | Small transfer growth and timing variations listed above; no confirmed functional or visual regression |
| Optional future improvement | Owner-approved visible breadcrumbs, then matching structured data |
| Optional future improvement | Individually focused product pages only after separate approval and adequate verified unique records; no URL expansion here |

Phase 4 buyer guidance/metadata and Phase 5 product disclosures are preserved. Cumulative development is suitable for owner review, with the unresolved evidence requirements above. Draft PR #15 remains open and draft. No merge, production deployment, deployment-protection change, GBP change, live enquiry or WhatsApp message occurred. Only `seo-optimization` is pushed.

## Proposed SEO Phase 7 — local SEO plan only

1. Owner-assisted verification of the official Google Business Profile identity, address, telephone, website link, primary category and genuine services. Compare against visible website information without changing the profile in this phase.
2. Confirm whether public official social/business URLs are controlled by the same entity before considering sameAs. Do not infer identity from a name match.
3. Resolve Waterweg and the three flagged product records with catalogue pages, original photos and written owner confirmation.
4. Review real buyer questions and verified manufacturing/supply responsibilities for local relevance. Do not invent service areas, certifications or locality pages.
5. Evaluate genuine local associations/directories and actual supplier relationships. No paid links, spam submissions or outreach without separate authorization.
6. Track Search Console impressions, page status, canonical selection and crawl evidence after any separately approved release. Do not repeatedly submit the sitemap or bypass indexing quota, and distinguish indexability from indexing.

## Owner review checklist

Sign into the protected preview, check the ten pages, compare both brand catalogues and their attribution, verify the three flagged photographs, and review product enquiry context without submitting live requests. On actual Android and iPhone test menu, native scrolling, three hero chapters, rotation, product enlargement, keyboard/focus behavior and the compact success state with an authorized mock harness. Release requires a separate explicit approval.
