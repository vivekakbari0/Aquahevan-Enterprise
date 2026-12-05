import { ArrowDown, ArrowUpRight } from 'lucide-react';

const editorial = '/assets/editorial/';
const chapters = [
  { number: '01', name: 'Precision', title: 'Precision engineered.', subtitle: 'Designed to inspire.' },
  { number: '02', name: 'Craftsmanship', title: 'Every detail.', subtitle: 'Considered.' },
  { number: '03', name: 'Design', title: 'Crafted for modern spaces.' },
];

export default function CinematicHero({ onQuote }) {
  return (
    <section className="cinematic-hero" aria-labelledby="home-heading">
      <h1 id="home-heading" className="visually-hidden">Precision engineered. Designed to inspire.</h1>
      <div className="cinematic-stage">
        <div className="cinematic-top">
          <p className="editorial-kicker">Bathroom fittings &amp; architectural hardware</p>
          <a className="cinematic-skip" href="#collections">Skip to collections <ArrowDown size={13} aria-hidden="true" /></a>
        </div>
        <div className="cinematic-composition">
          <div className="cinematic-text">
            {chapters.map(({ number, name, title, subtitle }, index) => (
              <div className="cinematic-chapter" key={number} data-chapter={number}>
                <p className="cinematic-chapter-label editorial-kicker"><span>{number}</span> / {name}</p>
                <p className="cinematic-title" aria-hidden={index === 0 ? 'true' : undefined}>{title}</p>
                {subtitle && <p className="cinematic-subtitle" aria-hidden={index === 0 ? 'true' : undefined}>{subtitle}</p>}
                {index === 0 && <p className="cinematic-context">Aquahevan Enterprise manufactures and supplies bathroom fittings from Jamnagar, India. Explore our bath and plumbing range alongside Masterpiece architectural hardware.</p>}
              </div>
            ))}
          </div>
          <figure className="cinematic-figure">
            <div className="cinematic-product">
              <img
                src={editorial + 'aquavortex-isolated-768.webp'}
                srcSet={`${editorial}aquavortex-isolated-480.webp 480w, ${editorial}aquavortex-isolated-768.webp 768w, ${editorial}aquavortex-isolated-1080.webp 1080w`}
                sizes="(min-width: 1500px) 525px, (min-width: 700px) 38vw, 76vw"
                width="768" height="768"
                alt="AquaVortex overhead shower head with a rounded square chrome face"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption><span>AquaVortex</span><span>Overhead shower</span></figcaption>
          </figure>
        </div>
        <div className="cinematic-bottom">
          <div className="cinematic-actions">
            <a className="editorial-button editorial-button-filled" href="#collections" data-cinematic-cta>Explore Collections <ArrowDown size={17} aria-hidden="true" /></a>
            <button className="editorial-button" type="button" onClick={onQuote}>Request a Quote <ArrowUpRight size={17} aria-hidden="true" /></button>
          </div>
          <div className="cinematic-progress" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  );
}
