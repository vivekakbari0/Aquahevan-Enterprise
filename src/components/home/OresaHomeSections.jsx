import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import ProductCard from '../ProductCard';
import { companyInfo } from '../../data/companyData';
import { pages } from '../../data/pages';
import { productsData } from '../../data/productsData';

const assets = '/assets/oresa/';
const featuredIds = ['aq-shower-01', 'aq-hand-04', 'aq-faucet-01'];
const featured = featuredIds.map((id) => productsData.find((product) => product.id === id));
const reviewsUrl = 'https://maps.app.goo.gl/VWHqzsPTDEKsx9et8?g_st=ac';

const materials = [
  ['Solid Virgin Brass', 'For buyers specifying solid brass fittings, ask which ORESA models and components use solid virgin brass.'],
  ['ABS', 'An option for lightweight components. Confirm which parts are made of ABS on the model you select.'],
  ['Stainless Steel', 'The S.S. Soft Nozzle Shower has a slim square stainless steel body with silicone nozzles.'],
];

const questions = [
  ['What does ORESA offer?', 'ORESA is Aquahevan Enterprise’s bathroom fittings brand. Browse overhead showers, hand showers and health faucets.'],
  ['How do I confirm a fitting’s material or dimensions?', 'Share the model name with our Jamnagar team. We can confirm the materials, dimensions, available finishes and what comes with the model.'],
  ['Where do you supply?', 'We supply across India, primarily in Gujarat. Share your delivery location when you enquire.'],
  ['How do I enquire about becoming a dealer?', 'Choose Become a Dealer and tell us about your business, location and the collections you’re interested in. You can also start the conversation on WhatsApp.'],
];

export function FeaturedProducts({ onQuickView, onInquire }) {
  return (
    <section className="oresa-section oresa-featured" aria-labelledby="oresa-featured">
      <div className="editorial-shell">
        <div className="oresa-section-head">
          <h2 id="oresa-featured">Featured fittings</h2>
          <a className="editorial-text-link" href={pages.products.path}>Explore all products <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="showroom-grid oresa-featured-grid">
          {featured.map((product) => <ProductCard key={product.id} product={product} compact onQuickView={onQuickView} onInquire={onInquire} />)}
        </div>
      </div>
    </section>
  );
}

export function MaterialSection() {
  return (
    <section className="oresa-section oresa-materials" aria-labelledby="oresa-materials">
      <div className="editorial-shell">
        <p className="editorial-kicker">Why ORESA</p>
        <h2 id="oresa-materials">Materials matter.</h2>
        <p className="oresa-intro">Choose fittings by the material and finish that suit your space. Materials vary by model and component.</p>
        <div className="oresa-material-grid">
          {materials.map(([name, description]) => (
            <article key={name}><h3>{name}</h3><p>{description}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ShowerDemonstration() {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="oresa-demo">
      <div className="oresa-demo-media">
        {playing ? (
          <video controls autoPlay muted playsInline preload="none"
            src={assets + 'shower-demonstration.mp4'} poster={assets + 'shower-demonstration.webp'}
            aria-label="Round shower spray demonstration" />
        ) : (
          <button type="button" onClick={() => setPlaying(true)}>
            <img src={assets + 'shower-demonstration.webp'} alt="" width="480" height="848" loading="lazy" decoding="async" />
            <span><Play size={16} aria-hidden="true" /> Play shower demonstration</span>
          </button>
        )}
      </div>
      <figcaption>Product demonstration · Round shower spray</figcaption>
    </figure>
  );
}

export function SupplySection({ onDealer }) {
  return (
    <section className="oresa-section oresa-supply" aria-labelledby="oresa-supply">
      <div className="editorial-shell oresa-supply-grid">
        <div>
          <p className="editorial-kicker">Jamnagar, Gujarat</p>
          <h2 id="oresa-supply">Supplying across India.</h2>
          <p className="oresa-intro">We supply ORESA bathroom fittings across India, primarily in Gujarat. Tell us where you sell or specify fittings and which collections interest you.</p>
          <button type="button" className="editorial-button editorial-button-filled" onClick={onDealer}>
            Become a Dealer <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
        <figure className="oresa-map">
          <img src={assets + 'india-supply-map.webp'} alt="Map of India highlighting Gujarat and marking Jamnagar" width="540" height="610" loading="lazy" decoding="async" />
          <figcaption>
            <span className="oresa-map-legend"><span>Gujarat</span><span>Jamnagar</span></span>
            <a href="https://surveyofindia.gov.in/pages/outline-maps-of-india" target="_blank" rel="noopener noreferrer">Source: Survey of India, Government of India</a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ReviewsAndInstagram() {
  return (
    <section className="oresa-section oresa-social" aria-labelledby="oresa-reviews">
      <div className="editorial-shell oresa-social-grid">
        <div>
          <h2 id="oresa-reviews">Customer reviews</h2>
          <p>Read customer feedback on the Aquahevan Enterprise Google Business Profile.</p>
          <a className="editorial-text-link" href={reviewsUrl} target="_blank" rel="noopener noreferrer">
            Read reviews on Google <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div>
          <h2>Find us on Instagram</h2>
          <p>Follow Aquahevan Enterprise for product updates and fittings in use.</p>
          <a className="editorial-text-link" href={companyInfo.instagram} target="_blank" rel="noopener noreferrer">
            {companyInfo.instagramHandle} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function BuyerQuestions() {
  return (
    <section className="oresa-section oresa-questions" aria-labelledby="oresa-questions">
      <div className="editorial-shell oresa-questions-grid">
        <h2 id="oresa-questions">Buyer &amp; dealer questions</h2>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
