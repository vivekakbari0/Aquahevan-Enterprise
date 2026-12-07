import catalogue from './masterpieceCatalogue.json' with { type: 'json' };

export { masterpieceLogo, masterpieceProductsHref } from './masterpieceBrand.js';

export const masterpieceProducts = catalogue.map((item) => ({
  ...item,
  id: `masterpiece-${item.slug}`,
  brand: 'Masterpiece',
  brandId: 'masterpiece',
  image: `/images/masterpiece/${item.slug}.webp`,
}));

export function masterpieceInquiry(product) {
  const code = [product.sku].flat().filter(Boolean).join(', ');
  const collection = product.collection === product.category ? '' : `${product.collection} `;
  return {
    brand: product.brand,
    product: `${collection}${product.name}${code ? ` (${code})` : ''}`,
  };
}

export function productEnquiry(product) {
  return {
    ...(product.page ? masterpieceInquiry(product) : { brand: product.brand, product: product.name }),
    productId: product.id,
    model: [product.sku].flat().filter(Boolean).join(', '),
    category: product.category,
  };
}
