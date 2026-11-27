// Spending: record purchases, search and filter the month's transactions, delete mistakes and export CSV.
import { state, save, monthTx, category, newId, todayInMonth } from '../store.js';
import { money, monthName, shortDate, esc, toast } from '../format.js';

let filter = { q: '', cat: 'all' };

function filtered() {
  const q = filter.q.trim().toLowerCase();
  return monthTx()
    .filter((t) => filter.cat === 'all' || t.category === filter.cat)
    .filter((t) => !q || t.payee.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
}

function options(selected) {
  return state.categories.map((c) => `<option value="${c.id}" ${c.id === selected ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
}

function listHtml() {
  const rows = filtered();
  const total = rows.reduce((a, t) => a + t.amount, 0);
  if (!rows.length) return '<p style="color:var(--muted)">No transactions match. Clear the search or pick another category.</p>';
  return `<p class="num" style="color:var(--muted)">${rows.length} transaction${rows.length === 1 ? '' : 's'} · ${money(total)}</p>
  <ul class="list">${rows.map((t) => {
    const c = category(t.category);
    return `<li><span class="tag" style="min-width:52px;text-align:center">${shortDate(t.date)}</span>
      <div class="grow"><b>${esc(t.payee)}</b><small><i class="dot" style="background:${c.color}"></i>${esc(c.name)}${t.note ? ' · ' + esc(t.note) : ''}</small></div>
      <span class="num"><b>${money(t.amount)}</b></span>
      <button class="btn ghost small" data-del="${t.id}" aria-label="Delete ${esc(t.payee)}">Delete</button></li>`;
  }).join('')}</ul>`;
}

export function render() {
  const day = String(todayInMonth()).padStart(2, '0');
  return `
  <div class="page-head">
    <div><h1>Spending in ${monthName(state.month)}</h1>
    <p>Log purchases as they happen, or sit down with receipts once a week. Each one counts against its budget line.</p></div>
    <button class="btn ghost" id="export" type="button">Export CSV</button>
  </div>

  <section class="card">
    <h2>Add a purchase</h2>
    <div class="form-row" id="add-form">
      <label>Date<input type="date" id="f-date" value="${state.month}-${day}" min="${state.month}-01" max="${state.month}-31"></label>
      <label style="flex:1 1 180px">Where<input id="f-payee" placeholder="e.g. Fresh Acre Market" maxlength="60"></label>
      <label>Category<select id="f-cat">${options('groceries')}</select></label>
      <label>Amount<input class="money num" id="f-amount" type="number" min="0.01" step="0.01" placeholder="0.00"></label>
      <label style="flex:1 1 140px">Note<input id="f-note" maxlength="80" placeholder="optional"></label>
      <button class="btn" id="f-add" type="button">Add</button>
    </div>
  </section>

  <section class="card" style="margin-top:16px">
    <div class="form-row" style="margin-bottom:10px">
      <label style="flex:1 1 200px">Search<input id="q" type="search" value="${esc(filter.q)}" placeholder="Payee or note"></label>
      <label>Category<select id="cat"><option value="all">All categories</option>${options(filter.cat)}</select></label>
    </div>
    <div id="tx-list">${listHtml()}</div>
  </section>`;
}

export function mount(root) {
  const list = root.querySelector('#tx-list');
  const refresh = () => { list.innerHTML = listHtml(); };
  root.querySelector('#q').addEventListener('input', (e) => { filter.q = e.target.value; refresh(); });
  root.querySelector('#cat').addEventListener('change', (e) => { filter.cat = e.target.value; refresh(); });

  list.addEventListener('click', (e) => {
    const id = e.target.dataset && e.target.dataset.del;
    if (!id) return;
    state.transactions = state.transactions.filter((t) => t.id !== id);
    save();
    toast('Transaction deleted');
  });

  root.querySelector('#f-add').addEventListener('click', () => {
    const payee = root.querySelector('#f-payee').value.trim();
    const amount = Math.round(Number(root.querySelector('#f-amount').value) * 100) / 100;
    const date = root.querySelector('#f-date').value;
    if (!payee || !(amount > 0) || !date.startsWith(state.month)) {
      toast('Add where, an amount and a date in ' + monthName(state.month));
      return;
    }
    state.transactions.push({ id: newId('tx'), date, payee, category: root.querySelector('#f-cat').value, amount, note: root.querySelector('#f-note').value.trim() });
    save();
    toast(`Added ${money(amount)} at ${payee}`);
  });

  root.querySelector('#export').addEventListener('click', () => {
    const lines = [['Date', 'Payee', 'Category', 'Amount', 'Note'].join(',')].concat(
      filtered().map((t) => [t.date, t.payee, category(t.category).name, t.amount.toFixed(2), t.note || '']
        .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')));
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `hearthbook-${state.month}.csv` });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}
