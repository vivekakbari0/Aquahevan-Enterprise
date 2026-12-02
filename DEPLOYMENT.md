# Aquahevan deployment and verification

## Build and stage

Use Node.js 22 or newer. From the repository root, run:

```sh
npm ci
npm run build
npm test
npm audit
```

For a Vercel preview, use the repository root, the Vite preset, `npm run build`, and the `dist` output directory. The checked-in `vercel.json` specifies the build command and maps each non-homepage URL to its own generated HTML file. A plain `vite build` skips prerendering and emits only `index.html`. There is no catch-all rewrite. Vercel serves `dist/404.html` for missing paths with HTTP 404. The full build also generates the sitemap and page metadata. Confirm the homepage, Contact, About, catalog, all four catalog categories, and an unknown URL. Verify the canonical host and Search Console verification. Leave the production alias on the currently approved deployment until the owner approves promotion.

## Customer inquiries

The static site posts Contact and product inquiry forms to FormSubmit's AJAX endpoint for `aquahevanenterprise@gmail.com`. No backend service, API rewrite, credential, or database is needed. The site offers direct email, phone and WhatsApp as alternatives. Form submissions are handled by FormSubmit and delivered to the business inbox.

Before production approval, confirm the recipient is activated with FormSubmit. If the owner has not confirmed the recipient, FormSubmit may send an activation email after the first authorized test submission. The owner should open that message and confirm the recipient, then verify delivery with a follow-up test if needed. Check the inbox and spam folder. Treat an accepted response from FormSubmit as acceptance by the provider. Use inbox receipt to verify delivery.

Keep Vercel Deployment Protection on for preview URLs. Verify all eight direct routes on the authenticated preview and confirm old inquiry administration URLs return 404. Remove any stale API rewrites or admin environment settings in the Vercel project if they were configured previously. No admin infrastructure is used by this release.

See [Historical inquiry records](HISTORICAL-INQUIRY-REMEDIATION.md) for the separate cleanup plan.

## Catalog photo review

| Catalog ID | Original asset | Owner check |
|---|---|---|
| `mp-door-01` | `Door handle 1.png` | The photo appears to show a lever with a keyhole plate. The old listing called it a main-door pull handle. |
| `aq-hand-01` | `IMG-20250122-WA0107.jpg` | The photo appears to show an elongated paddle. The old listing called the head square. Confirm the official model and shape. |
| `aq-hand-03` | `IMG-20250122-WA0109.jpg` | The photo shows a round head with grouped outlets. Confirm the old description of separate side spray assemblies and the model designation. |

The existing images are preserved. The affected cards display a photo and model review notice. Verify specifications, finishes, test reports and commercial terms against owner-approved documentation before publishing them.
