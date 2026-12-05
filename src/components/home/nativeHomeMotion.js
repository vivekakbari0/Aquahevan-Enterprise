const clamp = (value) => Math.min(1, Math.max(0, value));

export function createNativeHomeMotion(root) {
  const hero = root.querySelector('.editorial-hero');
  const product = root.querySelector('.editorial-showcase-image');
  const pending = new Set(root.querySelectorAll('[data-motion-group], [data-motion-image]'));
  const running = new Set();
  const properties = [
    '--mobile-hero-shift', '--mobile-hero-scale', '--mobile-halo-shift',
    '--mobile-product-shift', '--mobile-product-scale', '--mobile-product-mask',
  ];
  let frame = 0;
  let paused = false;
  let suspended = false;
  let lastHero;
  let lastProduct;
  root.dataset.nativeMotion = '';

  function update() {
    frame = 0;
    if (paused || suspended) return;

    const height = window.innerHeight;
    const heroBounds = hero.getBoundingClientRect();
    const productBounds = product.getBoundingClientRect();
    const heroProgress = clamp(-heroBounds.top / (height * 0.86));
    const productProgress = clamp((height * 0.92 - productBounds.top) / (height * 0.78));

    if (heroProgress !== lastHero) {
      root.style.setProperty('--mobile-hero-shift', `${(heroProgress * 51).toFixed(2)}px`);
      root.style.setProperty('--mobile-hero-scale', (1 + heroProgress * 0.07).toFixed(4));
      root.style.setProperty('--mobile-halo-shift', `${(-heroProgress * 38).toFixed(2)}px`);
      lastHero = heroProgress;
    }
    if (productProgress !== lastProduct) {
      root.style.setProperty('--mobile-product-shift', `${(29 - productProgress * 58).toFixed(2)}px`);
      root.style.setProperty('--mobile-product-scale', (0.91 + productProgress * 0.16).toFixed(4));
      root.style.setProperty('--mobile-product-mask', `${((1 - productProgress) * 11).toFixed(2)}%`);
      lastProduct = productProgress;
    }
  }

  function schedule() {
    if (!frame && !paused && !suspended) frame = requestAnimationFrame(update);
  }

  function play(element, frames, options) {
    const animation = element.animate(frames, options);
    running.add(animation);
    const forget = () => running.delete(animation);
    animation.finished.then(forget, forget);
  }

  const observer = new IntersectionObserver((entries) => {
    if (paused || suspended) return;
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !pending.delete(target)) continue;
      observer.unobserve(target);
      if (target.hasAttribute('data-motion-image')) {
        play(target, [
          { clipPath: 'inset(13% 2% 2% 2%)', transform: 'translateY(13px)', opacity: 0.63 },
          { clipPath: 'inset(0% 0% 0% 0%)', transform: 'translateY(0)', opacity: 1 },
        ], { duration: 660, easing: 'cubic-bezier(.2,.72,.27,1)' });
        continue;
      }

      target.querySelectorAll('[data-motion-reveal]').forEach((element, index) => {
        play(element, [
          { transform: 'translateY(25px)', opacity: 0.36 },
          { transform: 'translateY(0)', opacity: 1 },
        ], {
          duration: 680,
          delay: Math.min(index, 3) * 85,
          easing: 'cubic-bezier(.2,.72,.27,1)',
          fill: 'backwards',
        });
      });
    }
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.12 });

  function syncActivity() {
    if (paused || suspended) {
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      for (const animation of running) animation.pause();
    } else {
      for (const target of pending) observer.observe(target);
      for (const animation of running) animation.play();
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
      for (const animation of running) animation.cancel();
      for (const property of properties) root.style.removeProperty(property);
      delete root.dataset.nativeMotion;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
    },
  };
}
