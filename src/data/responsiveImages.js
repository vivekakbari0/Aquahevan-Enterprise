import images from './responsive-images.json';

const wrap = 'min(86rem, 100vw - clamp(2rem, 8vw, 8rem))';
const gridGap = 'clamp(.8rem, 2.3vw, 2rem)';
const coverGap = 'clamp(1.25rem, 3vw, 2.5rem)';
const coverInsets = '2 * clamp(1.25rem, 4vw, 3.25rem)';

export function gridSizes(src) {
  if (!images[src]) return 'auto, 32vw';
  const { width, height } = images[src];
  const fraction = (.86 * Math.min(1, width / height)).toFixed(4);
  return `(max-width: 650px) calc((${wrap} - ${gridGap}) / 2 * ${fraction}), calc((${wrap} - 2 * ${gridGap}) / 3 * ${fraction})`;
}

export function coverSizes({ width, height }) {
  // Both covers are height-limited inside a padded 5:4 stage.
  const ratio = (width / height).toFixed(4);
  return `(max-width: 650px) calc((${wrap} * .8 - ${coverInsets}) * ${ratio}), calc(((${wrap} - ${coverGap}) * .4 - ${coverInsets}) * ${ratio})`;
}

export const hardwareSizes = `(max-width: 700px) calc(${wrap} - 18px), calc((${wrap} - clamp(1rem, 5vw, 5.6rem)) / 1.95 - 18px)`;

function candidates(src, widths, extension) {
  const stem = encodeURIComponent(src.split('/').pop().replace(/\.[^.]+$/, ''));
  return widths.map(w => `/images/responsive/${stem}-${w}.${extension} ${w}w`);
}

export function avifSources(src) {
  return candidates(src, images[src].avif, 'avif').join(', ');
}

export function responsiveImage(src, sizes, { includeOriginal = true, keepOriginalSrc = true } = {}) {
  if (!images[src]) return { src };
  const { width, height, widths } = images[src];
  const sources = candidates(src, widths, 'webp');
  if (includeOriginal && !widths.includes(width)) sources.push(`${encodeURI(src)} ${width}w`);
  const fallback = keepOriginalSrc || !sources.length ? src : sources[0].split(' ')[0];
  return { src: fallback, width, height, srcSet: sources.join(', '), sizes };
}
