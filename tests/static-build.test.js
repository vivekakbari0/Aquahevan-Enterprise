import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { preview } from 'vite';
import { catalogues } from '../src/data/catalogues.js';
import { companyInfo } from '../src/data/companyData.js';
import { masterpieceLogo } from '../src/data/masterpiece.js';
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

test('serves ten prerendered public URLs with canonical metadata and consistent contacts', async (t) => {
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
      assert.equal(new URL(companyInfo.mapEmbedUrl).searchParams.get('cid'), '14496648221512948145');
      assert.ok(html.includes(companyInfo.fullAddress));
    }
  }
  assert.equal(titles.size, 10);
  assert.equal(descriptions.size, 10);

  const sitemap = await (await fetch(base + '/sitemap.xml')).text();
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
    Object.values(pages).map(({ path }) => companyInfo.website + path),
  );
  const robots = await (await fetch(base + '/robots.txt')).text();
  assert.ok(robots.includes(`Sitemap: ${companyInfo.website}/sitemap.xml`));
  const notFound = await readFile('dist/404.html', 'utf8');
  assert.match(notFound, /content="noindex, follow"/);
  for (const path of ['/masterpiece', '/masterpiece/mortise-door-handle-9015', '/admin', '/api/health', '/api/inquiries', '/api/export-inquiries', '/api/admin/login', '/data/inquiries.json']) {
    assert.equal((await fetch(base + path)).status, 404, path);
  }
});

test('publishes the catalogue page with original covers and direct Drive download links', async () => {
  const html = await readFile('dist/catalogue.html', 'utf8');
  assert.match(html, /<title>Waterweg &amp; Masterpiece Product Catalogues<\/title>/);
  assert.match(html, /<meta property="og:title" content="Waterweg &amp; Masterpiece Product Catalogues">/);
  assert.match(html, /<meta name="robots" content="index, follow/);
  assert.match(html, /href="\/catalogue"[^>]*aria-current="page"/);
  assert.doesNotMatch(html, /aria-label="Breadcrumb"|Open in Google Drive/);

  assert.match(html, /Aquahevan Enterprise’s existing Waterweg catalogue/);
  assert.equal((html.match(/>Waterweg Bathroom Fittings Catalogue/g) || []).length, 2);

  for (const { cover, downloadUrl, size } of catalogues) {
    const image = await readFile(`dist${cover.src}`);
    assert.equal(image.subarray(8, 12).toString(), 'WEBP');
    assert.ok(html.includes(`href="${downloadUrl.replaceAll('&', '&amp;')}"`));
    assert.ok(html.includes(size));
  }
});

test('publishes the homepage brand marks outside reveal targets and defers the ORESA logo', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  const marks = [...html.matchAll(/<article class="editorial-brand-row" data-motion-group="true">(<img[^>]*>)/g)]
    .map(([, tag]) => tag);
  const logos = ['/assets/brand/oresa-logo.webp', masterpieceLogo];
  assert.equal(marks.length, logos.length);
  for (const [index, path] of logos.entries()) {
    assert.ok(marks[index].includes('class="editorial-brand-mark"'));
    assert.ok(marks[index].includes(`src="${path}"`));
    assert.doesNotMatch(marks[index], /data-motion-/);
    if (index === 0) assert.match(marks[index], /loading="lazy"/);
    assert.deepEqual(await readFile(`dist${path}`), await readFile(`public${path}`));
  }
});

test('prerenders both homepage shower photographs and preserves the three cinematic chapters', async () => {
  const html = await readFile('dist/index.html', 'utf8');
  const hero = html.match(/<section class="cinematic-hero"[^>]*>(.*?)<\/section>/)?.[1];
  assert.ok(hero);
  assert.match(hero, /<h1 id="home-heading"[^>]*>ORESA — Water, perfected\.<\/h1>/);
  assert.deepEqual([...hero.matchAll(/data-chapter="(\d+)"/g)].map(([, chapter]) => chapter), ['01', '02', '03']);
  assert.match(hero, /Every detail\.<br\s*\/?\s*>Considered\./);
  assert.match(hero, /Crafted for<br\s*\/?\s*>modern spaces\./);
  assert.match(hero, /Refined craftsmanship\./);
  assert.match(hero, /Explore our collections\./);
  assert.equal([...hero.matchAll(/<img\b[^>]*>/g)].length, 1);
  assert.match(hero, /src="\/assets\/editorial\/hero-round-shower-768\.webp"/);
  assert.match(hero, /href="#collections" data-cinematic-cta="true"/);
  assert.match(hero, /Crafted in Jamnagar\./);
  assert.match(hero, /href="\/products">Explore Products/);
  assert.match(hero, /WhatsApp Enquiry/);
  assert.match(hero, /fetchPriority="high"/i);
  assert.match(html, /src="\/assets\/editorial\/showcase-square-shower-720\.webp"[^>]*loading="lazy"/);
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

test('prerenders Masterpiece catalogue items only in the existing product architecture', async () => {
  const { productsData } = await import('../src/data/productsData.js');
  const { masterpieceProducts } = await import('../src/data/masterpiece.js');
  const productHtml = await readFile('dist/products.html', 'utf8');
  const homeHtml = await readFile('dist/index.html', 'utf8');
  const files = await readdir('dist', { recursive: true });

  assert.equal(productsData.length, 49);
  assert.equal(productsData.filter(({ brandId }) => brandId === 'oresa').length, 22);
  assert.equal(productsData.filter(({ category }) => category === 'Overhead Shower').length, 9);
  assert.equal(masterpieceProducts.length, 26);
  assert.equal(new Set(productsData.map(({ id }) => id)).size, productsData.length);
  assert.equal(new Set(masterpieceProducts.flatMap(({ sku }) => [sku].flat().filter(Boolean))).size,
    masterpieceProducts.flatMap(({ sku }) => [sku].flat().filter(Boolean)).length);
  for (const product of masterpieceProducts) {
    assert.ok(productHtml.includes(product.image), product.name);
    assert.ok(files.includes(product.image.slice(1)), product.name);
  }
  assert.match(homeHtml, /aria-haspopup="dialog".*?View Masterpiece Profile/);
  assert.doesNotMatch(homeHtml, /href="\/masterpiece(?:\/|")/);
  assert.ok(!files.some((file) => /^masterpiece(?:\.html$|[\/\\])|\.pdf$/i.test(file)));
});

test('prerenders the Contact map on demand with independent directions', async () => {
  const html = await readFile('dist/contact.html', 'utf8');
  assert.match(html, /Load Interactive Map<\/button>/);
  assert.ok(html.includes(companyInfo.mapUrl));
  assert.doesNotMatch(html, /<iframe\b|rel="(?:preconnect|prefetch)"[^>]*google/i);
});

test('direct URLs load their own page family and critical CSS from the document head', async () => {
  for (const [route, family] of [
    ['index', 'Home'], ['products', 'Products'], ['catalogue', 'Catalogue'],
    ['about', 'About'], ['manufacturing', 'About'], ['contact', 'Contact'],
    ...Object.values(pages).filter(page => page.category).map(page => [page.path.slice(1), 'Products']),
  ]) {
    const head = (await readFile(`dist/${route}.html`, 'utf8')).split('</head>')[0];
    const entries = [...head.matchAll(/<script type="module" crossorigin src="([^"]+)"/g)];
    assert.equal(entries.length, 1, route);
    assert.ok(entries[0][1].startsWith(`/assets/${family}-`), route);
    const styles = [...head.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+)"/g)];
    assert.ok(styles.length > 0, route);
    for (const [, asset] of [...entries, ...styles]) await readFile(`dist${asset}`);
    assert.doesNotMatch(head, /rel="modulepreload"[^>]+(?:InquiryModal|homeMotion|MasterpieceProfile)-/);
    const productDetails = /rel="modulepreload"[^>]+ProductModal-/;
    if (family === 'Products') assert.match(head, productDetails, route);
    else assert.doesNotMatch(head, productDetails, route);
  }
});

test('immutable policy covers fingerprinted build scripts and styles only', async () => {
  const { headers } = JSON.parse(await readFile('vercel.json'));
  const immutable = headers.filter(rule => rule.headers.some(h => h.value.includes('immutable')));
  assert.equal(immutable.length, 1);
  const source = immutable[0].source;
  assert.ok(source.startsWith('/assets/:file('));
  const match = new RegExp('^/assets/' + source.slice('/assets/:file('.length, -1) + '$');
  const files = await readdir('dist/assets');
  for (const file of files.filter(f => /\.(js|css)$/.test(f))) assert.ok(match.test('/assets/' + file), file);
  for (const file of await readdir('public', {recursive: true})) assert.ok(!match.test('/' + file), file);
  for (const path of ['/products', '/assets/main.js', '/sitemap.xml', '/robots.txt']) assert.ok(!match.test(path));
});

test('prerenders distinct buyer guidance after product browsing and preserves catalogue provenance', async () => {
  const headings = new Set();
  for (const page of [pages.products, ...Object.values(pages).filter((entry) => entry.category)]) {
    const html = await readFile('dist' + page.path + '.html', 'utf8');
    const heading = html.match(/id="buyer-guide-heading">([^<]+)</)[1];
    assert.ok(!headings.has(heading), page.path);
    headings.add(heading);
    assert.ok(html.indexOf('showroom-grid') < html.indexOf('id="buyer-guide-heading"'), page.path);
    assert.ok(html.includes('href="/catalogue"'), page.path);
    assert.ok(html.includes('href="/contact"'), page.path);
  }
  const catalogue = await readFile('dist/catalogue.html', 'utf8');
  assert.match(catalogue, /Aquahevan Enterprise’s existing Waterweg catalogue/);
  assert.match(catalogue, /printed page, product name or design number/);
  const manufacturing = await readFile('dist/manufacturing.html', 'utf8');
  assert.match(manufacturing, /manufacturing source/);
  assert.match(manufacturing, /Delivery destination and requested dates for discussion/);
});

test('product cards expose existing catalogue records in server HTML without inventing missing details', async () => {
  const { productsData } = await import('../src/data/productsData.js');
  const html = await readFile('dist/products.html', 'utf8');
  const cards = html.replace(/<!--.*?-->/g, '').match(/<article class="showroom-card"[^>]*>.*?<\/article>/g);
  assert.equal(cards.length, 49);
  const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');
  for (const product of productsData) {
    const card = cards.find((markup) => markup.includes('<h3>' + escape(product.name) + '</h3>'));
    assert.ok(card, product.name);
    const model = [product.sku].flat().filter(Boolean).join(', ');
    if (model) assert.ok(card.includes('Model reference: ' + escape(model)), product.name);
    if ((product.page || product.description) && !product.photoReview) {
      assert.match(card, /<details class="showroom-card-details"><summary>Product information<\/summary>/);
      assert.ok(card.includes(escape(product.description)), product.name);
      if (product.page) assert.ok(card.includes('document page ' + product.page), product.name);
      for (const value of [product.material, product.nozzleMaterial, product.shape, product.finishes?.join(', '), product.size].filter(Boolean)) {
        assert.ok(card.includes(escape(value)), product.name);
      }
    } else {
      assert.doesNotMatch(card, /<details/);
    }
    if (product.photoReview) assert.match(card, /Confirm model before ordering/);
  }
});

test('all product enquiry payloads retain identity and only existing model references', async () => {
  const { productsData } = await import('../src/data/productsData.js');
  const { productEnquiry } = await import('../src/data/masterpiece.js');
  const { inquiryWhatsAppUrl } = await import('../src/utils/inquiryService.js');
  for (const product of productsData) {
    const inquiry = productEnquiry(product);
    assert.equal(inquiry.productId, product.id);
    assert.equal(inquiry.brand, product.brand);
    assert.equal(inquiry.category, product.category);
    assert.equal(inquiry.model, [product.sku].flat().filter(Boolean).join(', '));
    assert.ok(inquiry.product.includes(product.name), product.name);
    const message = new URL(inquiryWhatsAppUrl(inquiry)).searchParams.get('text');
    assert.ok(message.includes(product.name), product.name);
    assert.ok(message.includes('Brand: ' + product.brand), product.name);
    assert.ok(message.includes('Category: ' + product.category), product.name);
    if (inquiry.model) assert.ok(message.includes('Model: ' + inquiry.model), product.name);
  }
});

test('publishes crawlable prerendered product images in the sitemap', async () => {
  const { productsData } = await import('../src/data/productsData.js');
  const html = await readFile('dist/products.html', 'utf8');
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  assert.match(html, /data-prerendered="true"/);
  assert.match(sitemap, /xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1"/);
  const entries = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)];
  assert.deepEqual(entries.map((entry) => entry[1]), Object.values(pages).map(({ path }) => companyInfo.website + path));
  const productEntry = entries.find((entry) => entry[1] === companyInfo.website + pages.products.path);
  const images = [...html.matchAll(/class="showroom-card-image"[^>]*><img\b([^>]+)>/g)];
  assert.equal(images.length, 49);
  const expected = [];
  for (const [index, [, attributes]] of images.entries()) {
    const src = attributes.match(/\bsrc="([^"]+)"/)[1].replaceAll('&amp;', '&');
    const alt = attributes.match(/\balt="([^"]+)"/)[1];
    assert.equal(alt, productsData[index].imageAlt.replaceAll('&', '&amp;'));
    const url = new URL(src, companyInfo.website);
    assert.equal(url.origin, companyInfo.website);
    assert.ok((await readFile('dist' + decodeURIComponent(url.pathname))).length > 0, src);
    expected.push(url.href.replaceAll('&', '&amp;'));
  }
  const listed = [...productEntry[2].matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map((entry) => entry[1]);
  assert.deepEqual(listed, [...new Set(expected)]);
  assert.equal(listed.length, 49);
  assert.equal((sitemap.match(/<image:loc>/g) || []).length, listed.length);
});

test('preloads a real thumbnail for every catalogue product without preloading on Home', async () => {
  const { productsData } = await import('../src/data/productsData.js');
  const atlas = JSON.parse(await readFile('src/data/catalogue-thumbnails.json', 'utf8'));
  assert.deepEqual(Object.keys(atlas.positions).sort(), productsData.map(({ id }) => id).sort());
  const photo = await readFile('dist' + atlas.src);
  assert.equal(photo.subarray(8, 12).toString(), 'WEBP');
  assert.ok(photo.length < 60 * 1024);
  const catalogue = await readFile('dist/products.html', 'utf8');
  assert.ok(catalogue.includes(`rel="preload" as="image" href="${atlas.src}"`));
  assert.equal((catalogue.match(/class="catalogue-thumbnail"/g) || []).length, productsData.length);
  assert.ok(!(await readFile('dist/index.html', 'utf8')).includes(atlas.src));
});
