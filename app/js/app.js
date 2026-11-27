// Boots the site: the hash router, the active nav link and lazy loading of each page.
import { state, onChange, resetToExample } from './store.js';
import { monthName, toast } from './format.js';

const routes = {
  overview: () => import('./views/overview.js'),
  budget: () => import('./views/budget.js'),
  spending: () => import('./views/spending.js'),
  bills: () => import('./views/bills.js'),
  goals: () => import('./views/goals.js'),
  debt: () => import('./views/debt.js'),
  guides: () => import('./views/guides.js'),
};

const titles = {
  overview: 'Overview', budget: 'Budget', spending: 'Spending', bills: 'Bills',
  goals: 'Savings goals', debt: 'Debt plan', guides: 'Guides',
};

const app = document.getElementById('app');

function parseHash() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const name = routes[parts[0]] ? parts[0] : 'overview';
  return { name, arg: parts[1] ? decodeURIComponent(parts[1]) : null };
}

function markNav(name) {
  document.querySelectorAll('.nav a').forEach((a) => {
    if (a.dataset.route === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const active = document.querySelector('.nav a[aria-current]');
  if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });
}

let current = null;
async function render(keepScroll = false) {
  const { name, arg } = parseHash();
  markNav(name);
  document.title = `${titles[name]} · Hearthbook`;
  const view = await routes[name]();
  current = { name, arg };
  app.innerHTML = view.render(arg);
  if (view.mount) view.mount(app, arg);
  if (!keepScroll) window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render());
onChange(() => current && render(true));

document.getElementById('month-label').textContent = monthName(state.month);
document.getElementById('reset').addEventListener('click', () => {
  if (confirm('Replace your figures with the Marlow example household?')) {
    resetToExample();
    toast('Example household restored');
  }
});

render();
