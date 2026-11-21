// Loads data/cities.csv (real data); falls back to the synthetic demo file.
const FILES = [['data/cities.csv', false], ['data/sample_cities.csv', true]];

export function parseCsv(text) {
  const [head, ...lines] = text.trim().split(/\r?\n/);
  const cols = head.split(',');
  return lines.map(l => {
    const v = l.split(',');
    return Object.fromEntries(cols.map((c, i) => [c, v[i]]));
  });
}

export async function loadData() {
  for (const [path, isDemo] of FILES) {
    const res = await fetch(path);
    if (!res.ok) continue;
    const rows = parseCsv(await res.text())
      .map(r => ({ city: r.city, country: r.country, year: +r.year, temp: +r.avg_temp }))
      .filter(r => Number.isFinite(r.year) && Number.isFinite(r.temp));
    const byCity = new Map();
    for (const r of rows) {
      if (!byCity.has(r.city)) byCity.set(r.city, { country: r.country, rows: [] });
      byCity.get(r.city).rows.push(r);
    }
    for (const c of byCity.values()) c.rows.sort((a, b) => a.year - b.year);
    return { byCity, isDemo, source: path };
  }
  throw new Error('No data file found in /data');
}
