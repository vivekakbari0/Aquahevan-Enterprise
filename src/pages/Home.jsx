import '../styles/editorial-home.css';
import '../styles/oresa-home.css';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Eye, MessageSquare } from 'lucide-react';
import CinematicHero from '../components/home/CinematicHero';
import CollectionRail from '../components/home/CollectionRail';
import { BuyerQuestions, FeaturedProducts, MaterialSection, ReviewsAndInstagram, ShowerDemonstration, SupplySection } from '../components/home/OresaHomeSections';
import { useHomeMotion } from '../components/home/useHomeMotion';
import { whatsappLink } from '../data/companyData';
import { masterpieceLogoSrcSet, masterpieceLogo, masterpieceProductsHref } from '../data/masterpieceBrand';
import { catalogues } from '../data/catalogues';
import { pages } from '../data/pages';
import { productsData } from '../data/productsData';

const editorial = '/assets/editorial/';
const featuredShower = productsData.find(({ id }) => id === 'aq-shower-ss-soft-nozzle');
const dealerInquiry = { brand: 'ORESA', product: 'ORESA Dealership', businessType: 'Dealer', inquiryType: 'Dealer Enquiry' };
const dealerWhatsApp = whatsappLink('Hello Aquahevan Enterprise, I would like to enquire about becoming an ORESA dealer.');
const masterpieceCatalogue = catalogues.find(({ id }) => id === 'masterpiece');
const tradeInquiry = { brand: 'General Inquiry', product: 'Trade & Project Quotation', inquiryType: 'Project Inquiry' };

export default function Home({ onQuickView, onInquire, onOpenMasterpiece, motionPaused }) {
  const root = useRef(null);
  useHomeMotion(root, motionPaused);
  const openDealer = (event) => onInquire(dealerInquiry, event.currentTarget);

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
                alt={featuredShower.imageAlt}
                width="720" height="1022"
                loading="lazy" decoding="async"
              />
            </div>
            <figcaption><span>{featuredShower.name.toUpperCase()}</span><span>{featuredShower.brand}</span></figcaption>
          </figure>
          <div className="editorial-showcase-story">
            <div data-motion-group>
              <p className="editorial-kicker" data-motion-reveal>Product focus</p>
              <h2 id="showcase-heading" data-motion-heading>The S.S. <em>Soft Nozzle Shower.</em></h2>
              <p data-motion-reveal>A slim square stainless steel design with soft silicone nozzles. Available in various sizes to complement different bathroom spaces.</p>
              <button className="editorial-text-link" type="button" onClick={(event) => onQuickView(featuredShower, event.currentTarget)}>View Product Details <ArrowUpRight size={17} aria-hidden="true" /></button>
            </div>
            <div className="editorial-story-note" data-motion-group>
              <h3 data-motion-heading>Specify for your project</h3>
              <p data-motion-reveal>Ask our team about the dimensions, finishes and quantities you need for your order.</p>
              <a className="editorial-text-link" href={pages.overheadShowers.path}>Explore overhead showers <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProducts onQuickView={onQuickView} onInquire={onInquire} />
      <MaterialSection />

      <section className="editorial-origin" aria-labelledby="origin-heading">
        <div className="editorial-shell editorial-origin-grid">
          <div className="editorial-origin-main" data-motion-group>
            <p className="editorial-kicker" data-motion-reveal>Manufacturing &amp; wholesale</p>
            <h2 id="origin-heading" data-motion-heading>Made in <em>Jamnagar.</em></h2>
            <p data-motion-reveal>Aquahevan Enterprise manufactures bathroom fittings in Dared, Jamnagar, Gujarat. Explore ORESA overhead showers, hand showers and health faucets. Our team welcomes retail, wholesale and project enquiries.</p>
            <div className="oresa-origin-actions">
              <a className="editorial-text-link" href={pages.manufacturing.path}>Explore manufacturing <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="editorial-text-link" href={pages.about.path}>About Aquahevan Enterprise <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
          <ShowerDemonstration />
        </div>
      </section>

      <SupplySection onDealer={openDealer} />

      <section className="editorial-origin oresa-brands" aria-labelledby="oresa-brands">
        <div className="editorial-shell editorial-origin-grid">
          <div className="editorial-origin-main">
            <h2 id="oresa-brands">ORESA and our<br /><em>hardware portfolio.</em></h2>
          </div>
          <div className="editorial-origin-brands">
            <article className="editorial-brand-row" data-motion-group>
              <img className="editorial-brand-mark" src="/assets/brand/oresa-logo.webp" alt="" width="3000" height="2456" loading="lazy" decoding="async" fetchPriority="low" />
              <div><h3 data-motion-reveal>ORESA</h3><p data-motion-reveal>The official bathroom fittings brand of Aquahevan Enterprise.</p>
                <a className="editorial-text-link" href={pages.products.path}>Browse bathroom fittings <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
              <span className="editorial-motion-rule" data-motion-rule aria-hidden="true" />
            </article>
            <article className="editorial-brand-row" data-motion-group>
              <img className="editorial-brand-mark" src={masterpieceLogo} srcSet={masterpieceLogoSrcSet} sizes="clamp(100px, 9.6vw, 138px)" alt="" width="385" height="161" fetchPriority="low" />
              <div><h3 data-motion-reveal>Masterpiece</h3><p data-motion-reveal>Separately supplied architectural hardware and bathroom accessories from Masterpiece.</p>
                <button type="button" className="editorial-text-link" aria-haspopup="dialog" onClick={(event) => onOpenMasterpiece(event.currentTarget)}>
                  <Eye size={17} aria-hidden="true" /> View Masterpiece Profile
                </button>
                <a className="editorial-brand-secondary" href={masterpieceProductsHref}>Browse Masterpiece products</a>
                <a className="editorial-brand-secondary" href={masterpieceCatalogue.downloadUrl} target="_blank" rel="noopener noreferrer">Download Masterpiece catalogue</a>
              </div>
              <span className="editorial-motion-rule" data-motion-rule aria-hidden="true" />
            </article>
          </div>
        </div>
      </section>

      <ReviewsAndInstagram />
      <BuyerQuestions />

      <section className="editorial-trade oresa-dealer" id="dealer" aria-labelledby="trade-heading">
        <div className="editorial-shell editorial-trade-grid">
          <div data-motion-group>
            <p className="editorial-kicker" data-motion-reveal>Dealer &amp; trade enquiries</p>
            <h2 id="trade-heading" data-motion-heading>Become an <em>ORESA dealer.</em></h2>
          </div>
          <div data-motion-group>
            <span className="editorial-motion-rule" data-motion-rule aria-hidden="true" />
            <p data-motion-reveal>Tell us about your business, where you operate and the ORESA collections you’re interested in. For a retail or project enquiry, share your chosen models and delivery location.</p>
            <div className="editorial-actions">
              <button type="button" className="editorial-button editorial-button-filled" data-motion-cta onClick={openDealer}>Become a Dealer <ArrowUpRight size={17} aria-hidden="true" /></button>
              <button type="button" className="editorial-button" onClick={(event) => onInquire(tradeInquiry, event.currentTarget)}>Request a Quote <ArrowUpRight size={17} aria-hidden="true" /></button>
              <a className="editorial-button" data-motion-cta href={pages.catalogue.path}>Digital Catalogues <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <a className="editorial-text-link editorial-trade-whatsapp" href={dealerWhatsApp} target="_blank" rel="noopener noreferrer"><MessageSquare size={16} aria-hidden="true" /> Dealer enquiry on WhatsApp</a>
          </div>
        </div>
        <span className="editorial-trade-seam" data-motion-group aria-hidden="true"><span data-motion-rule /></span>
      </section>
    </div>
  );
}
