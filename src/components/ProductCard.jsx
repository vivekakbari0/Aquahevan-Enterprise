import { Eye, Send } from 'lucide-react';

export default function ProductCard({ product, onQuickView, onInquire, eager = false }) {
  const isMasterpiece = product.brandId === 'masterpiece';

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <span className={`product-brand-tag ${isMasterpiece ? 'masterpiece' : 'aquahevan'}`}>
          {product.brand}
        </span>
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-img"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>

      <div className="product-body">
        <div>
          <div className="product-category-sub">{product.category}</div>
          <h3 className="product-title">{product.name}</h3>
          <p className="product-desc">Contact Aquahevan for model details and availability.</p>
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
            onClick={() => onInquire({ brand: product.brand, product: product.name })}
            aria-label={`Inquire Product: ${product.name}`}
          >
            <Send size={14} />
            <span>Inquire Product</span>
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
