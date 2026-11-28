// This week's money to-do: concrete actions worked out from the household's own bills, budget, goals and debts.
import { state, spentByCategory, incomeTotal, spentTotal, todayInMonth } from './store.js';
import { money0, monthName, daysInMonth, addMonths } from './format.js';

// Each task: { id, kind, text, detail, href }. The id is stable for the month so "done" ticks survive a reload.
export function weeklyTasks() {
  const tasks = [];
  const today = todayInMonth();
  const days = daysInMonth(state.month);
  const mon = monthName(state.month, true);
  const byCat = spentByCategory();

  // 1. Bills due in the next seven days that are unpaid, or were ticked off from this list.
  const dueSoon = state.bills.filter((x) => x.day - today <= 7 && (!x.paid || isDone(`bill-${x.id}`)));
  for (const b of dueSoon.sort((a, c) => a.day - c.day)) {
    const when = b.paid ? 'paid' : b.day < today ? 'overdue' : b.day === today ? 'due today' : `due ${mon} ${b.day}`;
    tasks.push({ id: `bill-${b.id}`, billId: b.id, kind: 'Bill', text: `Pay ${b.name} ${money0(b.amount)}`,
      detail: `${when}${b.autopay ? ' · autopay, check it cleared' : ''}`, href: '#/bills' });
  }

  // 2. The category furthest over plan, covered from the want with the most left.
  const over = state.categories.filter((c) => c.planned > 0 && (byCat[c.id] || 0) > c.planned)
    .map((c) => ({ c, by: (byCat[c.id] || 0) - c.planned })).sort((a, b) => b.by - a.by)[0];
  if (over) {
    const donor = state.categories.filter((c) => c.group === 'want' && c.id !== over.c.id)
      .map((c) => ({ c, room: c.planned - (byCat[c.id] || 0) })).sort((a, b) => b.room - a.room)[0];
    tasks.push({ id: `over-${over.c.id}`, kind: 'Budget', text: `${over.c.name} is ${money0(over.by)} over`,
      detail: donor && donor.room >= over.by ? `move ${money0(Math.ceil(over.by))} from ${donor.c.name} (${money0(donor.room)} left)` : 'trim another line to cover it',
      href: '#/budget' });
  }

  // 3. Cash to keep for the first bills of next month.
  const next = addMonths(state.month, 1);
  const early = state.bills.filter((b) => b.day <= 5);
  const earlySum = early.reduce((a, b) => a + b.amount, 0);
  if (today > days - 7 && early.length) {
    tasks.push({ id: `cushion-${next}`, kind: 'Cash', text: `Keep ${money0(earlySum)} in checking for ${monthName(next, true)} 1–5`,
      detail: `${early.length} bills, mortgage ${money0(early.find((b) => b.category === 'housing')?.amount || 0)} first`, href: '#/bills' });
  }

  // 4. Next debt payment and where any extra goes (highest rate first).
  const target = [...state.debts].filter((d) => d.balance > 0).sort((a, b) => b.rate - a.rate)[0];
  if (target) {
    tasks.push({ id: `debt-${target.id}`, kind: 'Debt', text: `Extra payments go to ${target.name}`,
      detail: `${target.rate}% APR · ${money0(target.balance)} left`, href: '#/debt' });
  }

  // 5. What is left once every bill without a logged payment is covered, swept into the goal closest to its deadline.
  const logged = (b) => state.transactions.some((t) => t.date.startsWith(state.month) && t.category === b.category && Math.abs(t.amount - b.amount) < 0.01);
  const unpaid = state.bills.filter((b) => !logged(b)).reduce((a, b) => a + b.amount, 0);
  const spare = incomeTotal() - spentTotal() - unpaid;
  const goal = state.goals.find((g) => g.id === 'g-gifts' && g.saved < g.target) ||
    state.goals.filter((g) => g.saved < g.target).sort((a, b) => (a.target - a.saved) - (b.target - b.saved))[0];
  if (goal && spare > 0) {
    const amt = Math.min(goal.target - goal.saved, Math.floor(spare / 10) * 10);
    tasks.push({ id: `save-${goal.id}`, kind: 'Save', text: `Move ${money0(amt)} to ${goal.name}`,
      detail: `${money0(spare)} spare after bills · ${amt >= goal.target - goal.saved ? 'finishes this goal' : `${money0(goal.target - goal.saved - amt)} still to go`}`, href: '#/goals' });
  }
  return tasks;
}

export function isDone(id) { return Boolean(state.todoDone && state.todoDone[`${state.month}:${id}`]); }

// Ticking a bill task also marks that bill paid on the Bills page, and unticking reopens it.
export function setDone(id, done) {
  state.todoDone = state.todoDone || {};
  if (done) state.todoDone[`${state.month}:${id}`] = true;
  else delete state.todoDone[`${state.month}:${id}`];
  const bill = id.startsWith('bill-') && state.bills.find((b) => `bill-${b.id}` === id);
  if (bill) bill.paid = done;
}
