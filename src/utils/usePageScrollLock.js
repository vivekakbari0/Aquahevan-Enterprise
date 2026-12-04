import { useLayoutEffect } from 'react';

export function usePageScrollLock(locked) {
  useLayoutEffect(() => {
    if (!locked) return;

    const { body, documentElement } = document;
    const { scrollX, scrollY } = window;
    const bodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      width: body.style.width,
      overflow: body.style.overflow,
    };
    const { overflow, scrollBehavior, scrollbarGutter } = documentElement.style;

    // Keep the page at the same offset even on mobile browsers that scroll
    // through an overflow lock when a gesture reaches the end of a drawer.
    documentElement.style.scrollbarGutter = 'stable';
    documentElement.style.overflow = 'hidden';
    Object.assign(body.style, {
      position: 'fixed',
      top: `${-scrollY}px`,
      left: `${-scrollX}px`,
      width: '100%',
      overflow: 'hidden',
    });

    return () => {
      Object.assign(body.style, bodyStyles);
      documentElement.style.overflow = overflow;
      documentElement.style.scrollbarGutter = scrollbarGutter;
      documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(scrollX, scrollY);
      documentElement.style.scrollBehavior = scrollBehavior;
    };
  }, [locked]);
}
