import { MessageSquare, Send } from 'lucide-react';
import { whatsappLink } from '../data/companyData';
import { catalogueLabel, categoryAnchor, masterpieceInquiry, masterpieceProducts } from '../data/masterpiece';
import { pages } from '../data/pages';
import { MasterpieceBreadcrumbs } from './Masterpiece';

export default function MasterpieceProduct({ product, onInquire }) {
  const inquiry = masterpieceInquiry(product);
  const related = masterpieceProducts.filter((entry) => entry.path !== product.path && entry.category === product.category);
  const sameCollection = related.filter((entry) => entry.collection === product.collection);
  const suggested = [...sameCollection, ...related.filter((entry) => entry.collection !== product.collection)].slice(0, 4);
  const specs = [
    ['Brand', product.brand],
    ['Category', product.category],
    ...(product.collection !== product.category ? [['Collection', product.collection]] : []),
    ['Catalogue name', product.catalogueName],
    ['Model / SKU', [product.sku].flat().filter(Boolean).join(', ')],
    ['Material', product.material],
    ['Catalogue finishes', product.finishes?.join(', ')],
    ['Dimensions / size options', product.size],
    ['Catalogue reference', `Masterpiece 2025 catalogue, PDF page ${product.page}`],
  ];

  return (
    <article className="container masterpiece-detail">
      <MasterpieceBreadcrumbs product={product} />
      <div className="masterpiece-detail-grid">
        <img className="masterpiece-detail-image" src={product.image} alt={product.imageAlt} width={product.imageWidth} height={product.imageHeight} fetchPriority="high" decoding="async" />
        <div>
          <a className="category-pill" href={`${pages.masterpiece.path}#${categoryAnchor(product.category)}`}>{product.collection}</a>
          <h1>{catalogueLabel(product)}</h1>
          <p>{product.description}</p>
          <h2>Catalogue Details</h2>
          <dl className="masterpiece-specifications">
            {specs.filter(([, value]) => value).map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <div className="hero-actions">
            <button className="btn-primary" type="button" onClick={() => onInquire(inquiry)}>
              <Send size={15} /> Enquire for Price
            </button>
            <a className="btn-whatsapp" href={whatsappLink(`Hello Aquahevan Enterprise, please share pricing and ordering details for Masterpiece ${inquiry.product}.`)} target="_blank" rel="noopener noreferrer">
              <MessageSquare size={15} /> Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
      {suggested.length > 0 && (
        <section className="masterpiece-collection">
          <h2>Related Masterpiece Designs</h2>
          <ul className="masterpiece-related">
            {suggested.map((entry) => <li key={entry.id}><a href={entry.path}>{entry.name}{entry.collection !== entry.category && ` · ${entry.collection}`}</a></li>)}
          </ul>
        </section>
      )}
      <p><a href={pages.masterpiece.path}>Browse all Masterpiece collections</a></p>
    </article>
  );
}
