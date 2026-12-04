import { useState } from 'react';
import { productsData } from '../data/productsData';
import { masterpieceCategories, masterpieceProducts } from '../data/masterpiece';
import { whatsappLink } from '../data/companyData';
import { categoryPages, pages } from '../data/pages';
import ProductCard from '../components/ProductCard';

const allProducts = [...productsData, ...masterpieceProducts];
const aquahevanCategories = ['Overhead Shower', 'Hand Shower', 'Health Faucet', 'Faucets', 'Bathroom Accessories'];
const brandCategories = ['Door Handles', 'Cabinet Handles', 'Locks', ...masterpieceCategories];
const catalogueCategories = {
  ALL: [...new Set(['Door Handles', 'Cabinet Handles', 'Locks', ...aquahevanCategories, ...masterpieceCategories])],
  masterpiece: [...new Set(brandCategories)],
  aquahevan: aquahevanCategories,
};

export default function Products({ page, onQuickView, onInquire }) {
  const [selectedBrand, setSelectedBrand] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState(page.category || 'ALL');

  // Filter logic
  const filteredProducts = allProducts.filter((product) => {
    const matchesBrand =
      selectedBrand === 'ALL' || product.brandId === selectedBrand;

    const matchesCategory =
      selectedCategory === 'ALL' || product.category === selectedCategory;

    return matchesBrand && matchesCategory;
  });

  return (
    <div className="page-wrapper">
      {/* Product Catalog Banner */}
      <section style={{ padding: '3.5rem 0 2.5rem 0', textAlign: 'center', background: 'radial-gradient(ellipse at top, rgba(222, 211, 196, 0.08) 0%, transparent 60%)' }}>
        <div className="container">
          <span className="badge-gold">Architectural Specification Showcase</span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', marginTop: '0.85rem', marginBottom: '1rem' }}>
            {page.heading ? (
              <span className="text-gold-gradient">{page.heading}</span>
            ) : (
              <>The <span className="text-gold-gradient">Masterpiece</span> &amp; <span style={{ color: '#72b3d8' }}>Aquahevan</span> Catalog</>
            )}
          </h1>
          <div className="gold-divider gold-divider-center"></div>
          <p style={{ maxWidth: '720px', margin: '0 auto 2rem auto', color: '#cbd5e1', fontSize: '1.05rem', lineHeight: 1.7 }}>
            {page.description}
          </p>

          <p><a className="category-pill" href={pages.masterpiece.path}>Explore Masterpiece Collections</a></p>
          <div style={{ display: 'inline-flex', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--accent-border)', padding: '0.5rem 1.25rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem', color: 'var(--accent-champagne-light)', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span>Jamnagar Product Catalog</span>
            <span>•</span>
            <span>Wholesale Inquiries</span>
            <span>•</span>
            <span>Retail Inquiries</span>
          </div>
        </div>
      </section>

      {/* Catalog Filter Controls */}
      <section className="container" style={{ marginBottom: '3.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {/* Main Brand Selector Toggle */}
          <div className="brand-toggle-bar">
            <button
              type="button"
              aria-pressed={selectedBrand === 'ALL'}
              className={`brand-toggle-btn ${selectedBrand === 'ALL' ? 'active' : ''}`}
              onClick={() => {
                setSelectedBrand('ALL');
                setSelectedCategory('ALL');
              }}
            >
              All Brands ({allProducts.length})
            </button>
            <button
              type="button"
              aria-pressed={selectedBrand === 'masterpiece'}
              className={`brand-toggle-btn ${selectedBrand === 'masterpiece' ? 'active' : ''}`}
              onClick={() => {
                setSelectedBrand('masterpiece');
                setSelectedCategory('ALL');
              }}
            >
              Masterpiece
            </button>
            <button
              type="button"
              aria-pressed={selectedBrand === 'aquahevan'}
              className={`brand-toggle-btn ${selectedBrand === 'aquahevan' ? 'active' : ''}`}
              onClick={() => {
                setSelectedBrand('aquahevan');
                setSelectedCategory('ALL');
              }}
            >
              Aquahevan (Bath Solutions)
            </button>
          </div>

          {/* Subcategory Filter Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem' }}>
            {['ALL', ...catalogueCategories[selectedBrand]].map((category) => {
              const categoryPage = category === 'ALL'
                ? pages.products
                : categoryPages.find((entry) => entry.category === category);
              const isSelected = selectedCategory === category;
              const label = category === 'ALL' ? 'All Categories' : categoryPage?.heading || category;
              const className = `filter-chip ${isSelected ? 'active' : ''}`;

              if (categoryPage && selectedBrand === 'ALL') {
                return (
                  <a key={category} className={className} href={categoryPage.path}
                    aria-current={page === categoryPage && isSelected ? 'page' : undefined}>
                    {label}
                  </a>
                );
              }

              return (
                <button key={category} type="button" className={className}
                  aria-pressed={isSelected} onClick={() => setSelectedCategory(category)}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <h2 className="visually-hidden">Catalog results</h2>
        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-dark)' }}>
            <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>
              No products are listed for this selection. <a href={pages.contact.path}>Ask us about availability.</a>
            </p>
            <button
              type="button"
              className="btn-secondary"
              style={{ marginTop: '1.5rem' }}
              onClick={() => {
                setSelectedBrand('ALL');
                setSelectedCategory('ALL');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                eager={index === 0}
                onQuickView={onQuickView}
                onInquire={onInquire}
              />
            ))}
          </div>
        )}
      </section>

      {/* Custom Batch Supply CTA */}
      <section style={{ background: 'rgba(13, 16, 23, 0.75)', padding: '4rem 0', borderTop: '1px solid var(--border-dark)', borderBottom: '1px solid var(--border-dark)' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ maxWidth: '650px' }}>
            <span className="badge-gold">Custom Manufacturing & Dealerships</span>
            <h2 style={{ fontSize: '1.8rem', marginTop: '0.5rem', marginBottom: '0.75rem', fontFamily: 'var(--font-serif)' }}>
              Need Custom Finishes or Bulk Project Specifications?
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.6 }}>
              Ask our Jamnagar team about available finishes, bathroom fittings or brass hardware for your project. You can also <a href={pages.contact.path}>contact us</a> for wholesale and retail inquiries.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onInquire({ brand: 'General Inquiry', product: 'Custom Batch Specifications' })}
            >
              <span>Request Custom Specs</span>
            </button>

            <a
              href={whatsappLink('Hello Aquahevan Enterprise, I am interested in finishes and bulk orders.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
