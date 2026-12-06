import { gridSizes, responsiveImage } from '../data/responsiveImages';
import { ArrowUpRight } from 'lucide-react';
import { showroomImage } from '../data/showroomImages';
import { productEnquiry } from '../data/masterpiece';

export default function ProductCard({ product, onQuickView, onInquire, eager = false }) {
  const image = showroomImage(product);
  const inquiry = productEnquiry(product);

  return (
    <article className="showroom-card" data-brand={product.brandId}>
      <button type="button" className="showroom-card-image" aria-haspopup="dialog"
        onClick={(event) => onQuickView(product, event.currentTarget)} aria-label={`Quick view: ${product.name}`}>
        <img {...responsiveImage(image, gridSizes(image))} alt={product.imageAlt}
          loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className="showroom-card-arrow"><ArrowUpRight size={18} aria-hidden="true" /></span>
      </button>
      <div className="showroom-card-copy">
        <p className="showroom-kicker">{product.brand} <span> / </span> {product.collection || product.category}</p>
        <h3>{product.name}</h3>
        {product.photoReview && <p className="showroom-review">Confirm model before ordering</p>}
        <button type="button" className="showroom-link" onClick={(event) => onInquire(inquiry, event.currentTarget)}
          aria-label={`Request a quote: ${inquiry.product}`}>
          Request a Quote
        </button>
      </div>
    </article>
  );
}
