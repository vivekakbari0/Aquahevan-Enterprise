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

    function stop() {
      generation++;
      controller.current?.destroy();
      controller.current = null;
    }

    function start() {
      stop();
      if (reduced.matches) return;
      const current = generation;
      import('./homeMotion').then(({ createHomeMotion }) => {
        if (current !== generation || reduced.matches || !root.current) return;
        controller.current = createHomeMotion(root.current, desktop.matches);
        controller.current.setPaused(currentPause.current);
      }).catch((error) => console.warn('Optional homepage motion could not start.', error));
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
