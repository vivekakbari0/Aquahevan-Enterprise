import { lazy, Suspense, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Masterpiece from './pages/Masterpiece';
import MasterpieceProduct from './pages/MasterpieceProduct';
import { pages } from './data/pages';

const ProductModal = lazy(() => import('./components/ProductModal'));
const InquiryModal = lazy(() => import('./components/InquiryModal'));

export default function App({ page }) {
  const [quickView, setQuickView] = useState(null);
  const [inquiryData, setInquiryData] = useState(null);
  const activePage = page.product ? 'masterpiece' : page.category ? 'products' : Object.keys(pages).find((key) => pages[key] === page);

  const openInquiry = (data = { brand: 'General Inquiry', product: 'General Inquiry' }) => {
    setInquiryData(data);
  };

  const productActions = {
    onQuickView: (product, opener) => setQuickView({ product, opener }),
    onInquire: openInquiry,
  };

  return (
    <div className="app-root">
      <Navbar activePage={activePage} isProductDetail={Boolean(page.product)} onOpenInquiry={openInquiry} />

      <main className="main-content">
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
            {activePage === 'home' && <Home {...productActions} />}
            {activePage === 'products' && <Products page={page} {...productActions} />}
            {activePage === 'about' && <About onInquire={openInquiry} />}
            {activePage === 'contact' && <Contact />}
            {page.kind === 'masterpiece' && <Masterpiece {...productActions} />}
            {page.kind === 'masterpiece-product' && <MasterpieceProduct product={page.product} onInquire={openInquiry} />}
          </>
        )}
      </main>

      <Footer />
      <WhatsAppFloating />

      <Suspense fallback={null}>
        {quickView && (
          <ProductModal
            product={quickView.product}
            opener={quickView.opener}
            onClose={() => setQuickView(null)}
            onInquire={(data) => {
              setQuickView(null);
              openInquiry(data);
            }}
          />
        )}
        {inquiryData && <InquiryModal initialData={inquiryData} onClose={() => setInquiryData(null)} />}
      </Suspense>
    </div>
  );
}
