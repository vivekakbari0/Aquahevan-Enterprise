import { MessageSquare, Send } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { whatsappLink } from '../data/companyData';
import { categoryAnchor, masterpieceCategories, masterpieceLogo, masterpieceProducts } from '../data/masterpiece';
import { pages } from '../data/pages';

export function MasterpieceBreadcrumbs({ product }) {
  return (
    <nav className="catalogue-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href={pages.home.path}>Home</a></li>
        <li>{product ? <a href={pages.masterpiece.path}>Masterpiece</a> : <span aria-current="page">Masterpiece</span>}</li>
        {product && <li><span aria-current="page">{product.name}</span></li>}
      </ol>
    </nav>
  );
}

export default function Masterpiece({ onInquire, onQuickView }) {
  const inquiry = (type) => onInquire({ brand: 'Masterpiece', product: 'Masterpiece catalogue', inquiryType: type });
  return (
    <div className="page-wrapper masterpiece-page">
      <div className="container"><MasterpieceBreadcrumbs /></div>
      <section className="masterpiece-hero">
        <div className="container masterpiece-intro">
          <img className="masterpiece-logo" src={masterpieceLogo} alt="Masterpiece" width="385" height="161" />
          <h1>Masterpiece <span className="text-gold-gradient">Hardware &amp; Bathroom Accessories</span></h1>
          <p>
            Discover Masterpiece architectural hardware and bathroom accessories, from designer door handles
            and cabinet fittings to towel racks and soap dishes. The brand traces its roots to Jamnagar’s
            metalworking artisans and marks 42 years of legacy in its 2025 catalogue.
          </p>
          <p>
            Selected collections feature Gold and Rose Gold PVD, Chrome and Z Black. Check individual
            designs for their listed finishes. Aquahevan Enterprise handles retail, wholesale and project
            enquiries in Jamnagar.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" type="button" onClick={() => inquiry('Retail Inquiry')}>Retail Enquiry</button>
            <button className="btn-secondary" type="button" onClick={() => inquiry('Wholesale Inquiry')}>Wholesale Enquiry</button>
            <button className="btn-secondary" type="button" onClick={() => inquiry('Project Inquiry')}>Project Enquiry</button>
          </div>
        </div>
      </section>

      <div className="container">
        <nav className="masterpiece-category-nav" aria-label="Masterpiece categories">
          <ul>
            {masterpieceCategories.map((category) => (
              <li key={category}><a className="filter-chip" href={`#${categoryAnchor(category)}`}>{category}</a></li>
            ))}
          </ul>
        </nav>
        {masterpieceCategories.map((category) => (
          <section className="masterpiece-collection" key={category} id={categoryAnchor(category)}>
            <h2>{category}</h2>
            <div className="products-grid">
              {masterpieceProducts.filter((product) => product.category === category).map((product) => (
                <ProductCard key={product.id} product={product} onInquire={onInquire} onQuickView={onQuickView} />
              ))}
            </div>
          </section>
        ))}
        <section className="masterpiece-collection">
          <h2>Plan Your Hardware Order</h2>
          <p>Share your model numbers, finishes and quantities with Aquahevan Enterprise.</p>
          <div className="hero-actions">
            <a href={pages.contact.path} className="btn-secondary"><Send size={15} /> Contact Aquahevan</a>
            <a className="btn-whatsapp" href={whatsappLink('Hello Aquahevan Enterprise, I am interested in Masterpiece hardware.')} target="_blank" rel="noopener noreferrer">
              <MessageSquare size={15} /> Enquire on WhatsApp
            </a>
            <a className="btn-secondary" href={pages.products.path}>Browse the Full Website Catalog</a>
          </div>
        </section>
      </div>
    </div>
  );
}
