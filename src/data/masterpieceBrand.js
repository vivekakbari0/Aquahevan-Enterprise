export const masterpieceProductsHref = '/products?brand=masterpiece';
export const masterpieceLogo = '/images/masterpiece/masterpiece-logo.webp';

export const masterpieceLogoSrcSet = [96, 192, 288].map(width =>
  `/images/masterpiece/masterpiece-logo-${width}.webp ${width}w`
).concat(`${masterpieceLogo} 385w`).join(', ');
