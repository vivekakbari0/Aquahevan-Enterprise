import catalogue from './masterpieceCatalogue.json' with { type: 'json' };

export const masterpiecePath = '/masterpiece';
export const masterpieceLogo = '/images/masterpiece/masterpiece-logo.webp';

export function categoryAnchor(category) {
  return category.toLowerCase().replace(/ & /g, '-and-').replaceAll(' ', '-');
}

export const masterpieceProducts = catalogue.map((item) => ({
  ...item,
  id: `masterpiece-${item.slug}`,
  brand: 'Masterpiece',
  brandId: 'masterpiece',
  path: `${masterpiecePath}/${item.slug}`,
  image: `/images/masterpiece/${item.slug}.webp`,
}));

export const masterpieceCategories = [...new Set(masterpieceProducts.map(({ category }) => category))];

export function catalogueLabel(product) {
  return product.collection === product.category
    ? product.name
    : `${product.collection} ${product.name}`;
}

export function masterpieceInquiry(product) {
  const code = [product.sku].flat().filter(Boolean).join(', ');
  return {
    brand: product.brand,
    product: `${catalogueLabel(product)}${code ? ` (${code})` : ''}`,
  };
}
