import { ArrowUpRight } from 'lucide-react';
import { companyInfo, whatsappLink } from '../data/companyData';
import { masterpieceLogoSrcSet, masterpieceLogo, masterpieceProductsHref } from '../data/masterpieceBrand';
import { pages } from '../data/pages';
import '../styles/corporate.css';

const audiences = [
  ['Wholesalers', 'Share the product categories, model references and quantities you are considering.'],
  ['Distributors and dealers', 'Discuss range selection and the commercial terms that suit your business.'],
  ['Retailers', 'Ask about available models, finishes and quantities for your showroom.'],
  ['Architects and interior designers', 'Send a schedule or shortlist so we can discuss dimensions, finish options and installation details.'],
  ['Project buyers', 'Tell us the quantities, project stage, delivery location and target dates.'],
  ['International buyers', 'Include your destination, product requirements and any documentation you need us to review.'],
];

function TradeButton({ onInquire, label, product }) {
  return (
    <button type="button" className="corporate-button" onClick={(event) => onInquire({
      brand: 'General Inquiry', product, inquiryType: 'Project Inquiry',
    }, event.currentTarget)}>
      {label} <ArrowUpRight size={17} aria-hidden="true" />
    </button>
  );
}

export default function About({ onInquire, manufacturing = false }) {
  const topic = manufacturing ? 'Manufacturing & Trade Supply' : 'Company & Trade Enquiry';
  return (
    <div className="corporate">
      <div className="corporate-shell">
        <nav className="corporate-nav" aria-label="Company">
          <a href={pages.about.path} aria-current={!manufacturing ? 'page' : undefined}>About us</a>
          <a href={pages.manufacturing.path} aria-current={manufacturing ? 'page' : undefined}>Manufacturing</a>
        </nav>
        <header className="corporate-hero">
          <div className="corporate-intro">
            <p className="corporate-kicker">Jamnagar, Gujarat · India</p>
            <h1>{manufacturing ? <>Bathroom fittings.<br /><em>Made in Jamnagar.</em></> : <>About Aquahevan <em>Enterprise.</em></>}</h1>
            <p>{manufacturing
              ? 'Aquahevan Enterprise manufactures bathroom fittings in Dared, Jamnagar. Discuss showers, plumbing accessories and hardware for your range or project with our team.'
              : 'Aquahevan Enterprise is a bathroom fittings manufacturer based in Dared, Jamnagar.'}</p>
            <div className="corporate-actions">
              <TradeButton onInquire={onInquire} product={topic} label={manufacturing ? 'Start a trade enquiry' : 'Talk to our team'} />
              <a className="corporate-link" href={manufacturing ? '#capabilities' : pages.manufacturing.path}>
                {manufacturing ? 'View capabilities' : 'Explore manufacturing'}
              </a>
            </div>
          </div>
          <figure className="corporate-photo corporate-hero-photo">
            <img src={manufacturing ? '/assets/editorial/aquavortex-isolated-768.webp' : '/assets/editorial/aquaround-isolated-720.webp'}
              alt={manufacturing ? 'ORESA AquaVortex square overhead shower in chrome finish' : 'ORESA AquaRound overhead shower with concentric spray outlets'}
              width="768" height="768" fetchPriority="high" />
            <figcaption>{manufacturing ? 'AquaVortex' : 'AquaRound'} · ORESA overhead shower</figcaption>
          </figure>
        </header>
      </div>

      {manufacturing ? <section className="corporate-ivory" id="capabilities">
        <div className="corporate-shell corporate-section corporate-columns">
          <header>
            <p className="corporate-kicker">Manufacturing and supply</p>
            <h2>One enquiry. Two distinct product ranges.</h2>
            <p>We confirm the source, specification and available options for the model you are considering.</p>
          </header>
          <div className="corporate-lines">
            <section>
              <img className="corporate-mark" src="/assets/brand/oresa-logo.webp" alt="ORESA" width="96" height="48" loading="lazy" />
              <h3>In-house manufacturing</h3>
              <p>Aquahevan Enterprise manufactures bathroom fittings in Jamnagar. Its ORESA range includes overhead showers, hand showers, health faucets and plumbing accessories. Ask us about the manufacturing source and details for individual models.</p>
              <a className="corporate-link" href={pages.products.path}>Browse ORESA products <ArrowUpRight size={15} aria-hidden="true" /></a>
            </section>
            <section>
              <img className="corporate-mark" src={masterpieceLogo} srcSet={masterpieceLogoSrcSet} sizes="96px" alt="Masterpiece" width="96" height="48" loading="lazy" />
              <h3>Architectural and brass hardware</h3>
              <p>Masterpiece is a separate brand in our supply portfolio. Enquire about architectural hardware, brass door fittings and bathroom accessories from its collection.</p>
              <a className="corporate-link" href={masterpieceProductsHref}>Browse Masterpiece products <ArrowUpRight size={15} aria-hidden="true" /></a>
            </section>
          </div>
        </div>
      </section> : <section className="corporate-ivory" id="capabilities" aria-labelledby="company-profile">
        <div className="corporate-shell corporate-section corporate-columns">
          <header>
            <h2 id="company-profile">Manufacturing and supply.</h2>
            <p>We welcome domestic and international enquiries from wholesalers, distributors, dealers, retailers, architects, interior designers and project buyers.</p>
          </header>
          <div className="corporate-profile-copy">
            <p>ORESA is the official bathroom fittings brand of Aquahevan Enterprise. The range includes overhead showers, hand showers, health faucets and plumbing accessories. Our existing Waterweg catalogue remains available.</p>
            <p>We separately supply Masterpiece architectural hardware, brass door fittings and bathroom accessories. Ask our team to confirm the manufacturing source and specifications for individual models.</p>
            <div className="corporate-actions">
              <a className="corporate-link" href={pages.products.path}>Browse ORESA products <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a className="corporate-link" href={masterpieceProductsHref}>Browse Masterpiece products <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>}

      {manufacturing && <section className="corporate-shell corporate-section corporate-quality">
        <figure className="corporate-photo corporate-detail-photo">
          <img src="/assets/editorial/aquaround-isolated-720.webp" alt="Close view of the AquaRound shower face and spray outlets" width="720" height="720" loading="lazy" />
          <figcaption>AquaRound · Shower face and spray outlet detail</figcaption>
        </figure>
        <div>
          <p className="corporate-kicker">Quality and craftsmanship</p>
          <h2>Look closely at the details.</h2>
          <p>From the shape of a shower face to the position of its outlets, the details inform how a fitting looks and fits. Send us the model reference so we can discuss the material, finish and dimensions that apply to it.</p>
          <a className="corporate-link" href={pages.overheadShowers.path}>Explore overhead showers <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </section>}

      {manufacturing && <section className="corporate-shell corporate-section" aria-labelledby="quotation-preparation">
        <p className="corporate-kicker">Prepare your enquiry</p>
        <h2 id="quotation-preparation">A clear brief starts with the model.</h2>
        <p>Share the information below so we can discuss sourcing and the details that apply to your order.</p>
        <ul>
          <li>Brand, model name and catalogue reference or page.</li>
          <li>Required quantities and the intended application.</li>
          <li>Dimensions, connections, finish preferences and installation questions to confirm.</li>
          <li>Delivery destination and requested dates for discussion.</li>
        </ul>
        <p>Ask us to confirm the manufacturing source, available options and commercial terms for each model.</p>
        <div className="corporate-actions">
          <a className="corporate-link" href={pages.catalogue.path}>Find catalogue references</a>
          <a className="corporate-link" href={pages.overheadShowers.path}>Compare overhead showers</a>
          <a className="corporate-link" href={pages.contact.path}>Send your requirements</a>
        </div>
      </section>}

      {manufacturing && <section className="corporate-ivory">
        <div className="corporate-shell corporate-section">
          <p className="corporate-kicker">Business supply</p>
          <h2>Let’s plan your order.</h2>
          <ul className="corporate-audiences">
            {audiences.map(([title, copy]) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
          </ul>
        </div>
      </section>}
      <section className="corporate-contact corporate-shell corporate-section corporate-columns">
        <div>
          <p className="corporate-kicker">Contact our Jamnagar team</p>
          <h2>Discuss your next order.</h2>
          {!manufacturing && <p>Send your shortlist or model references, quantities and delivery destination. We can discuss finishes, installation details, ordering terms and any documentation you need.</p>}
          <div className="corporate-actions">
            {manufacturing && <TradeButton onInquire={onInquire} product={topic} label="Discuss your requirements" />}
            <a className="corporate-link" href={whatsappLink(`Hello Aquahevan Enterprise, I would like to discuss ${topic.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <address>
          <strong>{companyInfo.name}</strong>
          <p>{companyInfo.fullAddress}</p>
          <a className="corporate-link" href={pages.contact.path}>Contact and directions <ArrowUpRight size={15} aria-hidden="true" /></a>
        </address>
      </section>
    </div>
  );
}
