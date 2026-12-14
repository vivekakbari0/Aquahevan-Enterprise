import { companyInfo } from '../src/data/companyData.js';
import { pages, pageTitle } from '../src/data/pages.js';
import { productsData } from '../src/data/productsData.js';
import { catalogues } from '../src/data/catalogues.js';

const homepage = companyInfo.website + '/';
const businessId = homepage + '#business';
const websiteId = homepage + '#website';
const brandNames = { aquahevan: 'Aquahevan', masterpiece: 'Masterpiece' };
const pageTypes = {
  '/': 'WebPage',
  '/products': 'CollectionPage',
  '/catalogue': 'CollectionPage',
  '/about': 'AboutPage',
  '/manufacturing': 'WebPage',
  '/contact': 'ContactPage',
  '/products/overhead-showers': 'CollectionPage',
  '/products/hand-showers': 'CollectionPage',
  '/products/health-faucets': 'CollectionPage',
  '/products/brass-door-handles': 'CollectionPage',
};
const mentionedBrands = {
  '/': ['aquahevan', 'masterpiece'],
  '/products': ['aquahevan', 'masterpiece'],
  '/about': ['aquahevan', 'masterpiece'],
  '/manufacturing': ['aquahevan', 'masterpiece'],
  '/products/overhead-showers': ['aquahevan'],
  '/products/hand-showers': ['aquahevan'],
  '/products/health-faucets': ['aquahevan'],
  '/products/brass-door-handles': ['masterpiece'],
};

export function createPageSchema(page) {
  const url = companyInfo.website + page.path;
  const business = {
    '@type': 'Store',
    '@id': businessId,
    name: companyInfo.name,
    url: homepage,
    image: new URL('/assets/brand/aquahevan-logo.png', homepage).href,
    logo: new URL('/assets/brand/aquahevan-logo.png', homepage).href,
    telephone: companyInfo.phone,
    email: companyInfo.email,
    description: pages.home.description,
    address: { '@type': 'PostalAddress', '@id': homepage + '#address', ...companyInfo.address },
    hasMap: companyInfo.mapUrl,
    contactPoint: {
      '@type': 'ContactPoint',
      '@id': homepage + '#contact-point',
      telephone: companyInfo.phone,
      email: companyInfo.email,
      contactType: 'Customer enquiries',
    },
  };
  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: companyInfo.name,
    url: homepage,
    inLanguage: 'en-IN',
    publisher: { '@id': businessId },
  };
  const webpage = {
    '@type': pageTypes[page.path],
    '@id': url + '#webpage',
    url,
    name: pageTitle(page),
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': websiteId },
    about: { '@id': businessId },
  };
  const brands = (mentionedBrands[page.path] || []).map((brand) => ({
    '@type': 'Brand',
    '@id': homepage + '#brand-' + brand,
    name: brandNames[brand],
  }));
  if (brands.length) webpage.mentions = brands.map((brand) => ({ '@id': brand['@id'] }));
  const graph = [business, website, webpage, ...brands];

  if (page.path === pages.products.path || page.category) {
    const products = page.category
      ? productsData.filter((product) => product.category === page.category)
      : productsData;
    const list = {
      '@type': 'ItemList',
      '@id': url + '#catalogue-list',
      name: page.heading || 'The product collections',
      numberOfItems: products.length,
      // These are visible listing labels, not Product entities or individual product URLs.
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: product.name,
      })),
    };
    webpage.mainEntity = { '@id': list['@id'] };
    graph.push(list);
  } else if (page.path === pages.catalogue.path) {
    const names = {
      masterpiece: 'Masterpiece Rare & Unique catalogue',
    };
    const waterweg = { '@type': 'Brand', '@id': homepage + '#brand-waterweg', name: 'Waterweg' };
    business.brand = { '@id': waterweg['@id'] };
    webpage.mentions = [business.brand];
    graph.push(waterweg);
    const documentIds = { aquahevan: 'bathroom-fittings-document', masterpiece: 'masterpiece-document' };
    const documents = catalogues.map((catalogue) => ({
      '@type': 'DigitalDocument',
      '@id': url + '#' + documentIds[catalogue.id],
      name: catalogue.downloadLabel || names[catalogue.id],
      ...(catalogue.id === 'aquahevan' && { about: business.brand }),
      url: catalogue.downloadUrl,
      encodingFormat: 'application/pdf',
    }));
    webpage.hasPart = documents.map((document) => ({ '@id': document['@id'] }));
    graph.push(...documents);
  } else {
    webpage.mainEntity = { '@id': businessId };
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function serializeSchema(schema) {
  return JSON.stringify(schema).replaceAll('<', '\\u003c');
}
