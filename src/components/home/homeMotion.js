import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function createHomeMotion(root) {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    autoRaf: false,
    smoothWheel: true,
    syncTouch: false,
    anchors: false,
    lerp: 0.18,
    prevent: (node) => Boolean(node.closest('dialog, .mobile-drawer, [data-native-scroll]')),
  });

  const tick = (seconds) => lenis.raf(seconds * 1000);
  const update = () => ScrollTrigger.update();
  lenis.on('scroll', update);

  const triggers = [];
  const context = gsap.context(() => {
    const story = root.querySelector('.editorial-showcase');
    const image = story.querySelector('.editorial-showcase-image img');
    triggers.push(gsap.fromTo(image, { yPercent: 2, scale: 0.96 }, {
      yPercent: -3,
      scale: 1.035,
      ease: 'none',
      scrollTrigger: { trigger: story, start: 'top 85%', end: 'bottom 22%', scrub: 0.42 },
    }).scrollTrigger);

    const frame = story.querySelector('.editorial-showcase-image');
    triggers.push(gsap.fromTo(frame, { clipPath: 'inset(4% 3% 4% 3%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.85,
      ease: 'power2.out',
      scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
    }).scrollTrigger);

    root.querySelectorAll('[data-motion-group]').forEach((group) => {
      triggers.push(gsap.from(group.querySelectorAll('[data-motion-reveal]'), {
        y: 17, opacity: 0.82, duration: 0.68, stagger: 0.095, ease: 'power2.out', immediateRender: false,
        scrollTrigger: { trigger: group, start: 'top 84%', once: true },
      }).scrollTrigger);
    });
  }, root);

  let paused = false;
  let suspended = false;
  let frame;

  function pause() {
    cancelAnimationFrame(frame);
    gsap.ticker.remove(tick);
    for (const trigger of triggers) trigger.disable(false);
    lenis.stop();
  }

  function resume() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      if (paused || suspended) return;
      lenis.start();
      lenis.reset();
      lenis.resize();
      for (const trigger of triggers) {
        // A once-only reveal can already have completed before a dialog opens.
        if (trigger.animation?.scrollTrigger === trigger) trigger.enable(false, false);
      }
      ScrollTrigger.refresh();
      gsap.ticker.add(tick);
    });
  }

  function onPageHide() {
    suspended = true;
    pause();
  }

  function onPageShow() {
    suspended = false;
    if (!paused) resume();
  }

  // Cancel wheel inertia before native fragment navigation takes over.
  function onFragmentLink(event) {
    if (event.target.closest('a[href^="#"]')) lenis.reset();
  }

  root.addEventListener('click', onFragmentLink);
  window.addEventListener('pagehide', onPageHide);
  window.addEventListener('pageshow', onPageShow);
  window.addEventListener('popstate', onPageShow);
  gsap.ticker.add(tick);

  return {
    setPaused(next) {
      if (next === paused) return;
      paused = next;
      if (paused) pause();
      else resume();
    },
    destroy() {
      cancelAnimationFrame(frame);
      root.removeEventListener('click', onFragmentLink);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('popstate', onPageShow);
      gsap.ticker.remove(tick);
      lenis.off('scroll', update);
      context.revert();
      lenis.destroy();
    },
  };
}
