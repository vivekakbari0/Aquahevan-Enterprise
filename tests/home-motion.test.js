import assert from 'node:assert/strict';
import test from 'node:test';
import { createHomeViewportMotion } from '../src/components/home/homeViewportMotion.js';

test('editorial reveals use intersection without a scroll listener and clean up on exit', t => {
  const observers = [];
  const listeners = [];
  const viewport = new EventTarget();
  viewport.addEventListener = (type) => listeners.push(type);
  let disconnected = false;
  class Observer {
    constructor(notify) { this.notify = notify; observers.push(this); }
    observe() {}
    unobserve() {}
    disconnect() { disconnected = true; }
  }
  let played = 0;
  let cancelled = false;
  const heading = {
    matches: () => false,
    hasAttribute: () => true,
    animate() {
      played++;
      return { finished: new Promise(() => {}), cancel() { cancelled = true; } };
    },
  };
  const group = {
    hasAttribute: () => false,
    querySelectorAll: (selector) => selector === '[data-motion-rule]' ? [] : [heading],
  };
  const root = Object.assign(new EventTarget(), { querySelectorAll: () => [group] });
  for (const [key, value] of Object.entries({ window: viewport, IntersectionObserver: Observer })) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
  }
  const controller = createHomeViewportMotion(root);
  assert.equal(observers.length, 1);
  const [observer] = observers;
  observer.notify([{ target: group, isIntersecting: true }]);
  assert.equal(played, 1);
  assert.deepEqual(listeners, ['pagehide', 'pageshow']);
  controller.destroy();
  assert.ok(disconnected);
  assert.ok(cancelled);
  observer.notify([{ target: group, isIntersecting: true }]);
  assert.equal(played, 1);
});
