// Savings goals: progress rings, a finish date at the current monthly amount, contributions and new goals.
import { state, save, newId } from '../store.js';
import { money0, monthName, addMonths, esc, toast } from '../format.js';
import { ring } from '../charts.js';

const PALETTE = ['#1f4a3d', '#5b86a6', '#d38b24', '#7a5577', '#2f7d55', '#b4513a'];

function finish(g) {
  const left = g.target - g.saved;
  if (left <= 0) return 'Reached. Time to celebrate, then pick the next goal.';
  if (!(g.monthly > 0)) return 'Set a monthly amount to see a finish date.';
  const months = Math.ceil(left / g.monthly);
  return `${money0(left)} to go · about ${months} month${months === 1 ? '' : 's'}, around ${monthName(addMonths(state.month, months))}`;
}

export function render() {
  const saved = state.goals.reduce((a, g) => a + g.saved, 0);
  const monthly = state.goals.reduce((a, g) => a + (g.monthly || 0), 0);
  return `
  <div class="page-head">
    <div><h1>Savings goals</h1>
    <p>${money0(saved)} set aside across ${state.goals.length} goals, growing by ${money0(monthly)} a month.</p></div>
  </div>

  <section class="grid g2">${state.goals.map((g) => `
    <div class="card">
      <div class="goal">${ring(g.saved / g.target, g.color)}
        <div style="flex:1;min-width:0"><h2 style="margin:0">${esc(g.name)}</h2>
        <small style="color:var(--muted)">${esc(g.note)}</small>
        <div class="num" style="margin-top:4px"><b>${money0(g.saved)}</b> of ${money0(g.target)} · ${money0(g.monthly)}/month</div>
        <small>${finish(g)}</small></div>
      </div>
      <div class="form-row" style="margin-top:10px">
        <label>Add or withdraw<input class="money num" type="number" step="10" value="50" data-amt="${g.id}"></label>
        <button class="btn small" data-add="${g.id}" type="button">Add to goal</button>
        <label>Monthly<input class="money num" type="number" min="0" step="10" value="${g.monthly}" data-monthly="${g.id}"></label>
        <button class="btn ghost small" data-del="${g.id}" type="button">Remove</button>
      </div>
    </div>`).join('')}
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Start a new goal</h2>
    <div class="form-row">
      <label style="flex:1 1 180px">Goal<input id="g-name" maxlength="40" placeholder="e.g. New water heater"></label>
      <label>Target<input class="money num" id="g-target" type="number" min="1" step="50"></label>
      <label>Saved so far<input class="money num" id="g-saved" type="number" min="0" step="10" value="0"></label>
      <label>Per month<input class="money num" id="g-monthly" type="number" min="0" step="10" value="50"></label>
      <button class="btn" id="g-add" type="button">Create goal</button>
    </div>
    <p style="color:var(--muted);margin-top:10px">Tip: keep goal money in a separate high-yield savings account and name the account after the goal. It is easier to leave alone money that already has a name.</p>
  </section>`;
}

export function mount(root) {
  const goal = (id) => state.goals.find((g) => g.id === id);
  root.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => {
    const g = goal(b.dataset.add);
    const amt = Number(root.querySelector(`[data-amt="${g.id}"]`).value) || 0;
    g.saved = Math.max(0, Math.round((g.saved + amt) * 100) / 100);
    save();
    toast(`${g.name}: ${money0(g.saved)} saved`);
  }));
  root.querySelectorAll('[data-monthly]').forEach((el) => el.addEventListener('change', () => {
    goal(el.dataset.monthly).monthly = Math.max(0, Number(el.value) || 0);
    save();
  }));
  root.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
    state.goals = state.goals.filter((g) => g.id !== b.dataset.del);
    save();
  }));
  root.querySelector('#g-add').addEventListener('click', () => {
    const name = root.querySelector('#g-name').value.trim();
    const target = Number(root.querySelector('#g-target').value);
    if (!name || !(target > 0)) { toast('Give the goal a name and a target'); return; }
    state.goals.push({
      id: newId('g'), name, note: 'Your own goal', target,
      saved: Math.max(0, Number(root.querySelector('#g-saved').value) || 0),
      monthly: Math.max(0, Number(root.querySelector('#g-monthly').value) || 0),
      color: PALETTE[state.goals.length % PALETTE.length],
    });
    save();
    toast(`${name} created`);
  });
}
