import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export { companyInfo } from './data/companyData.js';
export { pages, notFoundPage, pageTitle } from './data/pages.js';

export function render(page) {
  return renderToString(<App page={page} />);
}
