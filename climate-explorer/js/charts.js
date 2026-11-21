// Minimal canvas line chart (no external library).
export function drawLine(canvas, { points, trend, yLabel }) {
  const ctx = canvas.getContext('2d');
  const { width: W, height: H } = canvas;
  const css = getComputedStyle(document.documentElement);
  const ink = css.getPropertyValue('--ink').trim(), accent = css.getPropertyValue('--accent').trim(), warn = css.getPropertyValue('--warn').trim();
  ctx.clearRect(0, 0, W, H);
  if (!points.length) { ctx.fillStyle = ink; ctx.fillText('No data for this selection', 20, 30); return; }
  const m = { l: 60, r: 20, t: 20, b: 40 };
  const xs = points.map(p => p.year), ys = points.map(p => p.temp);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const y0 = Math.min(...ys), y1 = Math.max(...ys), pad = (y1 - y0) * 0.1 || 1;
  const X = x => m.l + ((x - x0) / (x1 - x0 || 1)) * (W - m.l - m.r);
  const Y = y => H - m.b - ((y - (y0 - pad)) / (y1 - y0 + 2 * pad)) * (H - m.t - m.b);
  ctx.font = '12px system-ui'; ctx.fillStyle = ink; ctx.strokeStyle = '#8886';
  for (let i = 0; i <= 4; i++) {
    const v = y0 - pad + ((y1 - y0 + 2 * pad) * i) / 4;
    ctx.beginPath(); ctx.moveTo(m.l, Y(v)); ctx.lineTo(W - m.r, Y(v)); ctx.stroke();
    ctx.fillText(v.toFixed(1), 10, Y(v) + 4);
  }
  for (let i = 0; i <= 5; i++) { const x = x0 + ((x1 - x0) * i) / 5; ctx.fillText(Math.round(x), X(x) - 12, H - 15); }
  ctx.fillText(yLabel, m.l, 12);
  ctx.strokeStyle = accent; ctx.lineWidth = 2; ctx.beginPath();
  points.forEach((p, i) => (i ? ctx.lineTo(X(p.year), Y(p.temp)) : ctx.moveTo(X(p.year), Y(p.temp))));
  ctx.stroke();
  if (trend) {
    ctx.strokeStyle = warn; ctx.setLineDash([6, 4]); ctx.beginPath();
    ctx.moveTo(X(x0), Y(trend.slope * x0 + trend.intercept)); ctx.lineTo(X(x1), Y(trend.slope * x1 + trend.intercept));
    ctx.stroke(); ctx.setLineDash([]);
  }
}
