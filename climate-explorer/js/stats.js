// Pure functions: easy to test and to explain.
export const mean = a => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN);

/** Ordinary least squares on {year,temp}. Returns slope in °C per year. */
export function linearTrend(rows) {
  if (rows.length < 2) return null;
  const mx = mean(rows.map(r => r.year)), my = mean(rows.map(r => r.temp));
  let sxy = 0, sxx = 0;
  for (const r of rows) { sxy += (r.year - mx) * (r.temp - my); sxx += (r.year - mx) ** 2; }
  const slope = sxy / sxx;
  return { slope, intercept: my - slope * mx };
}

export function baseline(rows, y0 = 1951, y1 = 1980) {
  return mean(rows.filter(r => r.year >= y0 && r.year <= y1).map(r => r.temp));
}

/** Temperatures minus the 1951–1980 mean. Returns null if the city has no baseline data. */
export function toAnomalies(rows) {
  const b = baseline(rows);
  return Number.isNaN(b) ? null : rows.map(r => ({ ...r, temp: r.temp - b }));
}

export function summarize(rows) {
  const t = linearTrend(rows);
  const n = rows.length;
  const span = n ? rows[n - 1].year - rows[0].year + 1 : 0;
  const recent = n >= 60 ? mean(rows.slice(-30).map(r => r.temp)) - mean(rows.slice(0, 30).map(r => r.temp)) : null;
  return {
    n, span,
    coverage: span ? n / span : 0,
    trendPerCentury: t ? t.slope * 100 : null,
    recentVsEarly: recent,
    latest: n ? rows[n - 1] : null,
  };
}
