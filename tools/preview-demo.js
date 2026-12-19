/* Demo and test page for search-preview.js (window.ArchPreview), on the site's real records.
   Open /tools/preview-demo.html. Address parameters, for screenshots:
     ?open=fact | news | doc | agreement | country | gone | term    opens the panel on that kind of record
     &then=doc | fact | agreement                                   then follows a related record inside the panel (back and forward show)
     &hover=3 | country | agreement | chip                          shows the hover card of citation 3, the first country or agreement name, or a country chip
     &all=1                                                         opens the whole source list
     &theme=dark | light
   app.js is not loaded (it would route this page); the few helpers the module needs are copied from it below. */
(function () {
  "use strict";
  const D = window.ATLAS, N = D.nations, P = new URLSearchParams(location.search);
  if (P.get("theme")) document.documentElement.dataset.theme = P.get("theme");

  // ---- the bridge, as app.js makes it (copied: el, href, go, fmtDate, dateValue, domain, compact, searchData)
  const href = (h) => (typeof h === "string" && h[0] === "#" ? "/" + (h === "#collab" ? "" : h.slice(1)) : h);
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "href") n.setAttribute(k, href(v));
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) { if (k == null || k === false) continue; n.append(k instanceof Node ? k : document.createTextNode(String(k))); }
    return n;
  }
  function fmtDate(d) {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(d);
    if (!m) return d;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (m[3]) return `${+m[3]} ${months[+m[2] - 1]} ${m[1]}`;
    if (m[2]) return `${months[+m[2] - 1]} ${m[1]}`;
    return m[1];
  }
  function dateValue(d) { const m = /(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(d); if (!m) return null; return +m[1] + ((m[2] ? +m[2] - 1 : 0) + (m[3] ? (+m[3] - 1) / 31 : 0)) / 12; }
  function domain(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } }
  function compact(v) { if (v >= 1e9) return (v / 1e9).toFixed(2) + "B"; if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M"; if (v >= 1e3) return Math.round(v / 1e3) + "K"; return String(v); }
  const byId = (id) => N.find((n) => n.id === id);
  let searchIndex = null;
  function searchData() {
    if (searchIndex) return searchIndex;
    const I = D.instruments, inst = I.build(D), byRecord = new Map();
    for (const n of N) {
      byRecord.set(`country:${n.id}`, { id: `country:${n.id}`, kind: "country", n: [n.id], title: `${n.name}: country page`, date: "", level: null, href: `#${n.id}`, links: [] });
      n.facts.forEach((f) => { const id = I.factId(n, f); byRecord.set(id, { id, kind: "fact", n: [n.id], title: `${n.name}: ${f.topic || "fact"}`, date: f.date || "", level: f.level, href: `#${n.id}`, links: (f.sources || []).map((s) => [s.t, s.u]) }); });
      n.news.forEach((f) => { const id = I.newsId(n, f); byRecord.set(id, { id, kind: "news", n: [n.id], title: `${n.name}: ${f.title}`, date: f.date || "", level: f.level, href: `#${n.id}`, links: (f.sources || []).map((s) => [s.t, s.u]) }); });
      ((D.docs || {})[n.id] || []).forEach((d) => { const id = I.docId(n, d); byRecord.set(id, { id, kind: "document", n: [n.id], title: `${n.name}: ${d.t}`, date: String(d.year || ""), level: null, href: `#${n.id}`, links: [[d.t, d.u]] }); });
    }
    for (const c of D.collaborations) { const id = I.collabId(c); byRecord.set(id, { id, kind: "agreement", n: [], title: `Agreement: ${c.title}`, date: c.date || "", level: c.level, href: `#collab/${c.id}`, links: (c.sources || []).map((s) => [s.t, s.u]) }); }
    return (searchIndex = { inst, other: [], byRecord, codes: new Map(inst.map((x) => [x.id, x])) });
  }
  const view = document.getElementById("view");
  const A = (window.ARCH = { D, N, view, el, byId, href, fmtDate, dateValue, domain, compact, searchData, shortName: (n) => (n.name === "United Arab Emirates" ? "UAE" : n.name), go: (key) => { location.href = href("#" + key); } });
  const AP = window.ArchPreview; AP.init(A);

  // ---- real records, picked by what they say, turned into the footnotes the server sends (S in the SPEC)
  const I = D.instruments, R = searchData().byRecord;
  const fact = (id, re) => { const n = byId(id), f = n.facts.find((x) => re.test(x.text)) || n.facts[0]; return I.factId(n, f); };
  const news = (id, re) => { const n = byId(id), f = (re && n.news.find((x) => re.test(x.title + " " + x.summary))) || n.news.find((x) => x.sources.some((s) => D.images[s.u])) || n.news[0]; return I.newsId(n, f); };
  const doc = (id, i) => I.docId(byId(id), D.docs[id][i || 0]);
  let k = 0;
  const S = (id, extra) => { const r = R.get(id), c = searchData().codes.get(id), n = r.n.map(byId).filter(Boolean)[0]; return Object.assign({ n: ++k, id, kind: r.kind, title: r.title, date: r.date, level: r.level || null, late: false, href: r.href, links: r.links, c: n ? n.name : "", ids: r.n, i: c ? [c.approach, c.binding, c.status] : null }, extra || {}); };
  const withPic = N.find((n) => n.news.some((x) => x.sources.some((s) => D.images[s.u])) && n.id === "nz") || N.find((n) => n.news.some((x) => x.sources.some((s) => D.images[s.u])));
  const sources = [
    S(fact("ie", /Regulation of Artificial Intelligence Act/)),
    S(fact("fi", /single point of contact|names Traficom/)),
    S(fact("cz", /bill|law/i)),
    S(fact("sk", /MIRRI|National Council/)),
    S(news(withPic.id)),
    S(doc("nz")),
    S("collab:coe"),
    S("country:ie"),
    S(fact("sg", /Model AI Governance/)),
    S(news("ph", /Council/), { late: true }),
    S(doc("sg", 1)),
    S("collab:ae-us"),
  ];
  // A source whose record has since left the site: only the fields the answer carried are left.
  const gone = { n: 13, id: "fact:ee:2025-03-01:a-record-that-was-later-rewritten", kind: "fact", title: "Estonia: Regulation", date: "2025-03-01", level: "single", late: false, href: "#ee", links: [["Riigi Teataja - official gazette", "https://www.riigiteataja.ee/en/"]], c: "Estonia", ids: ["ee"], i: ["statute", "ifpassed", "Proposed"] };
  const term = { n: 14, id: "term:compute", kind: "term", title: "Term: Compute", date: "", level: null, late: false, href: "#method", links: [], c: "", ids: [], i: null };
  // The glossary term by its real id ("term:" + slug), and a short list that has no "Show all" button.
  const term2 = "term:" + I.slug(D.glossary[0].term);
  const all = sources.concat([gone, term]);

  const text = [
    "Small states have mostly not created a single AI regulator. Ireland passed a law in July 2026 and set up an office to coordinate its sector regulators rather than create one regulator [1], and Finland named Traficom as the single point of contact [2]. Czechia and Slovakia took a bill and then a law [3, 4], while New Zealand kept its light-touch strategy [5, 6]. Ireland and Finland both act inside the EU AI Act.",
    "Outside the EU, Singapore relies on a voluntary framework [9, 11] and the Philippines created a council by executive order [10]. Many of these states have also signed the Council of Europe AI convention [7], and the UAE built its position through the US–UAE AI Acceleration Partnership [12]. Nigeria is not Niger, and neither is linked inside the word Nigerian; Papua New Guinea is read before Guinea. An older record from Estonia has since changed [13], and compute is defined on the Method page [14]. Ireland's own page has the rest [8].",
  ].join("\n\n");

  const sec = (label, ...kids) => el("section", { class: "pd-sec" }, el("p", { class: "pd-label" }, label), kids);
  const prose = el("div", { class: "pd-prose" });
  text.split("\n\n").forEach((p) => prose.append(el("p", {}, AP.inline(p, { sources: all }))));
  const list = AP.sources(all);
  const docs = el("div", { class: "sp-docs" }, [["nz", 0], ["sg", 0], ["sg", 1], ["ie", 0], ["ke", 0], ["in", 0]].filter(([id, i]) => (D.docs[id] || [])[i]).map(([id, i]) => AP.docCard(doc(id, i))));
  const targets = { termid: term2, fact: sources[0], news: sources[4], doc: sources[5], agreement: sources[6], country: sources[7], gone, term, id: fact("fi", /Traficom/) };
  const btns = el("div", { class: "pd-btns" }, Object.keys(targets).map((key) => el("button", { type: "button", "data-open": key, onclick: (e) => AP.open(targets[key], { from: e.currentTarget }) }, key === "id" ? "By record id" : `Open: ${key}`)));
  const chips = el("div", { class: "pd-chips" }, ["nz", "ie", "sg", "ae", "ke", "va"].map((id) => AP.countryChip(id)));
  view.append(el("div", { class: "pd" },
    el("h1", {}, "Sources, documents and links"),
    el("p", { class: "muted" }, "A test page for search-preview.js, on the site's own records."),
    sec("Prose through inline(): citations, country and agreement names", prose),
    sec("Document cards: docCard()", docs),
    sec("The source list: sources()", list),
    sec("Country chips: countryChip()", chips),
    sec("The panel: open()", btns)));

  // ---- states for screenshots
  const hover = (node) => node && node.dispatchEvent(new PointerEvent("pointerenter", { pointerType: "mouse", clientX: node.getBoundingClientRect().left + 4, clientY: node.getBoundingClientRect().top + 4 }));
  window.demo = { AP, sources: all, targets, hover, list, short: AP.sources(sources.slice(0, 3)) };
  if (P.get("all")) { const b = list.querySelector(".sp-src-all"); if (b) b.click(); }
  const open = P.get("open");
  if (open && targets[open]) {
    AP.open(targets[open], { from: btns.querySelector(`[data-open="${open}"]`) || undefined });
    const then = P.get("then");
    if (then) setTimeout(() => { const d = AP.resolve(targets[open]); const id = then === "doc" ? d.related.docs[0] : then === "agreement" ? d.related.agreements[0] : d.related.records[0]; const from = document.querySelector(".sp-panel .sp-row"); if (id) AP.open(id, { from }); }, 300);
  }
  const h = P.get("hover");
  if (h) setTimeout(() => hover(/^\d+$/.test(h) ? document.querySelector(`.sp-cite[data-sp-n="${h}"]`) : h === "chip" ? chips.querySelector(".sp-chip") : h === "agreement" ? [...prose.querySelectorAll(".sp-ent")].find((a) => /collab/.test(a.getAttribute("href"))) : prose.querySelector(".sp-ent")), 200);
})();
