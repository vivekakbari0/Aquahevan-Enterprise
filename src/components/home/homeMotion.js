import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createHomeViewportMotion } from './homeViewportMotion';

export function createHomeMotion(root, desktop) {
  gsap.registerPlugin(ScrollTrigger);

  const viewport = 'IntersectionObserver' in window && 'animate' in Element.prototype
    ? createHomeViewportMotion(root, { desktop })
    : null;
  const hero = root.querySelector('.cinematic-hero');
  const stage = hero.querySelector('.cinematic-stage');
  const [precision, craftsmanship, design] = hero.querySelectorAll('[data-chapter]');
  const product = hero.querySelector('.cinematic-product img');
  const progress = hero.querySelector('.cinematic-progress span');
  const explore = hero.querySelector('[data-cinematic-cta]');
  const triggers = [];
  const savedScroll = performance.getEntriesByType('navigation')[0]?.type === 'back_forward'
    ? history.state?.cinematicScroll
    : undefined;
  let refreshFrame;
  let restoredScroll = false;

  const context = gsap.context(() => {
    if (CSS.supports('position', 'sticky')) {
      // The CSS sticky stage reserves its travel in normal flow. ScrollTrigger only reads scroll
      // position, so it never inserts a spacer or intercepts wheel and touch events.
      hero.dataset.cinematic = '';
      const timeline = gsap.timeline({ defaults: { ease: 'none' } });
      timeline
        .fromTo(progress, { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
        .set([craftsmanship, design, explore], { autoAlpha: 0 }, 0)
        .to(product, { rotation: -14, xPercent: -5, yPercent: -3, duration: .35 }, 0)
        .to(product, { rotation: 13, xPercent: 4, yPercent: 3, duration: .65 }, .35)
        .to(precision, { autoAlpha: 0, y: -8, duration: .045, ease: 'power1.in' }, .25)
        .fromTo(craftsmanship, { autoAlpha: .55, y: 8 }, { autoAlpha: 1, y: 0, duration: .03, ease: 'power2.out', immediateRender: false }, .30)
        .to(craftsmanship, { autoAlpha: 0, y: -8, duration: .045, ease: 'power1.in' }, .60)
        .fromTo(design, { autoAlpha: .55, y: 8 }, { autoAlpha: 1, y: 0, duration: .03, ease: 'power2.out', immediateRender: false }, .65)
        .fromTo(explore, { autoAlpha: .55, y: 8 }, { autoAlpha: 1, y: 0, duration: .05, ease: 'power2.out', immediateRender: false }, .65);
      triggers.push(ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: () => `+=${hero.offsetHeight - stage.offsetHeight}`,
        animation: timeline,
        scrub: true,
      }));
    }

    if (!desktop) return;
    const story = root.querySelector('.editorial-showcase');
    const image = story.querySelector('.editorial-showcase-image img');
    triggers.push(gsap.fromTo(image, { xPercent: 4, yPercent: 9, rotation: 2.5 }, {
      xPercent: -2,
      yPercent: -7,
      rotation: 0,
      ease: 'none',
      scrollTrigger: { trigger: story, start: 'top 93%', end: 'bottom 22%', scrub: 0.42 },
    }).scrollTrigger);
    triggers.push(gsap.fromTo(image, { clipPath: 'inset(0 0 58% 0)' }, {
      clipPath: 'inset(0 0 0% 0)',
      ease: 'none',
      scrollTrigger: { trigger: story, start: 'top 95%', end: 'top 40%', scrub: 0.32 },
    }).scrollTrigger);
  }, root);

  function refresh() {
    cancelAnimationFrame(refreshFrame);
    refreshFrame = requestAnimationFrame(() => {
      // On a cold Back navigation the browser can restore before the track has its full height.
      if (!restoredScroll && Number.isFinite(savedScroll)) {
        restoredScroll = true;
        window.scrollTo({ top: savedScroll, behavior: 'instant' });
      }
      ScrollTrigger.refresh();
    });
  }

  function saveScroll(event) {
    if (!event.persisted) history.replaceState({ ...history.state, cinematicScroll: window.scrollY }, '');
  }

  const sizes = new ResizeObserver(refresh);
  sizes.observe(stage);
  sizes.observe(hero.querySelector('.cinematic-text'));
  document.fonts.addEventListener('loadingdone', refresh);
  window.addEventListener('pagehide', saveScroll);
  window.addEventListener('pageshow', refresh);

  return {
    setPaused(next) {
      viewport?.setPaused(next);
      for (const trigger of triggers) {
        if (next) trigger.disable(false);
        else trigger.enable(false, false);
      }
      if (!next) refresh();
    },
    destroy() {
      cancelAnimationFrame(refreshFrame);
      document.fonts.removeEventListener('loadingdone', refresh);
      window.removeEventListener('pagehide', saveScroll);
      window.removeEventListener('pageshow', refresh);
      sizes.disconnect();
      context.revert();
      delete hero.dataset.cinematic;
      viewport?.destroy();
    },
  };
}
