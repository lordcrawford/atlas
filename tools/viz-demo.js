/* Demo harness for search-viz.js (tools/viz-demo.html). Every fixture is built from the real records in
   window.ATLAS, shaped as api/ask.js sends them (SPEC, "Stream protocol v3"), so what is drawn here is what an
   answer would draw. app.js is not loaded (it would route the page), so the few helpers the visuals take from
   the bridge are repeated here, copied from app.js. */
(function () {
  "use strict";
  const D = window.ATLAS, N = D.nations, I = D.instruments, V = window.ArchViz;
  const P = new URLSearchParams(location.search);
  const href = (h) => (typeof h === "string" && h[0] === "#" ? "/" + (h === "#collab" ? "" : h.slice(1)) : h);
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "href") n.setAttribute(k, href(v)); else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
    return n;
  }
  const byId = (id) => N.find((n) => n.id === id);
  const peerAttrs = (n) => { const a = ((D.peers || {}).attrs || {})[n.id] || []; return { pop: n.stats && n.stats.population ? n.stats.population.v : null, legal: a[1] || null }; };
  function peerSet(homeId) {
    const home = byId(homeId); if (!home) return [];
    const h = peerAttrs(home);
    const all = N.filter((n) => n.id !== home.id).map((n) => { const c = peerAttrs(n), r = h.pop && c.pop ? c.pop / h.pop : null, m = { pop: r != null && r >= 1 / 3 && r <= 3, legal: !!h.legal && h.legal === c.legal }; return { n, m, score: m.pop + m.legal, far: r ? Math.abs(Math.log(r)) : 99 }; }).sort((a, b) => b.score - a.score || a.far - b.far);
    let auto = all.filter((x) => x.score === 2).slice(0, 8);
    if (auto.length < 6) auto = auto.concat(all.filter((x) => x.score === 1).sort((a, b) => b.m.legal - a.m.legal || a.far - b.far).slice(0, 6 - auto.length));
    return auto;
  }
  const A = { D, N, el, byId, href, peerAttrs, go: (k) => { location.href = href("#" + k); } };
  const home = P.get("lens") === "none" ? null : byId(P.get("lens")) ? P.get("lens") : "nz";
  const lens = { home, peers: home ? peerSet(home).map((x) => x.n.id) : [] };
  const log = el("div", { class: "demo-log", "aria-live": "polite" });
  const ctx = { A, lens, go: A.go };
  if (!P.get("bare")) ctx.open = (ref) => { log.textContent = `open → ${typeof ref === "string" ? ref : JSON.stringify(ref)}`; };

  // ---- fixtures from the records
  const inst = I.build(D);
  const yearOf = (d) => (String(d || "").match(/\d{4}/) || [""])[0];
  const cut = (t, n) => { t = String(t || ""); if (t.length <= n) return t; const c = t.slice(0, n - 1); return c.slice(0, Math.max(c.lastIndexOf(" "), 30)).replace(/[,;:.]$/, "") + "…"; };
  const match = (re) => inst.filter((x) => re.test(x.text));
  const byDate = (a, b) => String(a.date).localeCompare(String(b.date));
  const nameOf = (x) => (x.n.length === 1 && byId(x.n[0]) ? byId(x.n[0]).name : "");
  const tlItems = (list) => list.slice().sort(byDate).map((x, i) => ({ cite: i + 1, id: x.id, date: x.date, label: cut(x.title, 70), n: x.n, country: nameOf(x), kind: x.kind, binding: x.binding, status: x.status }));
  const spread = (list, k) => { const s = list.slice().sort(byDate); if (s.length <= k) return s; return Array.from({ length: k }, (_, i) => s[Math.round((i * (s.length - 1)) / (k - 1))]); };
  const lensFirst = (list) => list.slice().sort((a, b) => rank(a.n) - rank(b.n));
  const rank = (ids) => (ids.includes(lens.home) ? 0 : ids.some((i) => lens.peers.includes(i)) ? 1 : 2);
  const AP = Object.fromEntries(I.APPROACHES.map((a) => [a[0], a[1]]));
  function barsFor(list, dim, topic) {
    const key = (x) => (dim === "status" ? x.status : dim === "binding" ? x.binding : dim === "approach" ? x.approach : dim === "year" ? x.year : (byId(x.n[0]) || {}).group);
    const lab = (k) => (dim === "binding" ? I.BINDING[k] : dim === "approach" ? AP[k] : k);
    const m = new Map();
    for (const x of list) { const k = key(x); if (!k) continue; if (!m.has(k)) m.set(k, { key: k, label: lab(k), value: 0, n: [] }); const b = m.get(k); b.value++; for (const id of x.n) if (!b.n.includes(id)) b.n.push(id); }
    return { dimension: dim, unit: "instruments", topic, total: list.length, bars: [...m.values()], href: `#ask?q=${encodeURIComponent(topic)}` };
  }
  function matrixFor(list, topic, ids) {
    const rows = ids.map((id) => {
      const cells = {};
      for (const x of list.filter((y) => y.n.includes(id)).sort(byDate)) { const c = cells[x.approach] || (cells[x.approach] = { count: 0 }); c.count++; Object.assign(c, { status: x.status, binding: x.binding, id: x.id, year: x.year }); }
      return { n: id, country: byId(id).name, cells };
    });
    return { topic, cols: I.APPROACHES.map((a) => [a[0], a[1]]), rows };
  }
  const rowFor = (x, i, summary) => ({ cite: i + 1, id: x.id, n: x.n, country: x.kind === "agreement" ? "" : nameOf(x), title: cut(x.title, 140), kind: x.kind, year: x.year, approach: x.approach, binding: x.binding, status: x.status, summary: summary != null ? summary : cut(x.line, 150), href: x.href, link: x.sources && x.sources[0] ? x.sources[0].u : null, level: x.level, late: String(x.date) > D.meta.asOf });
  const topCountries = (list, k) => { const c = new Map(); for (const x of list) for (const id of x.n) c.set(id, (c.get(id) || 0) + 1); return [...c].sort((a, b) => rank([a[0]]) - rank([b[0]]) || b[1] - a[1]).slice(0, k).map((x) => x[0]); };

  const deep = match(/deepfake/i), acts = match(/artificial intelligence (act|law|bill)|\bAI (act|law|bill)\b/i).filter((x) => x.kind !== "agreement"), child = match(/\b(child|children|minor)s?\b/i);
  const regul = match(/\b(regulator|supervisory authority|market surveillance|AI office)\b/i).filter((x) => x.kind === "fact");
  const mine = [lens.home, ...lens.peers].filter(Boolean);
  const docsOf = (ids) => inst.filter((x) => x.kind === "document" && ids.includes(x.n[0]));
  const dec = inst.filter((x) => /^2026-1[12]/.test(x.date) && x.kind === "fact");
  const news = (id) => { const n = byId(id), f = n && n.news[0]; return f ? { cite: 9, id: I.newsId(n, f), n: [id], country: n.name, title: "", kind: "news", year: yearOf(f.date), approach: null, binding: null, status: null, summary: cut(f.title + ". " + f.summary, 150), href: `#${id}`, link: f.sources[0] && f.sources[0].u, level: f.level, late: false } : null; };
  const collabs = D.collaborations.map((c) => inst.find((x) => x.id === I.collabId(c))).filter(Boolean);
  const group = (key, val) => N.filter((n) => ((D.model.codes[n.id] || {})[key] || [])[0] === val).map((n) => n.id);
  const pif = D.collaborations.find((c) => /pacific/i.test(c.title) && (c.members || []).length > 5);

  const visual = (kind, title, data, note) => ({ s: "visual", kind, title, note, data });
  const SECTIONS = {
    timeline: () => [
      ["Twelve records on deepfakes, several countries", visual("timeline", "Deepfake rules, as they arrived", { items: tlItems(lensFirst(deep).slice(0, 4).concat(spread(deep, 9)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 12)) }, "Laws, bills and guidance that mention deepfakes, with the reader's country and comparable countries first in line for a place.")],
      ["Three records", visual("timeline", "Three AI acts", { items: tlItems(spread(acts.filter((x) => x.binding === "yes"), 3)) })],
      ["Year-only dates (key documents)", visual("timeline", "Strategies and guidance in countries like yours", { items: tlItems(spread(docsOf(mine), 9)) })],
      ["Fourteen records clustered in two months, long labels", visual("timeline", "What changed in November and December 2026", { items: tlItems(spread(dec, 14)) })],
      ["Mixed precision across many years", visual("timeline", "AI laws and bills since the first on record", { items: tlItems(spread(acts, 11)) })],
    ],
    bars: () => [
      ["By status, as the server sends it (unit of several words, a one-sentence note)", visual("bars", "Where deepfake rules stand", Object.assign(barsFor(deep, "status", "deepfake law"), { unit: "laws and policies" }), "Every law and policy on the site that mentions deepfakes, by status.")],
      ["By status", visual("bars", "Where deepfake rules stand", barsFor(deep, "status", "deepfake"))],
      ["By type", visual("bars", "How binding they are", barsFor(deep, "binding", "deepfake"))],
      ["By approach", visual("bars", "Which route governments took", barsFor(child, "approach", "children"))],
      ["By year (columns)", visual("bars", "When AI laws and bills were recorded", barsFor(acts, "year", "AI act"))],
      ["By region", visual("bars", "Where they are", barsFor(acts, "region", "AI act"))],
      ["One bar, no total, no link", visual("bars", "A single category", { dimension: "status", unit: "instruments", topic: "sandbox", bars: barsFor(match(/sandbox/i), "status", "sandbox").bars.slice(0, 1) })],
    ],
    matrix: () => [
      ["Ten countries", visual("matrix", "Who has what on AI law", matrixFor(acts.concat(docsOf(N.map((n) => n.id))), "AI law", topCountries(acts, 10)), "The most recent record of each kind in ten countries.")],
      ["Three countries, sparse", visual("matrix", "Deepfakes: three countries", matrixFor(deep, "deepfake", topCountries(deep, 14).slice(-3)))],
      ["Twelve countries", visual("matrix", "Deepfakes: approaches on record", matrixFor(deep, "deepfake", topCountries(deep, 12)))],
    ],
    map: () => [
      ["Three groups across the world", visual("map", "Where AI computing power comes from", { groups: [{ label: "National facility", n: group("compute", "own"), cites: [1, 4] }, { label: "Shared supercomputer", n: group("compute", "shared"), cites: [2] }, { label: "Foreign partner", n: group("compute", "foreign"), cites: [3] }] })],
      ["One group of island states", visual("map", pif ? pif.title : "Pacific island states", { groups: [{ label: "Parties", n: pif ? pif.members : ["fj", "ws", "to", "tv", "ki", "nr", "vu", "sb"], cites: [1] }] })],
      ["Two groups in one region", visual("map", "Deepfake rules in Europe", { groups: [{ label: "Binding", n: [...new Set(deep.filter((x) => x.binding === "yes").flatMap((x) => x.n))].filter((id) => (byId(id) || {}).group === "Europe"), cites: [1, 2] }, { label: "Proposed or guidance", n: [...new Set(deep.filter((x) => x.binding !== "yes").flatMap((x) => x.n))].filter((id) => (byId(id) || {}).group === "Europe"), cites: [3] }] })],
      ["One tiny state", visual("map", "A single small state", { groups: [{ label: "On record", n: ["tv"], cites: [2] }] })],
      ["Caribbean and the reader's country", visual("map", "Two far-apart groups", { groups: [{ label: "Caribbean", n: N.filter((n) => /Caribbean/.test(n.region)).map((n) => n.id).slice(0, 12), cites: [1] }, { label: "Home", n: [lens.home || "nz", "au"], cites: [2] }] })],
    ],
    compare: () => {
      const items = (ids) => Object.fromEntries(ids.map((id) => [id, lensFirst(inst.filter((x) => x.n.length === 1 && x.n[0] === id && x.kind === "fact")).slice(0, 2).map((x, i) => ({ cite: i + 1, id: x.id, label: cut(x.title, 70) }))]));
      return [
        ["Two countries", visual("compare", "New Zealand and Ireland, side by side", { n: ["nz", "ie"], items: items(["nz", "ie"]) })],
        ["Four countries", visual("compare", "Four small states", { n: ["nz", "sg", "ee", "fj"], items: items(["nz", "sg", "ee", "fj"]) })],
        ["Thin records (Holy See, Kosovo, Tuvalu)", visual("compare", "Three states with little on record", { n: ["va", "xk", "tv"], items: {} })],
      ];
    },
    steps: () => [
      ["Four steps, with citations", V.steps([
        { label: "Task force or council", effort: "low", text: "Set up a coordinating body by executive act with no new law; Jamaica's task force under the Prime Minister's Office (2023) and the Philippines' council by executive order are advisory or coordinating, not regulators [8, 9]." },
        { label: "Guidance and sandbox", effort: "medium", text: "Build a testing or information function with an existing agency; Finland's Traficom runs the sandbox and an October 2026 bill would give it a statutory basis, at the cost of delayed enforcement powers [3] [10]." },
        { label: "Coordinating office over existing regulators", effort: "high", text: "Legislate a central office that keeps sector regulators in place; Ireland's AI Office coordinates 13 regulators and needed a statute, a CEO and a board chair [1, 2]." },
        { label: "Designate one lead authority by statute", effort: "high", text: "Name an existing regulator as the market-surveillance authority; Slovakia's law makes MIRRI the supervisor, with a National Centre for AI and Data, about €8.24 million and 68 posts in 2027, and presidential signature unconfirmed [5]." },
      ], ctx)],
      ["Out of order, one with no effort, one with no text", V.steps([{ label: "Pass a statute", effort: "high", text: "A law of its own on AI." }, { label: "Publish guidance", effort: "low", text: "Non-binding guidance for agencies [2]." }, { label: "Join a regional framework", text: "Effort not given." }, { label: "Pilot in one ministry", effort: "low" }], ctx)],
      ["One step", V.steps([{ label: "Publish guidance", effort: "low", text: "A single step draws no rail." }], ctx)],
    ],
    rows: () => {
      const pick = lensFirst(deep).slice(0, 3).concat(spread(deep.filter((x) => rank(x.n) === 2), 4));
      const r = pick.map((x, i) => rowFor(x, i));
      const odd = [news(lens.home || "nz"), news("ie"), Object.assign(rowFor(deep[0], 11, ""), { title: "", summary: "A row with no instrument title: the summary stands in for it." }), Object.assign(rowFor(deep[1] || deep[0], 12), { late: true, level: "single", link: null, country: "", n: [] })].filter(Boolean);
      const part = lensFirst(collabs).slice(0, 2).concat(spread(collabs, 4)).filter((x, i, a) => a.indexOf(x) === i).map((x, i) => rowFor(x, i, cut(x.line, 170)));
      return [["Who has done this (banded by the lens)", V.rows(r, ctx)], ["Rows that are not coded, untitled, late, unsourced", V.rows(odd, ctx)], ["Mixed: country rows with an agreement row among them", V.rows(r.slice(0, 2).concat(part.slice(0, 1), part.slice(-1)), ctx)], ["Partnerships", V.rows(part, ctx, { partners: true })], ["Empty", V.rows([], ctx)]];
    },
    // Missing fields, missing ctx, unknown kinds: nothing here may throw, and nothing may be made up.
    robust: () => {
      const tries = [
        ["unknown kind returns null", () => V.visual({ s: "visual", kind: "sankey", data: {} }, ctx) === null],
        ["no block returns null", () => V.visual(null) === null],
        ["empty data returns null", () => V.kinds.every((k) => V.visual({ kind: k, data: {} }, ctx) === null)],
        ["no data returns null", () => V.kinds.every((k) => V.visual({ kind: k }, undefined) === null)],
        ["kinds", () => V.kinds.join(",") === "timeline,bars,matrix,map,compare"],
        ["steps and rows with no ctx", () => V.steps([{ label: "x" }]) instanceof HTMLElement && V.rows([{}], null) instanceof HTMLElement && V.steps(null) instanceof HTMLElement && V.rows(null) instanceof HTMLElement],
        ["throwing ctx functions", () => V.steps([{ label: "x", text: "y [1]" }], { cite() { throw new Error("x"); }, inline() { throw new Error("y"); }, open() { throw new Error("z"); } }) instanceof HTMLElement],
      ];
      const bare = {};
      return [
        ["Checks", el("ul", { class: "demo-checks" }, tries.map(([t, f]) => { let ok; try { ok = f(); } catch (e) { ok = false; t += ` (${e.message})`; } return el("li", { "data-ok": String(!!ok) }, `${ok ? "pass" : "FAIL"}: ${t}`); }))],
        ["Timeline with thin items and no ctx", V.visual({ kind: "timeline", data: { items: [{ date: "2024", label: "No id, no country, no type" }, { date: "not a date", label: "dropped" }, { date: "2025-06", n: ["zz"], binding: "maybe" }, { id: "fact:nz:x", date: "2026-03-09", n: ["nz"], binding: "no", cite: 3 }] } }, bare)],
        ["Matrix with unknown columns and a country not in the data", V.visual({ kind: "matrix", data: { rows: [{ n: "zz", country: "Atlantis", cells: { statute: {} } }, { n: "nz", cells: { guidance: { count: 3, binding: "no" } } }] } }, bare)],
        ["Bars with no countries", V.visual({ kind: "bars", data: { dimension: "status", bars: [{ label: "In force", value: 4 }, { label: "Proposed", value: 0 }] } }, bare)],
        ["Map with unknown ids", V.visual({ kind: "map", data: { groups: [{ label: "Known", n: ["nz", "zz", "qq"] }, { label: "All unknown", n: ["zz"] }] } }, bare)],
      ];
    },
  };

  const only = (P.get("only") || "").split(",").filter(Boolean);
  const view = document.getElementById("view");
  view.append(log);
  for (const [name, make] of Object.entries(SECTIONS)) {
    if (only.length && !only.includes(name)) continue;
    view.append(el("h2", { class: "demo-h", id: name }, name));
    for (const [label, block] of make()) {
      const node = block instanceof Node ? block : block && block.s === "visual" ? V.visual(block, ctx) : null;
      view.append(el("p", { class: "demo-k" }, label), node || el("p", { class: "muted small" }, "(nothing drawn)"));
    }
  }
  // For tools/shot.js: anything wider than the page is a bug.
  window.demoOverflow = () => { const w = document.documentElement.clientWidth; return [...document.querySelectorAll("#view *")].filter((n) => n.getBoundingClientRect().right > w + 1 || n.getBoundingClientRect().left < -1).slice(0, 8).map((n) => `${n.tagName}.${n.className && n.className.baseVal != null ? n.className.baseVal : n.className}`); };
})();
