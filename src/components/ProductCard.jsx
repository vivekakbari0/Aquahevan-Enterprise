import { Eye, Send } from 'lucide-react';
import { masterpieceInquiry } from '../data/masterpiece';

export default function ProductCard({ product, onQuickView, onInquire, eager = false }) {
  const inquiry = product.page ? masterpieceInquiry(product) : { brand: product.brand, product: product.name };
  const isMasterpiece = product.brandId === 'masterpiece';

  return (
    <div className="product-card">
      <div className={`product-img-wrapper${product.page ? ' masterpiece-card-image' : ''}`}>
        <span className={`product-brand-tag ${isMasterpiece ? 'masterpiece' : 'aquahevan'}`}>
          {product.brand}
        </span>
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-img"
          width={product.imageWidth}
          height={product.imageHeight}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>

      <div className="product-body">
        <div>
          <div className="product-category-sub">{product.collection || product.category}</div>
          <h3 className="product-title">{product.name}</h3>
          <p className="product-desc">{product.description || 'Contact Aquahevan for model details and availability.'}</p>
          {product.photoReview && (
            <div className="product-spec-pills" style={{ marginBottom: '1.25rem' }}>
              <span className="spec-pill">Photo and model under review</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="product-actions">
          <button
            type="button"
            className="btn-inquire"
            onClick={() => onInquire(inquiry)}
            aria-label={`${product.page ? 'Enquire for Price' : 'Inquire Product'}: ${inquiry.product}`}
          >
            <Send size={14} />
            <span>{product.page ? 'Enquire for Price' : 'Inquire Product'}</span>
          </button>
          
          <button
            type="button"
            className="btn-quickview"
            onClick={(event) => onQuickView(product, event.currentTarget)}
            aria-label={`Quick view: ${product.name}`}
          >
            <Eye size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
