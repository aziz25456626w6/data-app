import { loadData } from './dataLoader.js';
import { linearTrend, summarize, toAnomalies } from './stats.js';
import { drawLine } from './charts.js';
import { renderKpis, renderRanking, renderQuality, renderDefs, exportCsv } from './ui.js';

const $ = id => document.getElementById(id);
let data, current = [];

function render() {
  const city = $('city').value, anomaly = $('anom').checked;
  const all = data.byCity.get(city).rows;
  const from = +$('from').value || -Infinity, to = +$('to').value || Infinity;
  let rows = all.filter(r => r.year >= from && r.year <= to);
  if (anomaly) {
    const a = toAnomalies(all);                       // baseline uses the full series
    rows = a ? a.filter(r => r.year >= from && r.year <= to) : [];
  }
  current = rows;
  const s = summarize(all.filter(r => r.year >= from && r.year <= to));
  renderKpis($('kpis'), s);
  renderQuality($('quality'), s, rows);
  drawLine($('chart'), { points: rows, trend: linearTrend(rows), yLabel: anomaly ? 'Anomaly (°C)' : 'Annual mean (°C)' });
}

function pick(city) { $('city').value = city; setRange(); render(); }
function setRange() {
  const rows = data.byCity.get($('city').value).rows;
  $('from').value = rows[0].year; $('to').value = rows[rows.length - 1].year;
}

async function init() {
  try { data = await loadData(); } catch (e) { document.body.insertAdjacentHTML('beforeend', `<p style="padding:32px">${e.message}</p>`); return; }
  if (data.isDemo) { $('banner').hidden = false; $('banner').textContent = 'Demo mode: SYNTHETIC data. Run scripts/prepare_data.py to use the real Berkeley Earth data.'; }
  const names = [...data.byCity.keys()].sort();
  $('city').innerHTML = names.map(n => `<option>${n}</option>`).join('');
  const ranking = names.map(n => {
    const c = data.byCity.get(n), t = linearTrend(c.rows);
    return { city: n, country: c.country, n: c.rows.length, trend: t ? t.slope * 100 : null };
  }).sort((a, b) => (b.trend ?? -99) - (a.trend ?? -99));
  renderRanking($('rank'), ranking, pick);
  renderDefs($('defs'));
  $('city').addEventListener('change', () => { setRange(); render(); });
  ['from', 'to', 'anom'].forEach(id => $(id).addEventListener('input', render));
  $('export').addEventListener('click', () => exportCsv(current, $('city').value));
  setRange(); render();
}
init();
