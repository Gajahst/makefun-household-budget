// Overview: the month at a glance, with income, spending, what is left, bills due soon and goals.
import { state, incomeTotal, spentTotal, spentByCategory, plannedTotal, todayInMonth } from '../store.js';
import { money, money0, pct, monthName, daysInMonth, esc } from '../format.js';
import { donut, cashflowBars } from '../charts.js';

export function render() {
  const income = incomeTotal();
  const spent = spentTotal();
  const planned = plannedTotal();
  const left = income - spent;
  const today = todayInMonth();
  const days = daysInMonth(state.month);
  const daysLeft = Math.max(days - today, 0);
  const byCat = spentByCategory();
  const saved = (byCat.savings || 0);
  const debtPaid = (byCat.debt || 0);

  const segs = state.categories.map((c) => ({ label: c.name, value: byCat[c.id] || 0, color: c.color }))
    .filter((s) => s.value > 0).sort((a, b) => b.value - a.value);
  const top = segs.slice(0, 8);

  const watch = state.categories.map((c) => ({ c, spent: byCat[c.id] || 0 }))
    .filter((x) => x.c.planned > 0 && x.c.group !== 'save' && !x.c.fixed)
    .map((x) => ({ ...x, ratio: x.spent / x.c.planned }))
    .sort((a, b) => b.ratio - a.ratio).slice(0, 4);

  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.day - b.day).slice(0, 5);
  const flowRows = [...state.history.slice(-5), { month: state.month, income, spent }]
    .map((r) => ({ label: monthName(r.month, true), income: r.income, spent: r.spent }));

  return `
  <div class="page-head">
    <div><h1>${monthName(state.month)} at a glance</h1>
    <p>${esc(state.household.name)} · ${esc(state.household.members)}</p></div>
    <a class="btn" href="#/spending">+ Add a purchase</a>
  </div>

  <section class="grid g4 kpis">
    <div class="card kpi"><div class="label">Take-home income</div><div class="value num">${money0(income)}</div>
      <div class="sub">${state.household.income.map((i) => `${esc(i.who)} ${money0(i.amount)}`).join(' · ')}</div></div>
    <div class="card kpi"><div class="label">Spent so far</div><div class="value num">${money0(spent)}</div>
      <div class="sub">${pct(spent / planned)} of the ${money0(planned)} plan</div></div>
    <div class="card kpi"><div class="label">Left this month</div><div class="value num ${left < 0 ? 'neg' : 'pos'}">${money0(left)}</div>
      <div class="sub">${daysLeft} days to go · about ${money0(Math.max(left, 0) / Math.max(daysLeft, 1))} a day</div></div>
    <div class="card kpi"><div class="label">Saved + debt paid</div><div class="value num">${money0(saved + debtPaid)}</div>
      <div class="sub">${money0(saved)} saved · ${money0(debtPaid)} to debt</div></div>
  </section>

  <section class="grid g2" style="margin-top:16px">
    <div class="card">
      <h2>Where the money went</h2>
      <div class="grid" style="grid-template-columns:minmax(150px,220px) 1fr;align-items:center">
        <div class="chart">${donut(segs, money0(spent), 'spent in ' + monthName(state.month, true))}</div>
        <div class="legend">${top.map((s) => `<span><i class="dot" style="background:${s.color}"></i>${esc(s.label)} <b class="num">${money0(s.value)}</b></span>`).join('')}</div>
      </div>
    </div>
    <div class="card">
      <h2>Bills still to pay</h2>
      <ul class="list">${upcoming.length ? upcoming.map((b) => `
        <li><div class="grow"><b>${esc(b.name)}</b><small>Due ${monthName(state.month, true)} ${b.day}${b.autopay ? ' · autopay' : ''}</small></div>
        <span class="num">${money(b.amount)}</span>
        <span class="tag ${b.day < today ? 'bad' : b.day - today <= 3 ? 'warn' : ''}">${b.day < today ? 'Overdue' : b.day === today ? 'Today' : `in ${b.day - today}d`}</span></li>`).join('') :
        '<li>Every bill this month is paid.</li>'}
      </ul>
      <p style="margin-top:10px"><a href="#/bills">See the bill calendar →</a></p>
    </div>
  </section>

  <section class="grid g2" style="margin-top:16px">
    <div class="card">
      <h2>Income vs spending, last 6 months</h2>
      <div class="chart">${cashflowBars(flowRows)}</div>
      <p class="sub" style="color:var(--muted);font-size:.85rem"><i class="dot" style="background:#8fae93"></i>Income <i class="dot" style="background:#1f4a3d;margin-left:10px"></i>Spending <i class="dot" style="background:#b4513a;margin-left:10px"></i>Spent more than earned</p>
    </div>
    <div class="card">
      <h2>Categories to watch</h2>
      <ul class="list">${watch.map((w) => `
        <li><div class="grow"><b>${esc(w.c.name)}</b><small class="num">${money0(w.spent)} of ${money0(w.c.planned)}</small>
        <div class="bar ${w.ratio > 1 ? 'over' : w.ratio > 0.85 ? 'near' : ''}"><span style="width:${Math.min(w.ratio, 1) * 100}%"></span></div></div>
        <span class="tag ${w.ratio > 1 ? 'bad' : w.ratio > 0.85 ? 'warn' : 'ok'}">${pct(w.ratio)}</span></li>`).join('')}
      </ul>
      <p style="margin-top:10px"><a href="#/budget">Adjust the plan →</a></p>
    </div>
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Goals</h2>
    <div class="grid g4">${state.goals.map((g) => `
      <a href="#/goals" style="text-decoration:none;color:inherit"><b>${esc(g.name)}</b>
      <div class="bar" style="margin:6px 0"><span style="width:${Math.min(g.saved / g.target, 1) * 100}%;background:${g.color}"></span></div>
      <small class="num" style="color:var(--muted)">${money0(g.saved)} of ${money0(g.target)}</small></a>`).join('')}
    </div>
  </section>`;
}
