// Small hand-drawn SVG charts: donut, progress ring, income-vs-spending bars and a balance line.
import { money0, esc } from './format.js';

const TAU = Math.PI * 2;

function arc(cx, cy, r, a0, a1) {
  const x0 = cx + r * Math.sin(a0), y0 = cy - r * Math.cos(a0);
  const x1 = cx + r * Math.sin(a1), y1 = cy - r * Math.cos(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

// segments: [{label, value, color}]
export function donut(segments, centerTop, centerBottom) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  let a = 0;
  const paths = segments.filter((s) => s.value > 0).map((s) => {
    const span = (s.value / total) * TAU;
    const p = `<path d="${arc(100, 100, 74, a, a + Math.max(span - 0.012, 0.001))}" stroke="${s.color}" stroke-width="30" fill="none"><title>${esc(s.label)}: ${money0(s.value)}</title></path>`;
    a += span;
    return p;
  }).join('');
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Spending by category">${paths}
    <text x="100" y="96" text-anchor="middle" font-size="22" font-weight="700" fill="#1f2d29" font-family="Georgia,serif">${esc(centerTop)}</text>
    <text x="100" y="118" text-anchor="middle" font-size="11" fill="#5d6b65">${esc(centerBottom)}</text></svg>`;
}

export function ring(fraction, color, size = 76) {
  const f = Math.max(0, Math.min(1, fraction));
  const r = 30;
  const end = f >= 1 ? `<circle cx="38" cy="38" r="${r}" stroke="${color}" stroke-width="9" fill="none"/>` :
    `<path d="${arc(38, 38, r, 0, f * TAU)}" stroke="${color}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 76 76" aria-hidden="true">
    <circle cx="38" cy="38" r="${r}" stroke="#ece4d3" stroke-width="9" fill="none"/>${end}
    <text x="38" y="43" text-anchor="middle" font-size="15" font-weight="700" fill="#1f2d29">${Math.round(f * 100)}%</text></svg>`;
}

// rows: [{label, income, spent}]
export function cashflowBars(rows) {
  const W = 520, H = 210, pad = 34, max = Math.max(...rows.flatMap((r) => [r.income, r.spent])) * 1.1;
  const bw = (W - pad * 2) / rows.length;
  const y = (v) => H - 26 - (v / max) * (H - 50);
  const grid = [0, 2500, 5000, 7500].filter((v) => v < max).map((v) =>
    `<line x1="${pad}" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}" stroke="#ece4d3"/><text x="${pad - 5}" y="${y(v) + 4}" font-size="10" text-anchor="end" fill="#5d6b65">${v / 1000}k</text>`).join('');
  const bars = rows.map((r, i) => {
    const x = pad + i * bw + bw * 0.16, w = bw * 0.32;
    const over = r.spent > r.income;
    return `<rect x="${x}" y="${y(r.income)}" width="${w}" height="${y(0) - y(r.income)}" rx="3" fill="#8fae93"><title>Income ${money0(r.income)}</title></rect>
      <rect x="${x + w + 2}" y="${y(r.spent)}" width="${w}" height="${y(0) - y(r.spent)}" rx="3" fill="${over ? '#b4513a' : '#1f4a3d'}"><title>Spent ${money0(r.spent)}</title></rect>
      <text x="${x + w}" y="${H - 8}" font-size="11" text-anchor="middle" fill="#5d6b65">${esc(r.label)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Income and spending by month">${grid}${bars}</svg>`;
}

// series: [{label, color, points:[balance by month]}]
export function balanceLines(series) {
  const W = 560, H = 220, pad = 44;
  const len = Math.max(...series.map((s) => s.points.length));
  const max = Math.max(...series.flatMap((s) => s.points)) || 1;
  const x = (i) => pad + (i / Math.max(len - 1, 1)) * (W - pad - 12);
  const y = (v) => H - 28 - (v / max) * (H - 48);
  const ticks = [0, 0.5, 1].map((f) => `<line x1="${pad}" x2="${W - 8}" y1="${y(max * f)}" y2="${y(max * f)}" stroke="#ece4d3"/><text x="${pad - 6}" y="${y(max * f) + 4}" font-size="10" text-anchor="end" fill="#5d6b65">${money0(max * f)}</text>`).join('');
  const years = [];
  for (let m = 12; m < len; m += 12) years.push(`<text x="${x(m)}" y="${H - 8}" font-size="10" text-anchor="middle" fill="#5d6b65">yr ${m / 12}</text>`);
  const lines = series.map((s) => `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linejoin="round" points="${s.points.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Total debt balance over time">${ticks}${years.join('')}${lines}</svg>`;
}
