import assert from 'node:assert/strict';
import test from 'node:test';
import { createHomeViewportMotion } from '../src/components/home/homeViewportMotion.js';

test('mobile showcase scroll work follows proximity and cannot resume after cleanup', t => {
  const observers = [];
  const callbacks = new Map();
  const viewport = new EventTarget();
  viewport.innerHeight = 844;
  class Observer {
    constructor(notify) { this.notify = notify; observers.push(this); }
    observe() {}
    disconnect() {}
  }
  const product = {
    getBoundingClientRect: () => ({ top: 800 }),
    style: { setProperty() {}, removeProperty() {} },
  };
  const root = Object.assign(new EventTarget(), {
    querySelector: () => product, querySelectorAll: () => [], dataset: {},
  });
  let id = 0;
  const globals = {
    window: viewport, IntersectionObserver: Observer,
    requestAnimationFrame: fn => { callbacks.set(++id, fn); return id; },
    cancelAnimationFrame: key => callbacks.delete(key),
  };
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => original ? Object.defineProperty(globalThis, key, original) : delete globalThis[key]);
  }
  const controller = createHomeViewportMotion(root);
  const scroll = () => viewport.dispatchEvent(new Event('scroll'));
  const flush = () => {
    const pending = [...callbacks.values()];
    callbacks.clear();
    pending.forEach(fn => fn());
  };
  scroll();
  assert.equal(callbacks.size, 0);
  observers[0].notify([{ isIntersecting: true }]);
  flush();
  scroll();
  scroll();
  assert.equal(callbacks.size, 1);
  controller.setPaused(true);
  scroll();
  assert.equal(callbacks.size, 0);
  controller.setPaused(false);
  observers[0].notify([{ isIntersecting: false }]);
  flush();
  scroll();
  assert.equal(callbacks.size, 0);
  controller.destroy();
  observers[0].notify([{ isIntersecting: true }]);
  scroll();
  assert.equal(callbacks.size, 0);
  assert.equal(root.dataset.nativeMotion, undefined);
});
