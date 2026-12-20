import { companyInfo } from '../src/data/companyData.js';
import { pages, pageTitle } from '../src/data/pages.js';
import { productsData } from '../src/data/productsData.js';
import { catalogues } from '../src/data/catalogues.js';

const homepage = companyInfo.website + '/';
const businessId = homepage + '#business';
const websiteId = homepage + '#website';
const oresaId = homepage + '#brand-oresa';
const brandNames = { oresa: 'ORESA', masterpiece: 'Masterpiece' };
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
  '/': ['oresa', 'masterpiece'],
  '/products': ['oresa', 'masterpiece'],
  '/about': ['oresa', 'masterpiece'],
  '/contact': ['oresa', 'masterpiece'],
  '/manufacturing': ['oresa', 'masterpiece'],
  '/products/overhead-showers': ['oresa'],
  '/products/hand-showers': ['oresa'],
  '/products/health-faucets': ['oresa'],
  '/products/brass-door-handles': ['masterpiece'],
};

export function createPageSchema(page) {
  const url = companyInfo.website + page.path;
  const business = {
    '@type': 'Store',
    '@id': businessId,
    name: companyInfo.name,
    url: homepage,
    brand: { '@id': oresaId },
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
  const mentioned = mentionedBrands[page.path] || [];
  const brands = [...new Set(['oresa', ...mentioned])].map((brand) => ({
    '@type': 'Brand',
    '@id': homepage + '#brand-' + brand,
    name: brandNames[brand],
    ...(brand === 'oresa' && { logo: new URL('/assets/brand/oresa-logo.webp', homepage).href }),
  }));
  if (mentioned.length) webpage.mentions = mentioned.map((brand) => ({ '@id': homepage + '#brand-' + brand }));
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
    const waterwegRef = { '@id': waterweg['@id'] };
    webpage.mentions = [waterwegRef, { '@id': oresaId }];
    graph.push(waterweg);
    const documentIds = { aquahevan: 'bathroom-fittings-document', masterpiece: 'masterpiece-document' };
    const documents = catalogues.map((catalogue) => ({
      '@type': 'DigitalDocument',
      '@id': url + '#' + documentIds[catalogue.id],
      name: catalogue.downloadLabel || names[catalogue.id],
      ...(catalogue.id === 'aquahevan' && { about: waterwegRef }),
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
