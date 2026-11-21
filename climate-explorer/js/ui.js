import { DEFINITIONS } from './definitions.js';

const f = (v, d = 2, u = '') => (v == null || Number.isNaN(v) ? 'n/a' : `${v.toFixed(d)}${u}`);

export function renderKpis(el, s) {
  const items = [
    ['Warming trend', f(s.trendPerCentury, 2, ' °C/century')],
    ['Last 30y vs first 30y', f(s.recentVsEarly, 2, ' °C')],
    ['Latest annual mean', s.latest ? `${f(s.latest.temp, 1, ' °C')} (${s.latest.year})` : 'n/a'],
    ['Years of data', `${s.n}`],
  ];
  el.innerHTML = items.map(([k, v]) => `<div class="kpi"><small>${k}</small><b>${v}</b></div>`).join('');
}

export function renderRanking(table, ranking, onPick) {
  table.innerHTML = '<thead><tr><th>City</th><th>Country</th><th>Trend °C/century</th><th>Years</th></tr></thead><tbody>' +
    ranking.map(r => `<tr data-city="${r.city}"><td>${r.city}</td><td>${r.country}</td><td>${f(r.trend)}</td><td>${r.n}</td></tr>`).join('') + '</tbody>';
  table.querySelectorAll('tr[data-city]').forEach(tr => tr.addEventListener('click', () => onPick(tr.dataset.city)));
}

export function renderQuality(el, s, rows) {
  const missing = s.span - s.n;
  const checks = [
    ['Coverage ≥ 90%', s.coverage >= 0.9],
    ['At least 30 years', s.n >= 30],
    ['No duplicate years', new Set(rows.map(r => r.year)).size === rows.length],
  ];
  el.innerHTML = `<h2>Data quality</h2><p>${missing} missing year(s) inside the selected range.</p><ul>` +
    checks.map(([k, ok]) => `<li>${ok ? '✅' : '⚠️'} ${k}</li>`).join('') + '</ul>';
}

export function renderDefs(el) {
  el.innerHTML = DEFINITIONS.map(([k, v]) => `<p><b>${k}.</b> ${v}</p>`).join('');
}

export function exportCsv(rows, name) {
  const csv = 'year,value\n' + rows.map(r => `${r.year},${r.temp.toFixed(3)}`).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = `${name}.csv`; a.click(); URL.revokeObjectURL(a.href);
}
