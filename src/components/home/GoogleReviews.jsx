import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star } from 'lucide-react';

const profileUrl = 'https://maps.app.goo.gl/VWHqzsPTDEKsx9et8?g_st=ac';
const formatCount = new Intl.NumberFormat('en-IN');

function ExternalLink({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}

function Attribution({ item }) {
  return item.url ? <ExternalLink href={item.url}>{item.name}</ExternalLink> : item.name;
}

function ReviewCarousel({ data, inView }) {
  const { rating, count, reviews, attributions } = data;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const touchStart = useRef(null);
  const multiple = reviews.length > 1;
  const rotating = multiple && inView && !reduced && !paused && !hovered && !focused && !touching;

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % reviews.length);
    }, 7500);
    return () => clearInterval(timer);
  }, [rotating, reviews.length]);

  function move(direction) {
    setActive((index) => (index + direction + reviews.length) % reviews.length);
  }

  function startTouch(event) {
    if (event.pointerType === 'mouse' || !event.isPrimary) return;
    touchStart.current = [event.clientX, event.clientY];
    setTouching(true);
  }

  function finishTouch(event) {
    const start = touchStart.current;
    touchStart.current = null;
    setTouching(false);
    if (!start || event.type === 'pointercancel') return;
    const x = event.clientX - start[0];
    const y = event.clientY - start[1];
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.25) move(x < 0 ? 1 : -1);
  }

  return (
    <div className="oresa-reviews" role="region" aria-roledescription="carousel" aria-label="Google customer reviews"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}>
      <div className="oresa-reviews-summary">
        <p><Star size={18} aria-hidden="true" /><strong>{rating.toFixed(1)} out of 5</strong> · {formatCount.format(count)} ratings</p>
        <ExternalLink href={profileUrl} className="oresa-google-attribution">
          <img src="/assets/oresa/google-maps-attribution.png" alt="Google Maps" height="17" />
        </ExternalLink>
      </div>
      <div className="oresa-review-slides" aria-live={rotating ? 'off' : 'polite'}
        onPointerDown={startTouch} onPointerUp={finishTouch} onPointerCancel={finishTouch}>
        {reviews.map((review, index) => (
          <article className="oresa-review-slide" key={index} data-active={index === active} inert={index !== active}
            aria-hidden={index !== active} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${reviews.length}`}>
            <div className="oresa-review-author">
              {review.author.photo && index === active && <img src={review.author.photo} alt="" width="36" height="36" loading="lazy" referrerPolicy="no-referrer" />}
              <div><strong><Attribution item={review.author} /></strong>
                {Number.isFinite(review.rating) && <span>{review.rating} out of 5</span>}
              </div>
            </div>
            <blockquote lang={review.language} dir="auto" tabIndex={0}>{review.text}</blockquote>
            <ExternalLink href={review.url || profileUrl} className="oresa-review-source">View on Google Maps</ExternalLink>
          </article>
        ))}
      </div>
      {multiple && <div className="oresa-review-controls">
        <button type="button" aria-label="Previous review" onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
        <span>{active + 1} / {reviews.length}</span>
        <button type="button" aria-label="Next review" onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
        {!reduced && <button type="button" aria-label={paused ? 'Resume automatic rotation' : 'Pause automatic rotation'} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>}
      </div>}
      {attributions.length > 0 && <ul className="oresa-review-credits">
        {attributions.map((provider, index) => <li key={index}><Attribution item={provider} /></li>)}
      </ul>}
    </div>
  );
}

export default function GoogleReviews() {
  const container = useRef(null);
  const requested = useRef(false);
  const [inView, setInView] = useState(false);
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (!entry.isIntersecting || requested.current) return;
      requested.current = true;
      fetch('/api/google-reviews', { cache: 'no-store' })
        .then((response) => response.status === 200 ? response.json() : null)
        .then((result) => { if (result?.reviews?.length) setData(result); })
        .catch(() => {});
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container}>
      <h2 id="oresa-reviews">Customer reviews</h2>
      {data ? <ReviewCarousel data={data} inView={inView} /> : <p>Read customer feedback on the Aquahevan Enterprise Google Business Profile.</p>}
      <ExternalLink className="editorial-text-link" href={profileUrl}>Read reviews on Google <ArrowUpRight size={16} aria-hidden="true" /></ExternalLink>
      <details className="oresa-review-policy">
        <summary>Review terms and privacy</summary>
        <p>This section displays public Google Maps reviews. Use of this feature is subject to the <ExternalLink href="https://maps.google.com/help/terms_maps/">Google Maps Additional Terms of Service</ExternalLink> and <ExternalLink href="https://policies.google.com/terms">Google Terms of Service</ExternalLink>.</p>
        <p>We request public review content on our server. Reviewer photos and links are served by Google, whose handling of those requests is described in the <ExternalLink href="https://policies.google.com/privacy">Google Privacy Policy</ExternalLink>. This feature does not store reviews or ask visitors to sign in.</p>
      </details>
    </div>
  );
}
