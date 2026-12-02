import { useEffect } from 'react';
import { X, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { whatsappLink } from '../data/companyData';

export default function ProductModal({ product, onClose, onInquire }) {
  if (!product) return null;

  const isMasterpiece = product.brandId === 'masterpiece';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  const handleWhatsAppDirect = () => {
    window.open(whatsappLink(`Hello Vivek Ji (Aquahevan Enterprise),\n\nI am viewing your website product:\n• Brand: ${product.brand}\n• Product: ${product.name}\n• Category: ${product.category}\n\nPlease share the technical specifications, catalog and factory dealer terms.`), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content product-modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-dialog-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button autoFocus className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          {/* Product Image Column */}
          <div className="product-modal-image-col">
            <img
              src={product.image}
              alt={product.imageAlt}
              className="product-modal-img"
            />
            <div className="product-modal-brand-badge">
              <span className={`product-brand-tag ${isMasterpiece ? 'masterpiece' : 'aquahevan'}`}>
                {product.brand} Collection
              </span>
            </div>
          </div>

          {/* Product Details Column (Scrollable) */}
          <div className="product-modal-details-col">
            <div className="product-modal-details-inner">
              <div className="product-category-sub">{product.category}</div>
              <h2 id="product-dialog-title" className="product-modal-title">
                {product.name}
              </h2>
              <p className="product-modal-desc">
                Ask the Aquahevan team for current product information before ordering.
              </p>
              {product.photoReview && (
                <div className="product-modal-specs">
                  <p className="product-modal-spec-row">
                    Photo and model under review. Please confirm the model with us before ordering.
                  </p>
                </div>
              )}
              <div className="product-modal-section">
                <div className="product-modal-section-title">Product Inquiry</div>
                <div className="product-modal-features-list">
                  {['Dimensions and compatibility', 'Materials and finish options', 'Availability and order details'].map((topic) => (
                    <div key={topic} className="product-modal-feature-item">
                      <CheckCircle2 size={14} color="var(--accent-champagne)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Inquire & WhatsApp CTA */}
            <div className="product-modal-actions">
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  onClose();
                  onInquire({ brand: product.brand, product: product.name });
                }}
              >
                <Send size={15} />
                <span>Send Factory Inquiry</span>
              </button>

              <button
                type="button"
                className="btn-whatsapp"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={handleWhatsAppDirect}
              >
                <MessageSquare size={15} />
                <span>Direct WhatsApp Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

