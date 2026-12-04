import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { preview } from 'vite';
import { companyInfo } from '../src/data/companyData.js';
import { masterpieceCategories, masterpieceProducts } from '../src/data/masterpiece.js';
import { productsData } from '../src/data/productsData.js';
import { pages } from '../src/data/pages.js';

test('Vercel uses the full build and maps each non-homepage URL to its prerendered HTML', async () => {
  const config = JSON.parse(await readFile('vercel.json', 'utf8'));
  const output = Object.values(pages).map(({ path }) => ({
    source: path,
    destination: path === '/' ? '/index.html' : path + '.html',
  }));

  assert.equal(config.framework, 'vite');
  assert.equal(config.buildCommand, 'npm run build');
  assert.equal(config.outputDirectory, 'dist');
  assert.equal(config.cleanUrls, false);
  assert.equal(config.trailingSlash, false);
  assert.deepEqual(config.rewrites, output.slice(1));
  for (const { source, destination } of output) {
    const html = await readFile(config.outputDirectory + destination, 'utf8');
    assert.ok(html.includes('data-prerendered="true"'), source);
    assert.ok(html.includes(`<link rel="canonical" href="${companyInfo.website}${source}">`), source);
  }
});

test('serves all prerendered public URLs with canonical metadata and consistent contacts', async (t) => {
  const { httpServer } = await preview({ preview: { port: 0, host: '127.0.0.1' } });
  t.after(async () => {
    httpServer.closeAllConnections();
    httpServer.close();
    await once(httpServer, 'close');
  });
  const base = `http://127.0.0.1:${httpServer.address().port}`;
  const titles = new Set();
  const descriptions = new Set();
  for (const { path } of Object.values(pages)) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
    assert.ok(html.includes(`<link rel="canonical" href="${companyInfo.website}${path}">`), path);
    assert.match(html, /name="google-site-verification"/);
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
    assert.ok(html.includes(`href="${companyInfo.callUrl}"`), path);
    assert.ok(html.includes(`href="${companyInfo.emailUrl}"`), path);
    assert.match(html, /https:\/\/wa\.me\/918511657132\?/);
    if (path === '/' || path === '/contact') {
      const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1];
      const [business, website] = JSON.parse(json)['@graph'];
      assert.equal(business.telephone, companyInfo.phone);
      assert.equal(business.email, companyInfo.email);
      assert.equal(business.hasMap, companyInfo.mapUrl);
      assert.equal(website.publisher['@id'], business['@id']);
    }
    if (path === '/contact') {
      assert.ok(html.includes('cid=14496648221512948145&amp;output=embed'));
      assert.ok(html.includes(companyInfo.fullAddress));
    }
  }
  assert.equal(titles.size, Object.keys(pages).length);
  assert.equal(descriptions.size, Object.keys(pages).length);

  const sitemap = await (await fetch(base + '/sitemap.xml')).text();
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
    Object.values(pages).map(({ path }) => companyInfo.website + path),
  );
  const robots = await (await fetch(base + '/robots.txt')).text();
  assert.ok(robots.includes(`Sitemap: ${companyInfo.website}/sitemap.xml`));
  const notFound = await readFile('dist/404.html', 'utf8');
  assert.match(notFound, /content="noindex, follow"/);
  for (const path of ['/masterpiece/not-a-catalogue-product', '/masterpiece/not-a-catalogue-product.html', '/admin', '/api/health', '/api/inquiries', '/api/export-inquiries', '/api/admin/login', '/data/inquiries.json']) {
    assert.equal((await fetch(base + path)).status, 404, path);
  }
});

test('excludes records, secrets and retired backend code from the static artifact', async () => {
  const files = await readdir('dist', { recursive: true });
  assert.ok(files.some((path) => path.startsWith('assets/InquiryModal-')));
  for (const file of files) {
    assert.doesNotMatch(file, /(?:^|[\/\\])(?:\.env(?:\.|$)|inquiries\.json$|AdminInquiries-|server(?:[\/\\]|$))/);
    if (!/\.(?:js|html)$/.test(file)) continue;
    const contents = await readFile(resolve('dist', file), 'utf8');
    assert.doesNotMatch(contents, /\/api\/(?:admin|inquiries|export-inquiries|test-error|health)|aquahevan_inquiries|AQUAHEVAN_ADMIN_PASSWORD|XiQeHSAWTaRwbY5EA|formsubmit\.co|test-only-intercepted-value/);
  }
});

test('Masterpiece selection has dedicated linked pages and uses only catalogue metadata', async () => {
  const brandHtml = await readFile('dist/masterpiece.html', 'utf8');
  const list = JSON.parse(brandHtml.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
  const catalogueHtml = await readFile('dist/products.html', 'utf8');
  assert.equal(masterpieceProducts.length, 38);
  assert.equal(masterpieceCategories.length, 11);
  assert.equal(new Set(masterpieceProducts.map(({ path }) => path)).size, 38);
  assert.equal(list.find((node) => node['@type'] === 'ItemList').itemListElement.length, 38);
  for (const existing of productsData) {
    assert.ok(catalogueHtml.includes(existing.image), existing.id);
  }
  for (const product of masterpieceProducts) {
    const html = await readFile(`dist${product.path}.html`, 'utf8');
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
    const schema = data.find((node) => node['@type'] === 'Product');
    assert.ok(schema);
    assert.equal(schema.brand['@id'], list.find((node) => node['@type'] === 'Brand')['@id']);
    assert.equal(schema.material, product.material);
    assert.equal(schema.sku, typeof product.sku === 'string' ? product.sku : undefined);
    for (const property of ['offers', 'aggregateRating', 'review', 'availability', 'price']) {
      assert.ok(!(property in schema), `${product.path}: ${property}`);
    }
    assert.ok(brandHtml.includes(`href="${product.path}"`), product.path);
    assert.ok(catalogueHtml.includes(`href="${product.path}"`), product.path);
    assert.ok(html.includes(`PDF page ${product.page}`), product.path);
    assert.ok(html.includes('Enquire for Price'), product.path);
    const asset = await readFile(`dist${product.image}`);
    assert.equal(asset.subarray(8, 12).toString(), 'WEBP');
  }
  const files = await readdir('dist', { recursive: true });
  assert.ok(!files.some((file) => /\.pdf$/i.test(file)), 'source catalogue must not be public');
});
