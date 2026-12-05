import { useEffect, useLayoutEffect, useRef } from 'react';

export function useHomeMotion(root, paused) {
  const controller = useRef(null);
  const currentPause = useRef(paused);

  useLayoutEffect(() => {
    currentPause.current = paused;
    controller.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let generation = 0;
    let cancelSchedule;

    function stop() {
      generation++;
      cancelSchedule?.();
      controller.current?.destroy();
      controller.current = null;
    }

    function start() {
      stop();
      if (reduced.matches) return;
      const current = generation;
      const fullMotion = desktop.matches;

      const load = async () => {
        try {
          const create = fullMotion
            ? (await import('./homeMotion')).createHomeMotion
            : (await import('./homeViewportMotion')).createHomeViewportMotion;
          if (current !== generation || reduced.matches || !root.current) return;
          controller.current = create(root.current);
          controller.current.setPaused(currentPause.current);
        } catch (error) {
          console.warn('Optional homepage motion could not start.', error);
        }
      };

      if (!fullMotion) {
        if ('IntersectionObserver' in window && 'animate' in Element.prototype) load();
        return;
      }

      function scheduleDesktop() {
        if (typeof window.requestIdleCallback === 'function') {
          const id = window.requestIdleCallback(load, { timeout: 1200 });
          cancelSchedule = () => window.cancelIdleCallback(id);
        } else {
          const id = window.setTimeout(load, 350);
          cancelSchedule = () => window.clearTimeout(id);
        }
      }

      if (document.readyState === 'complete') scheduleDesktop();
      else {
        window.addEventListener('load', scheduleDesktop, { once: true });
        cancelSchedule = () => window.removeEventListener('load', scheduleDesktop);
      }
    }

    start();
    desktop.addEventListener('change', start);
    reduced.addEventListener('change', start);

    return () => {
      desktop.removeEventListener('change', start);
      reduced.removeEventListener('change', start);
      stop();
    };
  }, [root]);
}
