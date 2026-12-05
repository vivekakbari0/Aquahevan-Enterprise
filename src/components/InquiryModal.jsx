import { useState, useLayoutEffect, useRef } from 'react';
import { X, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import CustomSelect from './CustomSelect';
import { inquiryWhatsAppUrl } from '../utils/inquiryService';
import { useInquiryForm } from '../utils/useInquiryForm';

export default function InquiryModal({ initialData, opener, onClose }) {
  const dialogRef = useRef(null);
  const isCatalogueInquiry = initialData?.brand === 'Masterpiece';
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    brand: initialData?.brand || 'MASTERPIECE Brass Hardware',
    product: initialData?.product || 'Catalog & Dealership Inquiry',
    inquiryType: initialData?.inquiryType || (isCatalogueInquiry ? 'General Inquiry' : 'Dealer / Distribution'),
    message: ''
  });

  const { loading, submitted, error, handleSubmit } = useInquiryForm(formData);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    dialog.querySelector('button').focus({ preventScroll: true });

    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  function containTab(event) {
    if (event.key !== 'Tab') return;
    const controls = [...event.currentTarget.querySelectorAll('button:not(:disabled), a[href], input:not([hidden]):not(:disabled), textarea:not(:disabled), select:not(:disabled)')]
      .filter((control) => control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const whatsappUrl = inquiryWhatsAppUrl(formData);

  return (
    <dialog
      ref={dialogRef}
      className="modal-content inquiry-modal-content editorial-inquiry-dialog"
      aria-labelledby="inquiry-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onKeyDown={containTab}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <button className="modal-close-btn" type="button" onClick={onClose} aria-label="Close">
        <X size={18} />
      </button>

      {submitted ? (
        <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(222, 211, 196, 0.12)', border: '2px solid var(--accent-champagne)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
            <CheckCircle2 size={36} color="var(--accent-champagne)" />
          </div>
          <h2 id="inquiry-dialog-title" style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', marginBottom: '0.75rem' }}>
            Inquiry Submitted
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Thank you for reaching out to <strong>Aquahevan Enterprise</strong>. You can follow up with our Jamnagar team on WhatsApp.
          </p>

          <div className="form-actions-row" style={{ flexDirection: 'column' }}>
            <a
              className="btn-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <MessageSquare size={16} />
              <span>Open in WhatsApp</span>
            </a>

            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>Back to Website</span>
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
            <span className="badge-gold">{isCatalogueInquiry ? 'Masterpiece Enquiry' : 'Direct Factory Inquiry'}</span>
          </div>
          <h2 id="inquiry-dialog-title" style={{ fontSize: '1.65rem', fontFamily: 'var(--font-serif)', marginBottom: '0.4rem' }}>
            Connect with Aquahevan
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Ask about products or trade orders by email or WhatsApp.
          </p>

          {error && (
            <div role="alert" style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: '#fca5a5', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              <p>{error}</p>
              <a className="btn-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageSquare size={16} /> Continue on WhatsApp
              </a>
            </div>
          )}

          <form method="post" onSubmit={handleSubmit}>
            <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
            <div className="form-grid-2">
              <div>
                <label htmlFor="inquiry-name" className="form-label">Full Name *</label>
                <input
                  type="text"
                  id="inquiry-name"
                  name="name"
                  maxLength={120}
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div>
                <label htmlFor="inquiry-phone" className="form-label">Mobile / WhatsApp *</label>
                <input
                  type="tel"
                  id="inquiry-phone"
                  name="phone"
                  maxLength={32}
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div>
                <label htmlFor="inquiry-email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="inquiry-email"
                  name="email"
                  maxLength={254}
                  placeholder="rahul.sharma@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <CustomSelect
                label="Inquiry Type"
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleChange}
                options={[
                  { value: 'Dealer / Distribution', label: 'Dealership Inquiry' },
                  { value: 'Architect / Interior Designer', label: 'Architect / Interior' },
                  { value: 'Builder / Bulk Order', label: 'Bulk Project Order' },
                  { value: 'General Inquiry', label: 'General Inquiry' },
                  { value: 'Retail Inquiry', label: 'Retail Enquiry' },
                  { value: 'Wholesale Inquiry', label: 'Wholesale Enquiry' },
                  { value: 'Project Inquiry', label: 'Project Enquiry' }
                ]}
              />
            </div>

            <div className="form-group">
              <label htmlFor="inquiry-product" className="form-label">Product of Interest</label>
              <input
                type="text"
                id="inquiry-product"
                name="product"
                maxLength={250}
                value={formData.product}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="inquiry-message" className="form-label">Message / Details</label>
              <textarea
                id="inquiry-message"
                name="message"
                maxLength={4000}
                placeholder="Provide any quantity requirements, city/state, or specific finishes..."
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                rows="3"
              />
            </div>

            <div className="form-actions-row">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ flex: 1, minWidth: '180px', justifyContent: 'center' }}
              >
                <Send size={15} />
                <span>{loading ? 'Submitting...' : isCatalogueInquiry ? 'Send Enquiry' : 'Submit to Factory'}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                title="Send via WhatsApp"
              >
                <MessageSquare size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      )}
    </dialog>
  );
}
