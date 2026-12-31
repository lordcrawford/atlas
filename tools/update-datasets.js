// Refreshes the figures that come from shared datasets rather than from country research, and writes data/datasets.js.
//   node tools/update-datasets.js            fetch and write
//   node tools/update-datasets.js --check    fetch and only report what changed
// World Bank: population, GDP per capita, internet use (public API, newest year available for each country).
// Oxford Insights: the scores published in the rankings table of its index page. Rank = 1 + governments with a higher total.
// Microsoft: AI use by working-age people, from the data file published with each AI Diffusion report.
//   Several regions share one estimate: a value held by three or more economies in both quarters is marked regional.
// Run it in every audit: the World Bank revises its series several times a year and Oxford Insights publishes each December.
const fs = require("fs"), path = require("path");
const YEAR = 2026;
const OX = { page: `https://oxfordinsights.com/ai-readiness/government-ai-readiness-index-${YEAR}/`, id: `index-data-${YEAR}` };
const PILLARS = ["policy_capacity", "ai_infrastructure", "governance", "public_sector_adoption", "development_diffusion", "resilience"];
const WB = { population: "SP.POP.TOTL", gdpPerCapita: "NY.GDP.PCAP.CD", internet: "IT.NET.USER.ZS" };
const MS = {
  csv: "https://raw.githubusercontent.com/microsoft/ai-diffusion-report/main/data/AI_Diffusion_Q22026_Update.csv", // check the repository for a newer quarter
  pdf: "https://www.microsoft.com/en-us/research/wp-content/uploads/2026/09/Microsoft-AI-Diffusion-Report-2026-Q2.pdf",
  title: "Microsoft - Global AI Diffusion Q2 2026 Trends and Insights (Sep 2026, appendix)",
  names: { cz: "Czech Republic", ci: "Cote D'Ivoire", tr: "Türkiye", cd: "Congo (DRC)" },
  regions: { bj: "West Africa", gy: "Northern South America", cg: "Central Africa", tj: "Central Asia", bi: "East Africa", mz: "Southern Africa" }, // one member names its cluster
};
const UA = { "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36" };
const get = async (u) => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(60000) }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r; };
const r2 = (v) => Math.round(v * 100) / 100;

(async () => {
  const [html, csv, ...wb] = await Promise.all([
    get(OX.page).then((r) => r.text()),
    get(MS.csv).then((r) => r.arrayBuffer()).then((b) => new TextDecoder("macintosh").decode(b)),
    ...Object.values(WB).map((i) => get(`https://api.worldbank.org/v2/country/all/indicator/${i}?format=json&per_page=20000&date=2010:${YEAR + 1}`).then((r) => r.json())),
  ]);
  const at = html.indexOf(`id="${OX.id}"`);
  if (at < 0) throw new Error("rankings table not found on " + OX.page);
  const rows = JSON.parse(html.slice(html.indexOf(">", at) + 1, html.indexOf("</script>", at))).filter((x) => x.code && x.total);
  const out = {};
  for (const x of rows) {
    const scores = PILLARS.map((p) => r2(x[p]));
    if (scores.some((v) => !Number.isFinite(v))) throw new Error("missing pillar for " + x.name);
    out[x.code.toLowerCase()] = { oxford: { rank: 1 + rows.filter((y) => r2(y.total) > r2(x.total)).length, scores } };
  }
  Object.keys(WB).forEach((k, i) => {
    const best = {};
    for (const x of wb[i][1]) { const c = x.country.id.toLowerCase(); if (x.value != null && (!best[c] || +x.date > best[c].year)) best[c] = { v: k === "internet" ? Math.round(x.value * 10) / 10 : Math.round(x.value), year: +x.date }; }
    for (const c in best) ((out[c] = out[c] || {}).stats = out[c].stats || {})[k] = best[c];
  });
  const { A } = require("./audit/load.js")();
  // Columns are found by name, so a file with more or fewer quarters is read correctly or not at all.
  const [head, ...lines0] = csv.replace(/^\uFEFF/, "").trim().split(/\r?\n/).map((l) => (l.match(/("[^"]*"|[^,]*)(?:,|$)/g) || []).map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "").trim()));
  const col = (q) => { const k = head.findIndex((h) => h.startsWith(q)); if (k < 0) throw new Error("no column " + q); return k; };
  const Q = ["Q1 2026", "Q2 2026"].map(col), H = ["H1 2025", "H2 2025"].map(col);
  const use = new Map(), use25 = new Map();
  for (const c of lines0) { const k = c[0].toLowerCase(); use.set(k, Q.map((i) => parseFloat(c[i]))); use25.set(k, H.map((i) => parseFloat(c[i]))); }
  const shared = (v) => [...use.values()].filter((w) => w[0] === v[0] && w[1] === v[1]).length >= 3;
  const cluster = {};
  const valueOf = (n) => use.get((MS.names[n.id] || n.name).toLowerCase());
  for (const n of A.nations) if (MS.regions[n.id] && valueOf(n)) cluster[valueOf(n).join()] = MS.regions[n.id];
  let ai = 0;
  for (const n of A.nations) {
    const v = valueOf(n);
    if (!v) { if (n.msAdoption) console.log("no adoption figure:", n.id); continue; }
    ai++;
    const reg = shared(v), h = use25.get((MS.names[n.id] || n.name).toLowerCase());
    if (reg && !cluster[v.join()]) throw new Error("unnamed regional estimate: " + n.id);
    (out[n.id] = out[n.id] || {}).ms = Object.assign({ h1_2025: h[0], h2_2025: h[1], q1_2026: v[0], q2_2026: v[1], rankLatest: 1 + [...use.values()].filter((w) => w[1] > v[1]).length }, reg ? { regional: true, regionLabel: cluster[v.join()] } : {});
  }
  console.log(`${use.size} economies in Microsoft's file, ${ai} on this site`);
  const keep = {}, moved = [], changed = { population: 0, gdpPerCapita: 0, internet: 0 };
  for (const n of A.nations) {
    const o = out[n.id];
    if (!o) { console.log("no data:", n.id); continue; }
    keep[n.id] = o;
    if (JSON.stringify(n.oxford) !== JSON.stringify(o.oxford)) moved.push(`${n.id} ${n.oxford ? n.oxford.rank : "-"}>${o.oxford ? o.oxford.rank : "-"}`);
    for (const k in o.stats || {}) { const s = n.stats && n.stats[k]; if (!s || s.v !== o.stats[k].v || s.year !== o.stats[k].year) changed[k]++; }
  }
  console.log(`${rows.length} governments ranked; ${moved.length} nations here with new readiness figures; World Bank changes:`, changed);
  if (process.argv.includes("--check")) return console.log(moved.join(", "));
  const lines = Object.keys(keep).map((id) => `    ${id}: ${JSON.stringify(keep[id])},`).join("\n");
  fs.writeFileSync(path.join(__dirname, "..", "data", "datasets.js"), `// Archipelago: figures from shared datasets. Written by tools/update-datasets.js; do not edit by hand.
// Oxford Insights Government AI Readiness Index ${YEAR} (${rows.length} governments; pillars in the order of meta.pillars) and World Bank WDI, read ${new Date().toISOString().slice(0, 10)}.
(function () {
  const A = window.ATLAS;
  A.meta.oxfordYear = ${YEAR};
  A.meta.oxfordTotal = ${rows.length};
  A.meta.sources.oxford = { t: "Oxford Insights - Government AI Readiness Index ${YEAR}, index rankings", u: "${OX.page}" };
  A.meta.sources.msQ2 = { t: "${MS.title}", u: "${MS.pdf}" };
  const D = {
${lines}
  };
  for (const n of A.nations) {
    const d = D[n.id];
    if (!d) continue;
    if (d.oxford) n.oxford = d.oxford;
    if (d.ms) n.msAdoption = Object.assign({}, n.msAdoption, { regional: undefined, regionLabel: undefined }, d.ms);
    if (d.stats) n.stats = Object.assign({}, n.stats, d.stats);
  }
})();
`);
})().catch((e) => { console.error(e.message); process.exit(1); });
