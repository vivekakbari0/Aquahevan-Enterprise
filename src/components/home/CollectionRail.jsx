import { responsiveImage } from '../../data/responsiveImages';
import { useEffect, useRef, useState } from 'react';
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
  const progress = useRef(null);
  const [position, setPosition] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = element;
      const max = scrollWidth - clientWidth;
      const start = scrollLeft < 2;
      const end = max - scrollLeft < 2;
      const amount = scrollWidth ? (scrollLeft + clientWidth) / scrollWidth : 1;
      progress.current.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
      setPosition((prior) => prior.start === start && prior.end === end ? prior : { start, end });
    };

    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener('scroll', update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', update);
    };
  }, []);

  function move(direction) {
    const items = track.current.children;
    const step = items[1].offsetLeft - items[0].offsetLeft;
    track.current.scrollBy({
      left: direction * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  function handleTrackKey(event) {
    if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  }

  return (
    <section id="collections" className="editorial-collections" aria-labelledby="collections-title">
      <div className="editorial-shell">
        <div className="editorial-section-head" data-motion-group>
          <div>
            <p className="editorial-kicker">Product collections</p>
            <h2 id="collections-title" data-motion-heading>Fittings for the <em>built environment.</em></h2>
          </div>
          <p className="editorial-section-copy" data-motion-reveal>Explore bathroom fittings by Aquahevan and architectural hardware by Masterpiece.</p>
        </div>

        <ul className="editorial-rail" id="collection-rail" ref={track} tabIndex={0} aria-label="Product collection rail" onKeyDown={handleTrackKey} data-native-scroll>
          {collections.map(({ title, brand, path, image }, index) => (
            <li key={path} data-motion-collection={index}>
              <a className="editorial-collection" href={path}>
                <div className={`editorial-collection-image ${brand === 'Masterpiece' ? 'editorial-photo' : ''}`}>
                  <img {...responsiveImage(image, 'auto, (max-width: 649px) 68vw, 28vw')} alt="" loading="lazy" decoding="async" />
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
          <div className="editorial-rail-progress" aria-hidden="true"><span ref={progress} /></div>
          <div className="editorial-rail-buttons">
            <button type="button" disabled={position.start} aria-label="Previous collection" aria-controls="collection-rail" onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
            <button type="button" disabled={position.end} aria-label="Next collection" aria-controls="collection-rail" onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
