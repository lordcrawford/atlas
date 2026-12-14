// Print a nation's merged record with the data file each part came from.  Usage: node tools/audit/show.js <id>
const id = process.argv[2];
const { A, origin, scal } = require("./load")(id);
const n = A.nations.find((x) => x.id === id);
if (!n) { console.log("no nation " + id); process.exit(1); }
const src = (s) => (s || []).map((x) => `      - ${x.t} <${x.u}>`).join("\n");
console.log(`# ${n.name} (${n.id}), ${n.region}`);
for (const k of ["stance", "summary", "glance"]) console.log(`\n## ${k}  [${scal[k] && scal[k].f}]\n${typeof n[k] === "string" ? n[k] : JSON.stringify(n[k], null, 1)}`);
console.log(`\n## oxford ${JSON.stringify(n.oxford)}  msAdoption ${JSON.stringify(n.msAdoption)}`);
console.log(`\n## facts (${n.facts.length})`);
n.facts.forEach((x, i) => console.log(`[f${i}] ${x.date || ""} ${x.topic || ""} (${x.level}) [${origin.get(x)}]\n    ${x.text}${x.note ? "\n    NOTE: " + x.note : ""}\n${src(x.sources)}`));
console.log(`\n## news (${n.news.length})`);
n.news.forEach((x, i) => console.log(`[n${i}] ${x.date} "${x.title}" (${x.level}) [${origin.get(x)}]\n    ${x.summary}${x.note ? "\n    NOTE: " + x.note : ""}\n${src(x.sources)}`));
console.log(`\n## key documents`);
for (const d of (A.docs && A.docs[id]) || []) console.log(`- ${d.t} (${d.kind}, ${d.year}, ${d.by}) <${d.u}>${d.note ? "\n    NOTE: " + d.note : ""}`);
console.log(`\n## model codes (report changes, do not edit)\n${JSON.stringify((A.model.codes || {})[id])}`);
const cs = (A.collaborations || []).filter((c) => c.a === id || c.b === id || c.hub === id || (c.members || []).includes(id));
console.log(`\n## agreements it is in: ${cs.map((c) => c.id).join(", ")}`);
