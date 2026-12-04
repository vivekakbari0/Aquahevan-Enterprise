import { useState } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { pages } from '../data/pages';
import { companyInfo } from '../data/companyData';

export default function Navbar({ activePage, isProductDetail, onOpenInquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'masterpiece', label: 'Masterpiece' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const activeLocation = isProductDetail ? "location" : "page";

  return (
    <>
      <header className="navbar-wrapper">
        <div className="container navbar-container">
          {/* Official Registered Brand Logo (Landscape Badge) */}
          <a className="brand-logo" href={pages.home.path} title="Aquahevan Enterprise Jamnagar">
            <div className="brand-landscape-badge">
              <img
                src="/assets/brand/aquahevan-logo-240.webp"
                alt=""
                className="brand-official-logo"
              />
            </div>
            <div>
              <div className="brand-name">AQUAHEVAN ENTERPRISE</div>
            </div>
          </a>

          {/* Right Navigation & Actions Cluster */}
          <div className="nav-right-cluster">
            {/* Desktop Navigation Links */}
            <nav className="desktop-nav" aria-label="Main navigation">
              <ul className="nav-links">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={pages[item.id].path}
                      className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                      aria-current={activePage === item.id ? activeLocation : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Action CTAs */}
            <div className="nav-actions">
              <button
                type="button"
                className="btn-secondary nav-catalog-btn"
                onClick={() => onOpenInquiry({ brand: 'General Inquiry', product: 'Factory Direct Catalog' })}
              >
                <span>Request Catalog</span>
                <ArrowUpRight size={14} />
              </button>
              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Navigation"
                aria-expanded={mobileMenuOpen}
                aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
              >
                {mobileMenuOpen ? <X size={26} color="var(--accent-champagne)" /> : <Menu size={26} color="var(--accent-champagne)" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="mobile-drawer" aria-label="Mobile navigation">
          <div style={{ marginBottom: '1rem' }}>
            <span className="badge-gold">Aquahevan Enterprise</span>
          </div>

          {navItems.map((item) => (
            <a
              href={pages[item.id].path}
              key={item.id}
              className={`mobile-nav-link ${activePage === item.id ? 'active' : ''}`}
              aria-current={activePage === item.id ? activeLocation : undefined}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={18} color="var(--accent-champagne)" />
            </a>
          ))}

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a
              href={companyInfo.callUrl}
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Phone size={16} />
              <span>Call: {companyInfo.phoneDisplay}</span>
            </a>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry({ brand: 'General Inquiry', product: 'General Inquiry' });
              }}
            >
              <span>Direct Factory Inquiry</span>
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
