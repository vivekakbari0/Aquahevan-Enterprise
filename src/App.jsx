import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import ErrorPage from './pages/ErrorPage';
import { pages } from './data/pages';

const ProductModal = lazy(() => import('./components/ProductModal'));
const InquiryModal = lazy(() => import('./components/InquiryModal'));
const AdminInquiries = lazy(() => import('./components/AdminInquiries'));

export default function App({ page }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [inquiryData, setInquiryData] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [serverError, setServerError] = useState(null);
  const activePage = page.category ? 'products' : Object.keys(pages).find((key) => pages[key] === page);

  useEffect(() => {
    const handleLegacyAction = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#admin') setAdminOpen(true);
      if (hash === '#error' || hash === '#500') setServerError({});
    };

    handleLegacyAction();
    window.addEventListener('hashchange', handleLegacyAction);
    return () => window.removeEventListener('hashchange', handleLegacyAction);
  }, []);

  const openInquiry = (data = { brand: 'General Inquiry', product: 'General Inquiry' }) => {
    setInquiryData(data);
  };

  const showServerError = (error = {}) => {
    setInquiryData(null);
    setAdminOpen(false);
    setServerError(error);
    window.scrollTo(0, 0);
  };

  const goHome = () => window.location.assign('/');
  const productActions = { onQuickView: setSelectedProduct, onInquire: openInquiry };

  return (
    <div className="app-root">
      <Navbar activePage={activePage} onOpenInquiry={openInquiry} />

      <main className="main-content">
        {serverError ? (
          <ErrorPage
            errorCode={serverError.code || '500'}
            errorTitle={serverError.title || 'Server Connection Interrupted'}
            errorMessage={serverError.message || 'The inquiry service is temporarily unavailable.'}
            technicalDetails={serverError.details || serverError}
            onRetry={goHome}
            onGoHome={goHome}
          />
        ) : page.noindex ? (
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
            {activePage === 'home' && <Home {...productActions} />}
            {activePage === 'products' && <Products page={page} {...productActions} />}
            {activePage === 'about' && <About onInquire={openInquiry} />}
            {activePage === 'contact' && <Contact />}
          </>
        )}
      </main>

      {!serverError && <Footer />}
      <WhatsAppFloating />

      <Suspense fallback={null}>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onInquire={(data) => {
              setSelectedProduct(null);
              openInquiry(data);
            }}
          />
        )}
        {inquiryData && <InquiryModal initialData={inquiryData} onClose={() => setInquiryData(null)} />}
        {adminOpen && <AdminInquiries onClose={() => setAdminOpen(false)} onTriggerServerError={showServerError} />}
      </Suspense>
    </div>
  );
}
