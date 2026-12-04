import { useLayoutEffect, useRef } from 'react';
import { X, Send, CheckCircle2, MessageSquare, Mail, Phone } from 'lucide-react';
import { companyInfo, whatsappLink } from '../data/companyData';
import { masterpieceInquiry } from '../data/masterpiece';

export default function ProductModal({ product, opener, onClose, onInquire }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const isMasterpiece = product.brandId === 'masterpiece';

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  function handleTab(event) {
    if (event.key !== 'Tab') return;
    const focusable = [...event.currentTarget.querySelectorAll('button:not(:disabled), a[href]')];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const inquiry = product.page ? masterpieceInquiry(product) : { brand: product.brand, product: product.name };
  const details = [
    ['Collection', product.collection],
    ['Catalogue name', product.catalogueName],
    ['Model / SKU', [product.sku].flat().filter(Boolean).join(', ')],
    ['Material', product.material],
    ['Catalogue finishes', product.finishes?.join(', ')],
    ['Size options', product.size],
    ['Source', product.page && `Masterpiece 2025 catalogue, PDF page ${product.page}`],
  ];
  const inquiryMessage = `Hello Aquahevan Enterprise, I am interested in ${inquiry.product} (${inquiry.brand}). Please share current product details and availability.`;
  const productEmail = `${companyInfo.emailUrl}?subject=${encodeURIComponent(`Product inquiry: ${product.name}`)}&body=${encodeURIComponent(inquiryMessage)}`;

  return (
    <dialog
      ref={dialogRef}
      className="modal-content product-modal-content product-dialog"
      aria-labelledby="product-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={handleTab}
    >
      <button ref={closeRef} className="modal-close-btn" onClick={onClose} aria-label="Close modal">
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
              {product.description || 'Ask the Aquahevan team for current product information before ordering.'}
            </p>
            {product.page && (
              <dl className="product-modal-specs">
                {details.filter(([, value]) => value).map(([label, value]) => (
                  <div className="product-modal-spec-row" key={label}>
                    <dt>{label}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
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
              onClick={() => onInquire(inquiry)}
            >
              <Send size={15} />
              <span>{product.page ? 'Enquire for Price' : 'Send Factory Inquiry'}</span>
            </button>

            <a
              className="btn-whatsapp"
              style={{ width: '100%', justifyContent: 'center' }}
              href={whatsappLink(inquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageSquare size={15} />
              <span>Direct WhatsApp Inquiry</span>
            </a>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a className="btn-secondary" href={productEmail}><Mail size={15} /> Email</a>
              <a className="btn-secondary" href={companyInfo.callUrl}><Phone size={15} /> Call</a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
