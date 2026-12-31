/* Builds the search index the Ask page answers from: api/_index.json, one record per country profile,
   fact, news item, agreement, key document and glossary term, each with its sources.
   Run after changing data:   node tools/build-search.js   (build-share.js is separate) */
const fs = require("fs"), path = require("path");
const { A } = require("./audit/load")();
const label = (key, v) => { const f = A.model.fields.find((x) => x.key === key); const r = f && f.values.find((x) => x[0] === v); return r ? r[1] : v; };
const srcs = (s) => (s || []).map((x) => [x.t, x.u]);
const I = require("../data/instruments.js");
// Each record carries a lasting id, and, where it is a policy instrument (data/instruments.js), its codes:
// i = [approach, binding, status], and w = the words the site's own topic list reads for it (app.js searchData), so that
// a count made by api/ask.js and that list agree. u = 1 marks a record dated after the last audit (meta.asOf), not yet audited.
const BUILT = I.build(A), CODES = new Map(BUILT.map((x) => [x.id, [x.approach, x.binding, x.status]])), WORDS = new Map(BUILT.map((x) => [x.id, x.text]));
const late = (d) => (String(d || "") > A.meta.asOf ? 1 : 0);
const R = [], O = [];
const add = (id, r) => { const i = CODES.get(id); R.push(Object.assign({ id }, r, i ? { i, w: WORDS.get(id) } : {}, late(r.d) ? { u: 1 } : {})); };
// Wider areas a question may name ("Africa", "the Gulf", "the EU", "the Nordics", "ASEAN") that the region labels do not
// spell out. A country can sit in several; api/ask.js maps the words of a question to these names.
const GULF = ["sa", "ae", "qa", "kw", "bh", "om"], NORDIC = ["dk", "fi", "se", "no", "is"], BALTIC = ["ee", "lv", "lt"];
const area = (n) => {
  const r = n.region, out = [];
  if (/Africa/.test(r)) out.push("Africa");
  if (/Africa/.test(r) && !/North Africa|Maghreb/.test(r)) out.push("Sub-Saharan Africa");
  for (const part of ["West", "East", "Southern", "Central", "North"]) if (new RegExp(`^${part} Africa`).test(r)) out.push(`${part} Africa`);
  if (/Indian Ocean/.test(r)) out.push("East Africa");
  if (/Europe|Balkans/.test(r)) out.push("Europe");
  if (/\(EU\)/.test(r)) out.push("European Union");
  if (NORDIC.includes(n.id)) out.push("Nordic");
  if (BALTIC.includes(n.id)) out.push("Baltic");
  if (/Balkans/.test(r) || ["al", "bg", "ro", "hr", "si", "gr"].includes(n.id)) out.push("Balkans");
  if (/Asia|Caucasus/.test(r)) out.push("Asia");
  for (const part of ["Southeast Asia", "South Asia", "Central Asia", "East Asia"]) if (r.startsWith(part)) out.push(part);
  if (/Caucasus/.test(r)) out.push("Caucasus");
  if (/South America|Central America|Caribbean/.test(r) || n.id === "mx") out.push("Latin America and the Caribbean");
  if (/^South America/.test(r)) out.push("South America");
  if (/^Central America/.test(r)) out.push("Central America");
  if (/Caribbean/.test(r)) out.push("Caribbean");
  if (/Middle East|Levant|Gulf/.test(r) || /North Africa|Maghreb/.test(r)) out.push("Middle East and North Africa");
  if (GULF.includes(n.id)) out.push("Gulf");
  if (/Pacific|Oceania/.test(r)) out.push("Pacific");
  if (/^Pacific/.test(r)) out.push("Pacific islands");
  return out;
};
for (const n of A.nations) {
  const c = (A.model.codes || {})[n.id];
  const codes = c ? ` Approach: ${label("posture", c.posture[0])}. Rules: ${label("route", c.route[0])}. Compute: ${label("compute", c.compute[0])}. Bloc: ${label("bloc", c.bloc[0])}.` : "";
  const ox = n.oxford && n.oxford.rank ? ` Oxford Insights Government AI Readiness Index ${A.meta.oxfordYear} rank: ${n.oxford.rank}.` : "";
  const g = n.glance || {};
  const strat = g.firstStrategy || g.latestStrategy ? ` First national AI strategy: ${g.firstStrategy || "none on record"}.${g.latestStrategy ? ` Latest: ${g.latestStrategy}.` : ""}` : "";
  const wide = area(n);
  O.push({ n: n.id, c: n.name, g: n.group, a: wide, x: `${n.name} (${n.region}${wide.length ? "; " + wide.join(", ") : ""}). ${n.stance ? n.stance + ". " : ""}${n.summary}${strat}${codes}${ox}` });
  n.facts.forEach((f) => add(I.factId(n, f), { k: "fact", n: n.id, c: n.name, d: f.date || "", t: `${n.name}: ${f.topic || "fact"}`, x: f.text + (f.note ? ` Note: ${f.note}` : ""), l: f.level, h: `#${n.id}`, s: srcs(f.sources) }));
  n.news.forEach((f) => add(I.newsId(n, f), { k: "news", n: n.id, c: n.name, d: f.date || "", t: `${n.name}: ${f.title}`, x: f.summary + (f.note ? ` Note: ${f.note}` : ""), l: f.level, h: `#${n.id}`, s: srcs(f.sources) }));
  ((A.docs || {})[n.id] || []).forEach((d) => add(I.docId(n, d), { k: "document", n: n.id, c: n.name, d: d.year || "", t: `${n.name}: ${d.t}`, x: `${d.kind}, ${d.year}, by ${d.by}.${d.note ? " " + d.note : ""}`, h: `#${n.id}`, s: [[d.t, d.u]] }));
}
const place = (id) => { const n = A.nations.find((x) => x.id === id); return n ? n.name : (A.places[id] || {}).name || id; };
for (const c of A.collaborations) {
  const parties = [c.a, c.b, c.hub, ...(c.members || [])].filter(Boolean);
  add(I.collabId(c), { k: "agreement", n: parties.filter((p) => A.nations.some((x) => x.id === p)).join(" "), c: parties.map(place).join(", "), d: c.date || "", t: `Agreement: ${c.title}`, x: `${c.text} Parties: ${parties.map(place).join(", ")}.${c.note ? " Note: " + c.note : ""}`, l: c.level, h: `#collab/${c.id}`, s: srcs(c.sources) });
}
for (const g of A.glossary || []) add("term:" + I.slug(g.term), { k: "term", n: "", c: "", d: "", t: `Term: ${g.term}`, x: g.def, h: "#method", s: [] });
const names = A.nations.map((n) => [n.id, n.name]);
// The title a comparator row shows: a document or agreement has a name of its own; a fact or news item does not.
for (const r of R) if (r.k === "document" || r.k === "agreement") r.it = r.t.replace(/^Agreement: /, "").replace(/^[^:]+: /, (m) => (r.k === "document" ? "" : m));
fs.writeFileSync(path.join(__dirname, "..", "api", "_index.json"), JSON.stringify({ asOf: A.meta.asOf, names, approaches: I.APPROACHES.map((a) => [a[0], a[1]]), binding: I.BINDING, overviews: O, records: R }));
console.log(`${O.length} country overviews and ${R.length} records written to api/_index.json`);
