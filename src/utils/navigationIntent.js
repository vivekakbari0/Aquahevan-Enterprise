// Restrict speculation to one explicit, same-origin page intent per document.
export function enableNavigationIntent() {
  const connection = navigator.connection;
  const slow = () => connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
  if (!HTMLScriptElement.supports?.('speculationrules') || slow()) return;
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  let timer;
  const cancel = () => clearTimeout(timer);
  function intent(event) {
    const link = event.target.closest?.('a[href]');
    cancel();
    if (!link || link.target || link.download || slow()) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || url.search || url.hash) return;
    if (!/^\/(?:products(?:\/[a-z-]+)?|catalogue|about|manufacturing|contact)?$/.test(url.pathname)) return;
    const touch = event.type === 'pointerdown';
    if (touch && event.pointerType !== 'touch') return;
    if (event.type === 'pointerover' && event.pointerType !== 'mouse') return;
    const request = () => {
      if (slow() || document.visibilityState !== 'visible') return;
      const rule = document.createElement('script');
      rule.type = 'speculationrules';
      rule.textContent = JSON.stringify({ prefetch: [{ urls: [url.href] }] });
      document.head.append(rule);
      events.abort();
    };
    if (touch) request();
    else timer = setTimeout(request, 120);
  }
  for (const type of ['pointerover', 'focusin', 'pointerdown']) document.addEventListener(type, intent, options);
  for (const type of ['pointerout', 'focusout']) document.addEventListener(type, cancel, options);
}
