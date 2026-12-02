# Aquahevan deployment and verification

## Build and stage

Use Node.js 22 or newer. From the repository root, run:

```sh
npm ci
npm run build
npm test
npm audit
```

For a Vercel preview, use the repository root, the Vite preset, `npm run build`, and the `dist` output directory. The checked-in `vercel.json` enables clean URLs. The build generates the sitemap, metadata and prerendered HTML. Confirm the homepage, Contact, About, catalog, all four catalog categories, and an unknown URL. Verify the canonical host and Search Console verification. Leave the production alias on the currently approved deployment until the owner approves promotion.

Vercel's static build uses the existing FormSubmit email fallback. Verify delivery with one owner-approved test inquiry and check the intended inbox, including spam or provider activation prompts. WhatsApp remains available. Static Vercel hosting by itself does not run the Express admin or store leads in its file.

## Express inquiry administration

Run the Express app as a single instance with a persistent private data volume and HTTPS termination. Serve the built site and API from the same origin. If keeping the Vercel frontend, place a trusted same-origin proxy or rewrite for `/api/*` to the Express service and verify cookies and no-store headers on the preview before releasing it. Configure this route using your actual backend destination. Keep the canonical production site on the existing host unless the owner separately approves a change.

Set these environment variables on the **Express host**:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production`, which enables Secure admin cookies |
| `PORT` | The port assigned by the hosting provider |
| `AQUAHEVAN_INQUIRIES_FILE` | Absolute path on the private, persistent volume, outside `dist` |
| `AQUAHEVAN_ADMIN_PASSWORD_SHA256` | Lowercase SHA-256 hex digest of the private 64-character lowercase hex admin passphrase |
| `AQUAHEVAN_TRUST_PROXY` | Optional. Set only to the known IP addresses or CIDRs of a controlled reverse proxy that replaces untrusted forwarding headers. Leave unset for a direct server. |

Generate the passphrase with `openssl rand -hex 32`, save it in the owner's password manager, then hash its exact text without a newline. For example, in a trusted local Bash terminal:

```sh
read -rsp 'Admin passphrase: ' aqua_admin_passphrase
printf '\n'
printf '%s' "$aqua_admin_passphrase" | openssl dgst -sha256
unset aqua_admin_passphrase
```

Store the digest as a server-side secret. Keep the passphrase and digest out of Git, client-visible environment variables, and build artifacts. A missing digest disables admin sign-in while leaving customer intake available. Use a fresh credential because the old browser-side credentials were exposed in previous source and builds.

Start with `npm start`. Open `/#admin` on the same HTTPS origin and sign in with the passphrase. Sessions expire after 30 minutes, are invalidated by sign-out or server restart, and are replaced by the next successful owner sign-in. If more than one server instance is required, use a shared session and data store before scaling. Verify anonymous list, export and delete requests return 401, and verify owner sign-in, list, export and sign-out. Use a test record for delete verification. Configure HTTPS and restrict direct network access to Express when it runs behind a proxy.

Back up the private inquiry store before upgrading. The workspace's previous `data/inquiries.json` was retained locally and removed from source tracking. An authorized owner can migrate the file directly into private storage after reviewing its contents. Earlier versions also saved inquiries in individual visitors' browser storage. This version neither reads nor writes those copies. Review any records on owner-controlled browsers before clearing old copies. Git history still contains the previously tracked file and old admin code. If those records contain real personal data, handle the exposed history and deployments through your repository and hosting administrators.

## Catalog photo review

| Catalog ID | Original asset | Owner check |
|---|---|---|
| `mp-door-01` | `Door handle 1.png` | The photo appears to show a lever with a keyhole plate. The old listing called it a main-door pull handle. |
| `aq-hand-01` | `IMG-20250122-WA0107.jpg` | The photo appears to show an elongated paddle. The old listing called the head square. Confirm the official model and shape. |
| `aq-hand-03` | `IMG-20250122-WA0109.jpg` | The photo shows a round head with grouped outlets. Confirm the old description of separate side spray assemblies and the model designation. |

The existing images are preserved. The affected cards display a photo and model review notice. Verify specifications, finishes, test reports and commercial terms against owner-approved documentation before publishing them.
