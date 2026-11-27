// The household's data: loaded from this browser's storage, seeded with the example household on first visit.
import * as seed from './seed.js';

const KEY = 'hearthbook.v1';
const listeners = new Set();

function fresh() {
  return JSON.parse(JSON.stringify({
    month: seed.SEED_MONTH,
    household: seed.household,
    categories: seed.categories,
    transactions: seed.transactions,
    history: seed.history,
    bills: seed.bills.map((b) => ({ ...b, paid: false })),
    goals: seed.goals,
    debts: seed.debts,
    nextId: 1000,
  }));
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage blocked: work from memory */ }
  const s = fresh();
  markPastBillsPaid(s);
  return s;
}

// Bills whose matching payment is already in the transaction list start as paid.
function markPastBillsPaid(s) {
  for (const b of s.bills) {
    b.paid = s.transactions.some((t) => t.category === b.category && Math.abs(t.amount - b.amount) < 0.01);
  }
}

export const state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  listeners.forEach((fn) => fn());
}

export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export function newId(prefix) { state.nextId += 1; return `${prefix}-${state.nextId}`; }

export function resetToExample() {
  const s = fresh();
  markPastBillsPaid(s);
  Object.keys(state).forEach((k) => delete state[k]);
  Object.assign(state, s);
  save();
}

// ---- Derived figures ----
export const incomeTotal = () => state.household.income.reduce((a, i) => a + i.amount, 0);
export const plannedTotal = () => state.categories.reduce((a, c) => a + c.planned, 0);
export const monthTx = () => state.transactions.filter((t) => t.date.startsWith(state.month));
export const spentTotal = () => monthTx().reduce((a, t) => a + t.amount, 0);
export const category = (id) => state.categories.find((c) => c.id === id) || { id, name: id, color: '#999', planned: 0 };

export function spentByCategory() {
  const m = Object.fromEntries(state.categories.map((c) => [c.id, 0]));
  for (const t of monthTx()) m[t.category] = (m[t.category] || 0) + t.amount;
  return m;
}

// The day of the budget month treated as "today": the real date inside that month, else its last day.
export function todayInMonth() {
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [y, m] = state.month.split('-').map(Number);
  if (ym === state.month) return now.getDate();
  return ym > state.month ? new Date(y, m, 0).getDate() : 1;
}
