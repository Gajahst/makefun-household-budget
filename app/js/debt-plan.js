// Debt payoff math: month-by-month simulation of the snowball and avalanche methods.

// debts: [{name, balance, rate (APR %), minimum}], extra: dollars a month beyond the minimums.
export function simulate(debts, extra, method) {
  const list = debts.map((d) => ({ ...d, left: d.balance, paidOffMonth: null }));
  const budget = list.reduce((a, d) => a + d.minimum, 0) + extra;
  const order = () => list.filter((d) => d.left > 0.005).sort(method === 'snowball'
    ? (a, b) => a.left - b.left
    : (a, b) => b.rate - a.rate || a.left - b.left);
  const totals = [list.reduce((a, d) => a + d.left, 0)];
  let interest = 0;
  let month = 0;
  while (list.some((d) => d.left > 0.005) && month < 600) {
    month += 1;
    for (const d of list) {
      if (d.left <= 0) continue;
      const i = d.left * (d.rate / 100 / 12);
      d.left += i;
      interest += i;
    }
    let pool = budget;
    for (const d of list) {
      if (d.left <= 0) continue;
      const pay = Math.min(d.minimum, d.left, pool);
      d.left -= pay; pool -= pay;
    }
    for (const d of order()) {
      if (pool <= 0) break;
      const pay = Math.min(d.left, pool);
      d.left -= pay; pool -= pay;
    }
    for (const d of list) if (d.left <= 0.005 && d.paidOffMonth === null) { d.left = 0; d.paidOffMonth = month; }
    totals.push(list.reduce((a, d) => a + Math.max(d.left, 0), 0));
  }
  return {
    months: month,
    interest,
    stuck: month >= 600,
    order: [...list].sort((a, b) => (a.paidOffMonth ?? 1e9) - (b.paidOffMonth ?? 1e9)),
    totals,
  };
}
