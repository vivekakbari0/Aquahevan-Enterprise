import { useEffect, useLayoutEffect, useRef } from 'react';

export function useHomeMotion(root, paused) {
  const controller = useRef(null);
  const currentPause = useRef(paused);

  useLayoutEffect(() => {
    currentPause.current = paused;
    controller.current?.setPaused(paused);
  }, [paused]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let generation = 0;
    let cancelIdle;

    function stop() {
      generation++;
      cancelIdle?.();
      controller.current?.destroy();
      controller.current = null;
    }

    function start() {
      stop();
      if (!desktop.matches) return;
      const current = generation;
      const load = async () => {
        try {
          const { createHomeMotion } = await import('./homeMotion');
          if (current !== generation || !desktop.matches || !root.current) return;
          controller.current = createHomeMotion(root.current);
          controller.current.setPaused(currentPause.current);
        } catch (error) {
          console.warn('Optional homepage motion could not start.', error);
        }
      };
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(load, { timeout: 1200 });
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(load, 350);
        cancelIdle = () => window.clearTimeout(id);
      }
    }

    function onLoad() { start(); }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', onLoad, { once: true });
    desktop.addEventListener('change', start);

    return () => {
      window.removeEventListener('load', onLoad);
      desktop.removeEventListener('change', start);
      stop();
    };
  }, [root]);
}
