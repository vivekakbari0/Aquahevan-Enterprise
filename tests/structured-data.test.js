import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createPageSchema, serializeSchema } from '../scripts/structured-data.mjs';
import { pages } from '../src/data/pages.js';
import { companyInfo } from '../src/data/companyData.js';
import { productsData } from '../src/data/productsData.js';
import { catalogues } from '../src/data/catalogues.js';

const homepage = companyInfo.website + '/';

function walk(value, visitor) {
  if (!value || typeof value !== 'object') return;
  visitor(value);
  for (const child of Object.values(value)) {
    if (Array.isArray(child)) child.forEach((item) => walk(item, visitor));
    else walk(child, visitor);
  }
}

test('all ten prerendered schemas share business identity and production entity references', async () => {
  let baselineBusiness;
  for (const page of Object.values(pages)) {
    const html = await readFile(page.path === '/' ? 'dist/index.html' : 'dist' + page.path + '.html', 'utf8');
    const scripts = [...html.matchAll(new RegExp('<script type="application/ld[+]json">(.*?)</script>', 'g'))];
    assert.equal(scripts.length, 1, page.path);
    const schema = JSON.parse(scripts[0][1]);
    assert.deepEqual(schema, createPageSchema(page));
    const definitions = new Set();
    walk(schema, (node) => {
      if (node['@id']) assert.ok(node['@id'].startsWith(companyInfo.website + '/'), page.path);
      if (node['@id'] && node['@type']) {
        assert.ok(!definitions.has(node['@id']), node['@id']);
        definitions.add(node['@id']);
      }
    });
    walk(schema, (node) => {
      if (node['@id']) assert.ok(definitions.has(node['@id']), node['@id']);
    });
    const business = schema['@graph'][0];
    assert.equal(business['@type'], 'Store');
    assert.equal(business['@id'], homepage + '#business');
    assert.equal(business.telephone, companyInfo.phone);
    assert.equal(business.email, companyInfo.email);
    assert.deepEqual(business.address, { '@type': 'PostalAddress', '@id': homepage + '#address', ...companyInfo.address });
    const { brand, ...businessIdentity } = business;
    if (page.path !== pages.catalogue.path) assert.equal(brand, undefined);
    if (baselineBusiness) assert.deepEqual(businessIdentity, baselineBusiness);
    baselineBusiness = businessIdentity;
    const webpage = schema['@graph'].find((node) => node['@id'] === companyInfo.website + page.path + '#webpage');
    assert.equal(webpage.url, companyInfo.website + page.path);
    assert.equal(webpage.isPartOf['@id'], homepage + '#website');
  }
});

test('listing schemas mirror visible names without unsupported product or commercial assertions', () => {
  const forbidden = new Set(['manufacturer', 'sku', 'mpn', 'gtin', 'offers', 'price', 'priceCurrency', 'availability', 'review', 'aggregateRating', 'openingHours', 'geo', 'areaServed', 'foundingDate', 'sameAs']);
  for (const page of Object.values(pages)) {
    const schema = createPageSchema(page);
    walk(schema, (node) => {
      for (const key of Object.keys(node)) assert.ok(!forbidden.has(key), key);
      assert.ok(!['Product', 'Offer', 'FAQPage', 'HowTo', 'SearchAction', 'BreadcrumbList'].includes(node['@type']));
    });
    const list = schema['@graph'].find((node) => node['@type'] === 'ItemList');
    if (page.path !== '/products' && !page.category) {
      assert.equal(list, undefined);
      continue;
    }
    const expected = page.category ? productsData.filter((product) => product.category === page.category) : productsData;
    assert.equal(list.numberOfItems, expected.length);
    assert.deepEqual(list.itemListElement.map((item) => item.name), expected.map((item) => item.name));
    list.itemListElement.forEach((item, index) => assert.deepEqual(item, {
      '@type': 'ListItem', position: index + 1, name: expected[index].name,
    }));
  }
  assert.deepEqual(productsData.filter((product) => product.photoReview).map((product) => product.id), ['mp-door-01', 'aq-hand-01', 'aq-hand-03']);
});

test('catalogue documents reference original PDFs and identify the Waterweg brand', () => {
  const schema = createPageSchema(pages.catalogue);
  const documents = schema['@graph'].filter((node) => node['@type'] === 'DigitalDocument');
  assert.equal(documents.length, 2);
  documents.forEach((document, index) => {
    assert.equal(document.url, catalogues[index].downloadUrl);
    assert.equal(document.encodingFormat, 'application/pdf');
    for (const key of ['brand', 'author', 'publisher', 'manufacturer', 'copyrightHolder']) assert.equal(document[key], undefined);
  });
  const waterweg = schema['@graph'].find((node) => node['@type'] === 'Brand' && node.name === 'Waterweg');
  const business = schema['@graph'].find((node) => node['@type'] === 'Store');
  assert.equal(documents[0].name, 'Waterweg Bathroom Fittings Catalogue');
  assert.deepEqual(business.brand, { '@id': waterweg['@id'] });
  assert.deepEqual(documents[0].about, business.brand);
  assert.equal(documents[1].about, undefined);
});

test('JSON-LD serialization preserves values while protecting script boundaries', () => {
  const value = { name: '</script><script>alert("test")</script>', description: 'A & B' };
  const serialized = serializeSchema(value);
  assert.ok(!serialized.includes('<'));
  assert.deepEqual(JSON.parse(serialized), value);
});
