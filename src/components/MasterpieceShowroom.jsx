import { avifSources, hardwareSizes, responsiveImage } from '../data/responsiveImages';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { catalogues } from '../data/catalogues';
import { whatsappLink } from '../data/companyData';
import { masterpieceLogoSrcSet, masterpieceLogo } from '../data/masterpieceBrand';
import '../styles/masterpiece-showroom.css';

const hero = '/images/masterpiece/mortise-door-handle-9015.webp';
const catalogue = catalogues.find(({ id }) => id === 'masterpiece');
const tradeMessage = 'Hello Aquahevan Enterprise, I would like to discuss Masterpiece hardware for a trade or project order.';

function QuoteButton({ onInquire, label = 'Request a Quote' }) {
  return (
    <button type="button" className="showroom-button" onClick={(event) => onInquire({
      brand: 'Masterpiece', product: 'Masterpiece Architectural Hardware', inquiryType: 'Project Inquiry',
    }, event.currentTarget)}>
      {label} <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  );
}

export function MasterpieceShowroomHero({ heading, onInquire }) {
  return (
    <header className="masterpiece-showroom-hero showroom-wrap">
      <div>
        <img className="masterpiece-showroom-logo" src={masterpieceLogo} srcSet={masterpieceLogoSrcSet} sizes="clamp(104px, 12vw, 144px)" width="385" height="161" alt="Masterpiece" />
        <h1>{heading || 'Masterpiece Architectural Hardware'}</h1>
        <p>Door furniture, cabinet handles and bathroom details from the Masterpiece catalogue. Explore the range with Aquahevan Enterprise in Jamnagar.</p>
        <div className="showroom-actions">
          <a className="showroom-button" href="#product-catalogue">Explore the collection <ArrowDown size={16} aria-hidden="true" /></a>
          <QuoteButton onInquire={onInquire} label="Trade enquiry" />
        </div>
      </div>
      <figure className="masterpiece-showroom-photo">
        <picture>
          <source type="image/avif" srcSet={avifSources(hero)} sizes={hardwareSizes} />
          <img {...responsiveImage(hero, hardwareSizes)} alt="Masterpiece mortise lever and matching escutcheon on a textured surface" fetchPriority="high" />
        </picture>
        <figcaption>Masterpiece mortise collection · Model 9015</figcaption>
      </figure>
    </header>
  );
}

export function MasterpieceShowroomStory({ onInquire }) {
  return (
    <>
      <section className="masterpiece-showroom-story">
        <div className="showroom-wrap">
          <figure className="masterpiece-showroom-photo">
            <img {...responsiveImage('/images/masterpiece/long-cabinet-handle-8002.webp', 'auto, 46vw')} alt="Masterpiece long cabinet handles arranged in a range of profiles and finishes" width="781" height="546" loading="lazy" />
            <figcaption>Masterpiece long cabinet handle collection · Model 8002</figcaption>
          </figure>
          <div>
            <p className="showroom-kicker">Architectural detailing</p>
            <h2>Hardware that belongs in the room.</h2>
            <p>Pair a door lever with the lines of a joinery scheme, use long pulls to accent cabinet fronts, or carry a consistent hardware palette into the bathroom.</p>
            <p>Check the catalogue details for each model’s listed finishes and sizes. Our team can help confirm the options for your specification.</p>
          </div>
        </div>
      </section>
      <section className="masterpiece-showroom-trade">
        <div className="showroom-wrap">
          <div>
            <p className="showroom-kicker">Trade and project supply</p>
            <h2>Discuss your hardware schedule.</h2>
            <p>We welcome enquiries from architects, interior designers, dealers, distributors, wholesalers and project buyers in India and internationally. Share your model references, quantities, preferred finishes and delivery destination.</p>
          </div>
          <div className="showroom-actions">
            <QuoteButton onInquire={onInquire} />
            <a className="showroom-link" href={whatsappLink(tradeMessage)} target="_blank" rel="noopener noreferrer">WhatsApp enquiry</a>
            <a className="showroom-link" href={catalogue.downloadUrl} target="_blank" rel="noopener noreferrer">
              <Download size={16} aria-hidden="true" /> Download Catalogue
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
