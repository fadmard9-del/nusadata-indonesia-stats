// The five views. Each returns an HTML string; main.js swaps it in and then
// calls the view's optional mount() to wire its controls.

function indicatorCards() {
  return `<div class="cards">` + INDICATORS.map((k) =>
    `<article class="card"><div class="lab">${esc(k.label)}</div>` +
    `<div class="val">${esc(k.value)}</div><div class="per">${esc(k.period)}</div>` +
    `<p class="note">${esc(k.note)}</p></article>`).join("") + `</div>`;
}

const Views = {
  overview() {
    return `
    <section class="hero">
      <p class="kicker">Indonesia · National statistics, explained</p>
      <h1>${HEADLINE.thesis.replace("—", "— <em>")}</em></h1>
      <p>${esc(HEADLINE.standfirst)}</p>
    </section>
    ${indicatorCards()}
    <div class="panel">
      <h3>Ten years of growth, one deep scar</h3>
      <p class="sub">Real GDP growth per year, BPS. Nine years near 5%, one year the economy shrank —
      then a recovery that has held for four straight years.</p>
      ${growthChart(GROWTH_SERIES)}
    </div>
    <h2>Indonesia as 100 people</h2>
    <p class="sub">Percentages are hard to feel. People are not. Shrink the country to a village of 100
    and the official figures turn into neighbours — each panel names its own base, because they differ.</p>
    <div class="waffles">${AS_100.map((f) =>
      `<div class="waffle-card"><div class="waffle">${Array.from({ length: 100 }, (_, i) =>
        `<span class="cell${i < f.n ? " on" : ""}"></span>`).join("")}</div>
       <p class="waffle-text"><strong>${f.n} of 100</strong> ${esc(f.text)}<span class="base">${esc(f.base)}</span></p></div>`).join("")}
    </div>
    <div class="callout"><p><strong>The one-island fact:</strong> Java holds 151.6 million people — 56.1% of the
    nation on 6.7% of its land — and produced 57.0% of GDP in 2024. Almost every national average on this
    site is, in large part, a Javanese average. The <a href="#/provinces">province explorer</a> shows what
    the average hides.</p></div>`;
  },

  economy() {
    return `
    <section class="hero">
      <p class="kicker">Economy</p>
      <h1>A Rp 22,139 trillion economy, still growing at five</h1>
      <p>GDP at current prices reached Rp 22,139 trillion in 2024 — Rp 78.6 million for every Indonesian,
      roughly US$4,980. Growth of 5.03% kept a four-year recovery alive; the chart below is the decade
      that produced it, pandemic included.</p>
    </section>
    <div class="panel">
      <h3>Growth, 2015–2024</h3>
      <p class="sub">The 2020 contraction (−2.07%) was Indonesia's first since the Asian financial crisis.
      The rebound since has been steady rather than spectacular — five-ish percent, four years running.</p>
      ${growthChart(GROWTH_SERIES)}
    </div>
    <div class="panel">
      <h3>What the economy is made of</h3>
      <p class="sub">Share of GDP by industry, 2024 (BPS, rounded). Manufacturing is still the largest single
      industry; farms, mines and quarries together — the commodity story of coal, palm oil and nickel —
      make up about a third.</p>
      ${shareBars(SECTORS)}
    </div>
    <div class="callout"><p><strong>Where the money goes:</strong> households consume 54.0% of GDP and
    investment takes 29.2% — an economy run on its own shoppers and builders more than on exports.
    That is why a low unemployment rate (4.91%) can sit beside stubborn poverty: most work is informal,
    and informal work pays informally.</p></div>`;
  },

  people() {
    return `
    <section class="hero">
      <p class="kicker">People</p>
      <h1>281.6 million people, younger than you think — for now</h1>
      <p>The 2020 census counted 270.20 million Indonesians; by mid-2024 BPS estimates 281.6 million.
      The generations below are the census's own portrait: a country whose largest bloc is under 28,
      inside a demographic window that peaks around the 2030s and then closes.</p>
    </section>
    <div class="panel">
      <h3>The generations, 2020 census</h3>
      <p class="sub">Share of the population by generation (BPS). Gen Z and millennials together are
      53.8% of the country — the electorate, the workforce and the market, all at once.</p>
      ${shareBars(GENERATIONS)}
    </div>
    <div class="fact-grid">
      ${PEOPLE_FACTS.map((f) =>
        `<article class="card"><div class="lab">${esc(f.label)}</div><div class="val">${esc(f.value)}</div>` +
        `<div class="per">${esc(f.period)}</div><p class="note">${esc(f.note)}</p></article>`).join("")}
    </div>
    <div class="callout"><p><strong>Read the two schooling numbers together:</strong> the average adult
    has 8.85 years of schooling — junior high — while a child starting school today is expected to reach
    13.21 years. That gap, closing one cohort at a time, is the quiet engine under every other figure
    on this site.</p></div>`;
  },

  provinces() {
    return `
    <section class="hero">
      <p class="kicker">Provinces</p>
      <h1>Explore the provinces</h1>
      <p>Population by province from the 2020 census, when Indonesia had 34 provinces (four more were
      created in Papua in 2022 — their people are counted inside Papua and West Papua here).
      Search, filter by island, and click a column heading to sort.</p>
    </section>
    <div class="controls">
      <input id="pq" type="search" placeholder="Search a province or its capital…" aria-label="Search provinces">
      <select id="pisland" aria-label="Filter by island">
        ${ISLANDS.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join("")}
      </select>
    </div>
    <p class="sub" id="pcount"></p>
    <div id="ptable"></div>`;
  },

  about() {
    return `
    <section class="hero">
      <p class="kicker">About &amp; sources</p>
      <h1>How to read these numbers</h1>
      <p>NusaData is an independent explainer: official Indonesian statistics, re-presented so a
      non-statistician can actually use them. The method notes below are the contract — what each
      kind of figure is, and what it is not.</p>
    </section>
    <div class="panel"><h3>Method notes</h3>
      <ul class="method">${METHOD_NOTES.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
    </div>
    <div class="panel"><h3>Principal sources</h3>
      <ul class="method">
        <li>BPS, <em>Population Census 2020</em> results — population, generations, urban share, provinces.</li>
        <li>BPS, <em>National accounts 2024</em> — GDP, growth series, industry and island shares.</li>
        <li>BPS, <em>National Socioeconomic Survey (Susenas), March 2024</em> — poverty rate, poverty line, Gini ratio.</li>
        <li>BPS, <em>National Labour Force Survey (Sakernas), August 2024</em> — unemployment and informal work.</li>
        <li>BPS, <em>Human Development Index 2024</em> — HDI, life expectancy, schooling. SSGI 2023 — stunting.</li>
      </ul>
    </div>`;
  },
};

// Province explorer state and rendering (kept across re-renders of the view).
const ProvState = { q: "", island: "All islands", sortKey: "pop", sortDir: -1 };

function provinceRows() {
  const total = PROVINCES.reduce((s, p) => s + p[3], 0);
  let rows = PROVINCES.map((p, i) => ({ name: p[0], capital: p[1], island: p[2], pop: p[3], share: (p[3] / total) * 100 }));
  const ranked = [...rows].sort((a, b) => b.pop - a.pop);
  ranked.forEach((r, i) => { r.rank = i + 1; });
  if (ProvState.island !== "All islands") rows = rows.filter((r) => r.island === ProvState.island);
  if (ProvState.q) {
    const q = ProvState.q.toLowerCase();
    rows = rows.filter((r) => r.name.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q));
  }
  const k = ProvState.sortKey, d = ProvState.sortDir;
  rows.sort((a, b) => (typeof a[k] === "string" ? a[k].localeCompare(b[k]) : a[k] - b[k]) * d);
  return rows;
}

function renderProvinces() {
  const rows = provinceRows();
  const el = document.getElementById("ptable");
  const count = document.getElementById("pcount");
  if (!el) return;
  const arrow = (k) => ProvState.sortKey === k ? (ProvState.sortDir === 1 ? " ↑" : " ↓") : "";
  count.textContent = `${rows.length} provinces · ${fmtInt(rows.reduce((s, r) => s + r.pop, 0) * 1000)} people in this view · 2020 census`;
  el.innerHTML = `<table><thead><tr>
    <th data-k="rank" class="num">Rank${arrow("rank")}</th><th data-k="name">Province${arrow("name")}</th>
    <th data-k="capital">Capital${arrow("capital")}</th><th data-k="island">Island group${arrow("island")}</th>
    <th data-k="pop" class="num">Population${arrow("pop")}</th><th data-k="share" class="num">Share${arrow("share")}</th>
    </tr></thead><tbody>${rows.map((r) =>
      `<tr><td class="num rank">${r.rank}</td><td><strong>${esc(r.name)}</strong></td><td>${esc(r.capital)}</td>` +
      `<td>${esc(r.island)}</td><td class="num">${fmtMillions(r.pop)}</td><td class="num">${r.share.toFixed(1)}%</td></tr>`).join("")}
    </tbody></table>`;
  el.querySelectorAll("th").forEach((th) => th.addEventListener("click", () => {
    const k = th.dataset.k;
    if (ProvState.sortKey === k) ProvState.sortDir *= -1; else { ProvState.sortKey = k; ProvState.sortDir = k === "name" || k === "capital" || k === "island" ? 1 : -1; }
    renderProvinces();
  }));
}

function mountProvinces() {
  const q = document.getElementById("pq"), sel = document.getElementById("pisland");
  q.addEventListener("input", () => { ProvState.q = q.value; renderProvinces(); });
  sel.addEventListener("change", () => { ProvState.island = sel.value; renderProvinces(); });
  renderProvinces();
}
