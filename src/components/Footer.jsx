import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { pages } from '../data/pages';
import { masterpieceProductsHref } from '../data/masterpiece';
import { companyInfo } from '../data/companyData';

const InstagramIcon = ({ size = 16, ...props }) => (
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

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div>
            <a className="brand-logo" href={pages.home.path} style={{ marginBottom: '1.25rem' }} title="Aquahevan Enterprise Jamnagar">
              <div className="brand-landscape-badge" style={{ height: '44px', width: '100px' }}>
                <img
                  src="/assets/brand/aquahevan-logo-240.webp"
                  alt=""
                  className="brand-official-logo"
                />
              </div>
              <div>
                <div className="brand-name" style={{ fontSize: '1.15rem' }}>AQUAHEVAN ENTERPRISE</div>
                <div className="brand-subtext">DIRECT MANUFACTURER</div>
              </div>
            </a>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              Manufacturer, wholesaler and retailer of <strong>Aquahevan bathroom fittings</strong> in Jamnagar, Gujarat. Enquire with us about <strong>Masterpiece hardware</strong>.
            </p>
            <a href={pages.contact.path} className="badge-gold">Contact Our Jamnagar Team</a>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              <li>
                <a href={pages.home.path} className="footer-link">
                  Home Overview
                </a>
              </li>
              <li>
                <a href={pages.products.path} className="footer-link">
                  Product Catalog
                </a>
              </li>
              <li><a href={pages.catalogue.path} className="footer-link">Catalogue</a></li>
              <li>
                <a href={pages.about.path} className="footer-link">
                  About Our Factory
                </a>
              </li>
              <li>
                <a href={pages.contact.path} className="footer-link">
                  Contact & Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Dual Brands */}
          <div>
            <h2 className="footer-heading">Brands</h2>
            <ul className="footer-links">
              <li style={{ color: 'var(--accent-champagne)', fontWeight: '600', fontSize: '0.92rem' }}>
                <a href={masterpieceProductsHref} className="footer-link">Masterpiece Collections</a>
              </li>
              <li style={{ fontSize: '0.85rem', color: '#94a3b8', paddingLeft: '0.5rem' }}>
                <a className="footer-link" href={pages.doorHandles.path}>Brass Door Handles</a>
              </li>
              <li style={{ fontSize: '0.85rem', color: '#94a3b8', paddingLeft: '0.5rem' }}>
                <a className="footer-link" href={pages.products.path}>Masterpiece &amp; Aquahevan Catalog</a>
              </li>
              <li style={{ color: 'var(--accent-champagne)', fontWeight: '600', fontSize: '0.92rem', marginTop: '0.75rem' }}>
                AQUAHEVAN
              </li>
              <li style={{ fontSize: '0.85rem', color: '#94a3b8', paddingLeft: '0.5rem' }}>
                <a className="footer-link" href={pages.overheadShowers.path}>Overhead Showers</a>
              </li>
              <li style={{ fontSize: '0.85rem', color: '#94a3b8', paddingLeft: '0.5rem' }}>
                <a className="footer-link" href={pages.healthFaucets.path}>Health Faucets</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Factory Contact */}
          <div>
            <h2 className="footer-heading">Factory & Office</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem', color: '#cbd5e1' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <MapPin size={16} color="var(--accent-champagne)" />
                <a className="footer-link" href={companyInfo.mapUrl} target="_blank" rel="noopener noreferrer">{companyInfo.fullAddress}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Phone size={16} color="var(--accent-champagne)" />
                <a href={companyInfo.callUrl} style={{ color: '#f8fafc' }}>
                  {companyInfo.phoneDisplay} (Vivek Akbari)
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Mail size={16} color="var(--accent-champagne)" />
                <a href={companyInfo.emailUrl} style={{ color: '#f8fafc' }}>
                  {companyInfo.email}
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon whatsapp"
                title="WhatsApp Direct Chat"
                aria-label="WhatsApp Direct Chat"
              >
                <MessageSquare size={16} />
              </a>
              <a
                href={companyInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon instagram"
                title="Follow Aquahevan Enterprise on Instagram"
                aria-label="Instagram Profile"
              >
                <InstagramIcon size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>
            {companyInfo.copyright}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <span style={{ color: '#64748b' }}>Direct Manufacturer Showcase • Jamnagar, Gujarat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
