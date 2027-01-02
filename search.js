/* The Search page (/ask): one field read three ways, and a conversation.
   A name goes straight to its page; a topic lists instruments from the register grouped by approach; a question is
   answered by POST /api/ask as a stream (protocol v3, see api/ask.js) and can be followed up, six answers at most.
   app.js calls ArchSearch.render(ARCH) and hands over its helpers; nothing here runs at load time.
   The charts come from search-viz.js (ArchViz) and the citation chips, hover cards and side panel from
   search-preview.js (ArchPreview). Each call to them is tested and guarded, and has a plain version here, so a fault
   in a block never takes the answer down with it. */
(function () {
  "use strict";
  const K_HIST = "atlas-ask-history", MAX_TURNS = 6, MAX_Q = 300, KEEP = 20;
  const PIVOTS = [["binding", "Binding laws only"], ["since", "Since 2024 only"]];
  const KIND = { country: "Country page", agreement: "Agreement", document: "Document", term: "Definition", news: "News", fact: "Fact" };
  const IC = {
    up: "M8 13V3.5M3.8 7.4 8 3.2l4.2 4.2", stop: "M4.5 4.5h7v7h-7z", chev: "M4 6.2 8 10l4-3.8", go: "M3.5 8h9M8.6 4 12.6 8l-4 4",
    plus: "M8 3.2v9.6M3.2 8h9.6", copy: "M5.5 5.5V3.2h7.3v7.3h-2.3M3.2 5.5h7.3v7.3H3.2z", link: "M6.8 9.2a2.6 2.6 0 0 0 3.7 0l2-2a2.6 2.6 0 0 0-3.7-3.7l-.7.7M9.2 6.8a2.6 2.6 0 0 0-3.7 0l-2 2a2.6 2.6 0 0 0 3.7 3.7l.7-.7",
    print: "M4.5 6V2.8h7V6M4.5 11H2.8V6h10.4v5h-1.7M4.5 9h7v4.2h-7z", out: "M6 4h6v6M12 4 4.5 11.5", reply: "M3.5 3.5v4a2 2 0 0 0 2 2h7M9.6 6.6l3 2.9-3 2.9", redo: "M12.6 8a4.6 4.6 0 1 1-1.4-3.3M12.8 2.6v2.6h-2.6",
  };

  let A, el, D, N, byId;
  let lens = { home: null, add: [], remove: [] };
  // The conversation lives outside render(), so it is still there when the reader comes back from another page.
  const fresh = () => ({ mode: "", q: "", turns: [], more: {}, id: null, saved: false, hash: null });
  let S = fresh(), run = 0, ctl = null, root = null, input = null, live = null, keysOn = false, closePop = null, entRe = null, entMap = null;

  const AV = () => window.ArchViz || {}, AP = () => window.ArchPreview || {};
  const guard = (fn, fallback) => { try { const v = fn(); if (v != null && v !== false) return v; } catch (e) { if (window.console) console.warn("search: a block fell back to plain", e); } return fallback ? fallback() : null; };
  const onPage = () => A.pageKey() === "ask" && root && root.isConnected;
  const busy = () => S.turns.some((t) => t.busy);
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");
  const num = (n) => Number(n).toLocaleString("en-GB");
  const plural = (n, w) => `${num(n)} ${w}${n === 1 ? "" : "s"}`;
  const today = () => ((d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`)(new Date());
  const peerIds = () => A.peerSet(lens).map((x) => x.n.id);
  const srcTitle = (s) => String(s.title || "A record").replace(/^Agreement: |^Term: /, "").replace(/: country page$/, "");
  const noCites = (t) => String(t || "").replace(/\s*\[[\d,\s]+\]/g, "");
  function ico(name, size) {
    const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    s.setAttribute("viewBox", "0 0 16 16"); s.setAttribute("width", size || 16); s.setAttribute("height", size || 16); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "sx-ico");
    p.setAttribute("d", IC[name]); p.setAttribute("fill", name === "stop" ? "currentColor" : "none"); p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "1.6"); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
    s.append(p); return s;
  }
  const say = (text) => { if (live) live.textContent = text; };

  // ---------------------------------------------------------------- what this browser remembers
  // Finished conversations, newest first, at most twenty. They stay in this browser; nothing is sent anywhere.
  const Hist = {
    read() { try { const v = JSON.parse(localStorage.getItem(K_HIST)); return Array.isArray(v) ? v.filter((x) => x && x.p && Array.isArray(x.p.turns)) : []; } catch { return []; } },
    write(v) { for (let n = Math.min(v.length, KEEP); n >= 0; n = n > 4 ? n - 4 : n - 1) { try { localStorage.setItem(K_HIST, JSON.stringify(v.slice(0, n))); return; } catch {} } },
    save() { const p = packConv(); if (!p.turns.length) return; Hist.write([{ id: S.id, at: Date.now(), q: p.turns[0].q, home: p.turns[0].home || null, n: p.turns.length, p }].concat(Hist.read().filter((x) => x.id !== S.id))); },
    clear() { try { localStorage.removeItem(K_HIST); } catch {} },
  };

  // ---------------------------------------------------------------- saving and opening a conversation
  // A link carries the words of each answer and the ids of its records, not the records: tables and footnotes are
  // filled in again from the site's own data when the link is opened, so they show the records as they stand now.
  function packTurn(t) {
    const known = A.searchData().byRecord;
    return { q: t.q, f: t.f, home: t.home, peers: t.peers, made: t.made, a: t.answer || "", none: t.none || undefined, stage: t.stage ? { records: t.stage.records, total: t.stage.total, countries: t.stage.countries } : undefined, follow: t.follow && t.follow.length ? t.follow : undefined, end: t.end,
      blocks: t.blocks.map((b) => (b.s === "rows" || b.s === "partners" ? { s: b.s, rows: b.rows.map((r) => ({ id: r.id, cite: r.cite, summary: r.summary })) } : Object.assign({}, b, { sources: undefined }))),
      src: t.sources.map((s, i) => (known.has(s.id) && s.n === i + 1 && !s.late ? s.id : { n: s.n, id: s.id, kind: s.kind, title: s.title, date: s.date, level: s.level, late: s.late, href: s.href, links: s.links })) };
  }
  const packConv = () => ({ v: 3, id: S.id, turns: S.turns.filter((t) => t.done && !t.error).map(packTurn) });
  function sourceFrom(id, n) {
    const data = A.searchData(), rec = data.byRecord.get(id), code = data.codes.get(id);
    if (!rec) return { n, id, kind: "fact", title: "A record", date: "", level: null, late: false, href: "#ask", links: [], gone: true, ids: [], i: null };
    return Object.assign({ late: false }, rec, { n, ids: rec.n, c: rec.n.length === 1 ? (byId(rec.n[0]) || {}).name : "", i: code ? [code.approach, code.binding, code.status] : null });
  }
  function rowFrom(r) {
    const data = A.searchData(), rec = data.byRecord.get(r.id), code = data.codes.get(r.id);
    if (!rec) return null;
    const ids = code ? code.n : rec.n;
    return { id: r.id, cite: r.cite, summary: r.summary, n: ids, kind: rec.kind, country: ids.length === 1 ? (byId(ids[0]) || {}).name : "",
      title: rec.kind === "document" ? rec.title.replace(/^[^:]+: /, "") : rec.kind === "agreement" ? rec.title.replace(/^Agreement: /, "") : "",
      year: (String(rec.date).match(/\d{4}/) || [""])[0], approach: code ? code.approach : null, binding: code ? code.binding : null, status: code ? code.status : null, link: rec.links[0] ? rec.links[0][1] : null, level: rec.level, late: false, href: rec.href };
  }
  function openTurn(p) {
    const sources = (p.src || []).map((s, i) => (typeof s === "string" ? sourceFrom(s, i + 1) : Object.assign({ links: [], late: false }, s)));
    const blocks = (p.blocks || []).map((b) => (b.s === "rows" || b.s === "partners" ? { s: b.s, rows: (b.rows || []).map(rowFrom).filter(Boolean) } : b)).filter((b) => !b.rows || b.rows.length);
    return { q: p.q, f: p.f || {}, home: p.home || null, peers: p.peers || [], made: p.made, answer: p.a || "", text: "", none: p.none || null, stage: p.stage || null, follow: p.follow || [], end: p.end || {}, blocks, sources, done: true, busy: false, old: true };
  }
  // Links made before the conversation (format 2) hold one answer in fixed sections.
  function openV2(s) {
    const blocks = [];
    if (s.steps) blocks.push({ s: "steps", items: s.steps });
    if (s.rows && s.rows.length) blocks.push({ s: "rows", rows: s.rows });
    if (s.partners && s.partners.length) blocks.push({ s: "partners", rows: s.partners });
    if (s.patterns) blocks.push({ s: "patterns", items: s.patterns });
    if (s.options) blocks.push({ s: "steps", items: s.options, title: "Starting options" });
    if (s.gaps && s.gaps.length) blocks.push({ s: "gaps", items: s.gaps });
    return { v: 3, turns: [{ q: s.q, f: s.f, home: s.home, peers: s.peers, made: s.made, a: s.short, blocks, src: s.src, end: { used: s.used, dropped: s.dropped, asOf: s.asOf, pivots: { compare: s.compare || null } } }] };
  }
  function openConv(p, extra) {
    if (p && p.v !== 3) p = openV2(p);
    stop();
    S = Object.assign(fresh(), { mode: "ask", id: p.id || null, turns: p.turns.slice(0, MAX_TURNS).map(openTurn) }, extra);
  }

  // ---------------------------------------------------------------- the address
  // /ask?q=…&m=ask&as=nz. A new search adds a step to the browser's history, so Back returns to the empty page.
  function address(push) {
    if (!A.CLEAN) return;
    const q = S.mode === "ask" ? (S.turns[0] || {}).q : S.mode === "topic" ? S.q : "", p = new URLSearchParams();
    if (q) p.set("q", q);
    if (S.mode === "ask") p.set("m", "ask");
    if (lens.home) p.set("as", lens.home);
    history[push ? "pushState" : "replaceState"]({ sx: q ? "on" : "empty" }, "", "/ask" + (q ? "?" + p : ""));
  }
  function stop() { run++; if (ctl) { try { ctl.abort(); } catch {} ctl = null; } for (const t of S.turns) if (t.busy) { t.busy = false; t.stopped = true; } }

  function render(bridge) {
    A = bridge; ({ el, D, N, byId } = A);
    lens = A.Lens.read();
    guard(() => AP().init && AP().init(A));
    const p = new URLSearchParams(A.CLEAN ? location.search : "");
    if (!lens.home && byId(p.get("as"))) { lens = { home: p.get("as"), add: [], remove: [] }; A.Lens.write(lens); }
    const hash = A.CLEAN && /^#b=/.test(location.hash) ? location.hash.slice(3) : null;
    const q = clean(p.get("q")).slice(0, MAX_Q), state = history.state && history.state.sx;
    const cur = S.mode === "ask" ? (S.turns[0] || {}).q : S.mode === "topic" ? S.q : "";
    let then = null;
    if (hash) {
      if (hash !== S.hash) {
        stop(); S = Object.assign(fresh(), { hash, opening: true });
        A.unpack(hash).then((s) => { openConv(s, { hash, saved: true }); }, () => { S = Object.assign(fresh(), { hash, note: "That saved answer could not be opened." }); }).then(() => { if (A.pageKey() === "ask") build(); });
      }
    } else if (q) {
      const wantAsk = p.get("m") === "ask" || A.searchIntent(q).type === "ask";
      if (!(cur === q && (S.mode === "ask") === wantAsk)) {
        // A question this browser has already had answered is opened from its own copy, not asked (and paid for) again.
        const had = wantAsk ? Hist.read().find((x) => x.q === q) : null;
        if (had) openConv(had.p);
        else if (wantAsk) { stop(); S = fresh(); then = () => ask(q, { f: A.searchNarrowing(q), inferred: true, quiet: true }); }
        else { stop(); S = Object.assign(fresh(), { mode: "topic", q }); }
      }
    } else if (state === "empty") { stop(); S = fresh(); }
    else if (cur) address(false); // back on the Search tab with a conversation open: show it, under its own address
    if (then) then(); else build();
  }

  // ---------------------------------------------------------------- the page
  function build() {
    if (closePop) closePop();
    const mode = S.mode === "ask" && S.turns.length ? "thread" : S.mode === "topic" && S.q ? "topic" : "empty";
    live = el("div", { class: "sr-only", "aria-live": "polite", role: "status" });
    const kids = [A.pageHead("Search")];
    if (mode === "empty") {
      const home = byId(lens.home);
      kids.push(el("header", { class: "sx-hero" }, el("h2", {}, "What do you need to know about AI policy?"),
        el("p", {}, `Answers come from sourced records on ${N.length} countries, with every source shown.`)),
        composer(mode), S.note ? el("p", { class: "sx-flash" }, S.note) : S.opening ? el("p", { class: "sx-flash" }, "Opening the saved answer.") : null, start(home));
      if (A.CLEAN && !(history.state && history.state.sx) && !location.hash) history.replaceState({ sx: "empty" }, "", location.pathname + location.search);
    } else if (mode === "topic") kids.push(composer(mode), topic());
    else kids.push(el("div", { class: "sx-thread" }, S.turns.map(turnNode)), dock());
    root = el("article", { class: `sx is-${mode}`, "data-no-gloss": true }, kids, live);
    A.view.replaceChildren(root);
    keys(); grow();
    if (mode === "empty" && !S.opening && matchMedia("(pointer: fine)").matches) input.focus({ preventScroll: true });
  }

  // ---- the composer: the field, the country lens, send or stop
  function composer(mode) {
    const thread = mode === "thread", full = S.turns.length >= MAX_TURNS;
    const count = el("span", { class: "sx-count", "aria-hidden": "true" });
    input = el("textarea", { class: "sx-input", rows: "1", maxlength: String(MAX_Q), autocomplete: "off", spellcheck: "true", enterkeyhint: "send",
      placeholder: thread ? "Ask a follow-up" : "Ask a question, or name a country or a topic", "aria-label": thread ? "Ask a follow-up" : "Search or ask",
      oninput: () => { grow(); const left = MAX_Q - input.value.length; count.textContent = left <= 60 ? String(left) : ""; send.disabled = !busy() && clean(input.value).length < 2; },
      onkeydown: (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } } });
    if (mode === "topic") input.value = S.q;
    const send = busy()
      ? el("button", { type: "button", class: "sx-send is-stop", "aria-label": "Stop", title: "Stop", onclick: () => { stop(); build(); say("Stopped."); } }, ico("stop"))
      : el("button", { type: "submit", class: "sx-send", "aria-label": thread ? "Ask" : "Search", title: thread ? "Ask" : "Search", disabled: clean(input.value).length < 2 }, ico("up"));
    return el("form", { class: "sx-composer", role: "search", onsubmit: (e) => { e.preventDefault(); submit(); } },
      full && thread ? el("p", { class: "sx-limit" }, `A conversation holds ${MAX_TURNS} answers. Start a new one to go on.`) : input,
      el("div", { class: "sx-bar" }, lensControl(),
        thread || mode === "topic" ? el("button", { type: "button", class: "sx-quiet", onclick: () => newQuestion() }, ico("plus", 14), "New question") : null,
        el("span", { class: "sx-bar-gap" }), count, full && thread ? null : send));
  }
  const dock = () => el("div", { class: "sx-dock" }, composer("thread"));
  function grow() { if (!input || !input.isConnected) return; input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 180) + "px"; }
  function newQuestion() { stop(); S = fresh(); address(true); build(); scrollTo(0, 0); input.focus({ preventScroll: true }); }

  // "Viewing as New Zealand": the reader's country. Results are ranked for it and for the countries most like it.
  function lensControl() {
    const home = byId(lens.home);
    const btn = el("button", { type: "button", class: "sx-lens", "aria-haspopup": "listbox", "aria-expanded": "false", onclick: () => (pop ? shut() : open()) },
      home ? el("span", { class: "sx-lens-k" }, "For") : null, el("span", { class: "sx-lens-v" }, home ? home.name : "Choose your country"), ico("chev", 14));
    const box = el("span", { class: "sx-lens-box" }, btn);
    let pop = null, at = 0, shown = [];
    const outside = (e) => { if (!box.contains(e.target)) shut(); };
    function shut(focus) { if (!pop) return; pop.remove(); pop = null; closePop = null; btn.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", outside, true); if (focus) btn.focus(); }
    function pick(id) { shut(); lens = { home: id || null, add: [], remove: [] }; A.Lens.write(lens); if (S.mode) address(false); build(); const b = root.querySelector(".sx-lens"); if (b) b.focus({ preventScroll: true }); say(id ? `Answers are now for ${byId(id).name}.` : "No country chosen."); }
    function open() {
      if (closePop) closePop();
      const find = el("input", { type: "text", class: "sx-pop-find", placeholder: "Find a country", "aria-label": "Find a country", autocomplete: "off" });
      const ul = el("ul", { class: "sx-pop-list", role: "listbox", "aria-label": "Your country" });
      const all = N.slice().sort((a, b) => a.name.localeCompare(b.name));
      const mark = () => { [...ul.children].forEach((li, i) => li.classList.toggle("is-at", i === at)); const li = ul.children[at]; if (li) ul.scrollTop = Math.max(0, li.offsetTop - ul.clientHeight / 2 + li.offsetHeight / 2); };
      const draw = () => {
        const k = find.value.trim().toLowerCase();
        shown = (home && !k ? [null] : []).concat(all.filter((n) => !k || n.name.toLowerCase().includes(k)));
        at = Math.max(0, shown.findIndex((n) => n && n.id === lens.home)); if (k) at = 0;
        ul.replaceChildren(...shown.map((n) => el("li", { role: "option", "aria-selected": String(!!n && n.id === lens.home), class: n ? null : "is-none", onclick: () => pick(n && n.id) }, n ? n.name : "No country")), shown.length ? "" : el("li", { class: "is-empty" }, "No country by that name"));
        mark();
      };
      find.addEventListener("input", draw);
      find.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); at = Math.max(0, Math.min(shown.length - 1, at + (e.key === "ArrowDown" ? 1 : -1))); mark(); }
        else if (e.key === "Enter") { e.preventDefault(); if (shown.length) pick(shown[at] && shown[at].id); }
        else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); shut(true); }
        else if (e.key === "Tab") shut();
      });
      const set = A.peerSet(lens).map((x) => x.n.name);
      pop = el("div", { class: "sx-pop" }, find, ul,
        home ? el("p", { class: "sx-pop-note" }, set.length ? `Compared first with ${list(set.slice(0, 3).concat(set.length > 3 ? [`${set.length - 3} more`] : []))}: similar population, same legal tradition.` : "No comparable countries found.") : el("p", { class: "sx-pop-note" }, "Results are then ranked for your country and those most like it."));
      const r = btn.getBoundingClientRect();
      const up = innerHeight - r.bottom < 380 && r.top > innerHeight - r.bottom;
      if (up) pop.classList.add("is-up");
      // The list takes only the room there is, so the field above it never leaves the screen.
      ul.style.maxHeight = `${Math.max(110, Math.min(260, (up ? r.top : innerHeight - r.bottom) - 150))}px`;
      box.append(pop); btn.setAttribute("aria-expanded", "true"); closePop = shut; draw();
      document.addEventListener("pointerdown", outside, true);
      find.focus({ preventScroll: true });
    }
    return box;
  }

  // ---- the empty page: questions worth asking, topics, and what was asked here before
  function start(home) {
    const peer = home ? (A.peerSet(lens)[0] || {}).n : null;
    // One factual, one about the reader's own country, one comparison, one on options or partnerships.
    const qs = home ? [
      "Which countries have passed a law on AI, and which are still drafting one?",
      `Where does ${home.name} stand on AI rules today?`,
      peer ? `Compare ${home.name} and ${peer.name} on rules for AI in government.` : "How do countries without an AI law govern AI in public services?",
      `Which agreements on AI could ${home.name} join, and what do they commit it to?`,
    ] : [
      "Which countries have passed a law on AI, and which are still drafting one?",
      "How do countries without an AI law govern AI in public services?",
      "How have small states set up an AI regulator, and what did it take?",
      "Are there partnerships worth joining on AI safety testing?",
    ];
    const hist = Hist.read();
    const when = (at) => { const days = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / 864e5); return days <= 0 ? "Today" : days === 1 ? "Yesterday" : days < 7 ? `${days} days ago` : A.fmtDate(new Date(at).toISOString().slice(0, 10)); };
    return el("div", { class: "sx-start" },
      el("section", { class: "sx-sec" },
        el("ul", { class: "sx-starters", "aria-label": "Questions to try" }, qs.map((q) => el("li", {}, el("button", { type: "button", onclick: () => { input.value = q; submit(); } }, el("span", {}, q), ico("go", 15)))))),
      hist.length ? el("section", { class: "sx-sec" },
        el("div", { class: "sx-label-row" }, el("h3", { class: "sx-label" }, "Asked before"), el("button", { type: "button", class: "sx-link", onclick: () => { Hist.clear(); build(); say("Cleared."); } }, "Clear")),
        el("ul", { class: "sx-recent" }, (S.allHist ? hist : hist.slice(0, 4)).map((h) => el("li", {}, el("button", { type: "button", onclick: () => { openConv(h.p); address(true); build(); scrollTo(0, 0); } },
          el("span", { class: "sx-recent-q" }, h.q), el("span", { class: "sx-recent-m" }, [h.home && byId(h.home) ? byId(h.home).name : null, h.n > 1 ? `${h.n} answers` : null, when(h.at)].filter(Boolean).join(" · ")))))),
        hist.length > 4 && !S.allHist ? el("button", { type: "button", class: "sx-link", onclick: () => { S.allHist = true; build(); } }, `Show all ${hist.length}`) : null) : null);
  }

  // ---------------------------------------------------------------- shared pieces
  const bind = (b) => (b ? el("span", { class: `sx-bind bind bind-${b}` }, el("i", { class: `sx-dot sx-dot-${b}`, "aria-hidden": "true" }), D.instruments.BINDING[b]) : null);
  const countries = (ids) => (ids && ids.length ? ids.slice(0, 3).flatMap((id, i) => { const n = byId(id); return n ? [i ? ", " : "", el("a", { href: `#${id}` }, n.name)] : []; }).concat(ids.length > 3 ? [` and ${ids.length - 3} more`] : []) : ["Several"]);
  const band = (ids, home, peers) => (home && ids.includes(home) ? 0 : ids.some((id) => peers.includes(id)) ? 1 : 2);
  const canOpen = () => typeof AP().open === "function";
  function openRef(ref, from) {
    if (canOpen() && guard(() => { AP().open(ref, { from }); return true; })) return;
    const rec = typeof ref === "string" ? A.searchData().byRecord.get(ref) : ref;
    if (rec && rec.links && rec.links[0]) window.open(rec.links[0][1], "_blank", "noopener");
    else if (rec && rec.href) A.go(String(rec.href).replace(/^#/, ""));
  }
  // One record as a row: who, what it is and does, then its type, year, status and source on one quiet line.
  function recRow(x) {
    const title = x.title || x.summary, line = x.title ? x.summary || x.line : "";
    const flags = [x.level === "single" ? "Single source" : null, x.late ? "Not yet audited" : null].filter(Boolean);
    const head = canOpen() ? el("button", { type: "button", class: "sx-row-t", onclick: (e) => openRef(x.id, e.currentTarget) }, title)
      : x.link ? el("a", { class: "sx-row-t", href: x.link, target: "_blank", rel: "noopener noreferrer" }, title) : el("span", { class: "sx-row-t" }, title);
    return el("li", { class: "sx-row" },
      el("div", { class: "sx-row-c" }, x.who || countries(x.n)),
      el("div", { class: "sx-row-w" }, head, line ? el("p", { class: "sx-row-l" }, line.length > 220 ? line.slice(0, 217).replace(/\s+\S*$/, "") + "…" : line) : null,
        el("p", { class: "sx-row-m" }, dots([bind(x.binding), x.year ? el("span", {}, x.year) : null, x.status ? el("span", {}, x.status) : null, ...flags.map((f) => el("span", { class: "sx-flag" }, f)),
          x.link ? el("a", { href: x.link, target: "_blank", rel: "noopener noreferrer" }, A.domain(x.link), ico("out", 11)) : null]), x.citeNode || null)));
  }
  const dots = (items) => items.filter(Boolean).flatMap((x, i) => (i ? [el("i", { class: "sx-sep", "aria-hidden": "true" }, "·"), x] : [x]));
  // Rows in three bands: the reader's country, the comparable countries, everyone else.
  function banded(rows, home, peers, make) {
    if (!home) return rows.map(make);
    const names = ["Your country", "Comparable countries", "Other countries"], out = [];
    let last = -1;
    for (const r of rows.slice().sort((a, b) => band(a.n, home, peers) - band(b.n, home, peers))) {
      const k = band(r.n, home, peers);
      if (k !== last) { out.push(el("li", { class: "sx-band" }, names[k])); last = k; }
      out.push(make(r));
    }
    return out;
  }
  function copy(text, done, note, where) {
    const tell = (t) => { note.textContent = t; setTimeout(() => { if (note.textContent === t) note.textContent = ""; }, 2400); };
    // Where the browser will not copy, the text is shown selected so it can be copied by hand.
    const byHand = () => { const old = root.querySelector(".sx-manual"); if (old) old.remove(); const ta = el("textarea", { class: "sx-manual", readonly: true, rows: text.includes("\n") ? "12" : "3", "aria-label": "Text to copy" }); ta.value = text; where.after(ta); ta.focus(); ta.select(); tell("Select and copy the text below."); };
    return navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text).then(() => tell(done), byHand) : byHand();
  }

  // ---------------------------------------------------------------- a topic: the register, grouped by approach
  function topic() {
    const I = D.instruments, data = A.searchData(), hit = A.searchMatch(S.q), peers = peerIds();
    const found = data.inst.filter(hit).sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const others = data.other.filter(hit).sort((a, b) => String(b.year).localeCompare(String(a.year)));
    const where = new Set(found.flatMap((x) => x.n));
    const groups = I.APPROACHES.map(([key, label, note]) => ({ key, label, note, rows: found.filter((x) => x.approach === key) })).filter((g) => g.rows.length);
    if (others.length) groups.push({ key: "other", label: "Also mentioned", note: "Facts and news that mention it but are not a law, guideline, strategy or agreement.", rows: others, plain: true });
    const asQuestion = () => ask(S.q, { f: {}, push: true });
    const group = (g) => {
      const open = S.more[g.key], sorted = lens.home ? g.rows.slice().sort((a, b) => band(a.n, lens.home, peers) - band(b.n, lens.home, peers)) : g.rows, shown = open ? sorted : sorted.slice(0, 6);
      return el("section", { class: "sx-group", id: `sx-g-${g.key}` },
        el("header", { class: "sx-group-h" }, el("h3", {}, g.label), el("p", {}, g.note)),
        el("ul", { class: "sx-rows" }, banded(shown, lens.home, peers, (x) => recRow({ id: x.id, n: x.n, title: x.title, line: g.plain ? "" : x.line, binding: g.plain ? null : x.binding, year: x.year, status: g.plain ? null : x.status, level: x.level, link: x.sources[0] ? x.sources[0].u : null }))),
        sorted.length > 6 ? el("button", { type: "button", class: "sx-more", onclick: () => { S.more[g.key] = !open; const y = scrollY; build(); scrollTo(0, y); } }, open ? "Show fewer" : `Show all ${sorted.length}`) : null);
    };
    return el("div", { class: "sx-topic" },
      el("header", { class: "sx-topic-h" }, el("h2", {}, S.q),
        el("p", { class: "sx-meta" }, found.length ? `${found.length === 1 ? "1 law, bill, guideline or strategy" : `${num(found.length)} laws, bills, guidelines and strategies`} in ${where.size === 1 ? "1 country" : `${num(where.size)} countries`}. ` : "No law, bill, guideline or strategy here mentions it. ", `Current to ${A.fmtDate(D.meta.asOf)}.`),
        el("div", { class: "sx-topic-a" },
          el("button", { type: "button", class: "sx-btn", onclick: asQuestion }, "Ask it as a question", ico("go", 14)))),
      groups.map(group),
      el("p", { class: "sx-trust sx-trust-note" }, "Whether something is binding, and where it stands, is this site's reading. Open the source before citing. ", el("a", { href: "#method" }, "Method")));
  }

  // ---------------------------------------------------------------- a conversation
  function ctxOf(t) { return { A, lens: { home: t.home, peers: t.peers }, cite: (n) => citeNode(t, n), open: (ref, o) => openRef(ref, o && o.from ? o.from : o instanceof Element ? o : null), inline: (text) => inline(t, text), go: A.go }; }
  function citeNode(t, n) {
    const s = t.sources.find((x) => String(x.n) === String(n));
    return guard(() => s && AP().citation && AP().citation(Number(n), s), () => el("button", { type: "button", class: "sx-cite", "aria-label": `Source ${n}${s ? ": " + srcTitle(s) : ""}`, title: s ? srcTitle(s) : null, onclick: () => jump(t, n) }, String(n)));
  }
  // Country names in the prose link to their pages (the plain version of ArchPreview.inline).
  function entities(text) {
    if (!entRe) {
      entMap = new Map();
      for (const n of N) { entMap.set(n.name, n.id); const short = n.name.replace(/\s*\(.*\)$/, ""); if (short !== n.name && short.length >= 4) entMap.set(short, n.id); }
      entRe = new RegExp(`\\b(${[...entMap.keys()].sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\w-])`, "g");
    }
    const out = []; let at = 0, m;
    entRe.lastIndex = 0;
    while ((m = entRe.exec(text))) { if (m.index > at) out.push(text.slice(at, m.index)); out.push(el("a", { class: "sx-ent", href: `#${entMap.get(m[1])}` }, m[1])); at = m.index + m[1].length; }
    if (at < text.length) out.push(text.slice(at));
    return out;
  }
  function inline(t, text) {
    return guard(() => { const v = AP().inline && AP().inline(String(text).replace(/\s+(?=\[\d)/g, ""), { sources: t.sources, cite: (n) => citeNode(t, n) }); return v && v.length ? v : null; },
      () => String(text).replace(/\s+(?=\[\d)/g, "").split(/(\[\d+(?:,\s*\d+)*\])/).flatMap((part) => { const m = /^\[([\d,\s]+)\]$/.exec(part); return m ? m[1].split(",").map((x) => citeNode(t, x.trim())) : entities(part); }));
  }

  // One turn. What shows by default is short: the question, the answer, one chart if there is one, a line saying
  // what the answer rests on, and a row of small switches for everything else (steps, instruments, documents,
  // sources, what is not known). A switch opens its section beneath the row, one at a time.
  function turnNode(t, i) {
    const d = (t.dom = { sec: {} }), f = t.f || {};
    const narrowed = PIVOTS.filter(([k]) => f[k]).map(([, l]) => l.toLowerCase()).concat(f.compare ? [`${f.compare.map((id) => (byId(id) || {}).name).join(" and ")} only`] : []);
    const home = byId(t.home);
    d.root = el("section", { class: "sx-turn" + (i && i === S.turns.length - 1 && !t.old ? " is-latest" : ""), "aria-label": `Question ${i + 1}` },
      el("div", { class: "sx-q" }, el("h2", { class: "sx-q-t" }, t.q),
        el("p", { class: "sx-q-m" }, [home ? `For ${home.name}` : null, narrowed.length ? `narrowed to ${narrowed.join(", ")}` : null, S.saved && t.made ? `saved answer, ${A.fmtDate(t.made)}` : null].filter(Boolean).join(" · ").replace(/^./, (c) => c.toUpperCase()))),
      d.status = el("p", { class: "sx-status" }), d.prose = el("div", { class: "sx-prose" }), d.trust = el("p", { class: "sx-trust" }), d.fig = el("div", { class: "sx-fig" }), d.tail = el("div", { class: "sx-tail" }));
    paintStatus(t); paintProse(t); paintFig(t); paintTail(t);
    return d.root;
  }
  // The progress line says only what has happened: how many records were read and from where, then that writing has begun.
  function paintStatus(t) {
    const d = t.dom, st = t.stage || {};
    if (!d) return;
    const from = (st.countries || []).map((id) => (byId(id) || {}).name).filter(Boolean), more = from.length > 3 ? [`${from.length - 3} more`] : [];
    const read = st.records ? `${plural(st.records, "record")}${from.length ? ` from ${list(from.slice(0, 3).concat(more))}` : ""}` : "";
    const text = t.busy ? (t.answer ? "Setting out the detail" : t.text || st.at === "write" ? "Writing" : read ? `Reading ${read}` : "Reading the records") : "";
    d.status.replaceChildren(...(text ? [el("span", { class: "sx-dots", "aria-hidden": "true" }, el("i"), el("i"), el("i")), el("span", {}, text)] : []));
    d.status.hidden = !text;
    if (t.busy && d.said !== text) { d.said = text; say(text + "."); }
  }
  function paintProse(t, rise) {
    const d = t.dom, text = t.none || t.answer || t.text;
    if (!d) return;
    const ps = text ? String(text).split(/\n{2,}/).filter((x) => x.trim()).map((x) => el("p", {}, inline(t, x.trim()))) : [];
    if (t.busy && !t.answer && ps.length) ps[ps.length - 1].append(el("span", { class: "sx-caret", "aria-hidden": "true" }));
    d.prose.className = "sx-prose" + (t.none ? " is-none" : "") + (rise ? " is-new" : "");
    d.prose.replaceChildren(...ps);
  }
  // Text as it arrives: each piece is added to the paragraph being written, and fades in.
  function addDelta(t, text) {
    const d = t.dom;
    if (!d) return;
    const caret = d.prose.querySelector(".sx-caret") || el("span", { class: "sx-caret", "aria-hidden": "true" });
    String(text).split(/\n{2,}/).forEach((part, i) => {
      let p = d.prose.lastElementChild;
      if (!p || i) { p = el("p", {}); d.prose.append(p); }
      if (part) p.append(el("span", { class: "sx-delta" }, inline(t, part)));
    });
    d.prose.lastElementChild.append(caret);
  }
  // The chart: one, under the answer, and only on the newest turn. Earlier turns keep theirs behind a switch.
  const visuals = (t) => t.blocks.filter((b) => b.s === "visual");
  const isLast = (t) => S.turns.indexOf(t) === S.turns.length - 1;
  function paintFig(t, rise) {
    const d = t.dom, b = isLast(t) && !t.none ? visuals(t)[0] : null;
    if (!d || d.figFor === b) return;
    d.figFor = b;
    const n = b ? blockNode(t, b, rise) : null;
    d.fig.replaceChildren(...(n ? [n] : []));
    d.fig.classList.remove("is-clipped");
    // A tall chart is shown to a set height with a way to see the rest, so the switches and next questions stay in view.
    if (n) requestAnimationFrame(() => {
      if (!d.fig.isConnected || d.figFor !== b || n.offsetHeight <= (innerWidth < 640 ? 470 : 350)) return;
      d.fig.classList.add("is-clipped");
      d.fig.append(el("button", { type: "button", class: "sx-fig-more", "aria-expanded": "false", onclick: (e) => { const open = d.fig.classList.toggle("is-clipped"); e.currentTarget.setAttribute("aria-expanded", String(!open)); e.currentTarget.firstChild.data = open ? "Show the whole chart" : "Show less"; } }, "Show the whole chart", ico("chev", 12)));
    });
  }

  const head = (title, note) => el("header", { class: "sx-h" }, el("h3", {}, title), note ? el("p", {}, note) : null);
  function blockNode(t, b, rise) {
    const ctx = ctxOf(t), V = AV();
    let body = null, title = null, note = null, cls = b.s;
    if (b.s === "visual") {
      body = guard(() => typeof V.visual === "function" && V.visual(b, ctx), () => plainVisual(t, b));
      if (body && body.classList && !/\bsv-/.test(body.className)) { title = b.title; note = b.note; }
      cls += " is-" + b.kind;
    } else if (b.s === "steps") {
      note = "From least to most effort. Options, not advice.";
      body = guard(() => typeof V.steps === "function" && V.steps(b.items, ctx), () => el("ol", { class: "sx-steps" }, b.items.map((o) => el("li", {},
        el("div", { class: "sx-step-h" }, el("strong", {}, o.label), el("span", { class: `sx-effort is-${o.effort}` }, el("i", { "aria-hidden": "true" }), `${String(o.effort)[0].toUpperCase()}${String(o.effort).slice(1)} effort`)), el("p", {}, inline(t, o.text))))));
    } else if (b.s === "rows" || b.s === "partners") {
      const partners = b.s === "partners";
      body = guard(() => typeof V.rows === "function" && V.rows(b.rows, ctx, { partners }), () => el("ul", { class: "sx-rows" }, (partners ? b.rows.map.bind(b.rows) : (make) => banded(b.rows, t.home, t.peers, make))((r) =>
        recRow(Object.assign({}, r, { who: partners ? el("a", { href: r.href }, r.title || "Agreement") : null, title: partners ? "" : r.title, citeNode: r.cite ? citeNode(t, r.cite) : null })))));
    } else if (b.s === "gaps") {
      if (!b.items || !b.items.length) return null;
      body = el("ul", { class: "sx-gaps" }, b.items.map((g) => el("li", {}, inline(t, g))));
    } else if (b.s === "patterns") { // answers saved before the layout changed
      body = el("dl", { class: "sx-dl" }, b.items.flatMap((p) => [el("dt", {}, p.name), el("dd", {}, inline(t, p.text))]));
    }
    if (!body) return null;
    return el("div", { class: `sx-block is-${cls}` + (rise ? " is-new" : "") }, title ? head(title, note) : note ? el("p", { class: "sx-block-note" }, note) : null, body);
  }
  // Charts without search-viz.js: the same figures as a plain list, so nothing is lost, only the drawing.
  function plainVisual(t, b) {
    const d = b.data || {};
    if (b.kind === "timeline" && Array.isArray(d.items)) return el("ol", { class: "sx-plain-time" }, d.items.map((x) => el("li", {}, el("time", {}, A.fmtDate(x.date)), el("span", {}, x.country ? el("strong", {}, x.country, ". ") : null, x.label, x.cite ? citeNode(t, x.cite) : null))));
    if (b.kind === "bars" && Array.isArray(d.bars)) { const max = Math.max(1, ...d.bars.map((x) => x.value)); return el("ul", { class: "sx-plain-bars" }, d.bars.map((x) => { const bar = el("i", { "aria-hidden": "true" }); bar.style.width = `${(x.value / max) * 100}%`; return el("li", {}, el("span", {}, x.label), el("span", { class: "sx-plain-track" }, bar), el("b", {}, String(x.value))); })); }
    return null;
  }
  function plainSources(t) {
    return el("ol", { class: "sx-sources" }, t.sources.map((s) => el("li", { "data-src": s.n },
      el("span", { class: "sx-src-n" }, String(s.n)),
      el("div", {}, canOpen() ? el("button", { type: "button", class: "sx-src-t", onclick: (e) => openRef(s, e.currentTarget) }, srcTitle(s)) : el("a", { class: "sx-src-t", href: s.href }, srcTitle(s)),
        el("p", { class: "sx-src-m" }, [KIND[s.kind] || "Record", s.date ? A.fmtDate(s.date) : null].filter(Boolean).join(", "), s.level === "single" ? el("span", { class: "sx-flag" }, "Single source") : null, s.late ? el("span", { class: "sx-flag" }, "Not yet audited") : null, s.gone ? el("span", { class: "sx-flag" }, "No longer on the site") : null),
        s.links && s.links.length ? el("p", { class: "sx-src-l" }, s.links.map(([label, u]) => el("a", { href: u, target: "_blank", rel: "noopener noreferrer", title: label }, A.domain(u), ico("out", 11)))) : null))));
  }
  // The papers themselves: documents the answer cites, then the key documents of the countries in its table, four at most.
  function docRefs(t) {
    if (t.none) return [];
    const I = D.instruments, refs = t.sources.filter((s) => s.kind === "document").map((s) => s.id);
    const inRows = [...new Set(t.blocks.filter((b) => b.s === "rows").flatMap((b) => b.rows.flatMap((r) => r.n || [])))].sort((a, b) => band([a], t.home, t.peers) - band([b], t.home, t.peers));
    for (const id of inRows) { const n = byId(id), doc = n && ((D.docs || {})[id] || [])[0]; if (doc) refs.push(I.docId(n, doc)); }
    return [...new Set(refs)].filter((ref) => A.searchData().byRecord.has(ref)).slice(0, 4);
  }
  // Everything behind the switches, in the order they are offered: [key, label, make()].
  function sections(t) {
    const out = [], i = S.turns.indexOf(t), of = (s) => t.blocks.filter((b) => b.s === s), join = (bs) => { const ns = bs.map((b) => blockNode(t, b)).filter(Boolean); return ns.length ? el("div", { class: "sx-stack" }, ns) : null; };
    const shown = isLast(t) && !t.none ? [] : visuals(t); // the newest answer already shows its chart
    if (shown.length) out.push(["chart", shown.length === 1 ? "Chart" : `${shown.length} charts`, () => join(shown)]);
    const steps = of("steps"), rows = of("rows"), partners = of("partners"), gaps = of("gaps"), patterns = of("patterns");
    const count = (bs, k) => bs.reduce((a, b) => a + (b[k] || []).length, 0);
    if (steps.length) out.push(["steps", plural(count(steps, "items"), "step"), () => join(steps)]);
    if (rows.length) out.push(["rows", (count(rows, "rows") === 1 ? "1 law or policy" : `${count(rows, "rows")} laws and policies`), () => join(rows)]);
    if (partners.length) out.push(["partners", plural(count(partners, "rows"), "partnership"), () => join(partners)]);
    if (patterns.length) out.push(["patterns", "Patterns", () => join(patterns)]);
    const docs = typeof AP().docCard === "function" ? docRefs(t) : [];
    if (docs.length) out.push(["docs", plural(docs.length, "document"), () => { const cards = docs.map((ref) => guard(() => AP().docCard(ref))).filter((c) => c instanceof Node); return cards.length ? el("div", { class: "sp-docs" }, cards) : null; }]);
    if (t.sources.length) out.push(["sources", plural(t.sources.length, "source"), () => {
      const ours = guard(() => typeof AP().sources === "function" && AP().sources(t.sources, { scope: `t${i + 1}`, show: 99, onOpen: (s, from) => openRef(s, from) }));
      return ours instanceof Node ? ours : plainSources(t);
    }]);
    if (count(gaps, "items")) out.push(["gaps", "What is not known", () => join(gaps)]);
    return out;
  }
  // Opens one section under the switches (or closes it if it is the one showing). The height moves over 180ms; the
  // section sits below the switch that opened it, so nothing above it moves and the page does not jump.
  function toggle(t, key, keep) {
    const d = t.dom;
    if (!d || !d.panel) return;
    const now = d.open === key && !keep ? null : key, from = d.panel.offsetHeight;
    if (now === d.open) return;
    d.open = now; t.open = now;
    for (const b of d.tabs.querySelectorAll("[data-key]")) b.setAttribute("aria-expanded", String(b.dataset.key === now));
    let body = null;
    if (now) { if (!d.sec[now]) { const s = sections(t).find((x) => x[0] === now); d.sec[now] = (s && s[2]()) || el("p", { class: "sx-block-note" }, "Nothing to show."); } body = d.sec[now]; }
    d.panel.replaceChildren(...(body ? [body] : []));
    d.panel.hidden = !now;
    const lab = now && d.tabs.querySelector(`[data-key="${now}"]`);
    if (lab) d.panel.setAttribute("aria-label", lab.textContent);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !d.panel.animate) return;
    d.panel.hidden = false;
    const to = now ? d.panel.offsetHeight : 0;
    d.panel.style.overflow = "hidden";
    const a = d.panel.animate([{ height: from + "px", opacity: now && !from ? 0 : 1 }, { height: to + "px", opacity: now ? 1 : 0 }], { duration: 180, easing: "ease-out" });
    a.onfinish = a.oncancel = () => { d.panel.style.overflow = ""; if (d.open !== now) return; d.panel.hidden = !now; };
  }
  // A citation whose source row is in a closed section: the section is opened first, then the row found.
  function jump(t, n) {
    toggle(t, "sources", true);
    requestAnimationFrame(() => {
      const box = t.dom && t.dom.sec.sources, li = box && (box.querySelector(`[data-src="${n}"]`) || (typeof box.reveal === "function" && guard(() => box.reveal(n))) || box.querySelector(`[data-sp-n="${n}"]`));
      if (!(li instanceof Element)) return;
      li.scrollIntoView({ behavior: "smooth", block: "nearest" }); li.classList.remove("is-hit"); void li.offsetWidth; li.classList.add("is-hit");
    });
  }
  // The small menu at the end of the switches: ways to narrow the question, and ways to take the answer away.
  function moreMenu(t) {
    const i = S.turns.indexOf(t), e = t.end || {}, again = (f) => ask(t.q, { f, replace: i });
    const note = el("span", { class: "sx-copied", role: "status" });
    const btn = el("button", { type: "button", class: "sx-more-b", "aria-haspopup": "menu", "aria-expanded": "false", "aria-label": "More: narrow, copy, print", title: "Narrow, copy, print", onclick: () => (pop ? shut() : open()) }, el("span", { "aria-hidden": "true" }, "···"));
    const box = el("span", { class: "sx-more-box" }, btn, note);
    let pop = null;
    const outside = (ev) => { if (!box.contains(ev.target)) shut(); };
    function shut(focus) { if (!pop) return; pop.remove(); pop = null; closePop = null; btn.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", outside, true); if (focus) btn.focus(); }
    const item = (label, icon, act, on) => el("button", { type: "button", role: on == null ? "menuitem" : "menuitemcheckbox", "aria-checked": on == null ? null : String(!!on), onclick: () => { shut(true); act(); } }, icon ? ico(icon, 14) : el("i", { class: "sx-check", "aria-hidden": "true" }), el("span", {}, label));
    function open() {
      if (closePop) closePop();
      const pair = e.pivots && e.pivots.compare && e.pivots.compare.every(byId) ? e.pivots.compare : null, narrowed = Object.keys(t.f || {}).some((k) => t.f[k]);
      const narrow = t.none ? (narrowed ? [item("Ask again without narrowing", "redo", () => again({}))] : []) : [
        ...PIVOTS.map(([k, label]) => item(label, null, () => again(Object.assign({}, t.f, { [k]: !t.f[k], compare: null })), !!t.f[k])),
        pair && !t.f.compare ? item(`Compare ${byId(pair[0]).name} and ${byId(pair[1]).name}`, null, () => again({ compare: pair }), false) : null,
        t.f.compare ? item("All countries", "redo", () => again({})) : null].filter(Boolean);
      const take = S.turns.some((x) => x.done && !x.none && !x.error) ? [
        item("Copy as briefing note", "copy", async () => copy(noteText(await linkTo()), "Copied.", note, t.dom.trust)),
        item("Copy link", "link", async () => copy(await linkTo(), "Link copied.", note, t.dom.trust)),
        item("Print", "print", () => printAll())] : [];
      pop = el("div", { class: "sx-menu", role: "menu", onkeydown: (ev) => {
        const all = [...pop.querySelectorAll("button")], at = all.indexOf(document.activeElement);
        if (ev.key === "ArrowDown" || ev.key === "ArrowUp") { ev.preventDefault(); all[(at + (ev.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus(); }
        else if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); shut(true); } else if (ev.key === "Tab") shut();
      } }, narrow.length ? [el("p", { class: "sx-menu-h" }, "Narrow the answer"), ...narrow] : null, take.length ? [narrow.length ? el("hr") : null, ...take] : null);
      const r = btn.getBoundingClientRect();
      if (innerHeight - r.bottom < 330 && r.top > innerHeight - r.bottom) pop.classList.add("is-up");
      box.append(pop); btn.setAttribute("aria-expanded", "true"); closePop = shut;
      document.addEventListener("pointerdown", outside, true);
      pop.querySelector("button").focus({ preventScroll: true });
    }
    return box;
  }
  // What closes an answer: one line on what it rests on, the switches with their section, and what to ask next.
  function paintTail(t) {
    const d = t.dom, i = S.turns.indexOf(t), last = isLast(t), kids = [];
    if (!d) return;
    t.sources.sort((a, b) => a.n - b.n);
    d.sec = {}; d.open = null; d.panel = null; d.tabs = null;
    const ok = t.done && !t.error, e = t.end || {};
    // "7 sources · records to 14 Dec 2026 · options, not advice": the count opens the sources.
    d.trust.replaceChildren(...(ok && !t.none && last ? dots([
      t.sources.length ? el("button", { type: "button", class: "sx-trust-b", onclick: () => toggle(t, "sources", true) }, plural(t.sources.length, "source")) : null,
      e.dropped ? el("span", {}, `${plural(e.dropped, "statement")} left out, unsourced`) : null,
      el("span", {}, el("span", { class: "sx-wide" }, "current to "), A.fmtDate(e.asOf || D.meta.asOf)), el("a", { class: "sx-wide", href: "#method" }, "options, not advice")]) : []));
    if (t.done && !t.error && last && !busy()) d.trust.append(moreMenu(t));
    d.trust.hidden = !d.trust.childNodes.length;
    if (t.error || t.stopped) kids.push(el("div", { class: "sx-fail", role: t.error ? "alert" : null }, el("p", {}, t.error || "Stopped."),
      last ? el("button", { type: "button", class: "sx-btn", onclick: () => ask(t.q, { f: t.f, replace: i }) }, ico("redo", 14), t.error ? "Try again" : "Ask again") : null));
    if (ok) {
      const secs = sections(t), id = `sx-p-${i + 1}`;
      d.tabs = el("div", { class: "sx-tabs" }, secs.map(([key, label]) => el("button", { type: "button", class: "sx-tab", "data-key": key, "aria-expanded": "false", "aria-controls": id, onclick: () => toggle(t, key) }, label, ico("chev", 12))));
      d.panel = el("div", { class: "sx-panel", id, role: "region", hidden: true });
      if (d.tabs.childNodes.length) kids.push(d.tabs, d.panel);
      // Everything, opened out, for paper only (filled in when the page is printed).
      kids.push(d.print = el("div", { class: "sx-print" }));
      if (last && !busy() && t.follow && t.follow.length && S.turns.length < MAX_TURNS) kids.push(el("ul", { class: "sx-follow", "aria-label": "Ask next" },
        t.follow.slice(0, 3).map((q) => el("li", {}, el("button", { type: "button", onclick: () => ask(clean(q).slice(0, MAX_Q), { f: {} }) }, ico("reply", 14), el("span", {}, q))))));
    }
    d.tail.replaceChildren(...kids);
    if (ok && t.open && sections(t).some((s) => s[0] === t.open)) { const k = t.open; t.open = null; toggle(t, k); if (d.panel.getAnimations) d.panel.getAnimations().forEach((a) => a.finish()); }
  }
  // On paper every section is set out in full, under its own heading, with the footnotes' addresses.
  const TITLES = { chart: "Charts", steps: "Practical steps", rows: "Who has done this", partners: "Partnerships to consider", patterns: "Patterns", docs: "Documents", gaps: "What is not known" };
  function fillPrint() {
    for (const t of S.turns) {
      const d = t.dom;
      if (!d || !d.print || !t.done || t.error) continue;
      const secs = sections(t).filter((s) => s[0] !== "sources").map(([key, , make]) => { const body = guard(make); return body ? el("section", { class: "sx-print-sec" }, el("h3", {}, TITLES[key] || key), body) : null; });
      d.print.replaceChildren(...[...secs, t.sources.length ? el("section", { class: "sx-print-sec sx-print-notes" }, el("h3", {}, "Footnotes"),
        el("ol", {}, t.sources.map((s) => el("li", { value: String(s.n) }, `${srcTitle(s)}${s.date ? ` (${A.fmtDate(s.date)})` : ""}${s.level === "single" ? ", single source" : ""}${s.late ? ", not yet audited" : ""}. `, (s.links && s.links.length ? s.links.map((l) => l[1]) : [location.origin + A.href(s.href)]).join(" ; "))))) : null,
        !t.none ? el("p", { class: "sx-print-trust" }, `Written from ${plural((t.end || {}).used != null ? t.end.used : t.sources.length, "record")}, records to ${A.fmtDate((t.end || {}).asOf || D.meta.asOf)}. These are options, not advice: check sources before citing.`) : null].filter(Boolean));
    }
  }
  const clearPrint = () => { for (const t of S.turns) if (t.dom && t.dom.print) t.dom.print.replaceChildren(); };
  function printAll() { fillPrint(); window.print(); }

  // ---- taking it away
  const linkTo = async () => `${location.origin}/ask#b=${await A.pack(packConv())}`;
  function noteText(url) {
    const I = D.instruments, plain = (x) => String(x).replace(/\s*\[([\d,\s]+)\]/g, " [$1]");
    const name = (ids) => ids.map((id) => (byId(id) || {}).name).filter(Boolean).slice(0, 3).join(", ") || "Several countries";
    const turns = S.turns.filter((t) => t.done && !t.error), many = turns.length > 1, L = [];
    turns.forEach((t, i) => {
      const e = t.end || {}, home = byId(t.home), tag = (n) => (many ? `${i + 1}.${n}` : String(n)), re = (x) => plain(x).replace(/\[([\d,\s]+)\]/g, (m, a) => `[${a.split(",").map((y) => tag(y.trim())).join(", ")}]`);
      if (i) L.push("", "----------", "");
      L.push(many ? `${i + 1}. ${t.q}` : t.q);
      if (!i) L.push(`${home ? `For ${home.name}. ` : ""}Source: Archipelago, records to ${A.fmtDate(e.asOf || D.meta.asOf)}. Generated ${A.fmtDate(t.made || today())}.`);
      L.push("");
      if (t.none) L.push(t.none, "");
      if (t.answer) L.push(...String(t.answer).split(/\n{2,}/).flatMap((p) => [re(p.trim()), ""]));
      for (const b of t.blocks) {
        if (b.s === "steps") L.push(`${(b.title || "PRACTICAL STEPS").toUpperCase()} (least to most effort)`, ...b.items.map((o, k) => `${k + 1}. ${o.label} (${o.effort} effort): ${re(o.text)}`), "");
        else if (b.s === "rows") L.push("WHO HAS DONE THIS", ...b.rows.map((r) => `- ${name(r.n)}${r.year ? `, ${r.year}` : ""}. ${r.title ? r.title + ". " : ""}${r.summary} ${r.binding ? `(${I.BINDING[r.binding]}; ${String(r.status).toLowerCase()})` : "(type not coded)"} [${tag(r.cite)}]`), "");
        else if (b.s === "partners") L.push("PARTNERSHIPS TO CONSIDER", ...b.rows.map((r) => `- ${r.title}${r.year ? `, ${r.year}` : ""}. ${r.summary} [${tag(r.cite)}]`), "");
        else if (b.s === "patterns") L.push("PATTERNS", ...b.items.map((p) => `- ${p.name}: ${re(p.text)}`), "");
        else if (b.s === "gaps" && b.items.length) L.push("WHAT IS NOT KNOWN", ...b.items.map((g) => `- ${re(g)}`), "");
        else if (b.s === "visual" && b.kind === "timeline" && b.data && b.data.items) L.push((b.title || "TIMELINE").toUpperCase(), ...b.data.items.map((x) => `- ${A.fmtDate(x.date)}: ${x.country ? x.country + ". " : ""}${x.label}${x.cite ? ` [${tag(x.cite)}]` : ""}`), "");
        else if (b.s === "visual" && b.kind === "bars" && b.data && b.data.bars) L.push((b.title || "COUNTS").toUpperCase(), ...b.data.bars.map((x) => `- ${x.label}: ${x.value}`), "");
      }
      if (t.sources.length) L.push(many ? `FOOTNOTES (${i + 1})` : "FOOTNOTES", ...t.sources.map((s) => `[${tag(s.n)}] ${srcTitle(s)}${s.date ? ` (${A.fmtDate(s.date)})` : ""}${s.level === "single" ? ", single source" : ""}${s.late ? ", not yet audited" : ""}. ${s.links && s.links.length ? s.links.map((l) => l[1]).join(" ; ") : location.origin + A.href(s.href)}`));
    });
    const used = turns.reduce((a, t) => a + ((t.end || {}).used || t.sources.length), 0);
    L.push("", `Generated from ${plural(used, "record")}. These are options, not advice. Check sources before citing.`, url);
    return L.join("\n");
  }

  // ---------------------------------------------------------------- asking
  function submit() {
    const q = clean(input && input.isConnected ? input.value : "").slice(0, MAX_Q);
    if (q.length < 2 || busy()) return;
    // In a conversation everything typed is the next question.
    if (S.mode === "ask" && S.turns.length) { if (q.length >= 3 && S.turns.length < MAX_TURNS) ask(q, { f: A.searchNarrowing(q), inferred: true }); return; }
    const it = A.searchIntent(q);
    if (it.type === "go") { S = fresh(); return A.go(it.href.slice(1)); }
    let mode = it.type;
    // A topic that matches nothing in the register is asked as a question, so the reader always gets an answer.
    if (mode === "topic") { const hit = A.searchMatch(q), data = A.searchData(); if (!data.inst.some(hit) && !data.other.some(hit)) mode = "ask"; }
    if (mode === "ask") return q.length >= 3 ? ask(q, { f: A.searchNarrowing(q), inferred: true, push: true }) : null;
    const was = S.mode;
    S = Object.assign(fresh(), { mode: "topic", q });
    address(!was); build(); scrollTo(0, 0);
  }

  // One question. `replace` asks a turn again in place (a retry, or the same question narrowed); otherwise it is added.
  async function ask(q, o) {
    o = o || {};
    stop();
    if (S.mode !== "ask") S = Object.assign(fresh(), { mode: "ask" });
    if (o.replace != null) S.turns.length = o.replace;
    if (S.turns.length >= MAX_TURNS) return;
    if (!S.id) S.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    S.saved = false; S.hash = null; S.note = null;
    const mine = ++run, home = lens.home, peers = peerIds();
    const t = { q, f: o.f || {}, home, peers, made: today(), text: "", answer: "", blocks: [], sources: [], follow: [], stage: null, end: null, busy: true, done: false, inferred: !!o.inferred };
    const history = S.turns.filter((x) => x.done && !x.error).slice(-5).map((x) => ({ q: x.q, a: noCites(x.answer || x.none).slice(0, 1100) }));
    S.turns.push(t);
    if (!o.quiet) address(!!o.push && S.turns.length === 1); else address(false);
    build();
    if (S.turns.length > 1 || o.replace != null) requestAnimationFrame(() => { if (onPage() && t.dom) t.dom.root.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); }); else scrollTo(0, 0);

    const take = (e) => {
      if (!e || typeof e !== "object") return;
      if (e.error) { t.error = String(e.error); return; }
      if (Array.isArray(e.sources)) for (const s of e.sources) if (s && !t.sources.some((x) => x.n === s.n)) t.sources.push(Object.assign({ links: [], late: false, title: "" }, s, e.answer && !e.s ? { id: s.id || s.title } : null));
      if (e.answer && !e.s) { t.answer = String(e.answer); t.end = { used: t.sources.length, asOf: D.meta.asOf }; t.done = true; paintProse(t, true); return; } // the oldest form: one object, no stream
      switch (e.s) {
        case "stage": t.stage = Object.assign(t.stage || {}, e); paintStatus(t); break;
        case "delta": if (e.text) { t.text += e.text; addDelta(t, e.text); paintStatus(t); } break;
        case "answer": case "short": { const had = !!t.text; t.answer = String(e.text || ""); paintProse(t, !had); paintStatus(t); if (t.answer) say(noCites(t.answer)); break; }
        case "visual": case "steps": case "rows": case "partners": case "gaps": {
          if (e.s === "visual" ? !e.kind || !e.data : !Array.isArray(e.items || e.rows) || !(e.items || e.rows).length) break;
          const b = Object.assign({}, e); delete b.sources; t.blocks.push(b);
          if (b.s === "visual") paintFig(t, true);
          break; }
        case "follow": t.follow = (e.items || []).filter((x) => typeof x === "string").slice(0, 3); break;
        case "none": t.none = String(e.text || "Archipelago has no record that answers this question."); t.answer = ""; t.text = ""; if (e.gaps && e.gaps.length) t.blocks = [{ s: "gaps", items: e.gaps }]; if (e.follow) t.follow = e.follow.slice(0, 3); t.done = true; break;
        case "end": t.end = { used: e.used, sent: e.sent, dropped: e.dropped, asOf: e.asOf, turnsLeft: e.turnsLeft, pivots: e.pivots || null }; t.done = true; break;
      }
    };
    try {
      ctl = new AbortController();
      // `history` is the conversation so far; `turn` and `prev` say the same to the server as it was before conversations.
      const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal,
        body: JSON.stringify(Object.assign({ q, home, peers, f: t.f }, history.length ? { history, turn: 2, prev: history[history.length - 1] } : {})) });
      if (!res.body || !res.ok) { const d = await res.json().catch(() => ({})); take(d.s ? d : { error: d.error || "Search failed. Try again." }); }
      else {
        const reader = res.body.getReader(), dec = new TextDecoder();
        let buf = "";
        for (;;) {
          const { done, value } = await reader.read();
          buf += dec.decode(value || new Uint8Array(), { stream: !done });
          const lines = buf.split("\n"); buf = done ? "" : lines.pop();
          if (mine !== run) return;
          for (const l of lines) if (l.trim()) { let e = null; try { e = JSON.parse(l); } catch {} take(e); }
          if (done) break;
        }
        if (!t.done && !t.error) t.error = "The answer was cut short. Try again.";
      }
    } catch (e) {
      if (mine !== run) return; // stopped by the reader, or replaced by a newer question
      t.error = A.CLEAN ? "Search failed. Check your connection and try again." : "Questions only work on the published site.";
    }
    if (mine !== run) return;
    ctl = null; t.busy = false;
    if (t.error) t.done = false;
    // Narrowing read from the wording, which then found nothing, is dropped and the question asked again.
    if (t.inferred && t.none && Object.keys(t.f).some((k) => t.f[k])) return ask(q, { f: {}, replace: S.turns.indexOf(t), quiet: true });
    if (t.none) { paintProse(t, true); paintFig(t); }
    if (t.done) Hist.save();
    if (!onPage()) return;
    // The composer goes back from "stop" to "send", and the answer gets its close, without redrawing what is already on the page.
    paintStatus(t); if (!t.answer && !t.none) paintProse(t); paintTail(t);
    const old = root.querySelector(".sx-dock"), had = input && document.activeElement === input, kept = input ? input.value : "";
    if (old) { old.replaceWith(dock()); input.value = kept; grow(); input.dispatchEvent(new Event("input")); if (had) input.focus({ preventScroll: true }); }
    say(t.error ? t.error : t.none ? t.none : "Answer ready.");
  }

  // "/" puts the cursor in the field; Esc closes whatever is open.
  function keys() {
    if (keysOn) return;
    keysOn = true;
    addEventListener("beforeprint", () => { if (A && onPage()) fillPrint(); });
    addEventListener("afterprint", clearPrint);
    document.addEventListener("keydown", (e) => {
      if (!A || !onPage()) return;
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || "") || (e.target && e.target.isContentEditable);
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey && input && input.isConnected) { e.preventDefault(); input.focus(); }
      else if (e.key === "Escape") { if (closePop) closePop(true); else guard(() => AP().close && AP().close()); }
    });
  }

  window.ArchSearch = { render };
})();
