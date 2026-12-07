import { start } from './start';
import { getPage, routeComponent } from './data/pages';

// Production documents have a build-time entry for their page family.
if (import.meta.env.DEV) {
  const pages = import.meta.glob('./pages/*.jsx');
  const name = routeComponent(getPage(location.pathname));
  if (name) pages[`./pages/${name}.jsx`]().then(module => start(module.default));
  else start(null);
} else {
  start(null);
}
