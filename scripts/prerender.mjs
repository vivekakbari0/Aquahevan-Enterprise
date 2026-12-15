import { productsData } from '../src/data/productsData.js';
import { showroomImage } from '../src/data/showroomImages.js';
import { createPageSchema, serializeSchema } from './structured-data.mjs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { companyInfo, notFoundPage, pages, pageTitle, render, routeComponent } from '../node_modules/.cache/aquahevan-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'));
const thumbnails = JSON.parse(await readFile('src/data/catalogue-thumbnails.json', 'utf8'));

async function entryHead(page) {
  const name = routeComponent(page);
  const entry = manifest[name ? `src/entries/${name}.jsx` : 'index.html'];
  const dependencies = new Set();
  function visit(chunk) {
    for (const key of chunk.imports || []) {
      if (dependencies.has(key)) continue;
      visit(manifest[key]);
      dependencies.add(key);
    }
  }
  visit(entry);
  const imports = [...dependencies].map(key => manifest[key]);
  const css = new Set([...imports, entry].flatMap(chunk => chunk.css || []));
  // The small corporate stylesheet fits in the document and avoids an extra
  // render-blocking request alongside the two Phase 3 font preloads.
  const corporate = name === 'About';
  const priority = corporate ? ' fetchpriority="low"' : '';
  const styles = await Promise.all([...css].map(async file => {
    if (corporate && entry.css?.includes(file)) {
      return `<style>${await readFile('dist/' + file, 'utf8')}</style>`;
    }
    return `<link rel="stylesheet" crossorigin href="/${file}">`;
  }));
  return [
    ...(name === 'Products' ? [`<link rel="preload" as="image" href="${thumbnails.src}" fetchpriority="high">`] : []),
    ...styles,
    ...imports.map(chunk => `<link rel="modulepreload" crossorigin href="/${chunk.file}"${priority}>`),
    `<script type="module" crossorigin src="/${entry.file}"${priority}></script>`,
  ].join('\n    ');
}

const homepage = companyInfo.website + '/';
const logo = new URL('/assets/brand/aquahevan-logo.png', homepage).href;
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function renderHead(page) {
  const title = escapeHtml(pageTitle(page));
  const description = escapeHtml(page.description);
  const url = companyInfo.website + page.path;
  const meta = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
  ];

  if (page.noindex) return [...meta, '<meta name="robots" content="noindex, follow">'].join('\n    ');

  meta.push(
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    '<meta property="og:locale" content="en_IN">',
    `<meta property="og:site_name" content="${companyInfo.name}">`,
    `<meta property="og:image" content="${logo}">`,
    '<meta property="og:image:alt" content="Aquahevan Enterprise logo">',
    '<meta name="twitter:card" content="summary">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${logo}">`,
  );

  meta.push(`<script type="application/ld+json">${serializeSchema(createPageSchema(page))}</script>`);

  return meta.join('\n    ');
}

for (const page of [...Object.values(pages), notFoundPage]) {
  const file = page.path === '/' ? 'dist/index.html' : `dist${page.path}.html`;
  const assets = await entryHead(page);
  const markup = template
    .replace(/<script type="module" crossorigin src="[^"]+"><\/script>|<link rel="(?:modulepreload|stylesheet)" crossorigin href="[^"]+">/g, '')
    .replace('</head>', () => assets + '\n  </head>')
    .replace(/<title>.*?<\/title>/, () => renderHead(page))
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${render(page)}</div>`);
  if (!markup.includes('data-prerendered="true"') || !markup.includes('<h1')) {
    throw new Error(`Prerender failed for ${page.path}`);
  }
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, markup);
}

// Every product is already present in the prerendered Products grid.
const productImages = [...new Set(productsData.map((product) => new URL(showroomImage(product), homepage).href))];
const entries = Object.values(pages).map(({ path }) => {
  const loc = `<loc>${escapeHtml(companyInfo.website + path)}</loc>`;
  if (path !== pages.products.path) return `  <url>${loc}</url>`;
  return [
    `  <url>${loc}`,
    ...productImages.map((url) => `    <image:image><image:loc>${escapeHtml(url)}</image:loc></image:image>`),
    '  </url>',
  ].join('\n');
});
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...entries,
  '</urlset>',
  '',
].join('\n'));
