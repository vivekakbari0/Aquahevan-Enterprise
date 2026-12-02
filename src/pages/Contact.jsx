import { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  Building2 
} from 'lucide-react';
import { companyInfo, whatsappLink } from '../data/companyData';
import CustomSelect from '../components/CustomSelect';
import { submitInquiry } from '../utils/inquiryService';

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    brand: 'MASTERPIECE Brass Hardware',
    product: 'Dealership & Catalog Inquiry',
    inquiryType: 'Dealer / Distribution',
    city: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Please provide your Name and Mobile Number.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const honeypot = e.currentTarget.elements.namedItem('_honey').value;
      const res = await submitInquiry(formData, honeypot);
      if (res.success) {
        setSubmitted(true);
      } else {
        setError('We could not send your inquiry. Check your phone number or contact us directly.');
      }
    } catch {
      setError('We could not send your inquiry. Check your phone number or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppSend = () => {
    window.open(whatsappLink(`Hello Vivek Ji (Aquahevan Enterprise),\n\nI am contacting you from the official website:\n• Name: ${formData.name || 'Visitor'}\n• Phone: ${formData.phone || 'N/A'}\n• City: ${formData.city || 'N/A'}\n• Brand: ${formData.brand}\n• Product Requirement: ${formData.product}\n• Inquiry Type: ${formData.inquiryType}\n• Message: ${formData.message || 'Please send catalog and factory dealer terms.'}`), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-wrapper">
      {/* Header Banner */}
      <section style={{ padding: '3.5rem 0 2.5rem 0', textAlign: 'center', background: 'radial-gradient(ellipse at top, rgba(222, 211, 196, 0.08) 0%, transparent 60%)' }}>
        <div className="container">
          <span className="badge-gold">Direct Factory Desk</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', marginTop: '0.85rem', marginBottom: '1rem' }}>
            Contact <span className="text-gold-gradient">Aquahevan Enterprise</span>
          </h1>
          <div className="gold-divider gold-divider-center"></div>
          <p style={{ maxWidth: '720px', margin: '0 auto', color: '#cbd5e1', fontSize: '1.08rem', lineHeight: 1.7 }}>
            Have a project requirement, looking for dealer distribution in your city, or need bespoke finishes? Connect directly with <strong>Vivek Akbari</strong> and our factory team.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="container section-spacing">
        <div className="contact-grid">
          {/* Left Column: Direct Info Cards */}
          <div>
            <div className="contact-card">
              <span className="badge-gold" style={{ marginBottom: '1rem' }}>Direct Factory Point of Contact</span>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', fontFamily: 'var(--font-serif)' }}>
                Vivek Akbari
              </h2>
              <p style={{ color: 'var(--accent-champagne)', fontWeight: '500', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Aquahevan Enterprise • Jamnagar, Gujarat
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Phone & WhatsApp */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div className="strength-icon-box" style={{ width: '42px', height: '42px', minWidth: '42px', margin: 0 }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Call & WhatsApp
                    </div>
                    <a
                      href={companyInfo.callUrl}
                      style={{ fontSize: '1.1rem', fontWeight: '600', color: '#f8fafc', display: 'block', marginTop: '0.15rem' }}
                    >
                      {companyInfo.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div className="strength-icon-box" style={{ width: '42px', height: '42px', minWidth: '42px', margin: 0 }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Official Email
                    </div>
                    <a
                      href={companyInfo.emailUrl}
                      style={{ fontSize: '1rem', fontWeight: '600', color: '#f8fafc', display: 'block', marginTop: '0.15rem' }}
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div className="strength-icon-box" style={{ width: '42px', height: '42px', minWidth: '42px', margin: 0 }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Manufacturing Plant & Location
                    </div>
                    <div style={{ fontSize: '1rem', color: '#cbd5e1', marginTop: '0.15rem', lineHeight: 1.5 }}>
                      {companyInfo.fullAddress}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--accent-champagne)', marginTop: '0.2rem' }}>
                      Brass City Industrial Hub
                    </div>
                  </div>
                </div>

                {/* Business Type */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                  <div className="strength-icon-box" style={{ width: '42px', height: '42px', minWidth: '42px', margin: 0 }}>
                    <Building2 size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Business Model
                    </div>
                    <div style={{ fontSize: '0.98rem', color: '#cbd5e1', marginTop: '0.15rem' }}>
                      {companyInfo.businessType}
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp & Instagram Action Buttons */}
              <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-dark)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={companyInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <MessageSquare size={18} />
                  <span>Start WhatsApp Chat Now</span>
                </a>
                <a
                  href={companyInfo.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-instagram"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <InstagramIcon size={18} />
                  <span>Follow on Instagram (@aquahevanenterprise)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div>
            <div className="contact-card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(222, 211, 196, 0.12)', border: '2px solid var(--accent-champagne)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                    <CheckCircle2 size={36} color="var(--accent-champagne)" />
                  </div>
                  <h2 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', marginBottom: '0.75rem' }}>
                    Inquiry Submitted
                  </h2>
                  <p style={{ color: '#cbd5e1', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
                    Thank you for contacting Aquahevan Enterprise. You can also follow up with our Jamnagar team on WhatsApp.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button
                      type="button"
                      className="btn-whatsapp"
                      onClick={handleWhatsAppSend}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <MessageSquare size={16} />
                      <span>Send a Copy via WhatsApp Directly</span>
                    </button>

                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          brand: 'MASTERPIECE Brass Hardware',
                          product: 'Dealership & Catalog Inquiry',
                          inquiryType: 'Dealer / Distribution',
                          city: '',
                          message: ''
                        });
                      }}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <span>Submit Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ marginBottom: '1.75rem' }}>
                    <span className="badge-gold">Factory Inquiry Form</span>
                    <h2 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-serif)', marginTop: '0.5rem', marginBottom: '0.35rem' }}>
                      Send Direct Requirement
                    </h2>
                    <p style={{ fontSize: '0.88rem', color: '#94a3b8' }}>
                      Your inquiry details are sent to Aquahevan Enterprise through FormSubmit.
                    </p>
                  </div>

                  {error && (
                    <div role="alert" style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: '#fca5a5', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
                      {error}
                    </div>
                  )}

                  <form method="post" onSubmit={handleSubmit}>
                    <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
                    <div className="form-grid-2">
                      <div>
                        <label htmlFor="contact-name" className="form-label">Full Name *</label>
                        <input
                          type="text"
                          id="contact-name"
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
                        <label htmlFor="contact-phone" className="form-label">Mobile / WhatsApp Number *</label>
                        <input
                          type="tel"
                          id="contact-phone"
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
                        <label htmlFor="contact-email" className="form-label">Email Address</label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          maxLength={254}
                          placeholder="rahul.sharma@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-city" className="form-label">Your City & State</label>
                        <input
                          type="text"
                          id="contact-city"
                          name="city"
                          maxLength={150}
                          placeholder="e.g. Mumbai, Maharashtra"
                          value={formData.city}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-grid-2">
                      <CustomSelect
                        label="Interested Brand"
                        name="brand"
                        value={formData.brand}
                        onChange={handleChange}
                        options={[
                          { value: 'MASTERPIECE Brass Hardware', label: 'MASTERPIECE Hardware' },
                          { value: 'Aquahevan Bath Solutions', label: 'Aquahevan Bath Solutions' },
                          { value: 'Both Brands (Complete Factory Range)', label: 'Both Brands (All Products)' }
                        ]}
                      />
                      <CustomSelect
                        label="Inquiry Purpose"
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        options={[
                          { value: 'Dealer / Distribution', label: 'Dealership / Distribution' },
                          { value: 'Architect / Interior Designer', label: 'Architect / Interior' },
                          { value: 'Builder / Bulk Project', label: 'Bulk Project Supply' },
                          { value: 'Individual Client', label: 'Direct Client / Villa' }
                        ]}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-message" className="form-label">Message / Specific Product Requirement</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        maxLength={4000}
                        placeholder="Tell us about the products you are interested in, quantity estimates, or dealership region..."
                        value={formData.message}
                        onChange={handleChange}
                        className="form-textarea"
                        rows="4"
                      />
                    </div>

                    <div className="form-actions-row">
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                        style={{ flex: 1, minWidth: '200px', justifyContent: 'center' }}
                      >
                        <Send size={16} />
                        <span>{loading ? 'Sending Inquiry...' : 'Submit Inquiry to Factory'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppSend}
                        className="btn-whatsapp"
                        title="Send directly over WhatsApp"
                      >
                        <MessageSquare size={16} />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Embed (Jamnagar, Gujarat) */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--accent-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="badge-gold">
                <MapPin size={12} /> Factory Location
              </span>
              <h2 style={{ fontSize: '1.35rem', marginTop: '0.4rem', fontFamily: 'var(--font-serif)' }}>
                Jamnagar, Gujarat, India
              </h2>
            </div>
            <a className="btn-secondary" href={companyInfo.mapUrl} target="_blank" rel="noopener noreferrer">Get Directions on Google Maps</a>
          </div>

          <div style={{ width: '100%', height: '350px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid var(--border-dark)' }}>
            <iframe
              title="Aquahevan Enterprise Jamnagar Location"
              src={companyInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
