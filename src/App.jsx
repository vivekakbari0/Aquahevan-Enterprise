import { lazy, Suspense, useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { pages } from './data/pages';
import { usePageScrollLock } from './utils/usePageScrollLock';

const MasterpieceProfile = lazy(() => import('./components/MasterpieceProfile'));
const ProductModal = lazy(() => import('./components/ProductModal'));
const InquiryModal = lazy(() => import('./components/InquiryModal'));

export default function App({ page, Page, ProductDetails = ProductModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [brandProfile, setBrandProfile] = useState(null);
  const [inquiryData, setInquiryData] = useState(null);
  const overlayOpen = Boolean(mobileMenuOpen || quickView || brandProfile || inquiryData);
  usePageScrollLock(overlayOpen);

  const activePage = page.category ? 'products' : Object.keys(pages).find((key) => pages[key] === page);

  const openInquiry = useCallback((data = { brand: 'General Inquiry', product: 'General Inquiry' }, opener = document.activeElement) => {
    setInquiryData({ data, opener });
  }, []);

  const openQuickView = useCallback((product, opener) => setQuickView({ product, opener }), []);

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
          <Page page={page} onQuickView={openQuickView} onInquire={openInquiry} onOpenMasterpiece={setBrandProfile}
            motionPaused={overlayOpen} manufacturing={activePage === 'manufacturing'} />
        )}
      </main>

      <Footer />

      <Suspense fallback={null}>
        {brandProfile && <MasterpieceProfile opener={brandProfile} onClose={() => setBrandProfile(null)} />}
        {quickView && (
          <ProductDetails
            responsivePreview={activePage === 'home' || ProductDetails !== ProductModal}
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
