import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { pages } from '../../data/pages';

const editorial = '/assets/editorial/';
const collections = [
  { title: 'Overhead showers', brand: 'Aquahevan', path: pages.overheadShowers.path, image: editorial + 'aqualux-overhead-shower-640.webp' },
  { title: 'Hand showers', brand: 'Aquahevan', path: pages.handShowers.path, image: editorial + 'aquahevan-hand-shower-640.webp' },
  { title: 'Health faucets', brand: 'Aquahevan', path: pages.healthFaucets.path, image: editorial + 'aquahevan-health-faucet-640.webp' },
  { title: 'Brass door hardware', brand: 'Masterpiece', path: pages.doorHandles.path, image: '/images/masterpiece/mortise-door-handle-9015.webp' },
];

export default function CollectionRail() {
  const track = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });

  function updatePosition() {
    const { scrollLeft, scrollWidth, clientWidth } = track.current;
    setPosition({ start: scrollLeft < 2, end: scrollLeft + clientWidth >= scrollWidth - 2 });
  }

  function move(direction) {
    const items = track.current.children;
    const step = items[1].offsetLeft - items[0].offsetLeft;
    track.current.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <section id="collections" className="editorial-collections" aria-labelledby="collections-title">
      <div className="editorial-shell">
        <div className="editorial-section-head">
          <div>
            <p className="editorial-kicker">Product collections</p>
            <h2 id="collections-title">Fittings for the <em>built environment.</em></h2>
          </div>
          <p className="editorial-section-copy">Explore bathroom fittings by Aquahevan and architectural hardware by Masterpiece.</p>
        </div>

        <ul className="editorial-rail" id="collection-rail" ref={track} onScroll={updatePosition}>
          {collections.map(({ title, brand, path, image }) => (
            <li key={path}>
              <a className="editorial-collection" href={path}>
                <div className={`editorial-collection-image ${brand === 'Masterpiece' ? 'editorial-photo' : ''}`}>
                  <img src={image} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="editorial-collection-label">
                  <div><p className="editorial-kicker">{brand}</p><h3>{title}</h3></div>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </div>
              </a>
            </li>
          ))}
        </ul>

        <div className="editorial-rail-actions">
          <a className="editorial-text-link" href={pages.products.path}>View all products <ArrowUpRight size={16} aria-hidden="true" /></a>
          <div className="editorial-rail-buttons">
            <button type="button" disabled={position.start} aria-label="Previous collection" aria-controls="collection-rail" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
            <button type="button" disabled={position.end} aria-label="Next collection" aria-controls="collection-rail" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
