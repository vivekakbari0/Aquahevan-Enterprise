import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Menu, X, Phone, ArrowUpRight, MessageSquare } from 'lucide-react';
import { pages } from '../data/pages';
import { companyInfo } from '../data/companyData';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activePage, mobileMenuOpen, setMobileMenuOpen, onOpenInquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const isHome = activePage === 'home';
  const drawerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isHome) return;
    const update = () => {
      if (document.body.style.position !== 'fixed') setScrolled(window.scrollY > 32);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [isHome]);

  useLayoutEffect(() => {
    if (mobileMenuOpen) drawerRef.current.querySelector('a').focus({ preventScroll: true });
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 1150px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    closeOnDesktop();
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  function closeMenu() {
    toggleRef.current?.focus({ preventScroll: true });
    setMobileMenuOpen(false);
  }

  function handleNavigation(event) {
    if (!mobileMenuOpen || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // Release the drawer's scroll lock before native navigation can save this document for Back.
    flushSync(() => setMobileMenuOpen(false));
  }

  function handleMenuKeys(event) {
    if (!mobileMenuOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== 'Tab') return;

    const items = drawerRef.current.querySelectorAll('a[href], button');
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (active === toggleRef.current) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if ((event.shiftKey && active === first) || (!event.shiftKey && active === last)) {
      event.preventDefault();
      toggleRef.current.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <header className={`navbar-wrapper editorial-header${isHome && !scrolled && !mobileMenuOpen ? ' editorial-header-clear' : ''}`}>
        <div className="container navbar-container">
          {/* Official Registered Brand Logo (Landscape Badge) */}
          <a className="brand-logo" href={pages.home.path} aria-label="Aquahevan Enterprise home" onClick={handleNavigation}>
            <div className="brand-landscape-badge">
              <img
                src="/assets/brand/aquahevan-logo-240.webp"
                alt=""
                className="brand-official-logo"
              />
            </div>
            <span className="brand-name">Aquahevan Enterprise</span>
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
                      aria-current={activePage === item.id ? "page" : undefined}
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
                onClick={(event) => onOpenInquiry({ brand: 'General Inquiry', product: 'Request a Quote', inquiryType: 'General Inquiry' }, event.currentTarget)}
              >
                <span>Request a Quote</span>
                <ArrowUpRight size={14} />
              </button>
              <a className="editorial-header-chat" href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                <MessageSquare size={19} aria-hidden="true" />
              </a>
              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                className="mobile-menu-btn"
                ref={toggleRef}
                onClick={() => mobileMenuOpen ? closeMenu() : setMobileMenuOpen(true)}
                onKeyDown={handleMenuKeys}
                aria-label="Toggle Navigation"
                aria-expanded={mobileMenuOpen}
                aria-controls={mobileMenuOpen ? "mobile-navigation" : undefined}
              >
                {mobileMenuOpen ? <X size={26} color="var(--accent-champagne)" aria-hidden="true" /> : <Menu size={26} color="var(--accent-champagne)" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-drawer editorial-drawer"
          aria-label="Mobile navigation"
          ref={drawerRef}
          onKeyDown={handleMenuKeys}
        >
          <div className="container mobile-drawer-inner">
            <ul className="mobile-nav-items">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={pages[item.id].path}
                    className={`mobile-nav-link ${activePage === item.id ? 'active' : ''}`}
                    onClick={handleNavigation}
                    aria-current={activePage === item.id ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-nav-actions">
              <a href={companyInfo.callUrl} className="btn-secondary">
                <Phone size={16} aria-hidden="true" />
                <span>Call: {companyInfo.phoneDisplay}</span>
              </a>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry({ brand: 'General Inquiry', product: 'Request a Quote', inquiryType: 'General Inquiry' }, toggleRef.current);
                }}
              >
                <span>Request a Quote</span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
