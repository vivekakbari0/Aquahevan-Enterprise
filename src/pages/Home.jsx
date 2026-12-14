import '../styles/editorial-home.css';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Eye, MessageSquare } from 'lucide-react';
import CinematicHero from '../components/home/CinematicHero';
import CollectionRail from '../components/home/CollectionRail';
import { useHomeMotion } from '../components/home/useHomeMotion';
import { companyInfo } from '../data/companyData';
import { masterpieceLogoSrcSet, masterpieceLogo, masterpieceProductsHref } from '../data/masterpieceBrand';
import { pages } from '../data/pages';
import { productsData } from '../data/productsData';

const editorial = '/assets/editorial/';
const featuredShower = productsData.find(({ id }) => id === 'aq-shower-08');
const tradeInquiry = { brand: 'General Inquiry', product: 'Trade & Project Quotation', inquiryType: 'Project Inquiry' };

export default function Home({ onQuickView, onInquire, onOpenMasterpiece, motionPaused }) {
  const root = useRef(null);
  useHomeMotion(root, motionPaused);

  return (
    <div className="editorial-home" ref={root}>
      <CinematicHero onQuote={(event) => onInquire(tradeInquiry, event.currentTarget)} />

      <CollectionRail />

      <section className="editorial-showcase" aria-labelledby="showcase-heading">
        <div className="editorial-shell editorial-showcase-grid">
          <figure className="editorial-showcase-figure">
            <div className="editorial-showcase-image">
              <img
                src={editorial + 'showcase-square-shower-720.webp'}
                srcSet={`${editorial}showcase-square-shower-480.webp 480w, ${editorial}showcase-square-shower-720.webp 720w, ${editorial}showcase-square-shower-960.webp 960w`}
                sizes="(max-width: 899px) 44vw, min(23vw, 300px)"
                alt="Slim square shower head with a polished face and evenly spaced nozzles"
                width="720" height="1022"
                loading="lazy" decoding="async"
              />
            </div>
            <figcaption><span>Slim square shower</span><span>Aquahevan</span></figcaption>
          </figure>
          <div className="editorial-showcase-story">
            <div data-motion-group>
              <p className="editorial-kicker" data-motion-reveal>Product focus</p>
              <h2 id="showcase-heading" data-motion-heading>The round <em>overhead shower.</em></h2>
              <p data-motion-reveal>AquaRound pairs a circular profile with concentric spray rings. Explore it alongside the square and rounded designs in the overhead shower collection.</p>
              <button className="editorial-text-link" type="button" onClick={(event) => onQuickView(featuredShower, event.currentTarget)}>View AquaRound details <ArrowUpRight size={17} aria-hidden="true" /></button>
            </div>
            <div className="editorial-story-note" data-motion-group>
              <h3 data-motion-heading>Specify for your project</h3>
              <p data-motion-reveal>Ask our team about the dimensions, finishes and quantities you need for your order.</p>
              <a className="editorial-text-link" href={pages.overheadShowers.path}>Explore overhead showers <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-origin" aria-labelledby="origin-heading">
        <div className="editorial-shell editorial-origin-grid">
          <div className="editorial-origin-main" data-motion-group>
            <p className="editorial-kicker" data-motion-reveal>Manufacturing &amp; wholesale</p>
            <h2 id="origin-heading" data-motion-heading>Made in <em>Jamnagar.</em></h2>
            <p data-motion-reveal>Aquahevan Enterprise manufactures bathroom fittings in Dared, Jamnagar, Gujarat. Explore Aquahevan overhead showers, hand showers and health faucets. Our team welcomes retail, wholesale and project enquiries.</p>
            <a className="editorial-text-link" href={pages.about.path}>About Aquahevan Enterprise <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <div className="editorial-origin-brands">
            <article className="editorial-brand-row" data-motion-group>
              <img className="editorial-brand-mark" src="/assets/brand/aquahevan-logo-240.webp" alt="" width="240" height="240" fetchPriority="low" />
              <div><h3 data-motion-reveal>Aquahevan</h3><p data-motion-reveal>Bathroom fittings and plumbing solutions from Aquahevan Enterprise.</p>
                <a className="editorial-text-link" href={pages.products.path}>Browse bathroom fittings <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              <span className="editorial-motion-rule" data-motion-rule aria-hidden="true" />
            </article>
            <article className="editorial-brand-row" data-motion-group>
              <img className="editorial-brand-mark" src={masterpieceLogo} srcSet={masterpieceLogoSrcSet} sizes="clamp(100px, 9.6vw, 138px)" alt="" width="385" height="161" fetchPriority="low" />
              <div><h3 data-motion-reveal>Masterpiece</h3><p data-motion-reveal>Masterpiece is a separate brand in our supply portfolio, with architectural hardware and bathroom accessories.</p>
                <button type="button" className="editorial-text-link" aria-haspopup="dialog" onClick={(event) => onOpenMasterpiece(event.currentTarget)}>
                  <Eye size={17} aria-hidden="true" /> View Masterpiece Profile
                </button>
                <a className="editorial-brand-secondary" href={masterpieceProductsHref}>Browse Masterpiece products</a>
              </div>
              <span className="editorial-motion-rule" data-motion-rule aria-hidden="true" />
            </article>
          </div>
        </div>
      </section>

      <section className="editorial-trade" aria-labelledby="trade-heading">
        <div className="editorial-shell editorial-trade-grid">
          <div data-motion-group>
            <p className="editorial-kicker" data-motion-reveal>Trade &amp; project enquiries</p>
            <h2 id="trade-heading" data-motion-heading>Let’s discuss <em>your next project.</em></h2>
          </div>
          <div data-motion-group>
            <span className="editorial-motion-rule" data-motion-rule aria-hidden="true" />
            <p data-motion-reveal>Planning a retail purchase, showroom range or project? Share your model references, quantities and delivery location. Dealers, distributors, architects and wholesale buyers can use the same enquiry pathway.</p>
            <div className="editorial-actions">
              <button type="button" className="editorial-button editorial-button-filled" data-motion-cta onClick={(event) => onInquire(tradeInquiry, event.currentTarget)}>Request a Quote <ArrowUpRight size={17} aria-hidden="true" /></button>
              <a className="editorial-button" data-motion-cta href={pages.catalogue.path}>Digital Catalogues <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <a className="editorial-text-link editorial-trade-whatsapp" href={companyInfo.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageSquare size={16} aria-hidden="true" /> Enquire on WhatsApp</a>
          </div>
        </div>
        <span className="editorial-trade-seam" data-motion-group aria-hidden="true"><span data-motion-rule /></span>
      </section>
    </div>
  );
}
