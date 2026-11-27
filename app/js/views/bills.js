// Bills: a month calendar of due dates, a checklist to mark each bill paid, and a form to add a new one.
import { state, save, category, newId, todayInMonth } from '../store.js';
import { money, money0, monthName, daysInMonth, esc, toast } from '../format.js';

function calendar() {
  const [y, m] = state.month.split('-').map(Number);
  const first = new Date(y, m - 1, 1).getDay();
  const days = daysInMonth(state.month);
  const today = todayInMonth();
  const cells = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => `<div class="dow">${d}</div>`);
  for (let i = 0; i < first; i++) cells.push('<div class="day blank"></div>');
  for (let d = 1; d <= days; d++) {
    const due = state.bills.filter((b) => Math.min(b.day, days) === d);
    cells.push(`<div class="day ${d === today ? 'today' : ''}"><span class="d">${d}</span>${due.map((b) =>
      `<span class="bill ${b.paid ? 'paid' : ''}" title="${esc(b.name)} ${money(b.amount)}">${money0(b.amount)}<span class="hide-sm"> ${esc(b.name.split(' ')[0])}</span></span>`).join('')}</div>`);
  }
  return `<div class="cal">${cells.join('')}</div>`;
}

export function render() {
  const total = state.bills.reduce((a, b) => a + b.amount, 0);
  const paid = state.bills.filter((b) => b.paid).reduce((a, b) => a + b.amount, 0);
  const today = todayInMonth();
  const overdue = state.bills.filter((b) => !b.paid && b.day < today);
  const auto = state.bills.filter((b) => b.autopay).length;
  const sorted = [...state.bills].sort((a, b) => a.day - b.day);

  return `
  <div class="page-head">
    <div><h1>Bills for ${monthName(state.month)}</h1>
    <p>${state.bills.length} regular bills, ${auto} on autopay. Tick each one off when the money leaves the account.</p></div>
  </div>

  <section class="grid g3 kpis">
    <div class="card kpi"><div class="label">Bills this month</div><div class="value num">${money0(total)}</div><div class="sub">${state.bills.length} payments</div></div>
    <div class="card kpi"><div class="label">Paid</div><div class="value num pos">${money0(paid)}</div><div class="sub">${state.bills.filter((b) => b.paid).length} done</div></div>
    <div class="card kpi"><div class="label">Still to pay</div><div class="value num ${overdue.length ? 'neg' : ''}">${money0(total - paid)}</div>
      <div class="sub">${overdue.length ? `${overdue.length} overdue: ${overdue.map((b) => esc(b.name)).join(', ')}` : 'Nothing overdue'}</div></div>
  </section>

  <section class="grid g2" style="margin-top:16px">
    <div class="card"><h2>Calendar</h2>${calendar()}</div>
    <div class="card">
      <h2>Checklist</h2>
      <ul class="list">${sorted.map((b) => `
        <li><input type="checkbox" data-paid="${b.id}" ${b.paid ? 'checked' : ''} aria-label="Mark ${esc(b.name)} paid">
        <div class="grow"><b style="${b.paid ? 'color:var(--muted);text-decoration:line-through' : ''}">${esc(b.name)}</b>
        <small>Day ${b.day} · ${esc(category(b.category).name)}${b.autopay ? ' · autopay' : ''}</small></div>
        <span class="num">${money(b.amount)}</span>
        ${!b.paid && b.day < today ? '<span class="tag bad">Overdue</span>' : ''}
        <button class="btn ghost small" data-remove="${b.id}" aria-label="Remove ${esc(b.name)}">✕</button></li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Add a regular bill</h2>
    <div class="form-row">
      <label style="flex:1 1 180px">Name<input id="b-name" maxlength="50" placeholder="e.g. Valley Waste pickup"></label>
      <label>Due day<input id="b-day" type="number" min="1" max="31" value="1" style="width:70px"></label>
      <label>Amount<input class="money num" id="b-amount" type="number" min="0.01" step="0.01"></label>
      <label>Category<select id="b-cat">${state.categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
      <label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" id="b-auto"> Autopay</label>
      <button class="btn" id="b-add" type="button">Add bill</button>
    </div>
  </section>`;
}

export function mount(root) {
  root.querySelectorAll('[data-paid]').forEach((el) => el.addEventListener('change', () => {
    const b = state.bills.find((x) => x.id === el.dataset.paid);
    b.paid = el.checked;
    save();
    toast(b.paid ? `${b.name} marked paid` : `${b.name} marked unpaid`);
  }));
  root.querySelectorAll('[data-remove]').forEach((el) => el.addEventListener('click', () => {
    state.bills = state.bills.filter((x) => x.id !== el.dataset.remove);
    save();
  }));
  root.querySelector('#b-add').addEventListener('click', () => {
    const name = root.querySelector('#b-name').value.trim();
    const day = Math.round(Number(root.querySelector('#b-day').value));
    const amount = Math.round(Number(root.querySelector('#b-amount').value) * 100) / 100;
    if (!name || !(day >= 1 && day <= 31) || !(amount > 0)) { toast('Add a name, a due day from 1 to 31 and an amount'); return; }
    state.bills.push({ id: newId('b'), name, day, amount, category: root.querySelector('#b-cat').value, autopay: root.querySelector('#b-auto').checked, paid: false });
    save();
    toast(`${name} added on day ${day}`);
  });
}
