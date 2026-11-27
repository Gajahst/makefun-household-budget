// Budget: the monthly plan, one line per category, with editable amounts, progress and a 50/30/20 check.
import { state, save, incomeTotal, plannedTotal, spentByCategory } from '../store.js';
import { money, money0, pct, monthName, esc } from '../format.js';

const GROUPS = { need: 'Needs', want: 'Wants', save: 'Savings' };
const TARGET = { need: 0.5, want: 0.3, save: 0.2 };

export function render() {
  const income = incomeTotal();
  const planned = plannedTotal();
  const unassigned = income - planned;
  const spent = spentByCategory();
  const groupTotals = { need: 0, want: 0, save: 0 };
  state.categories.forEach((c) => { groupTotals[c.group] += c.planned; });

  const rows = (group) => state.categories.filter((c) => c.group === group).map((c) => {
    const s = spent[c.id] || 0;
    const ratio = c.planned ? s / c.planned : (s > 0 ? 2 : 0);
    const rem = c.planned - s;
    return `<tr>
      <td><i class="dot" style="background:${c.color}"></i>${esc(c.name)}</td>
      <td class="r"><input class="money num" type="number" min="0" step="5" value="${c.planned}" data-cat="${c.id}" aria-label="Planned for ${esc(c.name)}"></td>
      <td class="r num">${money(s)}</td>
      <td class="r num ${rem < 0 ? 'neg' : ''}">${money(rem)}</td>
      <td class="hide-sm" style="width:24%"><div class="bar ${ratio > 1.001 ? 'over' : ratio > 0.85 && !c.fixed ? 'near' : ''}"><span style="width:${Math.min(ratio, 1) * 100}%"></span></div></td>
    </tr>`;
  }).join('');

  return `
  <div class="page-head">
    <div><h1>${monthName(state.month)} budget</h1>
    <p>Give every dollar of take-home pay a job. Change any planned amount and the totals update.</p></div>
  </div>

  <section class="grid g3 kpis">
    <div class="card kpi"><div class="label">Take-home income</div><div class="value num">${money0(income)}</div>
      <div class="form-row" style="margin-top:6px">${state.household.income.map((i) => `
        <label>${esc(i.who)}<input class="money num" type="number" min="0" step="10" value="${i.amount}" data-income="${i.id}"></label>`).join('')}</div></div>
    <div class="card kpi"><div class="label">Planned</div><div class="value num">${money0(planned)}</div>
      <div class="sub">${state.categories.length} categories</div></div>
    <div class="card kpi"><div class="label">Left to assign</div>
      <div class="value num ${unassigned < 0 ? 'neg' : unassigned === 0 ? 'pos' : ''}">${money0(unassigned)}</div>
      <div class="sub">${unassigned === 0 ? 'Every dollar has a job.' : unassigned > 0 ? 'Assign it to savings or the buffer.' : 'Planned more than you earn: trim a want.'}</div></div>
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Needs, wants and savings</h2>
    <p style="color:var(--muted)">A common starting split is 50% needs, 30% wants and 20% savings and extra debt payoff. Families with childcare or high rent often run needs at 55–65%; that is fine if savings still get something every month.</p>
    <div class="grid g3">${Object.keys(GROUPS).map((g) => {
      const share = income ? groupTotals[g] / income : 0;
      const diff = share - TARGET[g];
      return `<div><b>${GROUPS[g]}</b> <span class="num">${money0(groupTotals[g])} · ${pct(share)}</span>
        <div class="bar" style="margin:6px 0"><span style="width:${Math.min(share, 1) * 100}%;background:${g === 'need' ? '#1f4a3d' : g === 'want' ? '#d38b24' : '#2f7d55'}"></span></div>
        <small style="color:var(--muted)">Guide ${pct(TARGET[g])} · ${Math.abs(diff) < 0.03 ? 'on target' : diff > 0 ? `${pct(diff)} above` : `${pct(-diff)} below`}</small></div>`;
    }).join('')}</div>
  </section>

  ${Object.keys(GROUPS).map((g) => `
  <section class="card" style="margin-top:16px">
    <h2>${GROUPS[g]}</h2>
    <div style="overflow-x:auto"><table>
      <thead><tr><th>Category</th><th class="r">Planned</th><th class="r">Spent</th><th class="r">Left</th><th class="hide-sm">Progress</th></tr></thead>
      <tbody>${rows(g)}</tbody>
    </table></div>
  </section>`).join('')}`;
}

export function mount(root) {
  root.querySelectorAll('input[data-cat]').forEach((el) => el.addEventListener('change', () => {
    const c = state.categories.find((x) => x.id === el.dataset.cat);
    c.planned = Math.max(0, Math.round(Number(el.value) || 0));
    save();
  }));
  root.querySelectorAll('input[data-income]').forEach((el) => el.addEventListener('change', () => {
    const i = state.household.income.find((x) => x.id === el.dataset.income);
    i.amount = Math.max(0, Number(el.value) || 0);
    save();
  }));
}
