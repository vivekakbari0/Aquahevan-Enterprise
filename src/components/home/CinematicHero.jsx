import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { pages } from '../../data/pages';
import { whatsappLink } from '../../data/companyData';
import BrandHighlights from './BrandHighlights';

const heroWhatsApp = whatsappLink('Hello Aquahevan Enterprise, I would like to enquire about ORESA bathroom fittings.');
const editorial = '/assets/editorial/';
const chapters = [
  { number: '01', name: 'ORESA', lines: ['Water,', 'perfected.'], subtitle: 'Crafted in Jamnagar.' },
  { number: '02', name: 'Craftsmanship', lines: ['Every detail.', 'Considered.'], subtitle: 'Refined craftsmanship.' },
  { number: '03', name: 'Design', lines: ['Crafted for', 'modern spaces.'], subtitle: 'Explore our collections.' },
];

export default function CinematicHero({ onQuote }) {
  return (
    <section className="cinematic-hero" aria-labelledby="home-heading">
      <h1 id="home-heading" className="visually-hidden">ORESA — Water, perfected.</h1>
      <div className="cinematic-stage">
        <div className="cinematic-frame">
          <div className="cinematic-composition">
            <div className="cinematic-text">
              {chapters.map(({ number, name, lines, subtitle }, index) => (
                <div className="cinematic-chapter" key={number} data-chapter={number}>
                  <p className="cinematic-chapter-label">{number} / {name}</p>
                  <div className="cinematic-copy" aria-hidden={index === 0 ? 'true' : undefined}>
                    <p className="cinematic-title">{lines[0]}<br />{lines[1]}</p>
                    <p className="cinematic-subtitle">{subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="cinematic-product">
              <img
                src={editorial + 'hero-round-shower-768.webp'}
                srcSet={`${editorial}hero-round-shower-480.webp 480w, ${editorial}hero-round-shower-768.webp 768w, ${editorial}hero-round-shower-1080.webp 1080w`}
                sizes="(max-width: 899px) and (orientation: portrait) min(80vw, 43svh, 500px), min(40vw, 61svh, 540px)"
                width="768" height="879"
                alt="ORESA round dark grey three-function shower head with a chrome rim and selector switch"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
          <div className="cinematic-bottom">
            <div className="cinematic-brand-actions">
              <a className="cinematic-action-primary" href={pages.products.path}>Explore Products <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={heroWhatsApp} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
            </div>
            <a className="cinematic-skip" href="#collections" data-cinematic-cta>
              <span className="cinematic-scroll-label">Scroll<span className="visually-hidden"> to collections</span></span>
              <span className="cinematic-static-label">Explore collections</span>
              <ArrowDown size={13} aria-hidden="true" />
            </a>
          </div>
          <div className="cinematic-progress" aria-hidden="true"><span /></div>
        </div>
        <div className="cinematic-details">
          <p>Aquahevan Enterprise manufactures and supplies bathroom fittings from Jamnagar, India. Explore ORESA bathroom fittings alongside Masterpiece architectural hardware.</p>
          <button className="editorial-text-link" type="button" onClick={onQuote}>Request a Quote <ArrowUpRight size={16} aria-hidden="true" /></button>
        </div>
        <BrandHighlights />
      </div>
    </section>
  );
}
