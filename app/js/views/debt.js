// Debt plan: list the household's debts, choose snowball or avalanche and an extra amount, see the payoff path.
import { state, save, newId } from '../store.js';
import { money, money0, monthName, addMonths, esc, toast } from '../format.js';
import { simulate } from '../debt-plan.js';
import { balanceLines } from '../charts.js';

const plan = { extra: 150, method: 'avalanche' };

function months(n) {
  const y = Math.floor(n / 12), m = n % 12;
  return [y ? `${y} yr` : '', m ? `${m} mo` : ''].filter(Boolean).join(' ') || '0 mo';
}

export function render() {
  const debts = state.debts;
  const total = debts.reduce((a, d) => a + d.balance, 0);
  const mins = debts.reduce((a, d) => a + d.minimum, 0);
  const chosen = simulate(debts, plan.extra, plan.method);
  const other = simulate(debts, plan.extra, plan.method === 'snowball' ? 'avalanche' : 'snowball');
  const base = simulate(debts, 0, plan.method);
  const saving = base.interest - chosen.interest;

  return `
  <div class="page-head">
    <div><h1>Debt payoff plan</h1>
    <p>${money0(total)} owed across ${debts.length} debts, ${money0(mins)} a month in minimums.</p></div>
  </div>

  <section class="card">
    <div class="form-row" style="gap:16px">
      <div><div style="font-size:.8rem;color:var(--muted)">Method</div>
        <div class="seg" role="group" aria-label="Payoff method">
          <button type="button" data-method="avalanche" aria-pressed="${plan.method === 'avalanche'}">Avalanche: highest rate first</button>
          <button type="button" data-method="snowball" aria-pressed="${plan.method === 'snowball'}">Snowball: smallest balance first</button>
        </div></div>
      <label style="flex:1 1 220px">Extra each month: <b class="num" id="extra-label">${money0(plan.extra)}</b>
        <input type="range" id="extra" min="0" max="1000" step="25" value="${plan.extra}"></label>
    </div>
  </section>

  <section class="grid g4 kpis" style="margin-top:16px">
    <div class="card kpi"><div class="label">Debt-free in</div><div class="value">${chosen.stuck ? 'Never' : months(chosen.months)}</div>
      <div class="sub">${chosen.stuck ? 'Minimums do not cover interest' : 'around ' + monthName(addMonths(state.month, chosen.months))}</div></div>
    <div class="card kpi"><div class="label">Interest paid</div><div class="value num">${money0(chosen.interest)}</div>
      <div class="sub">${Math.abs(other.interest - chosen.interest) < 1 ? 'Both methods pick the same order here' : `${plan.method === 'avalanche' ? 'Snowball' : 'Avalanche'} would cost ${money0(other.interest)}`}</div></div>
    <div class="card kpi"><div class="label">Saved by the extra</div><div class="value num pos">${money0(Math.max(saving, 0))}</div>
      <div class="sub">${months(Math.max(base.months - chosen.months, 0))} sooner than minimums only</div></div>
    <div class="card kpi"><div class="label">Monthly payment</div><div class="value num">${money0(mins + plan.extra)}</div>
      <div class="sub">${money0(mins)} minimums + ${money0(plan.extra)} extra</div></div>
  </section>

  <section class="grid g2" style="margin-top:16px">
    <div class="card"><h2>Total balance over time</h2>
      <div class="chart">${balanceLines([
        { label: 'Minimums only', color: '#c9b98f', points: base.totals },
        { label: 'Your plan', color: '#b4513a', points: chosen.totals },
      ])}</div>
      <p style="font-size:.85rem;color:var(--muted)"><i class="dot" style="background:#b4513a"></i>Your plan <i class="dot" style="background:#c9b98f;margin-left:10px"></i>Minimums only</p>
    </div>
    <div class="card"><h2>Payoff order</h2>
      <ol class="list">${chosen.order.map((d, i) => `
        <li><span class="tag ${i === 0 ? 'warn' : ''}">${i + 1}</span><div class="grow"><b>${esc(d.name)}</b>
        <small class="num">${money(d.balance)} at ${d.rate}% · min ${money0(d.minimum)}</small></div>
        <span style="text-align:right"><b>${d.paidOffMonth ? monthName(addMonths(state.month, d.paidOffMonth), true) + ' ' + addMonths(state.month, d.paidOffMonth).slice(0, 4) : '—'}</b><small style="display:block;color:var(--muted)">paid off</small></span></li>`).join('')}
      </ol>
      <p style="font-size:.88rem;color:var(--muted);margin-top:8px">When one debt is paid off, its minimum rolls into the next one on the list, so the monthly payment never shrinks until the last balance is gone.</p>
    </div>
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Your debts</h2>
    <div style="overflow-x:auto"><table>
      <thead><tr><th>Debt</th><th class="r">Balance</th><th class="r">APR %</th><th class="r">Minimum</th><th></th></tr></thead>
      <tbody>${debts.map((d) => `<tr>
        <td>${esc(d.name)}</td>
        <td class="r"><input class="money num" type="number" min="0" step="10" value="${d.balance}" data-f="balance" data-id="${d.id}" aria-label="Balance"></td>
        <td class="r"><input class="money num" style="width:70px" type="number" min="0" step="0.1" value="${d.rate}" data-f="rate" data-id="${d.id}" aria-label="Rate"></td>
        <td class="r"><input class="money num" type="number" min="0" step="5" value="${d.minimum}" data-f="minimum" data-id="${d.id}" aria-label="Minimum"></td>
        <td class="r"><button class="btn ghost small" data-del="${d.id}" type="button">Remove</button></td></tr>`).join('')}
      </tbody></table></div>
    <div class="form-row" style="margin-top:12px">
      <label style="flex:1 1 160px">New debt<input id="d-name" maxlength="40" placeholder="e.g. Dental payment plan"></label>
      <label>Balance<input class="money num" id="d-bal" type="number" min="1" step="10"></label>
      <label>APR %<input class="money num" id="d-rate" type="number" min="0" step="0.1" style="width:70px"></label>
      <label>Minimum<input class="money num" id="d-min" type="number" min="1" step="5"></label>
      <button class="btn" id="d-add" type="button">Add debt</button>
    </div>
  </section>`;
}

export function mount(root) {
  root.querySelectorAll('[data-method]').forEach((b) => b.addEventListener('click', () => { plan.method = b.dataset.method; save(); }));
  const range = root.querySelector('#extra');
  range.addEventListener('input', () => { root.querySelector('#extra-label').textContent = money0(Number(range.value)); });
  range.addEventListener('change', () => { plan.extra = Number(range.value); save(); });
  root.querySelectorAll('input[data-f]').forEach((el) => el.addEventListener('change', () => {
    const d = state.debts.find((x) => x.id === el.dataset.id);
    d[el.dataset.f] = Math.max(0, Number(el.value) || 0);
    save();
  }));
  root.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    state.debts = state.debts.filter((d) => d.id !== b.dataset.del);
    save();
  }));
  root.querySelector('#d-add').addEventListener('click', () => {
    const name = root.querySelector('#d-name').value.trim();
    const balance = Number(root.querySelector('#d-bal').value);
    const rate = Number(root.querySelector('#d-rate').value);
    const minimum = Number(root.querySelector('#d-min').value);
    if (!name || !(balance > 0) || !(rate >= 0) || !(minimum > 0)) { toast('Fill in name, balance, rate and minimum'); return; }
    state.debts.push({ id: newId('d'), name, balance, rate, minimum });
    save();
    toast(`${name} added to the plan`);
  });
}
