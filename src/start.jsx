import React from 'react';
import { enableNavigationIntent } from './utils/navigationIntent';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { getPage, pages } from './data/pages.js';
import './styles/index.css';
import './styles/luxury-theme.css';
import './styles/responsive.css';
import './styles/editorial.css';

export function start(Page, { ProductDetails } = {}) {
  if (document.readyState === "complete") enableNavigationIntent();
  else window.addEventListener("load", enableNavigationIntent, { once: true });
  const root = document.getElementById('root');
  const hash = window.location.hash.slice(1).toLowerCase();
  const legacyPage = ['home', 'products', 'about', 'contact'].includes(hash) ? pages[hash] : undefined;

  if (window.location.pathname === '/' && legacyPage && legacyPage !== pages.home) {
    window.location.replace(legacyPage.path + window.location.search);
  } else {
    if (window.location.pathname === '/' && legacyPage === pages.home) {
      window.history.replaceState(null, '', '/' + window.location.search);
    }

    const app = (
      <React.StrictMode>
        <ErrorBoundary>
          <App Page={Page} page={getPage(window.location.pathname)} ProductDetails={ProductDetails} />
        </ErrorBoundary>
      </React.StrictMode>
    );

    if (root.dataset.prerendered) {
      hydrateRoot(root, app);
    } else {
      createRoot(root).render(app);
    }
  }
}
