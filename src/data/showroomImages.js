// Lossless copies with only the surrounding white studio margins trimmed.
// Original catalogue photos remain the fallback and all Masterpiece photos use their original framing.
const framed = new Set([
  'aq-shower-01',
  'aq-shower-02',
  'aq-shower-03',
  'aq-shower-04',
  'aq-shower-05',
  'aq-shower-06',
  'aq-shower-07',
  'aq-shower-08',
  'aq-hand-01',
  'aq-hand-02',
  'aq-hand-03',
  'aq-hand-04',
  'aq-hand-05',
  'aq-faucet-01',
  'aq-faucet-02',
  'aq-faucet-03',
  'aq-faucet-04',
  'aq-faucet-05',
  'aq-faucet-06',
  'aq-faucet-07',
  'aq-faucet-08',
]);

export function showroomImage(product) {
  return framed.has(product.id) ? `/images/showroom/${product.id}.webp` : product.image;
}
