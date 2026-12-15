import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { buyerGuides } from '../data/buyerGuides';
import { productsData } from '../data/productsData';
import { whatsappLink } from '../data/companyData';
import { masterpieceProductsHref } from '../data/masterpieceBrand';
import { categoryPages, pages } from '../data/pages';
import { MasterpieceShowroomHero, MasterpieceShowroomStory } from '../components/MasterpieceShowroom';
import ProductCard from '../components/ProductCard';
import '../styles/showroom.css';

const bathCategories = ['Overhead Shower', 'Hand Shower', 'Health Faucet', 'Faucets', 'Bathroom Accessories'];
const hardwareCategories = productsData.filter(({ brandId }) => brandId === 'masterpiece').map(({ category }) => category);
const catalogueCategories = {
  ALL: [...new Set(['Door Handles', 'Cabinet Handles', 'Locks', ...bathCategories, ...hardwareCategories])],
  masterpiece: [...new Set(hardwareCategories)],
  aquahevan: bathCategories,
};
const brands = [['ALL', 'All brands'], ['aquahevan', 'Aquahevan'], ['masterpiece', 'Masterpiece']];
const searchableProducts = productsData.map((product) => ({
  product,
  keywords: [
    product.name, product.catalogueName, product.brand, product.category, product.collection,
    product.sku, product.description, product.material, product.nozzleMaterial, product.shape,
    product.finishes, product.size,
  ].flat().join(' ').toLowerCase(),
}));

export default function Products({ page, onQuickView, onInquire }) {
  const [brand, setBrand] = useState('ALL');
  const [category, setCategory] = useState(page.category || 'ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (page === pages.products && new URLSearchParams(window.location.search).get('brand') === 'masterpiece') {
      setBrand('masterpiece');
    }
  }, [page]);

  const showroomRef = useRef(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const showroom = showroomRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        showroom.dataset.entered = '';
        observer.disconnect();
      }
    });
    observer.observe(showroom.querySelector('.showroom-tools'));
    return () => observer.disconnect();
  }, []);

  const masterpieceView = brand === 'masterpiece' || (brand === 'ALL' && page === pages.doorHandles);
  const filtered = useMemo(() => {
    const terms = search.toLowerCase().trim().split(/\s+/);
    return searchableProducts.filter(({ product, keywords }) => (
      (brand === 'ALL' || product.brandId === brand) &&
      (category === 'ALL' || product.category === category) &&
      terms.every((term) => keywords.includes(term))
    )).map(({ product }) => product);
  }, [brand, category, search]);

  const gridRef = useRef(null);
  useEffect(() => {
    if (!gridRef.current) return;
    const images = gridRef.current.querySelectorAll('.showroom-card-image img');
    for (const image of images) {
      image.parentElement.toggleAttribute('data-image-pending', !image.complete || !image.naturalWidth);
    }
    if (!('IntersectionObserver' in window)) return;
    // Keep native lazy loading, but give nearby images a head start and
    // prioritize the visible row when a visitor jumps past earlier rows.
    const near = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.loading = 'eager';
        near.unobserve(target);
      }
    }, { rootMargin: '500px 0px' });
    const visible = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.fetchPriority = isIntersecting ? 'high' : 'auto';
      }
    });
    for (const image of images) {
      if (image.loading === 'lazy') near.observe(image);
      visible.observe(image);
    }
    return () => {
      near.disconnect();
      visible.disconnect();
    };
  }, [filtered]);

  function reset() {
    setSearch('');
    setBrand('ALL');
    setCategory(page.category || 'ALL');
  }

  const guide = buyerGuides[Object.keys(pages).find((key) => pages[key] === page)] || buyerGuides.products;

  return (
    <div className="showroom" ref={showroomRef}>
      {masterpieceView ? <MasterpieceShowroomHero heading={page.heading} onInquire={onInquire} /> : <header className="showroom-intro showroom-wrap">
        <div>
          <p className="showroom-kicker">{page.category ? 'Product collection' : 'Aquahevan Enterprise'}</p>
          <h1>{page.heading || 'The product collections'}</h1>
        </div>
        <p className="showroom-intro-copy">{page.description}</p>
      </header>}
      <nav className="showroom-nav showroom-wrap" aria-label="Product collections">
        {[pages.products, ...categoryPages].map((entry) => (
          <a key={entry.path} href={entry.path} aria-current={page === entry ? 'page' : undefined}>
            {entry.heading || 'All collections'}
          </a>
        ))}
        {page === pages.doorHandles && <a href={masterpieceProductsHref}>All Masterpiece products</a>}
      </nav>
      <section id={masterpieceView ? 'product-catalogue' : undefined} className="showroom-wrap showroom-results" aria-labelledby="showroom-results">
        <div className="showroom-tools">
          <div className="showroom-brands" role="group" aria-label="Filter by brand">
            {brands.map(([id, label]) => (
              <button type="button" key={id} aria-pressed={brand === id} onClick={() => {
                setBrand(id);
                if (!catalogueCategories[id].includes(category)) setCategory('ALL');
              }}>{label}</button>
            ))}
          </div>
          <label className="showroom-field">
            <select aria-label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="ALL">All categories</option>
              {catalogueCategories[brand].map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="showroom-field showroom-search">
            <Search size={16} aria-hidden="true" />
            <span className="visually-hidden">Search products</span>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" />
          </label>
        </div>
        <h2 id="showroom-results" className="visually-hidden">Catalogue results</h2>
        <p className="showroom-count" role="status">{filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
        {filtered.length ? (
          <div className="showroom-grid" ref={gridRef}>
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} eager={!masterpieceView && index < 2} onQuickView={onQuickView} onInquire={onInquire} />
            ))}
          </div>
        ) : (
          <div className="showroom-empty">
            <p>No products match this selection. <a href={pages.contact.path}>Ask us about availability.</a></p>
            <button type="button" className="showroom-link" onClick={reset}>Reset filters</button>
          </div>
        )}
      </section>
      <section className="showroom-wrap showroom-buyer-guide" aria-labelledby="buyer-guide-heading">
        <div>
          <h2 id="buyer-guide-heading">{guide.heading}</h2>
          <p>{guide.introduction}</p>
          <a className="showroom-link" href={pages.catalogue.path}>Find the appropriate catalogue</a>
        </div>
        <div>
          {guide.sections.map((section) => <section key={section.heading}>
            <h3>{section.heading}</h3>
            <p>{section.text}</p>
          </section>)}
          <a className="showroom-link" href={pages.contact.path}>Discuss your shortlist</a>
        </div>
      </section>
      {masterpieceView ? <MasterpieceShowroomStory onInquire={onInquire} /> : <section className="showroom-trade">
        <div className="showroom-wrap">
          <div>
            <h2>Specify for your project</h2>
            <p>Ask our Jamnagar team about finishes, quantities and ordering for your project.</p>
          </div>
          <div className="showroom-actions">
            <button className="showroom-button" type="button" onClick={(event) => onInquire({ brand: 'General Inquiry', product: 'Custom Batch Specifications' }, event.currentTarget)}>
              Request Custom Specs <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <a className="showroom-link" href={whatsappLink('Hello Aquahevan Enterprise, I am interested in finishes and bulk orders.')} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
          </div>
        </div>
      </section>}
    </div>
  );
}
