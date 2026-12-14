const editorialEase = 'cubic-bezier(.22, .75, .22, 1)';
const headingFrames = [
  { transform: 'translateY(26px)', opacity: 0.62 },
  { transform: 'translateY(0)', opacity: 1 },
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

export function createHomeViewportMotion(root) {
  const pending = new Set(root.querySelectorAll('[data-motion-group], [data-motion-collection]'));
  const running = new Map();
  let paused = false;
  let suspended = false;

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
      observer.disconnect();
      for (const animation of running.values()) animation.finish();
    } else {
      for (const target of pending) observer.observe(target);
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
      suspended = true;
      observer.disconnect();
      for (const animation of running.values()) animation.cancel();
      root.removeEventListener('focusin', onFocus);
      window.removeEventListener('pagehide', onPageHide);
      window.removeEventListener('pageshow', onPageShow);
    },
  };
}
