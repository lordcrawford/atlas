/* Archipelago Search: sources, documents and links inside an answer (window.ArchPreview).
   A reader must be able to check any claim in one move and get to the real document. So every citation is a chip
   that shows the record on hover and opens it in a panel on click; every key document has a card drawn like its
   cover; every country and agreement named in the prose can be looked up without leaving the answer.
   Everything shown is read from the site's own records in the browser (A.D). Nothing is fetched and nothing is
   embedded: a document preview is built from the site's data about the document, and the links that leave the
   site are only the ones the record itself carries.
   The page layout belongs to search.js. While the panel is open this file sets, on <html>:
     class "sp-open", plus "sp-docked" (side panel, 1100px and wider) or "sp-sheet" (bottom sheet);
     --sp-width: the room the docked panel takes, gap included ("0px" as a sheet or when closed).
   It also sends "sp:open" ({ id, detail, docked }) and "sp:close" events on document. */
(function () {
  "use strict";
  let A = null, D = null, N = null, el = null;
  const DOCK = "(min-width: 1100px)";
  const LEVELS = {
    verified: ["3+ sources", "Confirmed by 3 or more independent sources."],
    corroborated: ["2 sources", "Confirmed by 2 independent sources."],
    single: ["1 source", "Only one source was found. Treat with care."],
    dataset: ["Dataset", "Read directly from the publisher's dataset."],
  };
  const KIND = { fact: "Fact", news: "News", document: "Document", agreement: "Agreement", country: "Country", term: "Definition" };
  const STATUS_WORD = { yes: "Binding", ifpassed: "Binding if passed", no: "Non-binding" };
  const uid = (() => { let i = 0; return (p) => `${p}${++i}`; })();
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const isWeb = (u) => /^https?:\/\//i.test(u || "");
  const EXT = { target: "_blank", rel: "noopener noreferrer" };
  const fmt = (d) => (d ? A.fmtDate(String(d)) : "");
  const clip = (t, n) => { t = String(t || ""); return t.length > n ? t.slice(0, n).replace(/\s+\S*$/, "") + "…" : t; };
  const firstLine = (t) => { const I = D.instruments; return I && I.first ? I.first(t || "") : String(t || "").split(/(?<=[.!?])\s/)[0]; };
  const byId = (id) => N.find((n) => n.id === id);
  const short = (n) => (A.shortName ? A.shortName(n) : n.name);
  const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init(bridge) {
    if (bridge && bridge !== A) { A = bridge; D = A.D; N = A.N || D.nations; el = A.el; idx = null; ents = null; codeMap = null; }
    return api;
  }
  const ready = () => { if (!A && window.ARCH) init(window.ARCH); return !!A; };

  // ------------------------------------------------------------------ the records
  // Every record on the site by its id (the ids are made in data/instruments.js), built on first use.
  let idx = null, codeMap = null;
  function index() {
    if (idx) return idx;
    const I = D.instruments; idx = new Map();
    for (const n of N) {
      idx.set(`country:${n.id}`, { kind: "country", n });
      (n.facts || []).forEach((f) => idx.set(I.factId(n, f), { kind: "fact", n, rec: f }));
      (n.news || []).forEach((f) => idx.set(I.newsId(n, f), { kind: "news", n, rec: f }));
      ((D.docs || {})[n.id] || []).forEach((d) => idx.set(I.docId(n, d), { kind: "document", n, rec: d }));
    }
    for (const c of D.collaborations || []) idx.set(I.collabId(c), { kind: "agreement", rec: c });
    // Glossary terms: the server cites a definition as "term:" + the slug of the term.
    for (const g of D.glossary || []) if (g && g.term) idx.set(`term:${I.slug(g.term)}`, { kind: "term", rec: g });
    return idx;
  }
  // The instrument codes (approach, binding, status) for the records that have them.
  function codes(id) {
    if (!codeMap) {
      try { codeMap = A.searchData ? A.searchData().codes : new Map(D.instruments.build(D).map((x) => [x.id, x])); } catch { codeMap = new Map(); }
    }
    const c = codeMap.get(id);
    return c ? codeOf([c.approach, c.binding, c.status]) : null;
  }
  function codeOf(i) {
    if (!i || !i[0]) return null;
    const ap = ((D.instruments || {}).APPROACHES || []).find((x) => x[0] === i[0]);
    return { approach: i[0], approachLabel: ap ? ap[1] : i[0], approachDesc: ap ? ap[2] : "", binding: i[1] || null, bindingLabel: STATUS_WORD[i[1]] || "", status: i[2] || "" };
  }
  const place = (id) => { const n = byId(id); if (n) return { id, name: n.name, page: `#${n.id}` }; const p = (D.places || {})[id]; return p ? { id, name: p.name, page: null } : null; };
  const partiesOf = (c) => [...new Set([c.a, c.b, c.hub, ...(c.members || [])].filter(Boolean))].map(place).filter(Boolean);
  const linksOf = (list) => (list || []).map((s) => (Array.isArray(s) ? { t: s[0], u: s[1] } : s)).filter((s) => s && isWeb(s.u)).map((s) => ({ t: s.t || host(s.u), u: s.u, host: host(s.u) }));
  // What a document's address says about the file: a PDF, a Word file, or a page on the publisher's site.
  function fileOf(u) {
    const p = String(u || "").split(/[?#]/)[0].toLowerCase();
    const type = /\.pdf$/.test(p) ? "PDF" : /\.docx?$/.test(p) ? "Word file" : "Web page";
    return { type, host: host(u) };
  }
  function imageOf(item) {
    const map = D.images || {};
    for (const s of item.sources || []) if (map[s.u]) return { url: map[s.u], u: s.u };
    return null;
  }
  const dv = (x) => (A.dateValue ? A.dateValue(String(x.date || x.year || "")) : 0) || 0;
  const docIds = (n) => ((D.docs || {})[n.id] || []).map((d) => D.instruments.docId(n, d));
  // The coded governance model of a country, in words (data/models.js).
  function modelOf(n) {
    const m = D.model || {}, c = (m.codes || {})[n.id];
    if (!c) return [];
    return (m.fields || []).map((f) => { const v = (c[f.key] || [])[0], hit = (f.values || []).find((x) => x[0] === v); return hit ? { key: f.key, label: f.label, value: hit[1], desc: hit[2], v } : null; }).filter(Boolean);
  }

  // The full detail of a record, from its id or from a source an answer carries. A source whose record has gone
  // is still shown from the fields it carries.
  function resolve(ref) {
    if (!ready() || ref == null) return null;
    const S = typeof ref === "object" ? ref : null, id = S ? S.id : String(ref);
    const hit = id ? index().get(id) : null;
    let d;
    if (hit) d = fromRecord(id, hit);
    else if (S) d = fromSource(S);
    else return null;
    if (S) { d.cite = S.n != null ? S.n : null; d.late = !!S.late; if (!d.codes && S.i) d.codes = codeOf(S.i); }
    const L = LEVELS[d.level];
    d.levelLabel = L ? L[0] : ""; d.levelDesc = L ? L[1] : "";
    d.label = KIND[d.kind] || "Record"; d.dateText = fmt(d.date);
    return d;
  }
  function fromRecord(id, { kind, n, rec }) {
    const I = D.instruments, base = { id, kind, n: n || null, country: n ? n.name : "", parties: n ? [place(n.id)] : [], topic: "", note: "", date: "", level: null, late: false, gone: false, cite: null, links: [], image: null, doc: null, codes: codes(id), related: { docs: [], records: [], agreements: [] } };
    if (kind === "fact") {
      const same = n.facts.filter((f) => f !== rec && f.topic === rec.topic).sort((a, b) => dv(b) - dv(a)).slice(0, 4).map((f) => I.factId(n, f));
      return Object.assign(base, { title: n.name, topic: rec.topic || "", lead: firstLine(rec.text), text: rec.text || "", note: rec.note || "", date: rec.date || "", level: rec.level || null, links: linksOf(rec.sources),
        page: { href: `#${n.id}`, label: "Open the country page" }, related: { docs: docIds(n), records: same, agreements: [], recordsLabel: `More on ${String(rec.topic || "this").toLowerCase()} from ${short(n)}` } });
    }
    if (kind === "news") {
      const more = n.news.filter((f) => f !== rec).sort((a, b) => dv(b) - dv(a)).slice(0, 3).map((f) => I.newsId(n, f));
      return Object.assign(base, { title: rec.title || "", lead: rec.title || "", text: rec.summary || "", note: rec.note || "", date: rec.date || "", level: rec.level || null, links: linksOf(rec.sources), image: imageOf(rec),
        page: { href: `#${n.id}`, label: "Open the country page" }, related: { docs: docIds(n), records: more, agreements: [], recordsLabel: `More news from ${short(n)}` } });
    }
    if (kind === "document") {
      // A law, bill or guidance sits with the country's facts on regulation; a strategy, policy or plan with its strategy facts.
      const topic = /^(Law|Bill|Guidance|Treaty)$/.test(rec.kind || "") ? "Regulation" : "Strategy & readiness";
      const facts = n.facts.filter((f) => f.topic === topic).sort((a, b) => dv(b) - dv(a)).slice(0, 3).map((f) => I.factId(n, f));
      const f = fileOf(rec.u);
      return Object.assign(base, { title: rec.t || "", lead: [rec.kind, rec.by].filter(Boolean).join(" by "), text: rec.note || "", date: String(rec.year || ""), links: linksOf([{ t: rec.t, u: rec.u }, rec.from]),
        doc: { kind: rec.kind || "Document", year: String(rec.year || ""), by: rec.by || "", note: rec.note || "", from: rec.from && isWeb(rec.from.u) ? rec.from : null, u: isWeb(rec.u) ? rec.u : null, type: f.type, host: f.host },
        page: { href: `#${n.id}`, label: "Open the country page" }, related: { docs: docIds(n).filter((x) => x !== id), records: facts, agreements: [], recordsLabel: `${short(n)} on ${topic === "Regulation" ? "regulation" : "strategy"}` } });
    }
    if (kind === "agreement") {
      const ps = partiesOf(rec), ids = new Set(ps.map((p) => p.id).filter(byId));
      const others = (D.collaborations || []).filter((c) => c !== rec && partiesOf(c).some((p) => ids.has(p.id))).sort((a, b) => dv(b) - dv(a)).slice(0, 4).map((c) => I.collabId(c));
      return Object.assign(base, { n: null, country: "", parties: ps, title: rec.title || "", short: rec.short || "", lead: firstLine(rec.text), text: rec.text || "", note: rec.note || "", date: rec.date || "", level: rec.level || null, links: linksOf(rec.sources), group: rec.kind === "group",
        page: { href: `#collab/${rec.id}`, label: "See the agreement" }, related: { docs: [], records: [], agreements: others, agreementsLabel: "Other agreements with these countries" } });
    }
    if (kind === "term") return Object.assign(base, { n: null, country: "", parties: [], title: rec.term, lead: rec.term, text: rec.def || "", page: { href: "#method", label: "Open the Method page" } });
    // a country
    const recent = [...n.facts.map((f) => [dv(f), I.factId(n, f)]), ...n.news.map((f) => [dv(f), I.newsId(n, f)])].sort((a, b) => b[0] - a[0]).slice(0, 4).map((x) => x[1]);
    const deals = (D.collaborations || []).filter((c) => partiesOf(c).some((p) => p.id === n.id)).sort((a, b) => dv(b) - dv(a));
    return Object.assign(base, { title: n.name, lead: n.stance || "", text: n.summary || "", region: n.region || n.group || "", stance: n.stance || "", model: modelOf(n), glance: n.glance || {}, stats: n.stats || {}, rank: n.oxford ? n.oxford.rank : null,
      counts: { facts: n.facts.length, news: n.news.length, deals: deals.length }, date: "",
      page: { href: `#${n.id}`, label: "Open the country page" }, related: { docs: docIds(n), records: recent, agreements: deals.slice(0, 3).map((c) => I.collabId(c)), recordsLabel: "Latest on record", agreementsLabel: "Agreements" } });
  }
  function fromSource(S) {
    const kind = KIND[S.kind] ? S.kind : "fact", n = (S.ids || []).map(byId).find(Boolean) || null;
    let title = String(S.title || "").replace(/^Agreement: |^Term: /, "").replace(/: country page$/, ""), topic = "";
    // The server titles a fact "Country: Topic" and a news item or document "Country: Title".
    const own = S.c || (n ? n.name : "");
    if (own && title.startsWith(own + ": ")) { title = title.slice(own.length + 2); if (kind === "fact") { topic = title; title = ""; } }
    const gloss = kind === "term" ? (D.glossary || []).find((g) => g.term && g.term.toLowerCase() === title.toLowerCase()) : null;
    return { id: S.id || "", kind, n, country: S.c || (n ? n.name : ""), parties: (S.ids || []).map(place).filter(Boolean), topic, title: title || own, lead: title || "This record is no longer on the site.", text: gloss ? gloss.def : "", note: "", date: S.date || "", level: S.level || null,
      late: !!S.late, gone: kind !== "term", cite: null, links: linksOf(S.links), image: null, doc: null, codes: codeOf(S.i),
      page: S.href ? { href: S.href, label: /^#collab/.test(S.href) ? "See the agreement" : kind === "term" ? "Open the page" : "Open the country page" } : null, related: { docs: [], records: [], agreements: [] } };
  }

  // ------------------------------------------------------------------ small shared pieces
  // How an instrument binds, drawn the same way everywhere: solid = binding, half = binding if passed, ring = non-binding.
  const mark = (b) => el("span", { class: `sp-mark sp-mark-${b || "none"}`, "aria-hidden": "true" });
  const levelDot = (level) => el("span", { class: `sp-dot sp-dot-${level || "none"}`, "aria-hidden": "true" });
  const arrow = () => el("span", { class: "sp-x", "aria-hidden": "true" }, "↗");
  function codeLine(c, cls) {
    if (!c) return null;
    return el("span", { class: `sp-codes ${cls || ""}` }, mark(c.binding), el("span", { class: `bind bind-${c.binding || "none"}` }, c.bindingLabel || "Not coded"), c.status ? el("span", { class: "sp-sep", "aria-hidden": "true" }, "·") : null, c.status || null);
  }
  // "Fact · Regulation", "News", "Strategy, 2025"
  const kindLine = (d) => (d.kind === "document" && d.doc ? [d.doc.kind, d.doc.year].filter(Boolean).join(", ") : d.kind === "fact" && d.topic ? `Fact · ${d.topic}` : d.kind === "agreement" ? (d.group ? "Agreement between several governments" : "Agreement") : d.label);
  // The one-line way to name a record in a list: its country, then what it says.
  const whoOf = (d) => (d.kind === "agreement" ? (d.parties.length <= 3 ? d.parties.map((p) => p.name.replace(/\s*\(.*\)$/, "")).join(", ") : `${d.parties.length} governments`) : d.country);
  const sayOf = (d) => (d.kind === "fact" ? d.lead : d.kind === "country" ? d.stance || "Country page" : d.title);

  // ------------------------------------------------------------------ the hover card
  // One card for the whole page. It opens after a short pause, stays while the pointer is on it or on its
  // anchor, is placed once (so it never follows the pointer or jitters) and is kept inside the window.
  let pop = null, popFor = null, popTimer = 0;
  function popEl() {
    if (pop) return pop;
    pop = el("div", { class: "sp-pop", role: "tooltip", id: "sp-pop", hidden: true });
    pop.addEventListener("pointerenter", () => clearTimeout(popTimer));
    pop.addEventListener("pointerleave", () => hidePop(160));
    document.body.append(pop);
    addEventListener("scroll", () => hidePop(0), { capture: true, passive: true });
    addEventListener("resize", () => hidePop(0));
    return pop;
  }
  function showPop(anchor, build, evt) {
    clearTimeout(popTimer);
    if (popFor === anchor && pop && !pop.hidden) return;
    popTimer = setTimeout(() => {
      if (!anchor.isConnected) return;
      const kids = build(); if (!kids) return;
      const p = popEl();
      p.replaceChildren(...[].concat(kids).filter(Boolean));
      p.classList.remove("is-in"); p.hidden = false; p.style.left = "0px"; p.style.top = "0px";
      // A name can wrap over two lines: the card hangs from the piece the pointer is on.
      const rects = [...anchor.getClientRects()], r = (evt && evt.clientY != null && rects.find((q) => evt.clientY >= q.top - 2 && evt.clientY <= q.bottom + 2)) || rects[0] || anchor.getBoundingClientRect();
      const w = p.offsetWidth, h = p.offsetHeight, vw = document.documentElement.clientWidth, vh = innerHeight, gap = 8, m = 12;
      const below = vh - r.bottom - gap - m, above = r.top - gap - m, up = below < h && above > below;
      p.style.left = Math.round(Math.max(m, Math.min(vw - m - w, r.left + r.width / 2 - w / 2))) + "px";
      p.style.top = Math.round(up ? Math.max(m, r.top - gap - h) : Math.min(vh - m - h, r.bottom + gap)) + "px";
      p.classList.toggle("is-up", up);
      if (popFor && popFor !== anchor) popFor.removeAttribute("aria-describedby");
      popFor = anchor; anchor.setAttribute("aria-describedby", "sp-pop");
      requestAnimationFrame(() => p.classList.add("is-in"));
    }, popFor && pop && !pop.hidden ? 60 : 140);
  }
  function hidePop(delay) {
    clearTimeout(popTimer);
    const go = () => { if (!pop || pop.hidden) return; pop.hidden = true; pop.classList.remove("is-in"); if (popFor) popFor.removeAttribute("aria-describedby"); popFor = null; };
    if (delay) popTimer = setTimeout(go, delay); else go();
  }
  // Hover (a mouse only: a touch opens the panel instead) and keyboard focus.
  function hoverable(node, build) {
    node.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") showPop(node, build, e); });
    node.addEventListener("pointerleave", () => hidePop(200));
    node.addEventListener("focus", () => { if (node.matches(":focus-visible")) showPop(node, build); });
    node.addEventListener("blur", () => hidePop(0));
    node.addEventListener("click", () => hidePop(0));
    return node;
  }
  function popRecord(d) {
    const who = whoOf(d), meta = [d.kind === "document" && d.doc ? d.doc.kind : d.kind === "fact" && d.topic ? d.topic : d.label, d.dateText].filter(Boolean).join(" · ");
    const hosts = [...new Set(d.links.map((l) => l.host))].filter(Boolean);
    const say = d.kind === "fact" ? d.lead : d.kind === "news" || d.kind === "agreement" || d.kind === "document" ? d.title : d.kind === "country" ? d.stance : d.text || d.title;
    return [
      el("div", { class: "sp-pop-top" }, who ? el("span", { class: "sp-pop-who" }, who) : null, el("span", { class: "sp-pop-meta" }, meta)),
      say ? el("p", { class: "sp-pop-say" }, clip(say, 190)) : null,
      d.kind === "document" && d.doc && d.doc.by ? el("p", { class: "sp-pop-sub" }, d.doc.by) : null,
      el("div", { class: "sp-pop-foot" },
        d.level ? el("span", { class: "sp-pop-level" }, levelDot(d.level), d.levelLabel) : null,
        d.late ? el("span", { class: "sp-flag" }, "Not yet audited") : null,
        d.gone ? el("span", { class: "sp-flag" }, "No longer on the site") : null,
        d.codes ? codeLine(d.codes) : null,
        hosts.length ? el("span", { class: "sp-pop-hosts" }, hosts.slice(0, 2).join(", "), hosts.length > 2 ? ` +${hosts.length - 2}` : "") : null),
    ];
  }
  function popCountry(n) {
    const m = modelOf(n).find((x) => x.key === "posture");
    return [
      el("div", { class: "sp-pop-top" }, el("span", { class: "sp-pop-who" }, n.name), el("span", { class: "sp-pop-meta" }, n.region || n.group || "")),
      m ? el("p", { class: "sp-pop-code" }, el("span", { class: `sp-sw sp-sw-${m.v}`, "aria-hidden": "true" }), m.value) : null,
      n.stance ? el("p", { class: "sp-pop-say" }, clip(n.stance, 160)) : null,
    ];
  }
  function popAgreement(c) {
    const ps = partiesOf(c);
    return [
      el("div", { class: "sp-pop-top is-stack" }, el("span", { class: "sp-pop-meta" }, ["Agreement", fmt(c.date)].filter(Boolean).join(" · ")), el("span", { class: "sp-pop-who" }, c.title)),
      el("p", { class: "sp-pop-sub" }, ps.length <= 4 ? ps.map((p) => p.name.replace(/\s*\(.*\)$/, "")).join(", ") : `${ps.length} governments`),
      el("p", { class: "sp-pop-say" }, clip(firstLine(c.text), 170)),
    ];
  }

  // ------------------------------------------------------------------ the citation chip
  function citation(n, source) {
    if (!ready()) return document.createTextNode(`[${n}]`);
    const d = source ? resolve(source) : null;
    const label = d ? `Source ${n}: ${[whoOf(d), kindLine(d), d.dateText].filter(Boolean).join(", ")}` : `Source ${n}`;
    const b = el("button", { type: "button", class: "sp-cite", "aria-label": label, "data-sp-n": n, "data-sp-id": d ? d.id : null }, String(n));
    if (!d) { b.disabled = true; return b; }
    hoverable(b, () => popRecord(d));
    // A second press on the chip whose record is showing closes the panel.
    b.addEventListener("click", (e) => { e.preventDefault(); if (panel.open && panel.at() && panel.at().ref === source) close(); else open(source, { from: b }); });
    return b;
  }

  // ------------------------------------------------------------------ names in prose
  // Country names and the names of agreements, longest first, so "Papua New Guinea" is read before "Guinea" and
  // an agreement's title before the countries in it. An agreement's short name counts only when it is a real
  // name ("Pax Silica", "Bletchley Declaration"), not a description ("Memorandum on AI").
  let ents = null;
  function entities() {
    if (ents) return ents;
    const map = new Map(), add = (name, v) => { name = String(name || "").trim(); if (name.length >= 3 && !map.has(name)) map.set(name, v); };
    const cs = D.collaborations || [];
    for (const c of cs) add(c.title, { type: "agreement", c });
    const GENERIC = /^(AI|ICT|GW|Memorandum|Joint|Digital|Defence|Sovereign|Trustworthy|One|Million|The|And)$/;
    const shorts = new Map(); for (const c of cs) if (c.short) shorts.set(c.short, (shorts.get(c.short) || 0) + 1);
    for (const c of cs) if (c.short && shorts.get(c.short) === 1 && c.short.split(/[\s-]+/).some((w) => w.length >= 4 && /^[A-Z]/.test(w) && !GENERIC.test(w))) add(c.short, { type: "agreement", c });
    for (const n of N) { add(n.name, { type: "country", n }); const bare = n.name.replace(/\s*\(.*\)$/, ""); if (bare !== n.name) add(bare, { type: "country", n }); if (short(n) !== n.name) add(short(n), { type: "country", n }); }
    const names = [...map.keys()].sort((a, b) => b.length - a.length);
    const re = new RegExp(`(?<![\\p{L}\\p{N}])(?:${names.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{N}])`, "gu");
    return (ents = { map, re });
  }
  function entityLink(text, ent, opts) {
    const page = ent.type === "country" ? `#${ent.n.id}` : `#collab/${ent.c.id}`, ref = ent.type === "country" ? `country:${ent.n.id}` : D.instruments.collabId(ent.c);
    const a = el("a", { class: "sp-ent", href: page }, text);
    hoverable(a, () => (ent.type === "country" ? popCountry(ent.n) : popAgreement(ent.c)));
    a.addEventListener("click", (e) => follow(e, a, ref, page, opts));
    return a;
  }
  // A plain click keeps the reader in the answer and shows the page's preview beside it, with the link to the
  // page itself one step away. A click with a modifier key (new tab) is left to the browser.
  function follow(e, a, ref, page, opts) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (opts && opts.links === "page") A.go(page.slice(1)); else open(ref, { from: a });
  }
  // Prose into nodes. `[3]` and `[3, 5]` become citation chips; the first mention of each country and agreement
  // in a paragraph becomes a link. opts: { sources, cite?(n, source) -> Node, links?: "panel" | "page", names?: false }
  function inline(text, opts) {
    opts = opts || {};
    if (!ready()) return [document.createTextNode(String(text || ""))];
    const srcs = new Map((opts.sources || []).map((s) => [+s.n, s])), out = [];
    const cite = opts.cite || ((n, s) => citation(n, s));
    let seen = new Set();
    const prose = (t) => {
      if (!t) return;
      if (opts.names === false) { out.push(document.createTextNode(t)); return; }
      const { map, re } = entities(); let at = 0, m; re.lastIndex = 0;
      while ((m = re.exec(t))) {
        const ent = map.get(m[0]), key = ent.type === "country" ? ent.n.id : `c:${ent.c.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (m.index > at) out.push(document.createTextNode(t.slice(at, m.index)));
        out.push(entityLink(m[0], ent, opts)); at = m.index + m[0].length;
      }
      if (at < t.length) out.push(document.createTextNode(t.slice(at)));
    };
    // Paragraph by paragraph, so a name is linked again when a new paragraph starts.
    String(text || "").split(/(\n{2,})/).forEach((para) => {
      if (/^\n{2,}$/.test(para)) { out.push(document.createTextNode(para)); seen = new Set(); return; }
      const re = /\s*\[(\d+(?:\s*,\s*\d+)*)\]/g; let at = 0, m;
      while ((m = re.exec(para))) {
        prose(para.slice(at, m.index));
        // The chips sit against the word they follow, and stay on its line.
        const group = el("span", { class: "sp-cites" }, m[1].split(",").map((x) => { const n = +x.trim(); return cite(n, srcs.get(n) || null); }));
        // The word before moves into the same unbreakable run, so a chip never starts a line on its own.
        const last = out[out.length - 1], w = last && last.nodeType === 3 ? /[^\s]{1,24}$/.exec(last.data) : null;
        if (w && !/\n/.test(w[0])) { last.data = last.data.slice(0, w.index); group.prepend(w[0]); }
        else if (last && last.nodeType === 1) group.prepend("\u2060");
        out.push(group); at = m.index + m[0].length;
      }
      prose(para.slice(at));
    });
    return out;
  }
  function countryChip(id, opts) {
    if (!ready()) return document.createTextNode(String(id));
    const n = byId(id);
    if (!n) return document.createTextNode(String(id));
    const a = el("a", { class: "sp-chip", href: `#${n.id}` }, short(n));
    hoverable(a, () => popCountry(n));
    a.addEventListener("click", (e) => follow(e, a, `country:${n.id}`, `#${n.id}`, opts));
    return a;
  }

  // ------------------------------------------------------------------ the document card
  // A key document drawn like its own cover: kind and year at the head, the title set large, the issuing body at
  // the foot, a second sheet showing behind. Below the sheet: what kind of file it is and where it is published.
  function cover(d, big) {
    const k = d.doc;
    return el("span", { class: "sp-paper" + (big ? " is-big" : "") },
      el("span", { class: "sp-paper-kind" }, el("span", {}, k.kind), k.year ? el("span", { class: "sp-paper-year" }, k.year) : null),
      el(big ? "h2" : "span", { class: "sp-paper-title" + (d.title.length > 70 ? " is-long" : "") }, d.title),
      el("span", { class: "sp-paper-by" }, k.by || d.country));
  }
  function docCard(ref) {
    const d = resolve(ref);
    if (!d || d.kind !== "document" || !d.doc) return null;
    const k = d.doc, card = el("article", { class: "sp-doc", "data-sp-id": d.id });
    const btn = el("button", { type: "button", class: "sp-doc-open", "aria-label": `${d.title}. ${k.kind}${k.year ? `, ${k.year}` : ""}, ${d.country}. Show the preview`, onclick: () => open(ref, { from: btn }) }, cover(d));
    card.append(btn,
      el("div", { class: "sp-doc-meta" },
        el("p", { class: "sp-doc-where" }, el("span", { class: "sp-doc-country" }, d.country), d.codes ? codeLine(d.codes) : null),
        k.u ? el("a", { class: "sp-doc-link", href: k.u, ...EXT, title: `Open the document (${k.type}, ${k.host})` }, el("span", { class: "sp-file" }, k.type), el("span", { class: "sp-doc-host" }, k.host), arrow()) : null));
    return card;
  }

  // ------------------------------------------------------------------ the source list
  // One row per source, numbered as the chips are. The row opens the panel; the sites it rests on are links of
  // their own. Long lists show the first six, with the rest one press away.
  function sources(list, opts) {
    opts = opts || {};
    const scope = opts.scope || uid("s"), SHOW = opts.show || 6;
    const items = (list || []).slice().sort((a, b) => a.n - b.n);
    const wrap = el("section", { class: "sp-sources", "aria-label": "Sources" });
    if (!ready() || !items.length) return wrap;
    const count = {}; const details = items.map((s) => { const d = resolve(s) || fromSource(s); count[d.kind] = (count[d.kind] || 0) + 1; return d; });
    const plural = { fact: ["fact", "facts"], news: ["news item", "news items"], document: ["document", "documents"], agreement: ["agreement", "agreements"], country: ["country page", "country pages"], term: ["definition", "definitions"] };
    const tally = Object.keys(plural).filter((k) => count[k]).map((k) => `${count[k]} ${plural[k][count[k] > 1 ? 1 : 0]}`).join(", ");
    const ol = el("ol", { class: "sp-src-list" });
    details.forEach((d, i) => {
      const s = items[i], hosts = [], seenH = new Set();
      for (const l of d.links) if (l.host && !seenH.has(l.host)) { seenH.add(l.host); hosts.push(l); }
      const btn = el("button", { type: "button", class: "sp-src-main", onclick: () => { if (opts.onOpen) opts.onOpen(s, btn); else open(s, { from: btn }); } },
        el("span", { class: "sp-src-n", "aria-hidden": "true" }, String(s.n)),
        el("span", { class: "sp-src-text" },
          el("span", { class: "sp-src-title" }, whoOf(d) ? el("span", { class: "sp-src-who" }, whoOf(d)) : null, el("span", { class: "sp-src-say" }, clip(sayOf(d), 150))),
          el("span", { class: "sp-src-meta" },
            el("span", {}, d.kind === "document" && d.doc ? d.doc.kind : d.kind === "fact" && d.topic ? `Fact · ${d.topic}` : KIND[d.kind]),
            d.dateText ? el("span", {}, d.dateText) : null,
            d.level ? el("span", { class: "sp-src-level" + (d.level === "single" ? " is-warn" : ""), title: d.levelDesc }, levelDot(d.level), d.level === "single" ? "Single source" : d.levelLabel) : null,
            d.late ? el("span", { class: "sp-flag" }, "Not yet audited") : null,
            d.gone ? el("span", { class: "sp-flag" }, "No longer on the site") : null)));
      btn.setAttribute("aria-label", `Source ${s.n}: ${[whoOf(d), clip(sayOf(d), 110)].filter(Boolean).join(". ")}`);
      const li = el("li", { class: "sp-src", id: `sp-src-${scope}-${s.n}`, "data-sp-id": d.id, "data-sp-n": s.n, hidden: i >= SHOW && items.length > SHOW + 1 }, btn,
        hosts.length ? el("span", { class: "sp-src-links" }, hosts.slice(0, 3).map((l) => el("a", { href: l.u, ...EXT, title: l.t }, l.host, arrow())), hosts.length > 3 ? el("span", { class: "sp-src-more" }, `+${hosts.length - 3}`) : null) : null);
      ol.append(li);
    });
    const hiddenN = ol.querySelectorAll("li[hidden]").length;
    const showAll = () => { for (const li of ol.children) li.hidden = false; if (more) more.remove(); };
    const more = hiddenN ? el("button", { type: "button", class: "sp-src-all", "aria-expanded": "false", onclick: () => { const first = ol.querySelector("li[hidden]"); showAll(); const b = first && first.querySelector("button"); if (b) b.focus({ preventScroll: true }); } }, `Show all ${items.length} sources`) : null;
    wrap.append(el("div", { class: "sp-src-head" }, el("h3", { class: "sp-src-h" }, "Sources"), el("span", { class: "sp-src-tally" }, tally)), ol);
    if (more) wrap.append(more);
    // So a chip (or the shell) can bring a row into view: list.reveal(3)
    wrap.reveal = (n) => { const li = ol.querySelector(`[data-sp-n="${n}"]`); if (!li) return null; if (li.hidden) showAll(); li.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); li.classList.add("is-flash"); setTimeout(() => li.classList.remove("is-flash"), 1400); return li; };
    wrap.dataset.spScope = scope;
    return wrap;
  }

  // ------------------------------------------------------------------ the panel
  const panel = { node: null, body: null, scrim: null, open: false, stack: [], i: -1, opener: null, at() { return this.stack[this.i] || null; } };
  const docked = () => matchMedia(DOCK).matches;
  function build() {
    if (panel.node) return;
    const btn = (cls, label, path, fn) => el("button", { type: "button", class: `sp-ibtn ${cls}`, "aria-label": label, title: label, onclick: fn },
      (() => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 20 20"); s.setAttribute("aria-hidden", "true"); const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", path); s.append(p); return s; })());
    panel.back = btn("sp-back", "Back", "M11.5 5 6.5 10l5 5", () => step(-1));
    panel.fwd = btn("sp-fwd", "Forward", "M8.5 5l5 5-5 5", () => step(1));
    panel.label = el("span", { class: "sp-panel-label", id: "sp-panel-label" });
    panel.body = el("div", { class: "sp-panel-body" });
    panel.node = el("aside", { class: "sp-panel", tabindex: "-1", "aria-labelledby": "sp-panel-label", hidden: true },
      el("div", { class: "sp-panel-bar" }, el("span", { class: "sp-grip", "aria-hidden": "true" }), el("div", { class: "sp-panel-nav" }, panel.back, panel.fwd), panel.label, btn("sp-close", "Close", "M5.5 5.5l9 9m0-9-9 9", () => close())),
      panel.body);
    panel.scrim = el("div", { class: "sp-scrim", hidden: true, onclick: () => close() });
    document.body.append(panel.scrim, panel.node);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && pop && !pop.hidden) { hidePop(0); return; }
      if (!panel.open) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      // As a sheet the panel is a dialog: Tab stays inside it.
      else if (e.key === "Tab" && !docked()) {
        const f = [...panel.node.querySelectorAll("a[href], button:not([disabled])")].filter((x) => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1], cur = document.activeElement;
        if (!panel.node.contains(cur)) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && (cur === first || cur === panel.node)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && cur === last) { e.preventDefault(); first.focus(); }
      }
    });
    matchMedia(DOCK).addEventListener("change", () => { if (panel.open) mode(); });
    addEventListener("resize", () => { if (panel.open) placeTop(); });
    // Leaving the page (the reader followed a link to a country) closes the panel.
    addEventListener("popstate", () => { if (panel.open) close({ silent: true }); });
  }
  // Where the docked panel starts: under the site's top bar.
  function placeTop() {
    const bar = document.querySelector(".topbar"), b = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
    panel.node.style.setProperty("--sp-top", Math.round(b) + "px");
  }
  function mode() {
    const dock = docked(), root = document.documentElement;
    root.classList.add("sp-open"); root.classList.toggle("sp-docked", dock); root.classList.toggle("sp-sheet", !dock);
    root.style.setProperty("--sp-width", dock ? "452px" : "0px");
    panel.node.setAttribute("role", dock ? "complementary" : "dialog");
    if (dock) panel.node.removeAttribute("aria-modal"); else panel.node.setAttribute("aria-modal", "true");
    panel.scrim.hidden = dock;
    // Behind a sheet the page does not scroll, and does not shift sideways when its scrollbar goes.
    const gap = innerWidth - root.clientWidth;
    if (!dock && !root.classList.contains("sp-lock")) { root.classList.add("sp-lock"); if (gap > 0) document.body.style.paddingRight = gap + "px"; }
    else if (dock) unlock();
    placeTop();
  }
  function unlock() { document.documentElement.classList.remove("sp-lock"); document.body.style.paddingRight = ""; }

  function open(ref, opts) {
    opts = opts || {};
    if (!ready()) return null;
    const d = resolve(ref);
    if (!d) return null;
    build(); hidePop(0);
    const inside = opts.from && panel.node.contains(opts.from);
    if (!panel.open) panel.opener = opts.from || document.activeElement;
    else if (opts.from && !inside) panel.opener = opts.from;
    // Following a related record inside the panel adds to its history; opening from the page starts afresh.
    if (inside && panel.open) { panel.stack = panel.stack.slice(0, panel.i + 1); panel.stack.push({ ref, d }); panel.i = panel.stack.length - 1; }
    else { panel.stack = [{ ref, d }]; panel.i = 0; }
    const was = panel.open;
    panel.open = true;
    if (!was) {
      panel.node.hidden = false; mode();
      panel.node.getBoundingClientRect(); // so the entry transition runs from the starting position
      panel.node.classList.add("is-in"); panel.scrim.classList.add("is-in");
    }
    draw(!was || !inside);
    return d;
  }
  function step(by) {
    const j = panel.i + by;
    if (j < 0 || j >= panel.stack.length) return;
    panel.i = j; draw(false);
  }
  function draw(focus) {
    const { d } = panel.at();
    panel.label.textContent = d.cite != null ? `Source ${d.cite}` : d.kind === "document" ? "Document" : d.kind === "country" ? "Country" : d.kind === "agreement" ? "Agreement" : d.label;
    const many = panel.stack.length > 1;
    panel.back.hidden = panel.fwd.hidden = !many;
    panel.back.disabled = panel.i <= 0; panel.fwd.disabled = panel.i >= panel.stack.length - 1;
    panel.body.replaceChildren(...view(d).filter(Boolean));
    panel.body.scrollTop = 0;
    panel.body.classList.remove("is-new"); void panel.body.offsetWidth; panel.body.classList.add("is-new");
    if (focus || !panel.node.contains(document.activeElement)) panel.node.focus({ preventScroll: true });
    mark_open(d.id);
    document.dispatchEvent(new CustomEvent("sp:open", { detail: { id: d.id, detail: d, docked: docked() } }));
  }
  // The chips, rows and cards for the record on show are marked, so the reader sees which one the panel is about.
  function mark_open(id) {
    for (const n of document.querySelectorAll(".sp-cite.is-open, .sp-src.is-open, .sp-doc.is-open")) n.classList.remove("is-open");
    if (!id) return;
    for (const n of document.querySelectorAll("[data-sp-id]")) if (n.dataset.spId === id && !panel.node.contains(n)) n.classList.add("is-open");
  }
  function close(opts) {
    if (!panel.node || !panel.open) return;
    panel.open = false;
    const root = document.documentElement;
    panel.node.classList.remove("is-in"); panel.scrim.classList.remove("is-in");
    root.classList.remove("sp-open", "sp-docked", "sp-sheet"); root.style.setProperty("--sp-width", "0px");
    unlock(); mark_open(null);
    const done = () => { if (!panel.open) { panel.node.hidden = true; panel.scrim.hidden = true; panel.body.replaceChildren(); } };
    if (reduced()) done(); else setTimeout(done, 240);
    const o = panel.opener; panel.opener = null;
    if (!(opts && opts.silent) && o && o.isConnected && typeof o.focus === "function") o.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent("sp:close"));
  }

  // ---- what the panel shows
  const sec = (label, ...kids) => { const k = kids.flat().filter(Boolean); return k.length ? el("section", { class: "sp-sec" }, label ? el("h3", { class: "sp-sec-h" }, label) : null, k) : null; };
  const inPanel = (ref, node) => { node.addEventListener("click", (e) => { e.preventDefault(); open(ref, { from: node }); }); return node; };
  function partyChips(d) {
    if (!d.parties.length) return null;
    const chip = (p) => (p.page ? inPanel(`country:${p.id}`, el("a", { class: "sp-chip", href: p.page }, p.name)) : el("span", { class: "sp-chip is-plain" }, p.name.replace(/\s*\(.*\)$/, "")));
    // A long list of parties shows the first eight; the rest are one press away.
    const FIRST = 8, many = d.parties.length > FIRST + 1, box = el("div", { class: "sp-parties" }, d.parties.slice(0, many ? FIRST : d.parties.length).map(chip));
    if (many) {
      const more = el("button", { type: "button", class: "sp-chip sp-chip-more", "aria-expanded": "false", onclick: () => { const rest = d.parties.slice(FIRST).map(chip); more.replaceWith(...rest); const f = rest.find((x) => x.tagName === "A") || rest[0]; if (f && f.focus) f.focus({ preventScroll: true }); } }, `Show all ${d.parties.length}`);
      box.append(more);
    }
    return box;
  }
  // How well sourced: the level in words, and the flags an answer's source carries.
  function trust(d) {
    if (!d.level && !d.late && !d.gone) return null;
    return sec("How well sourced",
      d.level ? el("p", { class: "sp-trust" }, levelDot(d.level), el("span", {}, el("strong", {}, d.levelLabel), el("span", { class: "sp-trust-desc" }, d.levelDesc))) : null,
      d.late ? el("p", { class: "sp-trust is-flag" }, levelDot("late"), el("span", {}, el("strong", {}, "Not yet audited"), el("span", { class: "sp-trust-desc" }, "Added since the last audit of the site. Read the source before relying on it."))) : null,
      d.gone ? el("p", { class: "sp-trust is-flag" }, levelDot("late"), el("span", {}, el("strong", {}, "No longer on the site"), el("span", { class: "sp-trust-desc" }, "This record has been changed or removed since the answer was written."))) : null);
  }
  function reading(d) {
    const c = d.codes;
    if (!c) return null;
    return sec("How this site reads it",
      el("dl", { class: "sp-read" },
        el("div", {}, el("dt", {}, "Approach"), el("dd", { title: c.approachDesc }, c.approachLabel)),
        el("div", {}, el("dt", {}, "Force"), el("dd", {}, mark(c.binding), el("span", { class: `bind bind-${c.binding || "none"}` }, c.bindingLabel || "Not coded"))),
        c.status ? el("div", {}, el("dt", {}, "Status"), el("dd", {}, c.status)) : null),
      el("p", { class: "sp-fine" }, "An editorial reading of the record, not a legal opinion. ", inPage("#method", "Method")));
  }
  const inPage = (h, label) => el("a", { href: h, onclick: (e) => { if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); close({ silent: true }); A.go(h.slice(1)); } }, label);
  function originals(d, label) {
    if (!d.links.length) return null;
    return sec(label || (d.links.length > 1 ? "Read the originals" : "Read the original"),
      el("ul", { class: "sp-links" }, d.links.map((l) => el("li", {}, el("a", { class: "sp-link", href: l.u, ...EXT }, el("span", { class: "sp-link-host" }, l.host), el("span", { class: "sp-link-t" }, clip(l.t.replace(/\s+/g, " "), 120)), arrow())))));
  }
  function pageLink(d) {
    if (!d.page) return null;
    return el("p", { class: "sp-actions" }, el("a", { class: "sp-btn", href: d.page.href, onclick: (e) => { if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); const k = d.page.href.slice(1); close({ silent: true }); A.go(k); } }, d.page.label, el("span", { "aria-hidden": "true" }, "→")));
  }
  // A related record as a row that opens in the panel.
  function row(id) {
    const r = resolve(id);
    if (!r) return null;
    if (r.kind === "document") {
      return inPanel(id, el("button", { type: "button", class: "sp-row sp-row-doc" }, el("span", { class: "sp-sheet-ico", "aria-hidden": "true" }),
        el("span", { class: "sp-row-text" }, el("span", { class: "sp-row-t" }, r.title), el("span", { class: "sp-row-m" }, [r.doc.kind, r.doc.year, r.doc.by].filter(Boolean).join(" · ")))));
    }
    return inPanel(id, el("button", { type: "button", class: "sp-row" },
      el("span", { class: "sp-row-text" }, el("span", { class: "sp-row-t" }, clip(r.kind === "fact" ? r.lead : r.title, 140)),
        el("span", { class: "sp-row-m" }, [r.kind === "agreement" ? "Agreement" : r.kind === "news" ? "News" : r.topic || "Fact", r.dateText].filter(Boolean).join(" · "), r.level ? el("span", { class: "sp-row-level" }, levelDot(r.level), r.levelLabel) : null))));
  }
  function related(d) {
    const R = d.related || {}, out = [];
    if ((R.records || []).length) out.push(sec(R.recordsLabel || "Related records", el("div", { class: "sp-rows" }, R.records.map(row))));
    if ((R.docs || []).length) out.push(sec(d.kind === "document" ? `Other key documents from ${short(d.n)}` : R.docs.length > 1 ? `Key documents from ${short(d.n)}` : `Key document from ${short(d.n)}`, el("div", { class: "sp-rows" }, R.docs.map(row))));
    if ((R.agreements || []).length) out.push(sec(R.agreementsLabel || "Agreements", el("div", { class: "sp-rows" }, R.agreements.map(row))));
    return out;
  }
  function picture(d) {
    if (!d.image) return null;
    const img = el("img", { src: d.image.url, alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
    const box = el("a", { class: "sp-pic", href: d.image.u, ...EXT, tabindex: "-1", "aria-hidden": "true" }, img);
    // A picture that fails to load, or one too small to show sharply, is dropped and the item reads as text.
    img.addEventListener("error", () => box.remove());
    img.addEventListener("load", () => { if (img.naturalWidth && img.naturalWidth < 300) box.remove(); });
    return box;
  }
  const noteOf = (d) => (d.note ? el("p", { class: "sp-note" }, el("strong", {}, "Note "), d.note) : null);
  const countryLine = (d) => (d.n ? inPanel(`country:${d.n.id}`, el("a", { class: "sp-d-country", href: `#${d.n.id}` }, d.n.name)) : d.country ? el("span", { class: "sp-d-country" }, d.country) : null);

  function view(d) {
    if (d.kind === "document" && d.doc) return viewDoc(d);
    if (d.kind === "country" && !d.gone) return viewCountry(d);
    const head = el("header", { class: "sp-d-head" });
    if (d.kind === "news") head.append(picture(d) || "", el("p", { class: "sp-d-eyebrow" }, countryLine(d), el("span", {}, ["News", d.dateText].filter(Boolean).join(" · "))), el("h2", { class: "sp-d-title" }, d.title));
    else if (d.kind === "agreement") head.append(el("p", { class: "sp-d-eyebrow" }, el("span", {}, [kindLine(d), d.dateText].filter(Boolean).join(" · "))), el("h2", { class: "sp-d-title" }, d.title), partyChips(d) || "");
    else if (d.kind === "term") head.append(el("p", { class: "sp-d-eyebrow" }, el("span", {}, "Definition")), el("h2", { class: "sp-d-title" }, d.title));
    else head.append(el("p", { class: "sp-d-eyebrow" }, countryLine(d), el("span", {}, [d.topic || (d.kind === "country" ? "Country page" : "Fact"), d.dateText].filter(Boolean).join(" · "))));
    const text = d.text ? el("p", { class: "sp-d-text" + (d.kind === "fact" ? " is-lead" : "") }, d.text) : null;
    return [head, text, noteOf(d), trust(d), reading(d), originals(d), pageLink(d), ...related(d)];
  }
  function viewDoc(d) {
    const k = d.doc;
    return [
      el("div", { class: "sp-docview" }, cover(d, true)),
      // The cover carries the title and the issuing body, so they are not set a second time below it.
      el("header", { class: "sp-d-head" }, el("p", { class: "sp-d-eyebrow" }, countryLine(d), el("span", {}, [k.kind, k.year, k.by ? `Issued by ${k.by}` : null].filter(Boolean).join(" · ")))),
      k.note ? el("p", { class: "sp-d-text" }, k.note) : null,
      k.u ? el("p", { class: "sp-actions" }, el("a", { class: "sp-btn is-main", href: k.u, ...EXT }, "Open the document", arrow()), el("span", { class: "sp-file-line" }, el("span", { class: "sp-file" }, k.type), k.host)) : null,
      k.from ? el("p", { class: "sp-fine" }, "Published on ", el("a", { href: k.from.u, ...EXT }, k.from.t.replace(/\s+/g, " "), arrow())) : null,
      reading(d),
      el("p", { class: "sp-fine sp-doc-disc" }, "This is a description of the document from this site's records, not a copy of it."),
      pageLink(d), ...related(d),
    ];
  }
  function viewCountry(d) {
    const n = d.n, st = d.stats || {}, pop = st.population && st.population.v, fig = [];
    if (pop) fig.push(["Population", A.compact ? A.compact(pop) : String(pop)]);
    if (d.rank) fig.push(["AI readiness", `#${d.rank}`]);
    if (d.glance && d.glance.firstStrategy && d.glance.firstStrategy !== "—") fig.push(["First strategy", d.glance.firstStrategy]);
    return [
      el("header", { class: "sp-d-head" },
        el("p", { class: "sp-d-eyebrow" }, el("span", {}, d.region)),
        el("h2", { class: "sp-d-title is-name" }, n.name),
        d.stance ? el("p", { class: "sp-d-stance" }, d.stance) : null),
      d.model.length ? el("dl", { class: "sp-model" }, d.model.filter((m) => m.key !== "bloc" || m.v !== "none").slice(0, 3).map((m) => el("div", {}, el("dt", {}, m.label), el("dd", { title: m.desc }, el("span", { class: `sp-sw sp-sw-${m.key === "posture" ? m.v : "x"}`, "aria-hidden": "true" }), m.value)))) : null,
      d.text ? el("p", { class: "sp-d-text" }, d.text) : null,
      fig.length ? el("dl", { class: "sp-figs" }, fig.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))) : null,
      pageLink(d),
      ...related(d),
      el("p", { class: "sp-fine" }, `${d.counts.facts} facts, ${d.counts.news} news items and ${d.counts.deals} agreements are on its page.`),
    ];
  }

  const api = { init, resolve, open, close, citation, sources, docCard, inline, countryChip };
  window.ArchPreview = api;
})();
