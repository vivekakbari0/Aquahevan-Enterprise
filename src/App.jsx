import { lazy, Suspense, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MasterpieceProfile from './components/MasterpieceProfile';
import WhatsAppFloating from './components/WhatsAppFloating';
import Home from './pages/Home';
import Products from './pages/Products';
import Catalogue from './pages/Catalogue';
import About from './pages/About';
import Contact from './pages/Contact';
import { pages } from './data/pages';
import { usePageScrollLock } from './utils/usePageScrollLock';

const ProductModal = lazy(() => import('./components/ProductModal'));
const InquiryModal = lazy(() => import('./components/InquiryModal'));

export default function App({ page }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [brandProfile, setBrandProfile] = useState(null);
  const [inquiryData, setInquiryData] = useState(null);
  const overlayOpen = Boolean(mobileMenuOpen || quickView || brandProfile || inquiryData);
  usePageScrollLock(overlayOpen);

  const activePage = page.category ? 'products' : Object.keys(pages).find((key) => pages[key] === page);

  const openInquiry = (data = { brand: 'General Inquiry', product: 'General Inquiry' }, opener = document.activeElement) => {
    setInquiryData({ data, opener });
  };

  const productActions = {
    onQuickView: (product, opener) => setQuickView({ product, opener }),
    onInquire: openInquiry,
  };

  return (
    <div className="app-root">
      <Navbar
        activePage={activePage}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenInquiry={openInquiry}
      />

      <main className={`main-content${activePage === 'home' ? ' editorial-main' : ''}`}>
        {page.noindex ? (
          <section className="container section-spacing">
            <h1>Page Not Found</h1>
            <p>Browse the catalog or contact Aquahevan Enterprise for help.</p>
            <div className="hero-actions">
              <a className="btn-primary" href={pages.products.path}>Browse Products</a>
              <a className="btn-secondary" href={pages.contact.path}>Contact Us</a>
            </div>
          </section>
        ) : (
          <>
            {activePage === 'home' && <Home {...productActions} onOpenMasterpiece={setBrandProfile} motionPaused={overlayOpen} />}
            {activePage === 'products' && <Products page={page} {...productActions} />}
            {activePage === 'catalogue' && <Catalogue />}
            {(activePage === 'about' || activePage === 'manufacturing') && <About onInquire={openInquiry} manufacturing={activePage === 'manufacturing'} />}
            {activePage === 'contact' && <Contact />}
          </>
        )}
      </main>

      <Footer />
      <WhatsAppFloating />

      {brandProfile && <MasterpieceProfile opener={brandProfile} onClose={() => setBrandProfile(null)} />}

      <Suspense fallback={null}>
        {quickView && (
          <ProductModal
            product={quickView.product}
            opener={quickView.opener}
            onClose={() => setQuickView(null)}
            onInquire={(data) => {
              setQuickView(null);
              openInquiry(data, quickView.opener);
            }}
          />
        )}
        {inquiryData && <InquiryModal initialData={inquiryData.data} opener={inquiryData.opener} onClose={() => setInquiryData(null)} />}
      </Suspense>
    </div>
  );
}
