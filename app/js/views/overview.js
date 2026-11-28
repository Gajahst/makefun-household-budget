// Overview: the month at a glance, with the month's pace, this week's money to-do, spending, cash flow and goals.
import { state, save, incomeTotal, spentTotal, spentByCategory, plannedTotal, todayInMonth } from '../store.js';
import { money0, pct, monthName, daysInMonth, esc, toast } from '../format.js';
import { donut, cashflowBars } from '../charts.js';
import { weeklyTasks, isDone, setDone } from '../weekly-todo.js';

// The month's pace: how much of the month has gone against how much of the plan is spent.
function paceStrip(today, days, spentShare) {
  const dayShare = today / days;
  const ahead = spentShare - dayShare;
  const verdict = ahead > 0.05 ? `spending ahead of the calendar by ${pct(ahead)}` : 'on pace with the calendar';
  return `
  <div class="pace" role="img" aria-label="Day ${today} of ${days}, ${pct(spentShare)} of plan spent">
    <div class="pace-track">
      <span class="pace-spent" style="width:${Math.min(spentShare, 1) * 100}%"></span>
      <span class="pace-today" style="left:${dayShare * 100}%"><b>Day ${today}</b></span>
    </div>
    <p><b>${pct(spentShare)}</b> of the plan spent by day ${today} of ${days}: ${verdict}.</p>
  </div>`;
}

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
  const top = segs.slice(0, 6);
  const rest = segs.slice(6).reduce((a, s) => a + s.value, 0);

  const watch = state.categories.map((c) => ({ c, spent: byCat[c.id] || 0 }))
    .filter((x) => x.c.planned > 0 && x.c.group !== 'save' && !x.c.fixed)
    .map((x) => ({ ...x, ratio: x.spent / x.c.planned }))
    .sort((a, b) => b.ratio - a.ratio).slice(0, 4);

  const tasks = weeklyTasks();
  const doneCount = tasks.filter((t) => isDone(t.id)).length;
  const flowRows = [...state.history.slice(-5), { month: state.month, income, spent }]
    .map((r) => ({ label: monthName(r.month, true), income: r.income, spent: r.spent }));

  return `
  <div class="page-head">
    <div><h1>${monthName(state.month)} at a glance</h1>
    <p>${esc(state.household.name)} · ${esc(state.household.members)}</p></div>
    ${paceStrip(today, days, spent / planned)}
  </div>

  <section class="grid g4 kpis">
    <div class="card kpi"><div class="label">Take-home income</div><div class="value num">${money0(income)}</div>
      <div class="sub">${state.household.income.map((i) => `${esc(i.who)} ${money0(i.amount)}`).join(' · ')}</div></div>
    <div class="card kpi"><div class="label">Spent so far</div><div class="value num">${money0(spent)}</div>
      <div class="sub">${pct(spent / planned)} of the ${money0(planned)} plan</div></div>
    <div class="card kpi"><div class="label">Left this month</div><div class="value num ${left < 0 ? 'neg' : 'pos'}">${money0(left)}</div>
      <div class="sub">${daysLeft} days left · ${money0(Math.max(left, 0) / Math.max(daysLeft, 1))} a day</div></div>
    <div class="card kpi"><div class="label">Saved + debt paid</div><div class="value num">${money0(saved + debtPaid)}</div>
      <div class="sub">${money0(saved)} saved · ${money0(debtPaid)} to debt</div></div>
  </section>

  <section class="grid cover-row" style="margin-top:14px">
    <div class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">
        <div class="chart">${donut(segs, money0(spent), 'spent in ' + monthName(state.month, true))}</div>
        <div class="legend one">${top.map((s) => `<span><i class="dot" style="background:${s.color}"></i>${esc(s.label)} <b class="num">${money0(s.value)}</b></span>`).join('')}
          ${rest ? `<span><i class="dot" style="background:#c9bfa8"></i>Everything else <b class="num">${money0(rest)}</b></span>` : ''}</div>
      </div>
    </div>
    <div class="card todo">
      <div class="todo-head"><h2>This week's money to-do</h2><span class="tag ${doneCount === tasks.length ? 'ok' : ''}">${doneCount} of ${tasks.length} done</span></div>
      <ul class="list">${tasks.map((t) => `
        <li class="${isDone(t.id) ? 'done' : ''}"><label class="tick"><input type="checkbox" data-task="${t.id}" ${isDone(t.id) ? 'checked' : ''}>
          <span class="grow"><span class="kind k-${t.kind.toLowerCase()}">${t.kind}</span> <b>${esc(t.text)}</b><small>${esc(t.detail)}</small></span></label>
          <a class="go" href="${t.href}" aria-label="Open ${t.kind} page">→</a></li>`).join('')}
      </ul>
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

export function mount(root) {
  root.querySelectorAll('[data-task]').forEach((box) => box.addEventListener('change', () => {
    setDone(box.dataset.task, box.checked);
    save();
    toast(box.checked ? 'Marked done' : 'Back on the list');
  }));
}
