# Hearthbook: a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Gajahst/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Gajahst/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearthbook is a static household budget site for a family managing its money together: a monthly overview, a zero-based budget with a needs/wants/savings check, a spending log with search, filters and CSV export, a bill calendar and checklist, savings goals with finish dates, a snowball/avalanche debt planner and six practical guides. It ships with a worked example household (the Marlows, November 2026) and keeps every figure in the browser's own storage.

- Plain HTML, CSS and ES modules under `app/`, no build step and no network requests.
- Each page is its own module, loaded by `import()` when it is opened; the first load is the shell, the store and the example data.
- Charts are hand-drawn SVG (`app/js/charts.js`).

## Run it

```sh
node serve.ts            # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
