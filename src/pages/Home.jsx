import { useRef } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Eye, MessageSquare } from 'lucide-react';
import CollectionRail from '../components/home/CollectionRail';
import { useHomeMotion } from '../components/home/useHomeMotion';
import { companyInfo } from '../data/companyData';
import { masterpieceLogo, masterpieceProductsHref } from '../data/masterpiece';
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
      <section className="editorial-hero" aria-labelledby="home-heading">
        <div className="editorial-hero-copy">
          <p className="editorial-kicker">Bathroom fittings &amp; architectural hardware</p>
          <h1 id="home-heading">
            <span className="editorial-hero-line"><span>Precision</span></span><br className="hero-title-break" />{' '}
            <span className="editorial-hero-line"><span>engineered.</span></span>
            <em><span className="editorial-hero-line"><span>Designed to inspire.</span></span></em>
          </h1>
          <p className="editorial-hero-description">Aquahevan Enterprise manufactures and supplies bathroom fittings from Jamnagar, India. Explore our bath and plumbing range alongside Masterpiece architectural hardware.</p>
          <div className="editorial-actions">
            <a className="editorial-button editorial-button-filled" href="#collections">Explore Collections <ArrowDown size={17} aria-hidden="true" /></a>
            <button className="editorial-button" type="button" onClick={(event) => onInquire(tradeInquiry, event.currentTarget)}>Request a Quote <ArrowUpRight size={17} aria-hidden="true" /></button>
          </div>
        </div>
        <figure className="editorial-hero-image">
          <div className="editorial-hero-stage">
            <img
              src={editorial + 'aquavortex-isolated-768.webp'}
              srcSet={`${editorial}aquavortex-isolated-480.webp 480w, ${editorial}aquavortex-isolated-768.webp 768w, ${editorial}aquavortex-isolated-1080.webp 1080w`}
              sizes="(min-width: 1540px) 610px, (min-width: 900px) 41vw, 88vw"
              width="768" height="768"
              alt="AquaVortex overhead shower head with a rounded square chrome face"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption><span>AquaVortex</span><span>Overhead shower</span></figcaption>
        </figure>
        <div className="editorial-hero-edge">
          <span>Jamnagar, Gujarat · India</span>
          <a href="#collections">Scroll to explore <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
      </section>

      <CollectionRail />

      <section className="editorial-showcase" aria-labelledby="showcase-heading">
        <div className="editorial-shell editorial-showcase-grid">
          <figure className="editorial-showcase-figure">
            <div className="editorial-showcase-image">
              <img src={editorial + 'aquaround-isolated-720.webp'} alt={featuredShower.imageAlt} width="720" height="720" loading="lazy" decoding="async" />
            </div>
            <figcaption><span>{featuredShower.name}</span><span>Aquahevan</span></figcaption>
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
            <p data-motion-reveal>Aquahevan Enterprise manufactures bathroom fittings in Dared, Jamnagar, Gujarat. Our team handles supply and wholesale enquiries for showers, body jets, faucets and plumbing accessories.</p>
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
              <img className="editorial-brand-mark" src={masterpieceLogo} alt="" width="385" height="161" fetchPriority="low" />
              <div><h3 data-motion-reveal>Masterpiece</h3><p data-motion-reveal>Architectural hardware and bathroom accessories from Masterpiece.</p>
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
            <p data-motion-reveal>We welcome enquiries from international importers, distributors, architects and wholesale buyers. Share the products, quantities and delivery location you have in mind.</p>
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
