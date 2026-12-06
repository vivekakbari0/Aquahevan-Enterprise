import { ArrowDown, ArrowUpRight } from 'lucide-react';
import BrandHighlights from './BrandHighlights';

const editorial = '/assets/editorial/';
const chapters = [
  { number: '01', name: 'Precision', lines: ['Precision', 'engineered.'], subtitle: 'Designed to inspire.' },
  { number: '02', name: 'Craftsmanship', lines: ['Every detail.', 'Considered.'], subtitle: 'Refined craftsmanship.' },
  { number: '03', name: 'Design', lines: ['Crafted for', 'modern spaces.'], subtitle: 'Explore our collections.' },
];

export default function CinematicHero({ onQuote }) {
  return (
    <section className="cinematic-hero" aria-labelledby="home-heading">
      <h1 id="home-heading" className="visually-hidden">Precision engineered. Designed to inspire.</h1>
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
                src={editorial + 'aquavortex-isolated-768.webp'}
                srcSet={`${editorial}aquavortex-isolated-480.webp 480w, ${editorial}aquavortex-isolated-768.webp 768w, ${editorial}aquavortex-isolated-1080.webp 1080w`}
                sizes="(min-width: 900px) and (min-height: 461px) min(40vw, 55svh, 512px), (min-width: 1100px) 395px, 44vw"
                width="768" height="768"
                alt="AquaVortex overhead shower head with a rounded square chrome face"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
          <div className="cinematic-bottom">
            <p>Aquahevan Enterprise</p>
            <a className="cinematic-skip" href="#collections" data-cinematic-cta>
              <span className="cinematic-scroll-label">Scroll<span className="visually-hidden"> to collections</span></span>
              <span className="cinematic-static-label">Explore collections</span>
              <ArrowDown size={13} aria-hidden="true" />
            </a>
          </div>
          <div className="cinematic-progress" aria-hidden="true"><span /></div>
        </div>
        <div className="cinematic-details">
          <p>Aquahevan Enterprise manufactures and supplies bathroom fittings from Jamnagar, India. Explore our bath and plumbing range alongside Masterpiece architectural hardware.</p>
          <button className="editorial-text-link" type="button" onClick={onQuote}>Request a Quote <ArrowUpRight size={16} aria-hidden="true" /></button>
        </div>
        <BrandHighlights />
      </div>
    </section>
  );
}
