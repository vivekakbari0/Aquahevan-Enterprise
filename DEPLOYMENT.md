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

The Contact and product inquiry forms send JSON to Web3Forms from the browser. The access key determines the receiving address. No additional backend, database or API rewrite is required. Call, email and WhatsApp links remain available.

1. In [Web3Forms](https://app.web3forms.com/), create a form for `aquahevanenterprise@gmail.com`. Verify that email address when prompted and copy the form's access key.
2. In the Vercel project, open **Settings → Environment Variables**. Add `VITE_WEB3FORMS_ACCESS_KEY` with the issued value and scope it to **Preview**. Rebuild the latest PR #1 preview so Vite can include the setting. For local development, the variable can go in ignored `.env.local`.
3. With owner approval, send one test through the protected preview and verify the actual message reaches the business inbox. When production is separately approved, configure the production environment variable before the production build.

Web3Forms documents its access key as a public client identifier. Keep the value out of source control. If the preview has no key, the forms preserve the entered details and offer WhatsApp. Use the [official API reference](https://docs.web3forms.com/getting-started/api-reference) and [troubleshooting guide](https://docs.web3forms.com/getting-started/troubleshooting) for provider response or delivery issues.

Keep Vercel Deployment Protection on for preview URLs. Verify all eight direct routes on the authenticated preview and confirm old inquiry administration URLs return 404. Remove any stale API rewrites or admin environment settings in the Vercel project if they were configured previously. No admin infrastructure is used by this release.

See [Historical inquiry records](HISTORICAL-INQUIRY-REMEDIATION.md) for the separate cleanup plan.

## Catalog photo review

| Catalog ID | Original asset | Owner check |
|---|---|---|
| `mp-door-01` | `Door handle 1.png` | The photo appears to show a lever with a keyhole plate. The old listing called it a main-door pull handle. |
| `aq-hand-01` | `IMG-20250122-WA0107.jpg` | The photo appears to show an elongated paddle. The old listing called the head square. Confirm the official model and shape. |
| `aq-hand-03` | `IMG-20250122-WA0109.jpg` | The photo shows a round head with grouped outlets. Confirm the old description of separate side spray assemblies and the model designation. |

The existing images are preserved. The affected cards display a photo and model review notice. Verify specifications, finishes, test reports and commercial terms against owner-approved documentation before publishing them.
