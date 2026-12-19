// Checks the merged data: model-code bases, agreement parties, duplicate ids and keys, sources, levels, banned source domains.
// Usage: node tools/audit/validate.js [--urls out.txt]
const { A } = require("./load")();
let bad = 0; const say = (...a) => { bad++; console.log(...a); };
for (const [id, c] of Object.entries(A.model.codes)) {
  const n = A.nations.find((x) => x.id === id); if (!n) { say("model: no nation", id); continue; }
  for (const [k, v] of Object.entries(c)) for (const b of v.slice(1)) {
    if (b.startsWith("@")) { if (!A.collaborations.find((x) => x.id === b.slice(1))) say("model:", id, k, "missing agreement", b); }
    else if (!b.startsWith("#") && !n.facts.some((f) => f.text.startsWith(b))) say("model:", id, k, "no fact starts", JSON.stringify(b));
  }
}
const ids = new Set(A.nations.map((n) => n.id));
for (const c of A.collaborations) for (const p of [c.a, c.b, c.hub, ...(c.members || [])].filter(Boolean)) if (!ids.has(p) && !A.places[p]) say("agreement: unknown party", c.id, p);
const cid = A.collaborations.map((c) => c.id); cid.forEach((x, i) => { if (cid.indexOf(x) !== i) say("agreement: duplicate id", x); });
const BANNED = /oecd\.ai|wikipedia|twobirds|dlapiper|mondaq|bakermckenzie|cms\.law|prnewswire|businesswire|globenewswire|einpresswire|clydeco|sidley|zawya\.com\/en\/press-release|legal500|ganado|mamotcv|terralex|gecic|ronalegal|schoenherr|gowling|legaltoday|pinsentmasons|claytonutz|bellgully|russellmcveagh|lawyard|matheson|arendt|chambers\.com|haavind|lexmundi|jadek|technologyslegaledge|usasean|blockspace|morganlewis|tilleke|rajahtann|allenandgledhill|taylorwessing|garrigues|cuatrecasas|ecija|gtlaw|pacificalegal|inplp|andersen\.com|commonwealthlawyers|cryptoslate|newsfile|glaco|lexology|whitecase|kpmg|deloitte\.|pwc\.|natlawreview|jdsupra|iclg|atlanticcouncil|techpolicy\.press|privacyworld|kyodonewsprwire|globallegalinsights|lw\.com|cliffordchance|linklaters|freshfields|hoganlovells|dentons|nortonrose|osborneclarke|wolftheiss|kinstellar|elvinger|pestalozzi|walderwyss|lenzstaehelin|snellman|dostupnyadvokat|pmcg-i|walless|medium\.com|substack\.com|linkedin\.com|blogspot/;
const urls = new Map(); const add = (u, w) => { if (!u) return; if (!urls.has(u)) urls.set(u, new Set()); urls.get(u).add(w); };
for (const n of A.nations) {
  const keys = n.news.map((x) => x.noteKey || x.date + "|" + x.title); keys.forEach((k, i) => { if (keys.indexOf(k) !== i) say("news: duplicate key", n.id, k); });
  for (const x of [...n.facts, ...n.news]) {
    if (!x.sources || !x.sources.length) say("no sources:", n.id, x.title || x.text.slice(0, 50));
    if (!["single", "corroborated", "verified", "dataset"].includes(x.level)) say("bad level:", n.id, x.level, x.title || x.text.slice(0, 40));
    if (!x.date) say("no date:", n.id, x.title || x.text.slice(0, 40));
    (x.sources || []).forEach((s) => add(s.u, n.id));
  }
  for (const d of (A.docs && A.docs[n.id]) || []) add(d.u, n.id + ":doc");
}
for (const c of A.collaborations) (c.sources || []).forEach((s) => add(s.u, "agreement:" + c.id));
for (const [u, w] of urls) if (BANNED.test(u)) say("banned source:", [...w].join(","), u);
const i = process.argv.indexOf("--urls");
if (i > 0) require("fs").writeFileSync(process.argv[i + 1], [...urls].map(([u, w]) => [...w].join(",") + "\t" + u).join("\n") + "\n");
console.log(`${A.nations.length} nations, ${A.collaborations.length} agreements, ${urls.size} links, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
