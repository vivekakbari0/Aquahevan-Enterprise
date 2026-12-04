import { catalogueLabel, masterpiecePath, masterpieceProducts } from './masterpiece.js';

const name = 'Aquahevan Enterprise';

export const pages = {
  home: {
    path: '/',
    title: 'Bathroom Fittings & Brass Hardware in Jamnagar',
    description: 'Aquahevan Enterprise manufactures bathroom fittings in Jamnagar. Explore showers, body jets, faucets and plumbing accessories, and enquire about Masterpiece brass hardware.',
  },
  products: {
    path: '/products',
    title: 'Bathroom Fittings & Brass Hardware Catalog',
    description: 'Browse Aquahevan showers and health faucets alongside Masterpiece brass door hardware. Contact our Jamnagar team about fittings, body jets and plumbing accessories.',
  },
  about: {
    path: '/about',
    title: 'About Our Jamnagar Manufacturing Business',
    description: 'Meet Aquahevan Enterprise, a bathroom fittings manufacturer in Dared, Jamnagar. Contact us for retail and wholesale fittings and Masterpiece brass hardware inquiries.',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Directions in Jamnagar',
    description: 'Call or WhatsApp Aquahevan Enterprise at +91 8511657132, send a product inquiry, or find our address opposite Apple Gate 2 in GIDC Phase 2, Dared, Jamnagar.',
  },
  overheadShowers: {
    path: '/products/overhead-showers',
    category: 'Overhead Shower',
    heading: 'Overhead Showers',
    title: 'Overhead Rain Showers in Jamnagar',
    description: 'Browse Aquahevan overhead showers, including square and round rain shower designs. Contact our Jamnagar team for details and wholesale or retail inquiries.',
  },
  handShowers: {
    path: '/products/hand-showers',
    category: 'Hand Shower',
    heading: 'Hand Showers',
    title: 'Hand Showers in Jamnagar',
    description: 'Explore Aquahevan hand showers, including square and round handheld designs. Ask Aquahevan Enterprise in Jamnagar about options for your bathroom project.',
  },
  healthFaucets: {
    path: '/products/health-faucets',
    category: 'Health Faucet',
    heading: 'Health Faucets',
    title: 'Bathroom Health Faucets in Jamnagar',
    description: 'Compare Aquahevan health faucet designs in the catalog. Contact our Jamnagar team for product information, trade inquiries or retail purchases.',
  },
  doorHandles: {
    path: '/products/brass-door-handles',
    category: 'Door Handles',
    heading: 'Masterpiece Brass Door Handles',
    title: 'Masterpiece Brass Door Handles in Jamnagar',
    description: 'Explore the Royal Crest door handle in the Masterpiece Brass Hardware collection. Contact Aquahevan Enterprise in Jamnagar to confirm the model and availability.',
  },
  masterpiece: {
    path: masterpiecePath,
    title: 'Masterpiece Hardware & Bathroom Accessories in Jamnagar',
    description: 'Explore Masterpiece brass hardware, designer door handles, cabinet fittings and bathroom accessories in Jamnagar. Enquire with Aquahevan for retail, wholesale or projects.',
    kind: 'masterpiece',
  },
  ...Object.fromEntries(masterpieceProducts.map((product) => [product.slug, {
    path: product.path,
    title: `Masterpiece ${catalogueLabel(product)}`,
    description: `Masterpiece ${catalogueLabel(product)}. ${product.description}`,
    kind: 'masterpiece-product',
    product,
  }])),
};

export const categoryPages = Object.values(pages).filter((page) => page.category);

export const notFoundPage = {
  path: '/404',
  title: 'Page Not Found',
  description: 'Find the product catalog or contact Aquahevan Enterprise from our homepage.',
  noindex: true,
};

export function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return Object.values(pages).find((page) => page.path === path) || notFoundPage;
}

export function pageTitle(page) {
  return `${page.title} | ${name}`;
}
