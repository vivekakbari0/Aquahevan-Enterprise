import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { companyInfo } from './data/companyData.js';
export { routeComponent, pages, notFoundPage, pageTitle } from './data/pages.js';

import { routeComponent } from './data/pages';
const modules = import.meta.glob('./pages/*.jsx', { eager: true, import: 'default' });

export function render(page) {
  const Page = modules[`./pages/${routeComponent(page)}.jsx`];
  return renderToString(<App Page={Page} page={page} />);
}
