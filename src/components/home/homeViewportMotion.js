const clamp = (value) => Math.min(1, Math.max(0, value));
const editorialEase = 'cubic-bezier(.22, .75, .22, 1)';
const headingFrames = [
  { clipPath: 'inset(-16% -5% 78% -5%)', transform: 'translateY(26px)', opacity: 0.62 },
  { clipPath: 'inset(-16% -5% -16% -5%)', transform: 'translateY(0)', opacity: 1 },
];
const copyFrames = [
  { transform: 'translateY(16px)', opacity: 0.58 },
  { transform: 'translateY(0)', opacity: 1 },
];
const ruleFrames = [
  { transform: 'scaleX(.12)', opacity: 0.45 },
  { transform: 'scaleX(1)', opacity: 1 },
];
const catalogueFrames = [
  { clipPath: 'inset(0 84% 0 0)', transform: 'translateX(-18px)' },
  { clipPath: 'inset(0 0 0 0)', transform: 'translateX(0)' },
];

export function createHomeViewportMotion(root, { desktop = false } = {}) {
  const hero = root.querySelector('.editorial-hero');
  const product = root.querySelector('.editorial-showcase-image');
  const pending = new Set(root.querySelectorAll('[data-motion-group], [data-motion-collection]'));
  const running = new Map();
  let frame = 0;
  let paused = false;
  let suspended = false;
  let lastHero;
  let lastProduct;
  root.dataset.viewportMotion = '';
  if (!desktop) root.dataset.nativeMotion = '';

  function update() {
    frame = 0;
    if (paused || suspended) return;

    const height = window.innerHeight;
    const heroTop = hero.getBoundingClientRect().top;
    const productTop = desktop ? 0 : product.getBoundingClientRect().top;
    const heroProgress = clamp(-heroTop / (height * 0.78));

    if (heroProgress !== lastHero) {
      hero.style.setProperty('--hero-scroll', `${(heroProgress * 70).toFixed(2)}px`);
      hero.style.setProperty('--hero-halo-scroll', `${(-heroProgress * 48).toFixed(2)}px`);
      hero.style.setProperty('--hero-ring-scroll', `${(heroProgress * 25).toFixed(2)}px`);
      lastHero = heroProgress;
    }

    if (desktop) return;
    const productProgress = clamp((height * 0.96 - productTop) / (height * 0.54));
    if (productProgress !== lastProduct) {
      product.style.setProperty('--showcase-shift', `${(44 - productProgress * 69).toFixed(2)}px`);
      product.style.setProperty('--showcase-drift', `${(15 - productProgress * 23).toFixed(2)}px`);
      product.style.setProperty('--showcase-mask', `${((1 - productProgress) * 56).toFixed(2)}%`);
      lastProduct = productProgress;
    }
  }

  function schedule() {
    if (!frame && !paused && !suspended) frame = requestAnimationFrame(update);
  }

  function play(element, frames, duration, delay = 0) {
    if (element.matches(':focus-visible, :focus-within')) return;
    const animation = element.animate(frames, { duration, delay, easing: editorialEase, fill: 'backwards' });
    running.set(element, animation);
    const forget = () => running.delete(element);
    animation.finished.then(forget, forget);
  }

  const observer = new IntersectionObserver((entries) => {
    if (paused || suspended) return;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !pending.delete(target)) continue;
      observer.unobserve(target);

      if (target.hasAttribute('data-motion-collection')) {
        const delay = Number(target.dataset.motionCollection) * 65;
        play(target.querySelector('.editorial-collection-image img'), catalogueFrames, 820, delay);
        play(target.querySelector('.editorial-collection-label'), copyFrames, 520, delay + 130);
        continue;
      }

      target.querySelectorAll('[data-motion-rule]').forEach((rule) => play(rule, ruleFrames, 870));
      target.querySelectorAll('[data-motion-heading], [data-motion-reveal], [data-motion-cta]').forEach((element, index) => {
        const heading = element.hasAttribute('data-motion-heading');
        play(element, heading ? headingFrames : copyFrames, heading ? 790 : 620, Math.min(index, 4) * 90);
      });
    }
  }, { rootMargin: '0px 0px -4% 0px', threshold: 0.06 });

  function onFocus(event) {
    for (const [element, animation] of running) {
      if (element.contains(event.target)) animation.cancel();
    }
  }

  function syncActivity() {
    if (paused || suspended) {
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      for (const animation of running.values()) animation.finish();
    } else {
      for (const target of pending) observer.observe(target);
      schedule();
    }
  }

  function onPageHide() {
    suspended = true;
    syncActivity();
  }

  function onPageShow() {
    suspended = false;
    syncActivity();
  }

  root.addEventListener('focusin', onFocus);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('pageshow', onPageShow);
  syncActivity();

  return {
    setPaused(next) {
      if (next === paused) return;
      paused = next;
      syncActivity();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      for (const animation of running.values()) animation.cancel();
      for (const property of ['--hero-scroll', '--hero-halo-scroll', '--hero-ring-scroll']) hero.style.removeProperty(property);
      for (const property of ['--showcase-shift', '--showcase-drift', '--showcase-mask']) product.style.removeProperty(property);
      delete root.dataset.viewportMotion;
      delete root.dataset.nativeMotion;
      root.removeEventListener('focusin', onFocus);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
    },
  };
}
