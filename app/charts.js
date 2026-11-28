// Hand-drawn SVG charts. No library, no network: strings in, SVG out.

// Line chart of the growth series with a zero line and an annotation on the
// 2020 pandemic contraction — the turning point of the decade.
function growthChart(series, width = 720, height = 300) {
  const padL = 44, padR = 14, padT = 16, padB = 30;
  const xs = series.map((d) => d.year), ys = series.map((d) => d.growth);
  const yMin = Math.min(-3, Math.floor(Math.min(...ys))), yMax = Math.ceil(Math.max(...ys)) + 0.6;
  const x = (i) => padL + (i / (series.length - 1)) * (width - padL - padR);
  const y = (v) => padT + ((yMax - v) / (yMax - yMin)) * (height - padT - padB);
  let g = "";
  for (let v = Math.ceil(yMin); v <= yMax; v += 2) {
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" class="grid"/>` +
         `<text x="${padL - 7}" y="${yy + 4}" class="ylab" text-anchor="end">${v}%</text>`;
  }
  g += `<line x1="${padL}" y1="${y(0)}" x2="${width - padR}" y2="${y(0)}" class="zero"/>`;
  const pts = series.map((d, i) => `${x(i)},${y(d.growth)}`).join(" ");
  g += `<polyline points="${pts}" class="line"/>`;
  series.forEach((d, i) => {
    g += `<circle cx="${x(i)}" cy="${y(d.growth)}" r="3.4" class="dot"/>` +
         `<text x="${x(i)}" y="${height - 8}" class="xlab" text-anchor="middle">${d.year}</text>`;
    if (d.year === 2020 || d.year === 2024 || d.year === 2019) {
      const dy = d.growth < 0 ? 18 : -10;
      const anchor = i === series.length - 1 ? "end" : "middle";
      g += `<text x="${x(i)}" y="${y(d.growth) + dy}" class="vlab" text-anchor="${anchor}">${d.growth.toFixed(2)}%</text>`;
    }
  });
  const cx = x(5), cy = y(-2.07);
  g += `<text x="${cx}" y="${cy + 34}" class="note" text-anchor="middle">2020: the pandemic year</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="GDP growth 2015 to 2024">${g}</svg>`;
}

// Horizontal bars for shares (sectors, generations).
function shareBars(rows, maxShare, unit = "%") {
  const max = maxShare ?? Math.max(...rows.map((r) => r.share));
  return `<div class="bars">` + rows.map((r) =>
    `<div class="bar-row"><span class="bar-name">${esc(r.name)}</span>` +
    `<span class="bar-track"><span class="bar-fill" style="width:${(r.share / max) * 100}%"></span></span>` +
    `<span class="bar-val">${r.share.toFixed(1)}${unit}</span></div>`).join("") + `</div>`;
}

// "Indonesia as 100 people": a 10x10 waffle. Filled cells = the fact's count.
function waffle(n, label) {
  let cells = "";
  for (let i = 0; i < 100; i++) cells += `<span class="cell${i < n ? " on" : ""}"></span>`;
  return `<div class="waffle-card"><div class="waffle">${cells}</div>` +
    `<p class="waffle-text"><strong>${n} of 100</strong> ${esc(label)}</p></div>`;
}
