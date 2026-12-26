import { memo } from 'react';
import CatalogueThumbnail, { revealCachedCataloguePhoto, revealCataloguePhoto } from './CatalogueThumbnail';
import { gridSizes, responsiveImage } from '../data/responsiveImages';
import { ArrowUpRight } from 'lucide-react';
import { showroomImage } from '../data/showroomImages';
import { productEnquiry } from '../data/masterpiece';

export default memo(function ProductCard({ product, onQuickView, onInquire, eager = false, compact = false }) {
  const image = showroomImage(product);
  const inquiry = productEnquiry(product);
  const model = [product.sku].flat().filter(Boolean).join(', ');
  const catalogueDetails = [
    ['Category', product.category],
    ['Catalogue name', product.catalogueName],
    ['Material', product.material],
    ['Nozzle material', product.nozzleMaterial],
    ['Shape', product.shape],
    ['Catalogue finishes', product.finishes?.join(', ')],
    ['Size options', product.size],
  ].filter(([, value]) => Boolean(value));

  return (
    <article className="showroom-card" data-brand={product.brandId}>
      <button type="button" className="showroom-card-image" data-photo-ready={compact ? true : undefined} aria-haspopup="dialog"
        onClick={(event) => onQuickView(product, event.currentTarget)} aria-label={`Quick view: ${product.name}`}>
        <img {...responsiveImage(image, gridSizes(image), { includeOriginal: false })} alt={product.imageAlt}
          loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'low'} decoding="async"
          ref={compact ? undefined : revealCachedCataloguePhoto} onLoad={compact ? undefined : revealCataloguePhoto} />
        {!compact && <CatalogueThumbnail productId={product.id} />}
        <span className="showroom-card-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
      </button>
      <div className="showroom-card-copy">
        <p className="showroom-kicker">{product.brand} <span> / </span> {product.collection || product.category}</p>
        <h3>{product.name}</h3>
        {model && <p className="showroom-card-reference">Model reference: {model}</p>}
        {(product.page || product.description) && !product.photoReview && <details className="showroom-card-details">
          <summary>Product information</summary>
          {product.description && <p>{product.description}</p>}
          <dl>{catalogueDetails.map(([label, value]) => <div key={label}>
            <dt>{label}</dt><dd>{value}</dd>
          </div>)}</dl>
          {product.page && <>
            <p>Masterpiece PDF, document page {product.page}. Confirm the selected options and supplied components before ordering.</p>
            <a className="showroom-link" href="/catalogue">View catalogue downloads</a>
          </>}
        </details>}
        {product.photoReview && <p className="showroom-review">Confirm model before ordering</p>}
        <button type="button" className="showroom-link" onClick={(event) => onInquire(inquiry, event.currentTarget)}
          aria-label={`Request a quote: ${inquiry.product}`}>
          Request a Quote
        </button>
      </div>
    </article>
  );
});
