// Loads the site's data the way index.html does, plus any data/sweep-*.js not yet listed there.
// Returns { A, files, origin(item) } where origin gives the file a fact or news item came from.
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
module.exports = function load(trackId) {
  global.window = {};
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const files = [...html.matchAll(/<script src="(data\/[^"?]+)/g)].map((m) => m[1]);
  for (const f of fs.readdirSync(path.join(ROOT, "data")).sort())
    if (/^sweep-.*\.js$/.test(f) && !files.includes("data/" + f)) files.push("data/" + f);
  const origin = new Map(), scal = {};
  for (const f of files) {
    try { eval(fs.readFileSync(path.join(ROOT, f), "utf8")); } catch (e) { console.log("LOAD ERROR in " + f + ": " + e.message); }
    const A = window.ATLAS;
    if (!A || !A.nations) continue;
    for (const n of A.nations) {
      if (trackId && n.id !== trackId) continue;
      for (const x of [...(n.facts || []), ...(n.news || [])]) if (!origin.has(x)) origin.set(x, f);
      if (trackId) for (const k of ["summary", "stance", "glance"]) {
        const v = JSON.stringify(n[k]);
        if (!scal[k] || scal[k].v !== v) scal[k] = { v, f };
      }
    }
  }
  return { A: window.ATLAS, files, origin, scal };
};
