const name = 'Aquahevan Enterprise';

export const pages = {
  home: {
    path: '/',
    title: 'Bathroom Fittings in Jamnagar',
    description: 'Aquahevan Enterprise manufactures bathroom fittings in Dared, Jamnagar. Browse Aquahevan showers and health faucets, or enquire about supplied Masterpiece hardware.',
    titleSuffix: 'Aquahevan Enterprise',
  },
  products: {
    path: '/products',
    title: 'Bathroom Fittings & Hardware Collections',
    description: 'Compare Aquahevan showers and health faucets with supplied Masterpiece hardware. Filter by brand or category, open a model and prepare a product enquiry.',
    titleSuffix: 'Aquahevan',
  },
  catalogue: {
    path: '/catalogue',
    title: 'Waterweg & Masterpiece Product Catalogues',
    description: 'Download Aquahevan Enterprise’s Waterweg bathroom fittings catalogue and the Masterpiece hardware catalogue. Find product references and prepare a model-specific enquiry.',
    titleSuffix: '',
  },
  about: {
    path: '/about',
    title: 'About Aquahevan Enterprise',
    description: 'Meet Aquahevan Enterprise in Dared, Jamnagar. Learn about its bathroom-fittings manufacturing, separate Masterpiece supply portfolio and retail and trade enquiries.',
    titleSuffix: 'Jamnagar',
  },
  manufacturing: {
    path: '/manufacturing',
    title: 'Bathroom Fittings Manufacturer in Jamnagar',
    description: 'Discuss bathroom-fittings manufacturing and trade requirements with Aquahevan in Dared, Jamnagar. Share model references, quantities and delivery requirements.',
    titleSuffix: 'Aquahevan',
  },
  contact: {
    path: '/contact',
    title: 'Contact Aquahevan Enterprise',
    description: 'Contact Aquahevan Enterprise in Dared, Jamnagar for bathroom fittings and Masterpiece hardware enquiries. Find phone, email, directions and the enquiry form.',
    titleSuffix: 'Jamnagar',
  },
  overheadShowers: {
    path: '/products/overhead-showers',
    category: 'Overhead Shower',
    heading: 'Overhead Showers',
    title: 'Overhead Showers – Square & Round Designs',
    description: 'Browse Aquahevan square and round overhead showers. Shortlist models and ask about dimensions, connections and installation requirements before ordering.',
    titleSuffix: 'Aquahevan',
  },
  handShowers: {
    path: '/products/hand-showers',
    category: 'Hand Shower',
    heading: 'Hand Showers',
    title: 'Hand Showers & Handheld Designs',
    description: 'Explore Aquahevan hand shower models. Compare documented designs and confirm hoses, brackets, connections and supplied components with our team.',
    titleSuffix: 'Aquahevan',
  },
  healthFaucets: {
    path: '/products/health-faucets',
    category: 'Health Faucet',
    heading: 'Health Faucets',
    title: 'Health Faucets & Bathroom Fittings',
    description: 'Browse Aquahevan health faucets for retail and trade enquiries. Share model names and quantities, and confirm connections, finishes and included components.',
    titleSuffix: 'Aquahevan',
  },
  doorHandles: {
    path: '/products/brass-door-handles',
    category: 'Door Handles',
    heading: 'Masterpiece Brass Door Handles',
    title: 'Masterpiece Brass Door Handles',
    description: 'Explore supplied Masterpiece door handles, including models 9015 and 9031. Ask about door thickness, handing, lock compatibility and project quantities.',
    titleSuffix: 'Aquahevan',
  },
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
  return [page.title, page.titleSuffix ?? name].filter(Boolean).join(' | ');
}

export function routeComponent(page) {
  if (page.noindex) return null;
  if (page.category || page === pages.products) return 'Products';
  if (page === pages.about || page === pages.manufacturing) return 'About';
  return page === pages.home ? 'Home' : page === pages.contact ? 'Contact' : 'Catalogue';
}
