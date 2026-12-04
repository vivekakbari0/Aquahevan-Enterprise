import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { catalogueLabel, companyInfo, masterpieceLogo, masterpieceProducts, notFoundPage, pages, pageTitle, render } from '../node_modules/.cache/aquahevan-ssr/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const homepage = companyInfo.website + '/';
const logo = new URL('/assets/brand/aquahevan-logo.png', homepage).href;
const businessId = homepage + '#business';
const websiteId = homepage + '#website';
const brandUrl = new URL(pages.masterpiece.path, homepage).href;
const brand = {
  '@type': 'Brand',
  '@id': brandUrl + '#brand',
  name: 'Masterpiece',
  url: brandUrl,
  logo: new URL(masterpieceLogo, homepage).href,
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Store',
      '@id': businessId,
      name: companyInfo.name,
      url: homepage,
      image: logo,
      logo,
      telephone: companyInfo.phone,
      email: companyInfo.email,
      description: pages.home.description,
      address: { '@type': 'PostalAddress', ...companyInfo.address },
      hasMap: companyInfo.mapUrl,
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: companyInfo.name,
      url: homepage,
      inLanguage: 'en-IN',
      publisher: { '@id': businessId },
    },
  ],
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function masterpieceSchema(page) {
  const product = page.product;
  const breadcrumbs = [
    ['Home', homepage],
    ['Masterpiece', brandUrl],
  ];
  if (product) breadcrumbs.push([product.name, new URL(product.path, homepage).href]);

  const breadcrumbList = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map(([name, item], index) => ({
      '@type': 'ListItem', position: index + 1, name, item,
    })),
  };

  const details = product
    ? {
      '@type': 'Product',
      name: catalogueLabel(product),
      url: new URL(product.path, homepage).href,
      image: new URL(product.image, homepage).href,
      description: product.description,
      category: product.category,
      brand: { '@id': brand['@id'] },
      ...(typeof product.sku === 'string' && { sku: product.sku }),
      ...(product.material && { material: product.material }),
      additionalProperty: [
        ...(Array.isArray(product.sku) ? [{ '@type': 'PropertyValue', name: 'Catalogue model options', value: product.sku.join(', ') }] : []),
        ...(product.finishes?.length ? [{ '@type': 'PropertyValue', name: 'Catalogue finishes', value: product.finishes.join(', ') }] : []),
        ...(product.size ? [{ '@type': 'PropertyValue', name: 'Catalogue size options', value: product.size }] : []),
      ],
    }
    : {
      '@type': 'ItemList',
      name: 'Masterpiece catalogue selection',
      itemListElement: masterpieceProducts.map((item, index) => ({
        '@type': 'ListItem', position: index + 1,
        name: catalogueLabel(item), url: new URL(item.path, homepage).href,
      })),
    };

  return { '@context': 'https://schema.org', '@graph': [brand, breadcrumbList, details] };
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

  const socialImage = page.product ? new URL(page.product.image, homepage).href
    : page.kind === 'masterpiece' ? brand.logo : logo;
  const socialAlt = escapeHtml(page.product?.imageAlt || (page.kind === 'masterpiece' ? 'Masterpiece logo' : 'Aquahevan Enterprise logo'));

  meta.push(
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    '<meta property="og:locale" content="en_IN">',
    `<meta property="og:site_name" content="${companyInfo.name}">`,
    `<meta property="og:image" content="${socialImage}">`,
    `<meta property="og:image:alt" content="${socialAlt}">`,
    '<meta name="twitter:card" content="summary">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
    `<meta name="twitter:image" content="${socialImage}">`,
  );

  const structuredData = page.kind ? masterpieceSchema(page) : (page === pages.home || page === pages.contact) ? schema : null;
  if (structuredData) {
    meta.push(`<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`);
  }

  return meta.join('\n    ');
}

for (const page of [...Object.values(pages), notFoundPage]) {
  const file = page.path === '/' ? 'dist/index.html' : `dist${page.path}.html`;
  const markup = template
    .replace(/<title>.*?<\/title>/, () => renderHead(page))
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${render(page)}</div>`);
  if (!markup.includes('data-prerendered="true"') || !markup.includes('<h1')) {
    throw new Error(`Prerender failed for ${page.path}`);
  }
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, markup);
}

const entries = Object.values(pages).map(({ path }) => `  <url><loc>${companyInfo.website}${path}</loc></url>`);
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</urlset>',
  '',
].join('\n'));
