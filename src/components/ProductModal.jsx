import CatalogueThumbnail, { revealCachedCataloguePhoto, revealCataloguePhoto } from './CatalogueThumbnail';
import { responsiveImage } from '../data/responsiveImages';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { companyInfo } from '../data/companyData';
import { showroomImage } from '../data/showroomImages';
import { productEnquiry } from '../data/masterpiece';
import { productsData } from '../data/productsData';
import '../styles/showroom.css';
import { inquiryWhatsAppUrl } from '../utils/inquiryService';

export default function ProductModal({ product: initialProduct, opener, onClose, onInquire, responsivePreview = false }) {
  const [product, setProduct] = useState(initialProduct);
  const [enlarged, setEnlarged] = useState(false);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const titleRef = useRef(null);
  const imageToggle = useRef(null);
  const previousProduct = useRef(initialProduct);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    closeRef.current.focus();
    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  useLayoutEffect(() => {
    if (product === previousProduct.current) return;
    previousProduct.current = product;
    dialogRef.current.scrollTop = 0;
    titleRef.current.focus({ preventScroll: true });
  }, [product]);

  function handleTab(event) {
    if (event.key !== 'Tab') return;
    const stops = [...event.currentTarget.querySelectorAll('button:not(:disabled), a[href]')]
      .filter((element) => element.getClientRects().length);
    const first = stops[0];
    const last = stops.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const image = showroomImage(product);
  const detailImage = responsivePreview && !enlarged
    ? responsiveImage(image, '(max-width: 650px) 76vw, min(46vw, 32rem)', {
      includeOriginal: false,
      keepOriginalSrc: false,
    })
    : { src: image };
  const inquiry = productEnquiry(product);
  const details = [
    ['Collection', product.collection], ['Catalogue name', product.catalogueName],
    ['Model / SKU', [product.sku].flat().filter(Boolean).join(', ')],
    ['Material', product.material], ['Nozzle material', product.nozzleMaterial], ['Shape', product.shape],
    ['Catalogue finishes', product.finishes?.join(', ')], ['Size options', product.size],
  ].filter(([, value]) => Boolean(value));
  const related = productsData.filter((item) => item.id !== product.id && item.brandId === product.brandId && item.category === product.category)
    .sort((a, b) => Number(Boolean(product.collection && b.collection === product.collection)) - Number(Boolean(product.collection && a.collection === product.collection)))
    .slice(0, 3);
  const message = `Hello Aquahevan Enterprise, I am interested in ${inquiry.product} (${inquiry.brand}). Please share current product details and availability.`;

  function cancel(event) {
    event.preventDefault();
    if (enlarged) {
      setEnlarged(false);
      imageToggle.current.focus();
    } else onClose();
  }

  return (
    <dialog ref={dialogRef} className="showroom-dialog" aria-labelledby="product-dialog-title"
      data-enlarged={enlarged || undefined} onCancel={cancel} onKeyDown={handleTab}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) onClose();
      }}>
      <div className="showroom-dialog-head">
        <span className="showroom-kicker" data-brand={product.brandId}>{product.brand}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close modal"><X size={21} aria-hidden="true" /></button>
      </div>
      <div className="showroom-detail">
        <figure className="showroom-detail-figure">
          {responsivePreview ? (
            <div className="catalogue-detail-photo" key={`${product.id}-${enlarged}`}>
              <img {...detailImage} alt={product.imageAlt} decoding="async" fetchPriority="high"
                ref={revealCachedCataloguePhoto} onLoad={revealCataloguePhoto} />
              <CatalogueThumbnail productId={product.id} />
            </div>
          ) : <img {...detailImage} alt={product.imageAlt} decoding="async" />}
          <button ref={imageToggle} className="showroom-link" type="button" aria-pressed={enlarged}
            aria-label={enlarged ? 'Return to product details' : 'Enlarge image'} onClick={() => setEnlarged(!enlarged)}>
            {enlarged ? <ZoomOut size={17} aria-hidden="true" /> : <ZoomIn size={17} aria-hidden="true" />}
            {enlarged ? 'Return to details' : 'Enlarge image'}
          </button>
        </figure>
        <section className="showroom-detail-copy">
          <p className="showroom-kicker">{product.category}</p>
          <h2 id="product-dialog-title" ref={titleRef} tabIndex={-1}>{product.name}</h2>
          <p>{product.description || 'Contact the Aquahevan team to confirm dimensions, finishes and availability for your order.'}</p>
          {product.photoReview && <p className="showroom-review">Please ask our team to confirm that the photo matches the model before ordering.</p>}
          <div className="showroom-actions">
            <button type="button" className="showroom-button" onClick={() => onInquire(inquiry)}>
              Request a Quote <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <a className="showroom-button showroom-button-outline" href={inquiryWhatsAppUrl({ ...inquiry, message })} target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a>
          </div>
          <div className="showroom-actions showroom-direct">
            <a className="showroom-link" href={`${companyInfo.emailUrl}?subject=${encodeURIComponent(`Product inquiry: ${product.name}`)}&body=${encodeURIComponent(message)}`}>Email</a>
            <a className="showroom-link" href={companyInfo.callUrl}>Call</a>
          </div>
          {details.length > 0 && <section className="showroom-specifications">
            <h3>Catalogue specifications</h3>
            <dl>{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </section>}
        </section>
      </div>
      {related.length > 0 && <section className="showroom-related" aria-labelledby="related-product-title">
        <h3 id="related-product-title">Related products</h3>
        <ul>{related.map((item) => <li key={item.id}>
          <button type="button" onClick={() => setProduct(item)}>
            <img {...responsiveImage(showroomImage(item), '3.5rem', { includeOriginal: !responsivePreview, keepOriginalSrc: !responsivePreview })} alt="" loading="lazy" />
            <span>{item.name}</span><ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </li>)}</ul>
      </section>}
    </dialog>
  );
}
