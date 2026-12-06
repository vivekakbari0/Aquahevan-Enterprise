import catalogue from './masterpieceCatalogue.json' with { type: 'json' };

export const masterpieceProductsHref = '/products?brand=masterpiece';
export const masterpieceLogo = '/images/masterpiece/masterpiece-logo.webp';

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
