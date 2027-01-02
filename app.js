/* Archipelago dashboard - vanilla JS, no build step.
   Data: data/nations.js + data/nations-more.js. Map: vendor/ (d3-geo, topojson-client, world-atlas). */
(function () {
  "use strict";

  const D = window.ATLAS;
  const N = D.nations;
  // What the site covers and who is left out (data/scope.js).
  // Countries with 15 million people or more: the ones being added after the scope widened.
  const isLarge = (n) => !!(n.stats.population && n.stats.population.v >= 15e6);
  const SCOPE = D.scope || { frontier: [], exception: { why: "" }, pending: [], source: { t: "", u: "#" } };
  const S = D.meta.sources;
  const PILLARS = D.meta.pillars;
  const OXFORD_TOTAL = D.meta.oxfordTotal, OXFORD_YEAR = D.meta.oxfordYear;
  const GROUPS = ["Europe", "Middle East", "Asia-Pacific", "Africa", "Americas"];
  // The ten fact topics, in the order the filter shows them.
  const TOPICS = ["Strategy & readiness", "Regulation", "Institutions", "Compute & infrastructure", "Skills & education", "Public sector", "International", "Economy", "Research & models", "Society & ethics"];
  const view = document.getElementById("view");
  const tip = document.getElementById("tooltip");
  const SVGNS = "http://www.w3.org/2000/svg";

  const LEVELS = {
    verified: { label: "3+ sources", desc: "Confirmed by 3 or more independent sources" },
    corroborated: { label: "2 sources", desc: "Confirmed by 2 independent sources" },
    single: { label: "1 source", desc: "Only one source found. Treat with care" },
    dataset: { label: "Dataset", desc: "Read directly from the publisher's dataset" },
  };

  // Nations page state (kept across navigation within a visit)
  const state = { region: "All", colorBy: "rank", newsSort: "newest", savedTab: "saved" };

  // ---------------------------------------------------------------- helpers
  // An open News source list closes on a click elsewhere or on Escape.
  document.addEventListener("click", (e) => {
    for (const d of document.querySelectorAll("details.nw-srcs[open]")) if (!d.contains(e.target)) d.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") for (const d of document.querySelectorAll("details.nw-srcs[open]")) d.open = false;
  });
  // Addresses. On the web each page has a real path (/ng, /collab/ke-eu, / for Collaborations). Opened as a
  // local file there is no server to answer those paths, so the page key goes after "#" instead. The code
  // names pages as "#key" throughout; href() and go() turn that into the right form.
  const CLEAN = location.protocol.startsWith("http");
  const href = (h) => (CLEAN && typeof h === "string" && h[0] === "#" ? "/" + (h === "#collab" ? "" : h.slice(1)) : h);
  const pageKey = () => CLEAN
    ? decodeURIComponent(location.pathname).replace(/^\/+|\/+$/g, "") || "collab"
    : (location.hash || "#collab").slice(1);
  function go(key, replace) {
    const h = "#" + key.replace(/^#/, "");
    if (!CLEAN) { if (replace) history.replaceState(null, "", h); else location.hash = h; return; }
    // Remember how far down this page was, so Back returns to the same place.
    if (!replace && href(h) !== location.pathname) { try { history.replaceState(Object.assign({}, history.state, { y: Math.round(scrollY) }), ""); } catch {} }
    if (href(h) !== location.pathname) history[replace ? "replaceState" : "pushState"](null, "", href(h));
    if (!replace) route();
  }

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "href") n.setAttribute(k, href(v));
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const k of kids.flat()) {
      if (k == null || k === false) continue;
      n.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return n;
  }

  // A dropdown drawn in the site's own style in place of the browser's menu. The real <select> stays in the page
  // (hidden) and keeps the value, so the code around it reads and listens to it as before.
  function dropdown(select) {
    const btn = el("button", { type: "button", "aria-haspopup": "listbox", "aria-expanded": "false" });
    const list = el("div", { class: "dd-list", role: "listbox", hidden: true, tabindex: "-1" });
    const wrap = el("div", { class: "dd" }, select, btn, list);
    select.classList.add("dd-native"); select.tabIndex = -1; select.setAttribute("aria-hidden", "true");
    const sync = () => {
      const o = select.options[select.selectedIndex];
      btn.className = select.className.replace("dd-native", "").trim() + " dd-btn";
      btn.textContent = o ? o.textContent : "";
      btn.setAttribute("aria-label", `${select.getAttribute("aria-label") || "Choose"}: ${btn.textContent}`);
    };
    const items = () => [...list.children];
    const close = (focus) => {
      if (list.hidden) return;
      list.hidden = true; btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", outside, true);
      if (focus) btn.focus();
    };
    const outside = (e) => { if (!wrap.contains(e.target)) close(false); };
    const choose = (i) => {
      if (select.selectedIndex !== i) { select.selectedIndex = i; select.dispatchEvent(new Event("change", { bubbles: true })); }
      sync(); close(true);
    };
    const open = () => {
      list.replaceChildren(...[...select.options].map((o, i) =>
        el("button", { type: "button", class: "dd-item", role: "option", "aria-selected": String(i === select.selectedIndex), tabindex: "-1", onclick: () => choose(i) }, o.textContent)));
      list.hidden = false; btn.setAttribute("aria-expanded", "true");
      // Open upwards when there is more room above than below.
      const r = btn.getBoundingClientRect();
      // Room below the button and above it (under the sticky header); the menu never runs past either.
      const { below, above } = room(r), up = below < 200 && above > below;
      list.classList.toggle("is-up", up);
      list.style.maxHeight = Math.max(120, Math.min(340, up ? above : below)) + "px";
      list.classList.toggle("is-right", r.left + r.width / 2 > innerWidth / 2); // keep the menu on screen in a right-hand column
      document.addEventListener("pointerdown", outside, true);
      const cur = items()[Math.max(0, select.selectedIndex)];
      if (cur) { cur.focus({ preventScroll: true }); list.scrollTop = cur.offsetTop - list.clientHeight / 2 + cur.offsetHeight / 2; }
    };
    btn.addEventListener("click", () => (list.hidden ? open() : close(true)));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (list.hidden) open(); } });
    let typed = "", typedAt = 0;
    list.addEventListener("keydown", (e) => {
      const all = items(), at = all.indexOf(document.activeElement);
      const go = (i) => { e.preventDefault(); const t = all[Math.max(0, Math.min(all.length - 1, i))]; if (t) t.focus(); };
      if (e.key === "ArrowDown") go(at + 1);
      else if (e.key === "ArrowUp") go(at - 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(all.length - 1);
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === "Tab") close(false);
      else if (e.key === " " && typed && Date.now() - typedAt < 700) { e.preventDefault(); typed += " "; typedAt = Date.now(); }
      else if (e.key.length === 1 && /\S/.test(e.key)) {
        // Typing a few letters jumps to the first option that starts with them (flags and symbols are skipped).
        typed = Date.now() - typedAt > 700 ? e.key : typed + e.key; typedAt = Date.now();
        const hit = all.findIndex((b) => b.textContent.replace(/^[^\p{L}\p{N}]+/u, "").toLowerCase().startsWith(typed.toLowerCase()));
        if (hit >= 0) go(hit);
      }
    });
    // Options or the chosen value can be changed by the code around it; keep the button's text in step.
    new MutationObserver(sync).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "selected"] });
    select.addEventListener("change", sync);
    sync();
    queueMicrotask(sync);
    return wrap;
  }

  // A menu where several options can be ticked. `options` is [[value, text]]; the first row ("All …") clears the
  // ticks. The menu stays open while ticking, and the button reads "All …", the one chosen, or "n chosen".
  function multiDropdown({ label, plural, options, values, onChange }) {
    let chosen = new Set(values);
    const btn = el("button", { type: "button", class: "select cx-filter dd-btn", "aria-haspopup": "listbox", "aria-expanded": "false" });
    const list = el("div", { class: "dd-list dd-multi", role: "listbox", "aria-multiselectable": "true", "aria-label": label, hidden: true });
    const wrap = el("div", { class: "dd" }, btn, list);
    const textOf = (v) => (options.find(([o]) => o === v) || [, v])[1];
    const sync = () => {
      btn.textContent = !chosen.size ? label : chosen.size === 1 ? textOf([...chosen][0]).replace(/\s*\(\d+\)$/, "").replace(/^[^\p{L}\p{N}]+/u, "") : `${chosen.size} ${plural}`;
      btn.classList.toggle("is-set", chosen.size > 0);
      btn.setAttribute("aria-label", `${label}: ${chosen.size ? [...chosen].map(textOf).join(", ") : "all"}`);
      for (const b of list.children) { const on = b.dataset.v ? chosen.has(b.dataset.v) : !chosen.size; b.setAttribute("aria-selected", String(on)); }
    };
    const toggle = (v) => {
      if (!v) chosen.clear(); else if (chosen.has(v)) chosen.delete(v); else chosen.add(v);
      sync(); onChange([...chosen]);
    };
    list.append(...[["", label], ...options].map(([v, text]) =>
      el("button", { type: "button", class: "dd-item", role: "option", tabindex: "-1", "data-v": v, onclick: () => toggle(v) }, el("span", { class: "dd-check", "aria-hidden": "true" }), text)));
    const items = () => [...list.children];
    const close = (focus) => {
      if (list.hidden) return;
      list.hidden = true; btn.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", outside, true);
      if (focus) btn.focus();
    };
    const outside = (e) => { if (!wrap.contains(e.target)) close(false); };
    const open = () => {
      list.hidden = false; btn.setAttribute("aria-expanded", "true");
      const r = btn.getBoundingClientRect(), { below, above } = room(r), up = below < 200 && above > below;
      list.classList.toggle("is-up", up);
      list.style.maxHeight = Math.max(120, Math.min(340, up ? above : below)) + "px";
      list.classList.toggle("is-right", r.left + r.width / 2 > innerWidth / 2);
      document.addEventListener("pointerdown", outside, true);
      const first = items().find((b) => b.getAttribute("aria-selected") === "true") || items()[0];
      if (first) { first.focus({ preventScroll: true }); list.scrollTop = first.offsetTop - list.clientHeight / 2; }
    };
    btn.addEventListener("click", () => (list.hidden ? open() : close(true)));
    btn.addEventListener("keydown", (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (list.hidden) open(); } else if (e.key === "Escape") close(true); });
    let typed = "", typedAt = 0;
    list.addEventListener("keydown", (e) => {
      const all = items(), at = all.indexOf(document.activeElement);
      const go = (i) => { e.preventDefault(); const t = all[Math.max(0, Math.min(all.length - 1, i))]; if (t) t.focus(); };
      if (e.key === "ArrowDown") go(at + 1);
      else if (e.key === "ArrowUp") go(at - 1);
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(all.length - 1);
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === "Tab") close(false);
      else if (e.key === " " && typed && Date.now() - typedAt < 700) { e.preventDefault(); typed += " "; typedAt = Date.now(); }
      else if (e.key.length === 1 && /\S/.test(e.key)) {
        typed = Date.now() - typedAt > 700 ? e.key : typed + e.key; typedAt = Date.now();
        const hit = all.findIndex((b) => b.textContent.replace(/^[^\p{L}\p{N}]+/u, "").toLowerCase().startsWith(typed.toLowerCase()));
        if (hit >= 0) go(hit);
      }
    });
    sync();
    return wrap;
  }

  // Space on screen below an element and above it, under the sticky header.
  function room(r) {
    const top = document.querySelector(".globe-stage.is-max, .globe-stage:fullscreen") ? 0 : (document.querySelector(".topbar") || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom;
    return { below: innerHeight - r.bottom - 10, above: r.top - Math.max(0, top) - 10 };
  }
  // A month picker: a button that opens one year at a time as a grid of twelve months. `min` and `max` are
  // "YYYY-MM" bounds; months outside them are greyed out. Choosing "Any month" (or "Reset", when a default month is shown) clears the value.
  function monthPicker({ label, value, min, max, onChange, idle }) {
    const NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const btn = el("button", { type: "button", class: "select cx-filter dd-btn" + (value ? " is-set" : ""), "aria-haspopup": "dialog", "aria-expanded": "false" },
      value ? `${label} ${NAMES[+value.slice(5) - 1]} ${value.slice(0, 4)}` : idle ? `${label} ${NAMES[+idle.slice(5) - 1]} ${idle.slice(0, 4)}` : `${label}: any`);
    const pop = el("div", { class: "dd-list mp", role: "dialog", "aria-label": `${label} month`, hidden: true });
    const wrap = el("div", { class: "dd" }, btn, pop);
    let year = +(value || idle || max).slice(0, 4);
    const close = (focus) => { if (pop.hidden) return; pop.hidden = true; btn.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", outside, true); if (focus) btn.focus(); };
    const outside = (e) => { if (!wrap.contains(e.target)) close(false); };
    const draw = () => {
      const y0 = +min.slice(0, 4), y1 = +max.slice(0, 4);
      const step = (d, lab) => el("button", { type: "button", class: "mp-step", "aria-label": lab, disabled: year + d < y0 || year + d > y1 || null, onclick: () => { year += d; draw(); pop.querySelector(".mp-year").focus(); } }, d < 0 ? "‹" : "›");
      pop.replaceChildren(
        el("div", { class: "mp-head" }, step(-1, "Earlier year"), el("span", { class: "mp-year", tabindex: "-1", "aria-live": "polite" }, String(year)), step(1, "Later year")),
        el("div", { class: "mp-grid" }, NAMES.map((n, i) => {
          const ym = `${year}-${String(i + 1).padStart(2, "0")}`;
          return el("button", { type: "button", class: "mp-month", "aria-pressed": String(ym === (value || idle)), disabled: ym < min || ym > max || null, onclick: () => { close(true); onChange(ym); } }, n);
        })),
        // With a default month shown, there is nothing to clear until another month is chosen; then "Reset" goes back to it.
        ...(idle && !value ? [] : [el("button", { type: "button", class: "mp-any", onclick: () => { close(true); onChange(""); } }, idle ? "Reset" : "Any month")]));
    };
    btn.addEventListener("click", () => {
      if (!pop.hidden) return close(true);
      year = +(value || idle || max).slice(0, 4); draw();
      pop.hidden = false; btn.setAttribute("aria-expanded", "true");
      const r = btn.getBoundingClientRect();
      pop.classList.toggle("is-right", r.left + r.width / 2 > innerWidth / 2);
      const { below, above } = room(r), h = pop.offsetHeight;
      const up = below < h && above > below;
      pop.classList.toggle("is-up", up);
      // On a short screen neither side may fit: bring the picker back into view.
      if ((up ? above : below) < h) requestAnimationFrame(() => pop.scrollIntoView({ block: "nearest" }));
      document.addEventListener("pointerdown", outside, true);
      const cur = pop.querySelector('.mp-month[aria-pressed="true"]') || pop.querySelector(".mp-month:not(:disabled)");
      if (cur) cur.focus({ preventScroll: true });
    });
    const esc = (e) => { if (e.key === "Escape" && !pop.hidden) { e.preventDefault(); e.stopPropagation(); close(true); } };
    btn.addEventListener("keydown", esc);
    pop.addEventListener("keydown", (e) => {
      esc(e);
      // Arrow keys move around the month grid.
      const ms = [...pop.querySelectorAll(".mp-month")], at = ms.indexOf(document.activeElement);
      const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 }[e.key];
      if (at < 0 || !d) return;
      e.preventDefault();
      for (let i = at + d; i >= 0 && i < ms.length; i += d) if (!ms[i].disabled) { ms[i].focus(); break; }
    });
    return wrap;
  }
  function s(tag, attrs, ...kids) {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) {
      if (k == null) continue;
      n.append(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return n;
  }
  const fmtInt = (v) => v.toLocaleString("en-US");
  function compact(v) {
    if (v >= 1e9) return (v / 1e9).toFixed(2) + "B";
    if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M";
    if (v >= 1e3) return Math.round(v / 1e3) + "K";
    return String(v);
  }
  function fmtDate(d) {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(d);
    if (!m) return d;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (m[3]) return `${+m[3]} ${months[+m[2] - 1]} ${m[1]}`;
    if (m[2]) return `${months[+m[2] - 1]} ${m[1]}`;
    return m[1];
  }
  function dateValue(d) {
    const m = /(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(d);
    if (!m) return null;
    return +m[1] + ((m[2] ? +m[2] - 1 : 0) + (m[3] ? (+m[3] - 1) / 31 : 0)) / 12;
  }
  function domain(u) {
    try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; }
  }
  const byId = (id) => N.find((n) => n.id === id);
  // The Holy See is not in the Oxford Insights index and has no World Bank data.
  const rankOf = (n) => (n.oxford ? n.oxford.rank : null);
  const rankText = (n) => (n.oxford ? `#${n.oxford.rank}` : "not ranked");
  const byRank = (a, b) => (rankOf(a) ?? 999) - (rankOf(b) ?? 999);
  const shortName = (n) => (n.name === "United Arab Emirates" ? "UAE" : n.name);
  const median = (arr) => {
    const a = [...arr].sort((x, y) => x - y);
    const m = a.length >> 1;
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  };
  const isDark = () =>
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  const inRegion = (n) => state.region === "All" || n.group === state.region;
  const filtered = () => N.filter(inRegion);

  function badge(level, count) {
    // Counts independent sources (pages from one organisation count once), so it can be lower than the links shown.
    const L = LEVELS[level];
    // The number and the word are split so narrow cards can show the number alone.
    const [num, ...rest] = L.label.split(" ");
    return el("span", { class: `badge ${level}`, title: L.desc, "aria-label": L.label }, num, el("span", { class: "badge-word" }, ` ${rest.join(" ")}`));
  }
  function sourceChips(sources) {
    return sources.map((src, i) =>
      el("a", { class: "src", href: src.u, target: "_blank", rel: "noopener noreferrer", title: src.t },
        el("span", { class: "n" }, `[${i + 1}]`), el("span", { class: "d" }, domain(src.u)), el("span", { class: "x", "aria-hidden": "true" }, "↗"))
    );
  }
  function sourceLine(...keys) {
    return el("div", { class: "chart-foot" },
      el("span", { class: "muted small" }, "Source:"),
      sourceChips(keys.map((k) => S[k])));
  }

  // ---------------------------------------------------------------- tooltip
  function showTip(evt, nodes) {
    tip.replaceChildren(...nodes.filter(Boolean));
    tip.hidden = false;
    let x, y;
    if (evt.clientX != null && evt.type !== "focus") { x = evt.clientX; y = evt.clientY; }
    else { const r = evt.target.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top; }
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = x + 14, top = y - th - 12;
    if (left + tw > innerWidth - 8) left = x - tw - 14;
    if (left < 8) left = 8;
    if (top < 8) top = y + 18;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  const hideTip = () => { tip.hidden = true; };
  function hoverable(node, content) {
    node.setAttribute("tabindex", "0");
    node.addEventListener("pointermove", (e) => showTip(e, content()));
    node.addEventListener("pointerleave", hideTip);
    node.addEventListener("focus", (e) => showTip(e, content()));
    node.addEventListener("blur", hideTip);
  }
  // ---------------------------------------------------------------- glossary
  // The first use of each glossary term on a page gets a dotted underline; pointing at it (or tapping it)
  // shows the definition in the tooltip. Links, buttons, headings and form fields are left alone.
  const GLOSS = (D.glossary || []).map((g) => ({ ...g, re: new RegExp(g.match, g.exact ? "" : "i") }));
  const NO_GLOSS = "a, button, input, textarea, select, label, h1, h2, h3, svg, canvas, .gloss, .tooltip, [data-no-gloss], table.data th";
  function glossify(root) {
    if (!GLOSS.length) return;
    const seen = new Set([...root.querySelectorAll(".gloss")].map((x) => x.dataset.term));
    const left = GLOSS.filter((g) => !seen.has(g.term));
    if (!left.length) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (t) => (t.nodeValue.trim().length > 3 && !t.parentElement.closest(NO_GLOSS) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    const texts = [];
    for (let t = walker.nextNode(); t; t = walker.nextNode()) texts.push(t);
    for (const g of left) {
      for (const t of texts) {
        if (!t.parentNode) continue;
        const m = g.re.exec(t.nodeValue);
        if (!m) continue;
        const after = t.splitText(m.index);
        const rest = after.splitText(m[0].length);
        const span = el("span", { class: "gloss", "data-term": g.term, "aria-describedby": "tooltip" }, after.nodeValue);
        after.replaceWith(span);
        hoverable(span, () => [el("div", { class: "tv" }, g.term), el("div", { class: "tl" }, g.def)]);
        texts.push(rest);
        break;
      }
    }
  }
  // Pages redraw parts of themselves (filters, the agreement tour), so new text is checked as it appears.
  let glossQueued = false;
  const glossWatch = new MutationObserver(() => {
    if (glossQueued) return;
    glossQueued = true;
    requestAnimationFrame(() => { glossQueued = false; glossWatch.disconnect(); glossify(view); glossWatch.observe(view, { childList: true, subtree: true }); });
  });
  glossWatch.observe(view, { childList: true, subtree: true });

  function nationTip(n) {
    return [
      el("div", { class: "tv" }, `${n.flag} ${n.name}`),
      el("div", { class: "tl" }, n.oxford ? `AI readiness #${n.oxford.rank} of ${OXFORD_TOTAL}` : "Not in the Oxford Insights readiness index"),
      el("div", { class: "tl small" }, `First AI strategy: ${n.glance.firstStrategy}`),
      fieldOf(state.colorBy) ? el("div", { class: "tl" }, `${fieldOf(state.colorBy).label}: ${codeOf(n, state.colorBy).label}`) : null,
      el("div", { class: "tl small", style: "margin-top:4px" }, "Click to open profile"),
    ];
  }

  function tableToggle(container, buildTable) {
    let shown = null;
    const btn = el("button", { class: "table-toggle", type: "button", "aria-expanded": "false" }, "Show as table");
    btn.addEventListener("click", () => {
      if (shown) { shown.remove(); shown = null; btn.textContent = "Show as table"; btn.setAttribute("aria-expanded", "false"); }
      else { shown = buildTable(); container.append(shown); btn.textContent = "Hide table"; btn.setAttribute("aria-expanded", "true"); }
    });
    return btn;
  }
  function table(head, rows, numCols = []) {
    // Wide tables scroll inside their own box on a phone instead of running off the page.
    return el("div", { class: "table-scroll" }, el("table", { class: "data" },
      el("thead", {}, el("tr", {}, head.map((h, i) => el("th", { class: numCols.includes(i) ? "num" : null }, h)))),
      el("tbody", {}, rows.map((r) => el("tr", {}, r.map((c, i) => el("td", { class: numCols.includes(i) ? "num" : null }, c ?? "—")))))));
  }

  // ---------------------------------------------------------------- color
  const RAMP = ["#cde2fb", "#b7d3f6", "#9ec5f4", "#86b6ef", "#6da7ec", "#5598e7", "#3987e5", "#2a78d6", "#256abf", "#1c5cab", "#184f95", "#104281", "#0d366b"];
  function rampAt(t) {
    // t in [0,1]: 0 = low (near the surface), 1 = high. Dark mode flips so low values recede into the dark surface.
    const idx = Math.round(Math.max(0, Math.min(1, t)) * (RAMP.length - 1));
    return isDark() ? RAMP[RAMP.length - 1 - idx] : RAMP[idx];
  }

  const BEST_RANK = Math.min(...N.filter((n) => n.oxford).map((n) => n.oxford.rank));
  const METRICS = {
    rank: {
      label: "AI readiness rank",
      value: rankOf,
      t: (n) => (n.oxford ? (OXFORD_TOTAL - n.oxford.rank) / (OXFORD_TOTAL - BEST_RANK) : null), // best rank here -> 1, last -> 0
      lo: `#${OXFORD_TOTAL}`, hi: `#${BEST_RANK}`, loLabel: "Lower readiness", hiLabel: "Higher readiness",
      source: "oxford",
    },
  };

  // ---------------------------------------------------------------- governance model (data/models.js)
  // Four coded fields per nation. The first three values of a field take the three categorical colours, a
  // fourth ("more than one") a dark neutral, and the last ("none on record") the same grey as unranked nations.
  const MODEL = D.model || { fields: [], refs: {}, codes: {} };
  const MODEL_FIELDS = MODEL.fields.map((f) => ({ ...f, values: f.values.map(([v, label, def], i, all) => ({ v, label, def,
    color: i === all.length - 1 ? "var(--na)" : i < 3 ? `var(--cat-${i + 1})` : "var(--cat-mix)" })) }));
  const fieldOf = (key) => MODEL_FIELDS.find((f) => f.key === key);
  // One-line meanings shown under each map key, so the shading reads without opening the method page.
  const MODEL_GLOSS = {
    posture: { regulate: "A binding AI law leads its policy", adopt: "Strategy and investment lead; rules are voluntary", align: "Follows a treaty, regional body or the EU; nothing of its own yet", absent: "Nothing on record" },
    route: { own: "Its own AI law, in force or in progress", eu: "Applies as an EU or EEA member", regional: "Through a regional framework or treaty", none: "No AI rules on record" },
    compute: { own: "A state-backed facility at home", shared: "Joins a shared supercomputer", foreign: "Built or paid for by a foreign partner", none: "No facility or plan on record" },
    bloc: { eu: "EU member or EU-aligned", us: "An AI agreement with the US", cn: "An AI agreement with China", multi: "Ties to two or more of these", none: "No such tie on record" },
  };
  const CODES = new Map();
  // A nation's code for one field: its value (label, rule, colour) and what it rests on. A basis entry is the
  // start of a fact on the nation's page, "@id" for an agreement, or "#key" for a membership in MODEL.refs.
  function codeOf(n, key) {
    const ck = `${n.id}:${key}`;
    if (CODES.has(ck)) return CODES.get(ck);
    const f = fieldOf(key), raw = (MODEL.codes[n.id] || {})[key] || [];
    const val = f.values.find((x) => x.v === raw[0]) || f.values[f.values.length - 1];
    const basis = raw.slice(1).map((b) => {
      if (b[0] === "@") { const c = (D.collaborations || []).find((x) => x.id === b.slice(1)); return c ? { kind: "agreement", text: c.short || c.title, href: `#collab/${c.id}`, sources: c.sources || [] } : null; }
      if (b[0] === "#") { const r = MODEL.refs[b.slice(1)]; return r ? { kind: "ref", text: r.text, source: r.source, sources: r.source ? [r.source] : [] } : null; }
      const i = n.facts.findIndex((x) => x.text.startsWith(b));
      return i < 0 ? null : { kind: "fact", text: n.facts[i].text, href: `#${n.id}/f${i}`, sources: n.facts[i].sources || [] };
    });
    if (basis.includes(null)) console.warn(`Archipelago model: a basis for ${n.id}.${key} no longer matches a fact or agreement`);
    const code = { field: f, ...val, basis: basis.filter(Boolean) };
    CODES.set(ck, code);
    return code;
  }
  // Where a reader should land to check a code: its first fact or agreement, else the nation's page.
  const evidenceHref = (n, key) => (codeOf(n, key).basis.find((b) => b.href) || { href: `#${n.id}` }).href;
  const swatch = (color) => el("i", { class: "sw", style: `background:${color}` });
  const codeChip = (code) => el("span", { class: "code-chip", title: code.def }, swatch(code.color), code.label);
  // Counts of nations per value of a field, as a segmented bar with a legend.
  function shareBar(key, list) {
    const f = fieldOf(key), groups = f.values.map((val) => ({ ...val, n: list.filter((x) => codeOf(x, key).v === val.v).length })).filter((g) => g.n);
    return el("div", { class: "share" },
      el("div", { class: "levelbar share-bar", role: "img", "aria-label": groups.map((g) => `${g.label}: ${g.n}`).join(", ") },
        groups.map((g) => el("span", { style: `flex:${g.n};background:${g.color}`, title: `${g.label}: ${g.n}` }))),
      el("div", { class: "legend" }, groups.map((g) => el("span", { title: g.def }, swatch(g.color), `${g.label}: ${g.n}`))));
  }
  // ---------------------------------------------------------------- map
  let WORLD = null;
  function worldFeatures() {
    if (WORLD) return WORLD;
    if (!window.WORLD_TOPO || !window.topojson || !window.d3) return null;
    const fc = topojson.feature(WORLD_TOPO, WORLD_TOPO.objects.countries);
    fc.features = fc.features.filter((f) => f.id !== "010"); // drop Antarctica
    // Small states the 110m map leaves out, and island states it draws without some of their islands, from the 50m map.
    const finer = new Map((window.WORLD_SMALL || []).map((f) => [f.id, f]));
    fc.features = fc.features.map((f) => finer.get(f.id) || f);
    const have = new Set(fc.features.map((f) => f.id));
    for (const f of finer.values()) if (!have.has(f.id)) fc.features.push(f);
    // Natural Earth gives Kosovo no ISO number; match it by the code used in data/ (XKX).
    for (const f of fc.features) if (f.id == null && f.properties && f.properties.name === "Kosovo") f.id = "XKX";
    // A bounding circle per country (centre and angular radius), so the globe can skip countries on its far side.
    const noop = () => {};
    for (const f of fc.features) {
      const c = d3.geoCentroid(f);
      let r = 0;
      d3.geoStream(f, { point(x, y) { r = Math.max(r, d3.geoDistance(c, [x, y])); }, lineStart: noop, lineEnd: noop, polygonStart: noop, polygonEnd: noop, sphere: noop });
      f.cap = { c, r };
      // Where a name label sits: the middle of the country's largest part, so Alaska does not pull "United States" out to sea.
      const parts = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates.map((co) => ({ type: "Polygon", coordinates: co })) : [f.geometry];
      f.lab = d3.geoCentroid(parts.reduce((a, b) => (d3.geoArea(b) > d3.geoArea(a) ? b : a)));
    }
    WORLD = fc;
    return WORLD;
  }

  // ---------------------------------------------------------------- maps
  // One component draws every map, in one of two styles the reader can switch between: a 3D globe (an
  // orthographic projection turned by dragging, drawn as a lit sphere with an atmosphere glow and a shaded edge)
  // or a flat 2D world map (Natural Earth projection, dragged to slide). The choice is remembered and applies to
  // every map. Callers register onDraw to position their own marks: `over` holds lines, `top` holds dots and
  // labels in screen space.
  let GLOBE_SEQ = 0, GRATICULE = null;
  // Drawing while the map moves: the most canvas pixels across, and how coarsely curves are sampled.
  const QUICK = { pixels: 1300, precision: 2.5 };
  const DEG = 180 / Math.PI;
  const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const narrowScreen = () => matchMedia("(max-width: 700px)").matches;
  let MAP_MODE = "globe";
  try { if (localStorage.getItem("wv-mapmode") === "flat") MAP_MODE = "flat"; } catch {}
  const MAPS = new Set();
  function setMapMode(mode) {
    MAP_MODE = mode === "flat" ? "flat" : "globe";
    try { localStorage.setItem("wv-mapmode", MAP_MODE); } catch {}
    for (const m of MAPS) { if (m.svg.isConnected) m.setMode(MAP_MODE); else { if (m.seen && m.dispose) m.dispose(); MAPS.delete(m); } }
  }
  function createGlobe({ W, H, label, pad = 16, minK = 1, maxK = 10, view0, home, onUser, cls = "", fills, flatH, modeSwitch = true, flatOnly = false, labels = true }) {
    const world = worldFeatures();
    if (!world) return null;
    if (!GRATICULE) GRATICULE = d3.geoGraticule10();
    for (const m of MAPS) if (m.seen && !m.svg.isConnected) { if (m.dispose) m.dispose(); MAPS.delete(m); }
    const gid = `globe${++GLOBE_SEQ}`;
    const cx = W / 2;
    let gy = H / 2, R0 = Math.min(W, H) / 2 - pad; // the globe's centre and unzoomed radius; both follow the frame in full view
    const proj = d3.geoOrthographic().translate([cx, gy]).clipAngle(90).precision(0.5).clipExtent([[-2, -2], [W + 2, H + 2]]);
    // The flat map fills the width; its frame is only as tall as the map needs. `flat0` is the unzoomed map,
    // used to turn places into positions; `flatProj` is the same map at the current zoom and position.
    const flat0 = d3.geoNaturalEarth1().fitExtent([[6, 6], [W - 6, H - 6]], world);
    let fb = d3.geoPath(flat0).bounds(world);
    const HF = flatH || Math.min(H, Math.ceil(fb[1][1] - fb[0][1]) + 12);
    flat0.fitExtent([[6, 6], [W - 6, HF - 6]], world);
    fb = d3.geoPath(flat0).bounds(world);
    const s0 = flat0.scale(), t0 = flat0.translate();
    const flatProj = d3.geoNaturalEarth1().scale(s0).translate(t0).precision(0.5).clipExtent([[-2, -2], [W + 2, HF + 2]]);
    const view = { ...view0 };
    // The flat map wraps: it is centred on `view.lon` by turning the projection, so dragging sideways carries on
    // round the world. `fv.y` is the height on the unzoomed map that sits in the middle of the frame.
    const fv = { x: t0[0], y: HF / 2 };
    const FX = 0.8707 * s0; // pixels per radian of longitude at the equator on the unzoomed map
    const setFlatRot = () => { flat0.rotate([-view.lon, 0]); flatProj.rotate([-view.lon, 0]); };
    const flatY = (lat) => { setFlatRot(); const p = flat0([view.lon, Math.max(-84, Math.min(88, lat))]); return p && isFinite(p[1]) ? p[1] : fv.y; };
    let flat = false, h = H, R = R0, rotate = d3.geoRotation([-view.lon, -view.lat]);

    // ---- drawing. The sphere, sea and countries are painted on a canvas, which stays smooth while the map
    // moves; an SVG laid over it holds the caller's routes, dots and labels and takes the pointer.
    const canvas = el("canvas", { class: "globe-canvas", "aria-hidden": "true" }), ctx = canvas.getContext("2d");
    const path = d3.geoPath(proj, ctx);
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, role: "img", tabindex: "0", class: `globe ${cls}` });
    const over = s("g", {}), top = s("g", {});
    svg.append(over, top);
    // `box` holds the canvas and the SVG at the same size; `stage` adds the controls and can go full screen.
    const box = el("div", { class: "globe-box" }, canvas, svg);
    const stage = el("div", { class: "globe-stage", style: `--ar:${W}/${H}` }, box);
    // One shape per country. `fills(feature)` may give it a colour and an id for hit-testing. A fill is a CSS
    // colour, a CSS variable, or "@on" / "@home" for the two highlight styles.
    const shapes = world.features.map((f) => { const a = (fills && fills(f)) || {}; return { f, id: a.id || null, fill: a.fill || null }; });
    const byIso = new Map(shapes.map((sh) => [sh.f.id, sh]));
    let outlined = null, skipLabels = new Set();
    const nameW = new Map(); // width of each country name at the base size
    // Canvas cannot read CSS variables, so colours are looked up from the page once per map. Maps are rebuilt
    // when the theme changes, which refreshes them.
    let theme = null;
    const readTheme = () => {
      const cs = getComputedStyle(document.documentElement), v = (name) => cs.getPropertyValue(name).trim();
      const rgb = (c) => { const m = /^#([0-9a-f]{3,8})$/i.exec(c); if (!m) return [128, 128, 128]; const x = m[1].length < 6 ? [...m[1]].map((d) => d + d).join("") : m[1]; return [0, 2, 4].map((i) => parseInt(x.slice(i, i + 2), 16)); };
      const alpha = (c, a) => `rgba(${rgb(c).join(",")},${a})`, mix = (a, b, w) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((q, i) => Math.round(q * w + y[i] * (1 - w))).join(",")})`; };
      const num = (name) => parseFloat(v(name)) || 0;
      theme = { v, alpha, land: v("--land"), stroke: v("--land-stroke"), ink: v("--ink"), accent: v("--accent"), grat: v("--globe-grat"),
        on: mix(v("--accent"), v("--land"), 0.38), seaLit: v("--globe-sea-lit"), seaShade: v("--globe-sea-shade"), ink2: v("--ink-2"), halo: v("--page"),
        glow: v("--globe-glow"), glowA: num("--globe-glow-a"), limb: v("--globe-limb"), limbA: num("--globe-limb-a"),
        hl: v("--globe-hl"), hlA: num("--globe-hl-a"), shadowA: num("--globe-shadow-a"), vars: new Map() };
    };
    const colour = (c) => {
      if (!c.startsWith("var(")) return c;
      if (!theme.vars.has(c)) theme.vars.set(c, theme.v(c.slice(4, -1)));
      return theme.vars.get(c);
    };
    const disc = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = fill; ctx.fill(); };
    const radial = (x, y, r, stops) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); for (const [o, c] of stops) g.addColorStop(o, c); return g; };

    const drawFns = [], settleFns = [];
    let frame = 0, settleTimer = 0;
    // While a finger or a glide is moving the map, frames are drawn with fewer pixels and coarser curves, which
    // keeps phones and tablets at full frame rate; the sharp picture returns the moment the map is still.
    let quickUntil = 0, sharpTimer = 0, wasQuick = false;
    const moving = () => { quickUntil = performance.now() + 160; };
    const draw = () => {
      cancelAnimationFrame(frame); frame = 0;
      if (svg.isConnected) api.seen = true;
      if (!theme) readTheme();
      const quick = performance.now() < quickUntil;
      clearTimeout(sharpTimer);
      if (quick) sharpTimer = setTimeout(() => { quickUntil = 0; if (svg.isConnected) draw(); }, 170);
      if (quick !== wasQuick) { wasQuick = quick; const pr = quick ? QUICK.precision : 0.5; proj.precision(pr); flatProj.precision(pr); }
      // The canvas is sized to the pixels it covers on screen, so it stays sharp at any width.
      const shown = box.clientWidth || W, dpr = Math.min(window.devicePixelRatio || 1, 2);
      const scale = (shown / W) * (quick ? Math.min(dpr, Math.max(1, QUICK.pixels / shown)) : dpr);
      const pw = Math.round(W * scale), ph = Math.round(h * scale);
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, W, h);
      ctx.lineJoin = "round";
      if (flat) {
        setFlatRot();
        flatProj.scale(s0 * view.k).translate([cx, h / 2 + view.k * (t0[1] - fv.y)]);
        // Keep the latitude in step with the middle of the frame, so the view carries over to the globe.
        const g = flat0.invert([t0[0], fv.y]);
        if (g && isFinite(g[1])) view.lat = g[1];
      } else {
        R = R0 * view.k;
        proj.rotate([-view.lon, -view.lat]).scale(R);
        rotate = d3.geoRotation([-view.lon, -view.lat]);
        // Soft shadow under the globe, then the lit sea.
        if (theme.shadowA) { ctx.save(); ctx.translate(cx, gy + R * 1.035); ctx.scale(1, 0.09); disc(0, 0, R * 0.78, radial(0, 0, R * 0.78, [[0, theme.alpha("#000000", theme.shadowA)], [1, theme.alpha("#000000", 0)]])); ctx.restore(); }
        disc(cx, gy, R, radial(cx - 0.28 * R, gy - 0.4 * R, 1.56 * R, [[0, theme.seaLit], [1, theme.seaShade]]));
      }
      ctx.beginPath(); path(GRATICULE); ctx.strokeStyle = theme.grat; ctx.lineWidth = 0.6; ctx.stroke();
      // Countries on the far side of the globe are skipped. Plain land is painted in one pass; coloured and
      // highlighted countries follow, grouped by colour.
      const seen = flat ? shapes : shapes.filter((sh) => d3.geoDistance(sh.f.cap.c, [view.lon, view.lat]) < Math.PI / 2 + sh.f.cap.r);
      const groups = new Map();
      ctx.beginPath();
      for (const sh of seen) {
        if (!sh.fill) path(sh.f);
        else { if (!groups.has(sh.fill)) groups.set(sh.fill, []); groups.get(sh.fill).push(sh); }
      }
      ctx.fillStyle = theme.land; ctx.fill(); ctx.strokeStyle = theme.stroke; ctx.lineWidth = 0.6; ctx.stroke();
      for (const [fill, list] of groups) {
        const special = fill === "@on" || fill === "@home";
        ctx.beginPath(); for (const sh of list) path(sh.f);
        ctx.fillStyle = fill === "@on" ? theme.on : fill === "@home" ? theme.accent : colour(fill); ctx.fill();
        ctx.strokeStyle = special ? theme.accent : theme.stroke; ctx.lineWidth = special ? 1 : 0.6; ctx.stroke();
      }
      if (outlined) { ctx.beginPath(); path(outlined.f); ctx.strokeStyle = theme.ink; ctx.lineWidth = 1.5; ctx.stroke(); }
      // Country names appear as the map zooms in, largest countries first, and never on the far side.
      if (labels) {
        const fade = Math.max(0, Math.min(1, (view.k - 1.5) / 0.9));
        if (fade > 0.02) {
          ctx.font = `600 ${11 * unit}px Raleway, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3 * unit;
          // Larger countries claim their place first; a name that would cover another, or run off the frame, is left out.
          const placed = [], hh = 7.5 * unit;
          for (const sh of seen.slice().sort((a, b) => b.f.cap.r - a.f.cap.r)) {
            const name = sh.f.properties && sh.f.properties.name;
            if (!name || skipLabels.has(sh.f.id)) continue;
            const across = sh.f.cap.r * (flat ? s0 * view.k * 0.87 : R) * 2;
            const a = fade * Math.max(0, Math.min(1, (across - 26) / 30));
            if (a < 0.05) continue;
            const p = point(sh.f.lab);
            if (p.z <= 0.1) continue;
            if (!nameW.has(name)) nameW.set(name, ctx.measureText(name).width / unit);
            const hw = (nameW.get(name) * unit) / 2 + 2 * unit;
            if (p.x - hw < 0 || p.x + hw > W || p.y - hh < 0 || p.y + hh > h) continue;
            if (placed.some((q) => Math.abs(q.x - p.x) < q.hw + hw && Math.abs(q.y - p.y) < 2 * hh)) continue;
            placed.push({ x: p.x, y: p.y, hw });
            ctx.globalAlpha = a; ctx.strokeStyle = theme.halo; ctx.strokeText(name, p.x, p.y); ctx.fillStyle = theme.ink2; ctx.fillText(name, p.x, p.y);
          }
          ctx.globalAlpha = 1;
        }
      }
      if (!flat) {
        // Shading towards the edge and a highlight from the upper left make the disc read as a sphere.
        disc(cx, gy, R, radial(cx, gy, R, [[0.58, theme.alpha(theme.limb, 0)], [0.86, theme.alpha(theme.limb, theme.limbA * 0.32)], [1, theme.alpha(theme.limb, theme.limbA)]]));
        disc(cx, gy, R, radial(cx - 0.36 * R, gy - 0.48 * R, 1.16 * R, [[0, theme.alpha(theme.hl, theme.hlA)], [1, theme.alpha(theme.hl, 0)]]));
      }
      for (const fn of drawFns) fn();
      // Work that only matters once the map is still (hit areas for routes) waits for a short pause.
      if (settleFns.length) { clearTimeout(settleTimer); settleTimer = setTimeout(() => { if (svg.isConnected) for (const fn of settleFns) fn(); }, 120); }
    };
    // Coalesce redraws to one per frame. A hidden tab gets no frames, so draw straight away there.
    const invalidate = () => { if (document.hidden) draw(); else if (!frame) frame = requestAnimationFrame(draw); };
    // Redraw at the right resolution once the map is on the page, and whenever its width changes.
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => { if (box.clientWidth) { sizeUnit(); invalidate(); } }).observe(box);
    // The covered country under a point of the frame, by the id given in `fills`.
    const featureAt = (px, py) => {
      if (!flat && Math.hypot(px - cx, py - gy) > R) return null;
      const g = (flat ? flatProj : proj).invert([px, py]);
      if (!g || !isFinite(g[0]) || !isFinite(g[1])) return null;
      const hit = shapes.find((sh) => sh.id && d3.geoDistance(sh.f.cap.c, g) <= sh.f.cap.r + 1e-6 && d3.geoContains(sh.f, g));
      return hit ? hit.id : null;
    };

    // ---- geometry helpers for callers
    // Screen position of a [lon, lat] point, and z > 0 when it can be seen (on the globe: the side facing the reader).
    const point = (geo) => {
      if (flat) { const p = flatProj(geo); return { x: p[0], y: p[1], z: 1 }; }
      const [l, p] = rotate(geo), lr = l / DEG, pr = p / DEG, cp = Math.cos(pr);
      return { x: cx + R * cp * Math.sin(lr), y: gy - R * Math.sin(pr), z: cp * Math.cos(lr) };
    };
    // A route between two places, sampled once for both styles. On the globe it rises off the surface in the
    // middle, like a flight path, and longer routes rise higher. On the flat map it is a gentle bow that takes
    // the short way round the date line.
    const arcSamples = (a, b, lift = 1) => {
      const dist = d3.geoDistance(a, b), interp = d3.geoInterpolate(a, b);
      const n = Math.max(10, Math.ceil(dist * 26)), up = lift * Math.min(0.16, 0.04 + dist * 0.08);
      const dLon = ((b[0] - a[0] + 540) % 360) - 180, dLat = b[1] - a[1], len = Math.hypot(dLon, dLat) || 1;
      const side = dLon >= 0 ? 1 : -1; // bow towards the north
      return {
        globe: Array.from({ length: n + 1 }, (_, i) => ({ g: interp(i / n), up: 1 + up * Math.sin((Math.PI * i) / n) })),
        flat: Array.from({ length: 25 }, (_, i) => {
          const t = i / 24, off = side * lift * 0.16 * Math.sin(Math.PI * t);
          return [((a[0] + dLon * t - dLat * off + 540) % 360) - 180, Math.max(-84, Math.min(88, a[1] + dLat * t + dLon * off))];
        }),
      };
    };
    // Projects a route for the current view. On the globe, parts behind it are hidden unless they rise past the edge.
    const arcPath = (samples) => {
      let d = "", pen = false;
      if (flat) {
        const jump = ((fb[1][0] - fb[0][0]) * view.k) / 2;
        let px = 0;
        for (const g of samples.flat) {
          const [x, y] = flatProj(g);
          // A jump across the map means the route crossed the date line: lift the pen and carry on from the other side.
          d += `${pen && Math.abs(x - px) < jump ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
          px = x; pen = true;
        }
        return d;
      }
      // Seen from above, a great circle can project as an almost straight line. Each route is also bowed on screen,
      // towards the top, in proportion to its length, so every route reads as an arc.
      const ends = [samples.globe[0], samples.globe[samples.globe.length - 1]].map(({ g }) => {
        const [l, p] = rotate(g), lr = l / DEG, pr = p / DEG, cp = Math.cos(pr);
        return [cp * Math.sin(lr), Math.sin(pr), cp * Math.cos(lr)];
      });
      // Everything eases with depth rather than switching, so routes move smoothly while the globe turns: a route
      // keeps its height and bow while it faces the viewer and sinks to the surface as it reaches the edge, where
      // it passes out of sight round the globe.
      const ex = ends[1][0] - ends[0][0], ey = ends[1][1] - ends[0][1], chord = Math.hypot(ex, ey) || 1;
      let nx = -ey / chord, ny = ex / chord;
      if (ny < 0) { nx = -nx; ny = -ny; } // bow upwards on screen
      const ease = (z) => Math.min(1, Math.max(0, z * 2.5));
      const bow = Math.min(0.12, 0.1 * chord) * ease(Math.min(ends[0][2], ends[1][2]) + 0.2);
      const last = samples.globe.length - 1;
      samples.globe.forEach(({ g, up }, i) => {
        const [l, p] = rotate(g), lr = l / DEG, pr = p / DEG, cp = Math.cos(pr), z = cp * Math.cos(lr);
        if (z < 0) { pen = false; return; }
        const k = ease(z), u = 1 + (up - 1) * k, lift = bow * k * Math.sin((Math.PI * i) / last);
        const x = cp * Math.sin(lr) * u + nx * lift, y = Math.sin(pr) * u + ny * lift;
        d += `${pen ? "L" : "M"}${(cx + R * x).toFixed(1)},${(gy - R * y).toFixed(1)}`; pen = true;
      });
      return d;
    };

    // ---- motion: one of fly, spin or glide runs at a time
    // In full view the flat map is never smaller than the screen: it zooms until the band fills the height.
    let kFloor = minK;
    const clampK = (k) => Math.max(kFloor, Math.min(maxK, k));
    const clampView = () => {
      view.k = clampK(view.k);
      if (flat) {
        // The flat map stays in its frame: centred while it is smaller than the frame, edge to edge once larger.
        const lim = (v, lo, hi, half) => (hi - lo <= 2 * half ? (lo + hi) / 2 : Math.max(lo + half, Math.min(hi - half, v)));
        fv.y = lim(fv.y, fb[0][1] - 6, fb[1][1] + 6, h / 2 / view.k);
        view.lon = ((view.lon + 540) % 360) - 180;
      } else {
        view.lat = Math.max(-80, Math.min(80, view.lat));
        view.lon = ((view.lon + 540) % 360) - 180;
      }
    };
    // Move the view by a drag of (dx, dy) in frame units: the globe turns, the flat map slides.
    const nudge = (dx, dy) => {
      if (flat) { view.lon -= (dx * DEG) / (view.k * FX); fv.y -= dy / view.k; }
      else { view.lon -= (dx * DEG) / R; view.lat += (dy * DEG) / R; }
      clampView();
    };
    let anim = 0, flight = 0, spinning = false, hover = false;
    let zoomGoal = 0, zoomAnchor = [0, 0], zooming = 0;
    const stopMotion = () => { cancelAnimationFrame(anim); anim = 0; flight++; spinning = false; cancelAnimationFrame(zooming); zooming = 0; zoomGoal = 0; };
    const user = () => { stopMotion(); if (onUser) onUser(); };
    // Animate to a place and zoom. `target` is { lon, lat, k }; leave out lon/lat to zoom on the spot. In flat
    // mode `target.at` may give the position on the unzoomed map directly.
    const flyTo = (target, ms = 900) => {
      stopMotion();
      const from = flat ? [view.lon, fv.y] : [view.lon, view.lat], k0 = view.k, k1 = clampK(target.k ?? view.k);
      let to = from;
      if (flat && target.at) to = target.at;
      else if (target.lon != null) {
        to = flat ? [target.lon, flatY(target.lat)] : [target.lon, Math.max(-80, Math.min(80, target.lat))];
        if (!to || !isFinite(to[0]) || !isFinite(to[1])) to = from;
      }
      const d = [((to[0] - from[0] + 540) % 360) - 180, to[1] - from[1]];
      const put = (e, k) => {
        const x = from[0] + d[0] * e, y = from[1] + d[1] * e;
        if (flat) { view.lon = x; fv.y = y; } else { view.lon = x; view.lat = y; }
        view.k = k; clampView(); if (e < 1) moving(); draw();
      };
      if (!ms || reducedMotion() || document.hidden) { put(1, k1); return; }
      const far = Math.min(1, flat ? Math.hypot(d[0], (d[1] / s0) * DEG) / 150 : Math.hypot(d[0] * Math.cos(from[1] / DEG), d[1]) / 150);
      const me = flight, start = performance.now();
      const ease = (u) => 0.5 - 0.5 * Math.cos(Math.PI * u); // sine in-out: eases in and out softly
      let arrived = false;
      const step = (now) => {
        if (me !== flight || !svg.isConnected) return;
        const u = Math.min(1, (now - start) / ms), e = ease(u);
        // Pull back a little on long moves so they read as travel.
        put(e, Math.exp(Math.log(k0) + (Math.log(k1) - Math.log(k0)) * e) * (1 - 0.22 * far * Math.sin(Math.PI * e)));
        if (u < 1) anim = requestAnimationFrame(step); else arrived = true;
      };
      anim = requestAnimationFrame(step);
      // If frames stop arriving (a background tab), land on the target anyway.
      setTimeout(() => { if (me === flight && !arrived && svg.isConnected) { flight++; put(1, k1); } }, ms + 250);
    };
    // Face a set of places and zoom until they fill the frame.
    // `snap` shows the whole globe instead of a mild zoom: a fit below that zoom lands at k = 1.
    const fitPoints = (pts, { ms = 900, maxK: cap = maxK, padPx = 60, snap = 0, lead = null } = {}) => {
      let c = pts.length > 1 ? d3.geoCentroid({ type: "MultiPoint", coordinates: pts }) : pts[0];
      if (!isFinite(c[0]) || !isFinite(c[1])) c = pts[0];
      if (flat) {
        // Measure the spread on a map centred on the places, so a group either side of the date line stays together.
        flat0.rotate([-c[0], 0]);
        const ps = pts.map((p) => flat0(p)), xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
        setFlatRot();
        const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        let k = Math.min(cap, (W - 2 * padPx) / Math.max(x1 - x0, 1), (h - 2 * Math.min(padPx, h / 4)) / Math.max(y1 - y0, 1));
        if (k < snap) k = 1;
        flyTo({ at: [c[0], (y0 + y1) / 2], k: Math.max(1, k) }, ms);
        return;
      }
      const far = Math.max(0, ...pts.map((p) => d3.geoDistance(p, c)));
      const room = Math.min(W, h) / 2 - padPx;
      let k = far > 1.2 ? 1 : Math.min(cap, room / (R0 * Math.max(Math.sin(far), 0.02)));
      if (k < snap) k = 1;
      // Too spread to see at once: face the lead place (an agreement's host) rather than an empty middle.
      if (far > 1.2 && lead) c = lead;
      flyTo({ lon: c[0], lat: c[1], k: Math.max(1, k) }, ms);
    };
    // Slow idle turn that shows the globe has a far side. It keeps going until the first interaction.
    // It runs even with "reduce motion" on: the turn is very slow and stops at the first touch.
    let onScreen = true;
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => { onScreen = es[es.length - 1].isIntersecting; }).observe(svg);
    const spin = (degPerSec = 3) => {
      if (flat) return;
      stopMotion(); spinning = true;
      let last = performance.now(), spd = 0, drawn = 0;
      const step = (now) => {
        if (!spinning || flat || !svg.isConnected) return;
        // The idle turn is slow, so about 24 frames a second look the same as 60 at a fraction of the work; while the
        // globe is scrolled out of view it is not drawn at all.
        if (now - drawn < 40 || !onScreen) { anim = requestAnimationFrame(step); return; }
        drawn = now;
        const dt = Math.min(60, now - last); last = now;
        // The turn eases in from rest and eases to a halt under the pointer, rather than switching on and off.
        const want = degPerSec;
        spd += (want - spd) * (1 - Math.exp(-dt / 400));
        if (Math.abs(spd) > 0.01) { view.lon += (spd * dt) / 1000; clampView(); draw(); }
        anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    const zoomBy = (f) => flyTo({ k: view.k * f }, 250);
    // Zoom by factor f keeping the point under (px, py) where it is.
    const zoomAt = (f, px, py) => {
      const k0 = view.k, k1 = clampK(k0 * f);
      if (k1 === k0) return;
      view.k = k1;
      if (flat) { view.lon += (((px - cx) * (1 / k0 - 1 / k1)) / FX) * DEG; fv.y += (py - h / 2) * (1 / k0 - 1 / k1); }
      else { R = R0 * k1; const g = k1 / k0; nudge((px - cx) * (1 - g), (py - gy) * (1 - g)); }
      clampView();
    };
    // Wheel zoom glides towards its target instead of jumping with each tick of the wheel.
    const glideZoom = () => {
      if (zooming) return;
      let prev = performance.now();
      const step = (now) => {
        const dt = Math.min(50, now - prev); prev = now;
        const a = 1 - Math.exp(-dt / 90);
        const part = zoomGoal * a; zoomGoal -= part;
        zoomAt(Math.exp(part), zoomAnchor[0], zoomAnchor[1]);
        moving(); draw();
        if (Math.abs(zoomGoal) > 0.002 && svg.isConnected) zooming = requestAnimationFrame(step); else { zooming = 0; zoomGoal = 0; }
      };
      zooming = requestAnimationFrame(step);
    };

    // ---- pointer, wheel and keyboard
    const toSvg = (e) => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * h]; };
    const hintEl = el("div", { class: "map-hint", hidden: true });
    let hintTimer = 0;
    const pts = new Map();
    let moved = 0, last = null, pinch0 = null, vel = [0, 0], lastT = 0, wheelArmed = false;
    // On the globe, only a press on the globe itself (or just round its edge) turns it; empty space around it does not.
    const offGlobe = (p) => !flat && Math.hypot(p[0] - cx, p[1] - gy) > R * 1.06;
    svg.addEventListener("pointermove", (e) => { if (!pts.size) svg.classList.toggle("off-globe", offGlobe(toSvg(e))); });
    svg.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (!pts.size && offGlobe(toSvg(e))) return;
      user(); wheelArmed = true;
      pts.set(e.pointerId, toSvg(e));
      moved = 0; last = toSvg(e); vel = [0, 0]; lastT = e.timeStamp;
      if (pts.size === 2) pinch0 = pinchOf();
    });
    // Two fingers: how far apart they are and the point midway between them.
    const pinchOf = () => { const [a, b] = [...pts.values()]; return { d: Math.max(8, Math.hypot(a[0] - b[0], a[1] - b[1])), x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
    // Touch. A finger that starts on the map moves the map in every direction. The page keeps a clearly vertical
    // swipe (except in full view), so a phone can always scroll past the map, zoomed in or not.
    let touch0 = null, touchOwn = null;
    svg.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { touch0 = [e.touches[0].clientX, e.touches[0].clientY]; touchOwn = null; } }, { passive: true });
    svg.addEventListener("touchmove", (e) => {
      if (!pts.size) return;
      if (e.touches.length > 1) touchOwn = true;
      else if (touchOwn === null) {
        const t = e.touches[0], ax = touch0 ? Math.abs(t.clientX - touch0[0]) : 1, ay = touch0 ? Math.abs(t.clientY - touch0[1]) : 0;
        // One rule at every zoom: a straight up-or-down swipe belongs to the page, anything else to the map
        // (which then moves freely, up and down included). Full view has no page behind it, so the map takes all.
        touchOwn = isFull() || ay <= ax * (flat && view.k <= kFloor * 1.03 ? 1 : 1.8);
      }
      if (touchOwn && e.cancelable) e.preventDefault();
    }, { passive: false });
    svg.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return;
      const p = toSvg(e);
      pts.set(e.pointerId, p);
      if (pts.size === 2 && pinch0) {
        // The place between the fingers stays between them: the map zooms about that point and follows it.
        const now = pinchOf();
        nudge(now.x - pinch0.x, now.y - pinch0.y);
        zoomAt(now.d / pinch0.d, now.x, now.y);
        pinch0 = now; vel = [0, 0];
        moved += 10; moving(); invalidate();
        return;
      }
      const dx = p[0] - last[0], dy = p[1] - last[1];
      moved += Math.abs(dx) + Math.abs(dy);
      // Take over the pointer only once a drag has clearly begun, so plain clicks still reach dots and lines.
      if (moved > 5 && !svg.classList.contains("is-dragging")) { svg.classList.add("is-dragging"); try { svg.setPointerCapture(e.pointerId); } catch {} }
      const dt = Math.max(1, e.timeStamp - lastT);
      nudge(dx, dy);
      // Blend the velocity over the last few events, so a flick is judged on the whole gesture, not one jittery sample.
      const w = Math.min(1, dt / 40);
      vel = [vel[0] + (dx / dt - vel[0]) * w, vel[1] + (dy / dt - vel[1]) * w]; lastT = e.timeStamp; last = p;
      if (moved > 5) moving();
      invalidate();
    });
    const release = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch0 = null;
      if (pts.size === 1) { last = [...pts.values()][0]; lastT = e.timeStamp; vel = [0, 0]; }
      if (pts.size) return;
      svg.classList.remove("is-dragging");
      // A flick keeps the map moving for a moment.
      if (e.type !== "pointerup" || e.timeStamp - lastT > 100 || Math.hypot(vel[0], vel[1]) < 0.08 || reducedMotion()) return;
      const me = flight;
      let prev = performance.now();
      const step = (now) => {
        if (me !== flight || !svg.isConnected) return;
        const dt = Math.min(50, now - prev); prev = now;
        nudge(vel[0] * dt, vel[1] * dt);
        // Friction by time, not by frame, so the glide feels the same at any refresh rate.
        const f = Math.exp(-dt / 320);
        vel = [vel[0] * f, vel[1] * f];
        moving(); draw();
        if (Math.hypot(vel[0], vel[1]) > 0.004) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    };
    svg.addEventListener("pointerup", release);
    svg.addEventListener("pointercancel", release);
    svg.addEventListener("pointerenter", () => { hover = true; });
    // Scroll-zoom stays on only while the pointer is over the map, so page scrolling is not taken over later.
    svg.addEventListener("pointerleave", () => { hover = false; wheelArmed = false; });
    svg.addEventListener("wheel", (e) => {
      if (!(wheelArmed || e.ctrlKey || e.metaKey)) {
        hintEl.hidden = false; clearTimeout(hintTimer); hintTimer = setTimeout(() => { hintEl.hidden = true; }, 1800);
        return;
      }
      e.preventDefault();
      if (!zooming) user();
      // Pixel, line and page deltas are scaled to about the same step.
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 120 : 1;
      zoomGoal += -e.deltaY * unit * (e.ctrlKey ? 0.01 : 0.0022);
      zoomGoal = Math.max(-1.2, Math.min(1.2, zoomGoal));
      zoomAnchor = toSvg(e);
      glideZoom();
    }, { passive: false });
    svg.addEventListener("dblclick", (e) => {
      const [px, py] = toSvg(e);
      const geo = flat ? flatProj.invert([px, py]) : Math.hypot(px - cx, py - gy) < R ? proj.invert([px, py]) : null;
      if (geo && isFinite(geo[0]) && isFinite(geo[1])) { user(); flyTo({ lon: geo[0], lat: geo[1], k: view.k * 1.8 }, 450); }
    });
    svg.addEventListener("keydown", (e) => {
      const turn = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (turn) { e.preventDefault(); user(); flyTo({ lon: view.lon + (turn[0] * 14) / view.k, lat: view.lat + (turn[1] * 14) / view.k, k: view.k }, 200); }
      else if (e.key === "+" || e.key === "=") { e.preventDefault(); user(); zoomBy(1.5); }
      else if (e.key === "-" || e.key === "_") { e.preventDefault(); user(); zoomBy(1 / 1.5); }
      else if (e.key === "0") { user(); api.reset(); }
    });

    // ---- 3D / 2D switch. One setting for the whole site; every map on the page follows it.
    const modeBtns = [["globe", "3D", "3D globe"], ["flat", "2D", "Flat 2D map"]].map(([mode, text, title]) =>
      el("button", { type: "button", class: "seg-btn", title, "aria-label": title, "data-mode": mode, onclick: () => setMapMode(mode) }, text));
    const applyMode = (mode) => {
      stopMotion();
      flat = mode === "flat";
      path.projection(flat ? flatProj : proj);
      sizeFrame();
      svg.classList.toggle("is-flat", flat); stage.classList.toggle("is-flat", flat);
      svg.setAttribute("aria-label", `${label} ${flat ? "Drag to move it" : "Drag to turn it"}, or use the arrow keys; plus and minus zoom.`);
      hintEl.textContent = `${flat ? "Drag to move the map" : "Drag to turn the globe"}. Click it, or hold ⌘/Ctrl, to zoom with scroll.`;
      for (const b of modeBtns) b.setAttribute("aria-pressed", String(b.dataset.mode === mode));
      // Carry the place being looked at across: the middle of the flat map is where the globe was facing.
      if (flat) fv.y = flatY(view.lat);
      clampView();
    };

    const api = {
      svg, view, over, top, W, unit: () => unit, draw, invalidate, point, arcSamples, arcPath, flyTo, fitPoints, spin, featureAt,
      get H() { return h; },
      get flat() { return flat; },
      onDraw: (fn) => drawFns.push(fn),
      onSettle: (fn) => settleFns.push(fn),
      // Recolour one country (by its ISO number) or outline one (by its `fills` id); both redraw on the next frame.
      setFill: (iso, fill) => { const sh = byIso.get(iso); if (sh && sh.fill !== (fill || null)) { sh.fill = fill || null; invalidate(); } },
      // Countries whose name the caller already shows (by ISO number) get no canvas label.
      skipLabels: (isos) => { skipLabels = new Set(isos); invalidate(); },
      setOutline: (id) => { const sh = id ? shapes.find((x) => x.id === id) : null; if (sh !== outlined) { outlined = sh || null; invalidate(); } },
      wasDrag: () => moved > 5,
      zoomIn: () => { user(); zoomBy(1.6); },
      zoomOut: () => { user(); zoomBy(1 / 1.6); },
      reset: () => { user(); if (home) home(api); else flyTo(view0, 600); },
      // Switch style and frame the same subject again, since "zoomed to fit" differs between the two.
      setMode: (mode) => { if ((mode === "flat") === flat) return; applyMode(mode); if (home) home(api); else flyTo(view0, 0); },
    };
    // Full view: the browser's full-screen mode where it exists, otherwise a fixed overlay. Escape leaves either.
    const isFull = () => document.fullscreenElement === stage || stage.classList.contains("is-max");
    // The frame's height: the globe's own, or for the flat map its natural band, stretched to fill the screen in full view.
    const sizeFrame = () => {
      h = flat ? (isFull() ? Math.max(HF, Math.round((W * window.innerHeight) / Math.max(1, window.innerWidth))) : HF) : H;
      if (!flat && isFull()) {
        // The globe's frame takes the shape of the room the screen leaves it, so it fills an upright screen too.
        const cs = getComputedStyle(stage), px = (v) => parseFloat(v) || 0;
        const aw = stage.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight), ah = stage.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
        if (aw > 50 && ah > 50) h = Math.max(Math.round(W * 0.45), Math.min(Math.round(W * 2.4), Math.round((W * ah) / aw)));
      }
      gy = h / 2; R0 = Math.min(W, flat ? H : h) / 2 - pad;
      proj.translate([cx, gy]).clipExtent([[-2, -2], [W + 2, h + 2]]);
      flatProj.clipExtent([[-2, -2], [W + 2, h + 2]]);
      svg.setAttribute("viewBox", `0 0 ${W} ${h}`);
      stage.style.setProperty("--ar", `${W}/${h}`);
      kFloor = flat && isFull() ? Math.max(minK, h / HF) : minK;
      if (flat) clampView();
    };
    // The drawing is stretched or shrunk to fit its column (and stretched again in full view), so lines, dots and
    // names are scaled by `unit` to stay the same size on screen at every width.
    let unit = 1;
    const sizeUnit = () => {
      const shown = isFull() ? Math.min(window.innerWidth, (window.innerHeight * W) / h) : svg.getBoundingClientRect().width;
      unit = shown ? Math.max(0.4, Math.min(2.2, W / shown)) * (shown < 480 ? 0.88 : 1) : 1; // names a little smaller on phone-width maps
      stage.style.setProperty("--u", unit.toFixed(3));
    };
    // Window and document listeners are dropped once the map has left the page (every visit builds a new one).
    const gone = () => { if (!api.seen || svg.isConnected) return false; api.dispose(); return true; };
    const onResize = () => { if (gone()) return; if (isFull() && svg.isConnected) { sizeFrame(); sizeUnit(); invalidate(); } };
    window.addEventListener("resize", onResize);
    const syncFull = () => {
      if (gone()) return;
      const on = isFull();
      fullBtn.setAttribute("aria-label", on ? "Exit full view" : "Full view"); fullBtn.title = on ? "Exit full view" : "Full view"; fullBtn.replaceChildren(icon(on ? "exit" : "full"));
      // Only the full-screen element is shown, so the shared tooltip moves inside it while the map is in full view.
      if (on) stage.append(tip); else if (tip.parentNode === stage) document.body.append(tip);
      sizeFrame(); sizeUnit(); invalidate();
    };
    const overlay = (on) => { stage.classList.toggle("is-max", on); syncFull(); };
    api.toggleFull = () => {
      if (document.fullscreenElement === stage) document.exitFullscreen();
      else if (stage.classList.contains("is-max")) overlay(false);
      else if (stage.requestFullscreen) stage.requestFullscreen().then(syncFull, () => overlay(true));
      else overlay(true);
    };
    const fullBtn = el("button", { type: "button", class: "zoom-full", "aria-label": "Full view", title: "Full view", onclick: () => api.toggleFull() }, icon("full"));
    document.addEventListener("fullscreenchange", syncFull);
    api.dispose = () => { window.removeEventListener("resize", onResize); document.removeEventListener("fullscreenchange", syncFull); };
    stage.addEventListener("keydown", (e) => { if (e.key === "Escape" && stage.classList.contains("is-max")) overlay(false); });
    const ctrl = zoomControls(api);
    ctrl.append(fullBtn);
    // Zoom buttons with the 3D/2D switch stacked beneath them, in the map's top right corner.
    stage.append(el("div", { class: "map-ctrls" }, ctrl, ...(modeSwitch ? [el("div", { class: "map-mode", role: "group", "aria-label": "Map style" }, modeBtns)] : [])), hintEl);
    api.node = stage;
    // A flat-only map (the timeline) never joins the shared 3D/2D setting.
    applyMode(flatOnly ? "flat" : MAP_MODE);
    if (!flatOnly) MAPS.add(api);
    return api;
  }
  // Finds room for a name beside a dot: tries eight positions around it and takes the first that covers no other
  // name or dot and stays inside the frame. `dots` are {x, y} in the same coordinates; `placed` collects the boxes already used.
  function labelSpot(x, y, w, placed, dots, frame) {
    const h = 14;
    const clash = (b) => b.x < 2 || b.y < 2 || b.x + b.w > frame.W - 2 || b.y + b.h > frame.H - 2 || placed.some((p) => b.x < p.x + p.w && b.x + b.w > p.x && b.y < p.y + p.h && b.y + b.h > p.y) ||
      dots.some((o) => o.x > b.x - 4 && o.x < b.x + b.w + 4 && o.y > b.y - 4 && o.y < b.y + b.h + 4);
    for (const [ox, oy] of [[10, -7], [-10 - w, -7], [-w / 2, -22], [-w / 2, 9], [10, -20], [10, 6], [-10 - w, -20], [-10 - w, 6]]) {
      const b = { x: x + ox, y: y + oy, w, h };
      if (!clash(b)) { placed.push(b); return b; }
    }
    return null;
  }
  // Map control icons: simple strokes drawn at the button's size, so they stay crisp and readable.
  const ICONS = {
    plus: "M10 4v12M4 10h12",
    minus: "M4 10h12",
    reset: "M15.5 10a5.5 5.5 0 1 1-1.6-3.9M15.5 3.5v3.3h-3.3",
    full: "M11.5 4h4.5v4.5M8.5 16H4v-4.5M16 4l-5 5M4 16l5-5",
    exit: "M9 4v5H4M11 16v-5h5M9 9L4 4M11 11l5 5",
    search: "M8.5 14.5a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM13 13l4.5 4.5",
  };
  const icon = (name) => s("svg", { viewBox: "0 0 20 20", width: 20, height: 20, fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }, s("path", { d: ICONS[name] }));
  function zoomControls(zoom) {
    return el("div", { class: "zoom-ctrl", role: "group", "aria-label": "Map zoom" },
      el("button", { type: "button", "aria-label": "Zoom in", title: "Zoom in", onclick: () => zoom.zoomIn() }, icon("plus")),
      el("button", { type: "button", "aria-label": "Zoom out", title: "Zoom out", onclick: () => zoom.zoomOut() }, icon("minus")),
      el("button", { type: "button", "aria-label": "Reset view", title: "Reset view", class: "zoom-reset", onclick: () => zoom.reset() }, icon("reset")));
  }

  function worldMap() {
    const box = el("div", {});
    // Shaded by the readiness rank (a blue scale) or by one field of the governance model (one colour per value).
    const field = fieldOf(state.colorBy), metric = METRICS.rank;
    const shown = filtered();
    const isoMap = new Map(N.map((n) => [n.isoN, n]));
    const colorFor = (n) => { if (field) return codeOf(n, field.key).color; const t = metric.t(n); return t == null ? "var(--na)" : rampAt(t); };
    const sq = narrowScreen(), W = sq ? 420 : 960, H = sq ? 420 : 560;
    const HOME = { lon: 18, lat: 24, k: 1 };
    const regional = state.region !== "All";
    // "Home" is the whole world (the globe facing Europe and Africa), or the chosen region filling the frame.
    const goHome = (g, ms) => (regional ? g.fitPoints(shown.map((n) => n.geo), { ms, padPx: sq ? 44 : 80, maxK: 6 }) : g.flyTo(HOME, ms));
    const globe = createGlobe({ W, H, maxK: 14, labels: false, view0: state.mapView || HOME, home: (g) => goHome(g, 600), onUser: () => { state.globeTouched = true; },
      label: `Map of the ${shown.length} nations, coloured by ${field ? field.label.toLowerCase() : metric.label}.`,
      fills: (f) => { const n = isoMap.get(f.id); return n && inRegion(n) ? { fill: colorFor(n), id: n.id } : null; } });
    if (!globe) {
      box.append(el("p", { class: "muted" }, "Map libraries failed to load."));
      return box;
    }

    // A dot at every capital, in screen space so it keeps its size while zooming; tiny states stay visible.
    let hovered = null;
    const markers = shown.map((n) => {
      const g = s("g", { class: "map-marker", tabindex: "0", role: "link", "aria-label": field ? `${n.name}: ${codeOf(n, field.key).label}` : `${n.name}: readiness rank ${rankText(n)}` });
      const dot = s("circle", { r: 4 }), text = s("text", { class: "map-label" }, shortName(n));
      dot.style.fill = colorFor(n);
      g.append(dot, text);
      g.addEventListener("focus", (e) => { setHover(n.id); showTip(e, nationTip(n)); });
      g.addEventListener("blur", () => { setHover(null); hideTip(); });
      g.addEventListener("keydown", (e) => { if (e.key === "Enter") go(n.id); });
      globe.top.append(g);
      return { n, g, dot, text, w: shortName(n).length * 7.2 + 4, on: false, x: 0, y: 0 };
    });
    globe.onDraw(() => {
      const vis = [];
      for (const m of markers) {
        const p = globe.point(m.n.geo);
        m.on = p.z > 0.03 && p.x > -20 && p.x < W + 20 && p.y > -20 && p.y < globe.H + 20;
        m.g.style.display = m.on ? "" : "none";
        if (!m.on) continue;
        m.x = p.x; m.y = p.y;
        m.dot.setAttribute("cx", p.x); m.dot.setAttribute("cy", p.y);
        m.g.style.opacity = Math.min(1, 0.3 + p.z * 2.4); // fades as it nears the edge
        vis.push(m);
      }
      // Names appear once a region is chosen or the view is close, wherever one fits without covering a dot.
      const labels = regional || globe.view.k >= 2.2;
      const placed = [];
      for (const m of vis) {
        const spot = labels ? labelSpot(m.x, m.y, m.w, placed, vis, globe) : null;
        m.text.style.display = spot ? "" : "none";
        if (spot) { m.text.setAttribute("x", spot.x + 2); m.text.setAttribute("y", spot.y + 11); }
      }
      // Remember the view, so coming back to this page (or switching theme) does not reset it.
      state.mapView = { ...globe.view }; state.mapRegion = state.region;
    });
    function setHover(id) {
      if (hovered === id) return;
      hovered = id;
      for (const m of markers) m.g.classList.toggle("is-hover", m.n.id === id);
      globe.setOutline(id);
    }
    // The nation under the pointer: the nearest dot within reach, otherwise the country shape.
    const pick = (e) => {
      const r = globe.svg.getBoundingClientRect(), sx = W / r.width;
      const px = (e.clientX - r.left) * sx, py = (e.clientY - r.top) * sx;
      let best = null, reach = 14;
      for (const m of markers) if (m.on) { const d = Math.hypot(m.x - px, m.y - py); if (d < reach) { reach = d; best = m.n; } }
      if (best) return best;
      const id = globe.featureAt(px, py);
      return id ? byId(id) : null;
    };
    globe.svg.addEventListener("pointermove", (e) => {
      if (globe.svg.classList.contains("is-dragging")) { hideTip(); return; }
      const n = pick(e);
      setHover(n ? n.id : null);
      globe.svg.style.cursor = n ? "pointer" : "";
      if (n) showTip(e, nationTip(n)); else hideTip();
    });
    globe.svg.addEventListener("pointerleave", () => { setHover(null); hideTip(); });
    globe.svg.addEventListener("click", (e) => { if (globe.wasDrag()) return; const n = pick(e); if (n) go(n.id); });

    // First visit: face home. Same region as last time: leave the view alone. New region: fly to it.
    // Until the globe is first dragged, zoomed or clicked, it turns slowly.
    if (!state.mapView) goHome(globe, 0);
    else if (state.mapRegion === state.region) globe.draw();
    else { globe.draw(); goHome(globe, 900); }
    if (!state.globeTouched && !regional && (!state.mapRegion || state.mapRegion === state.region)) globe.spin(1.5);

    const legend = el("div", { class: "legend map-legend" },
      field
        ? field.values.map((val) => { const k = shown.filter((n) => codeOf(n, field.key).v === val.v).length; const gloss = (MODEL_GLOSS[field.key] || {})[val.v];
            return k ? el("span", { class: "lg-item", title: val.def }, swatch(val.color), el("span", {}, el("span", { class: "lg-label" }, `${val.label} · ${k}`), gloss ? el("span", { class: "lg-gloss" }, gloss) : null)) : null; })
        : [el("span", { class: "ramp-key" },
            `${metric.loLabel} ${metric.lo}`,
            el("span", { class: "ramp" }, [0.05, 0.3, 0.55, 0.8, 1].map((t) => el("i", { style: `background:${rampAt(t)}` }))),
            `${metric.hi} ${metric.hiLabel}`),
          shown.some((n) => !n.oxford) ? el("span", {}, el("i", { style: "background:var(--na)" }), "Not ranked") : null],
      el("span", {}, el("i", { style: "background:var(--land)" }), "Not covered"));
    box.append(
      el("div", { class: "map-head" }, field ? el("span", { class: "muted small" }, `${field.label}: ${field.q}`) : el("span", {}), legend),
      globe.node);
    const order = (n) => field.values.findIndex((val) => val.v === codeOf(n, field.key).v);
    box.append(el("div", { class: "chart-foot" },
      tableToggle(box, () => (field
        ? table(["Nation", "Region", field.label], [...shown].sort((a, b) => order(a) - order(b) || a.name.localeCompare(b.name)).map((n) => [el("a", { href: href(`#${n.id}`) }, n.name), n.group, codeChip(codeOf(n, field.key))]))
        : table(["Nation", "Region", "Readiness rank"], [...shown].sort(byRank).map((n) => [el("a", { href: href(`#${n.id}`) }, n.name), n.group, rankText(n)]), [2]))),
      el("span", { class: "muted small" }, "· Source:"),
      field ? el("span", { class: "muted small" }, "Archipelago coding of the sourced facts on each nation's page. Rules in ", el("a", { href: "#method" }, "Method"), ".") : sourceChips([S[metric.source]])));
    return box;
  }

  // ---------------------------------------------------------------- charts
  function pillarBars(n) {
    const med = PILLARS.map((_, i) => median(N.filter((x) => x.oxford).map((x) => x.oxford.scores[i])));
    // Drawn narrower on a phone, so its labels are not shrunk to fit.
    const sq = narrowScreen(), labelW = sq ? 150 : 190, plotW = sq ? 170 : 440, rowH = 36, barH = 20, T = 6, B = 24;
    const W = labelW + plotW + 60, H = T + PILLARS.length * rowH + B;
    const x = (v) => labelW + (v / 100) * plotW;
    const svg = s("svg", { viewBox: `0 0 ${W} ${H}`, width: W, role: "img", "aria-label": `${n.name} Oxford Insights pillar scores versus the median of the nations here` });
    for (let t = 0; t <= 100; t += 25) {
      svg.append(s("line", { x1: x(t), x2: x(t), y1: T, y2: H - B, class: t === 0 ? "axis" : "grid" }));
      svg.append(s("text", { x: x(t), y: H - 6, "text-anchor": "middle", class: "t-muted" }, String(t)));
    }
    PILLARS.forEach((p, i) => {
      const v = n.oxford.scores[i];
      const y = T + i * rowH + (rowH - barH) / 2;
      const w = Math.max(x(v) - x(0), 2);
      svg.append(s("text", { x: 0, y: y + barH / 2 + 4, class: "t-ink" }, p));
      svg.append(s("rect", { x: x(0), y, width: w, height: barH, fill: "var(--series-1)" }));
      svg.append(s("line", { x1: x(med[i]), x2: x(med[i]), y1: y - 4, y2: y + barH + 4, stroke: "var(--ink)", "stroke-width": 2, "stroke-linecap": "round" }));
      svg.append(s("text", { x: Math.max(x(v), x(med[i])) + 8, y: y + barH / 2 + 4, class: "t-ink", style: "font-variant-numeric:tabular-nums" }, v.toFixed(1)));
      const hit = s("rect", { x: x(0), y: y - 6, width: plotW + 40, height: barH + 12, class: "hit" });
      hoverable(hit, () => [
        el("div", { class: "tv" }, v.toFixed(2)),
        el("div", { class: "tl" }, `${n.name} · ${p}`),
        el("div", { class: "tl small" }, `Median of all ${N.length}: ${med[i].toFixed(2)} · Difference: ${(v - med[i] >= 0 ? "+" : "") + (v - med[i]).toFixed(1)}`),
      ]);
      svg.append(hit);
    });
    const box = el("div", {},
      el("div", { class: "legend" },
        el("span", {}, el("i", { style: "background:var(--series-1)" }), n.name),
        el("span", {}, el("i", { style: "background:var(--ink);width:2px;height:12px" }), `Median of all ${N.length} nations`)),
      el("div", { class: "chart" }, svg));
    box.append(el("div", { class: "chart-foot" },
      tableToggle(box, () => table(["Pillar", n.name, "Median"], PILLARS.map((p, i) => [p, n.oxford.scores[i].toFixed(2), med[i].toFixed(2)]), [1, 2])),
      el("span", { class: "muted small" }, " · Source:"), sourceChips([S.oxford])));
    return box;
  }

  // A small map in a nation's header: the globe turned to face it, or the flat map zoomed to its region,
  // with the nation filled and ringed. It follows the 3D/2D choice made on the larger maps.
  // The country page opens on a wide flat map of the country's surroundings; the summary card overlaps its lower edge.
  function locatorMap(n) {
    const frame = (g, ms) => g.flyTo({ lon: n.geo[0], lat: n.geo[1] - 8, k: 3.4 }, ms);
    const sq = narrowScreen(); // a squarer strip on a phone, so the country is not lost behind the card
    const globe = createGlobe({ W: sq ? 640 : 1180, H: sq ? 330 : 340, flatH: sq ? 330 : 340, pad: 0, maxK: 16, cls: "locator-globe", modeSwitch: false, flatOnly: true, labels: false,
      view0: { lon: n.geo[0], lat: n.geo[1] - 8, k: 3.4 }, home: (g) => frame(g, 400),
      label: `Map showing where ${n.name} is.`, fills: (f) => (f.id === n.isoN ? { fill: "@home" } : null) });
    if (!globe) return null;
    const ring = s("circle", { class: "loc-ring", r: 11 }), dot = s("circle", { class: "loc-dot", r: 4.5 });
    globe.top.append(ring, dot);
    globe.onDraw(() => {
      const p = globe.point(n.geo);
      for (const c of [ring, dot]) { c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.style.display = p.z > 0 ? "" : "none"; }
    });
    frame(globe, 0);
    return el("div", { class: "locator" }, globe.node);
  }

  // ---------------------------------------------------------------- shared blocks
  const allClaims = () => N.flatMap((n) => [...n.facts, ...n.news]);
  // Newest first. Undated-precision items ("2025") sort as the start of that year.
  const byDateDesc = (a, b) => (dateValue(b.date) ?? 0) - (dateValue(a.date) ?? 0);
  const RECENT_FROM = 2024; // the user's focus: developments after 2023
  const isRecent = (x) => (dateValue(x.date) ?? 0) >= RECENT_FROM;
  // The opening of every page: a small label, the title, and a sentence or two of introduction.
  // The tab already names the page, so the heading carries no label above it.
  function pageHead(kicker, title, lede) {
    // With no title, the page name stays as a heading for screen readers only.
    if (!title) return el("h1", { class: "sr-only" }, kicker);
    return el("header", { class: "page-head" }, el("h1", {}, title), lede ? el("p", { class: "lede" }, lede) : null);
  }
  // The preview image one of a news item's sources publishes for link previews (data/news-images.js). It is
  // loaded from that site and never copied here; the picture links back to that page.
  // `used` holds the pictures already shown in the same list, so one picture never appears on two cards.
  function newsImage(item, used) {
    const map = D.images || {};
    for (const src of item.sources) {
      const url = map[src.u];
      if (url && !(used && used.has(url))) { if (used) used.add(url); return { url, src }; }
    }
    return null;
  }
  // A news item as a card: picture (or plain text when no source has one), who and when, headline,
  // summary, sources and the save / review buttons. `lead` lays it out wide for the top story.
  // `paper` sets it for the News page: country name without a flag, the summary cut to fit its place on the page
  // (no "Read more"), and, below the lead, the source links folded under the source count.
  function newsCard(item, n, { why, lead, showCountry = true, used, paper } = {}) {
    // Items without a picture are set as plain text, with no placeholder box.
    const img = newsImage(item, used);
    let picBox = null;
    if (img) {
      const pic = el("img", { src: img.url, alt: "", loading: lead ? "eager" : "lazy", decoding: "async", referrerpolicy: "no-referrer" });
      // The picture links to the page it came from, so no separate credit line is shown.
      picBox = el("div", { class: "nw-pic" }, el("a", { class: "nw-media", href: img.src.u, target: "_blank", rel: "noopener noreferrer", tabindex: "-1", "aria-hidden": "true" }, pic));
      // A picture that fails to load, or a thumbnail too small to show sharply, is dropped and the item reads as text.
      const drop = () => { picBox.remove(); card.classList.add("no-pic"); card.dispatchEvent(new CustomEvent("nw-nopic", { bubbles: true })); };
      pic.addEventListener("error", drop);
      pic.addEventListener("load", () => { if (pic.naturalWidth && pic.naturalWidth < (lead ? 480 : 300)) drop(); });
    }
    let sum, note = null, more = null;
    if (paper) {
      sum = el("p", { class: "nw-sum" }, item.summary);
      if (lead && item.note) note = el("p", { class: "nw-note" }, item.note);
    } else {
      // Grid cards show the first few lines so a row of cards stays level; "Read more" opens the rest and the note.
      const long = !lead && (item.summary.length > 190 || !!item.note);
      sum = el("p", { class: "nw-sum" + (long ? " is-clamped" : "") }, item.summary);
      note = item.note ? el("p", { class: "note", hidden: long }, item.note) : null;
      more = long ? el("button", { type: "button", class: "nw-read", "aria-expanded": "false", onclick: () => {
        const open = more.getAttribute("aria-expanded") !== "true";
        more.setAttribute("aria-expanded", String(open)); more.textContent = open ? "Show less" : "Read more";
        sum.classList.toggle("is-clamped", !open); if (note) note.hidden = !open;
      } }, "Read more") : null;
    }
    // On the News page every item but the lead shows its source count; the links open beneath it.
    const sources = paper && !lead
      ? el("details", { class: "nw-srcs" },
          el("summary", { title: "Show the sources" }, badge(item.level, item.sources.length)),
          el("div", { class: "nw-src-list" }, sourceChips(item.sources)))
      : el("div", { class: "fact-meta" }, badge(item.level, item.sources.length), sourceChips(item.sources));
    const who = paper ? n.name : `${n.flag} ${n.name}`;
    const text = el("div", { class: "nw-text" },
      el("div", { class: "nw-meta" }, showCountry ? [el("a", { href: `#${n.id}` }, who), el("span", { "aria-hidden": "true" }, "·")] : null, el("time", {}, fmtDate(item.date))),
      // The headline opens the article itself (the first source listed).
      el(lead ? "h2" : "h3", { class: "nw-title" }, el("a", { href: item.sources[0].u, target: "_blank", rel: "noopener noreferrer" }, item.title)),
      sum,
      why && why.length ? el("p", { class: "news-why" }, why.join(" · ")) : null,
      note, more,
      el("div", { class: "nw-foot" }, sources, itemActions(newsKey(item, n), newsSnap(item, n))));
    const card = el("article", { class: "nw-card" + (lead ? " nw-lead" : "") + (picBox ? "" : " no-pic") }, picBox, text);
    return card;
  }
  // Sets the News page like a front page. The top of the news: the lead story, and beside it the second story over an
  // "In brief" column of text-only items set as headlines. Under it a strip of three pictures, the first widest, all
  // cropped to one height. Then the rest of the news runs as a denser river (see newsRows).
  // `flow` carries the river's state so "Show more" can continue it.
  function newsPaper(lead, cards, railN = 4, flow = {}) {
    const plain = (c) => c.classList.contains("no-pic");
    const label = (t) => el("h2", { class: "nw-label" }, t);
    const pics = cards.filter((c) => !plain(c)), briefs = cards.filter(plain);
    const second = pics.splice(0, 1), rail = briefs.splice(0, railN);
    const strip = pics.length >= 4 ? pics.splice(0, 3) : [];
    const out = [];
    // A region with few text-only stories tops "In brief" up with picture stories, shown there without the picture.
    if (rail.length < railN) rail.push(...pics.splice(0, Math.min(railN - rail.length, Math.max(0, pics.length - 3))));
    const side = second.length || rail.length ? el("div", { class: "nw-side" }, second,
      rail.length ? el("section", { class: "nw-rail", "aria-label": "In brief" }, label("In brief"), el("div", { class: "nw-rail-list" }, rail)) : null) : null;
    out.push(el("div", { class: "nw-top" + (side ? "" : " no-rail") }, lead, side));
    if (strip.length) out.push(el("div", { class: "nw-strip" }, strip));
    const placed = new Set([...second, ...rail, ...strip]);
    const rest = cards.filter((c) => !placed.has(c));
    if (rest.length) out.push(label("More news"), ...newsRows(rest, flow));
    return out;
  }
  // The river: stories two to a line with a small square picture beside the headline, in ranked order. Every eighth
  // story or so, the next one with a picture opens out across the page as a feature, its side alternating.
  // "Show more" calls this again with the same `flow`: new stories fill the river's last line and continue below,
  // so nothing already shown moves.
  function newsRows(list, flow) {
    const RUN = 8, out = [];
    for (const c of list) {
      if ((flow.n || 0) >= RUN && flow.n % 2 === 0 && !c.classList.contains("no-pic")) {
        out.push(el("div", { class: "nw-feature" + (flow.flip ? " is-flip" : "") }, c));
        flow.flip = !flow.flip; flow.n = 0; flow.chunk = null;
        continue;
      }
      if (!flow.chunk) { flow.chunk = el("div", { class: "nw-river" }); out.push(flow.chunk); }
      flow.chunk.append(c); flow.n = (flow.n || 0) + 1;
    }
    return out;
  }
  function sectionHead(title, sub) {
    return el("div", { class: "section-head" }, el("h2", {}, title), sub ? el("p", {}, sub) : null);
  }
  function regionFilter(onChange) {
    const row = el("div", { class: "filters", role: "group", "aria-label": "Filter by region" });
    const draw = () => row.replaceChildren(...["All", ...GROUPS].map((g) => {
      return el("button", { class: "chip-btn", type: "button", "aria-pressed": String(state.region === g), onclick: () => { state.region = g; draw(); onChange(); } }, g === "All" ? "All nations" : g);
    }));
    draw();
    return row;
  }

  // Long rankings open on their top rows, with a toggle to reveal the rest.
  function expandable(build, total, { limit = 12, hint = "", noun = "nations" } = {}) {
    const box = el("div", { class: "expandable" });
    const collapsible = total > limit + 3;
    let open = !collapsible;
    const draw = () => {
      box.replaceChildren(build(open ? Infinity : limit));
      if (!collapsible) return;
      box.append(el("div", { class: "show-more-row" },
        el("button", { class: "show-more", type: "button", "aria-expanded": String(open), onclick: () => {
          open = !open; draw();
          if (!open) box.scrollIntoView({ block: "nearest" });
        } }, open ? "Show fewer" : `Show all ${total} ${noun}`)));
    };
    draw();
    return box;
  }

  // ---------------------------------------------------------------- views
  // One page for every country: a finder, the map, the comparison table, and how well sourced it all is.
  function renderNations() {
    // The map is not shaded by bloc.
    if (state.colorBy === "bloc") state.colorBy = "rank";
    // The Nations page has no region filter, so it always shows every nation.
    state.region = "All";

    // Finder: type a name or region; Enter opens the first match. With nothing typed, every country is listed by region.
    const search = el("input", { type: "search", class: "dir-search nations-search", placeholder: matchMedia("(max-width: 380px)").matches ? "Search countries…" : `Search ${N.length} countries…`, "aria-label": "Search countries" });
    const lists = el("div", { class: "nav-groups" });
    let browsing = false;
    const browse = el("button", { type: "button", class: "finder-browse", onclick: () => { browsing = !browsing; drawFinder(); } });
    // Matches are ranked: names that start with the text, then names that contain it, then regions that do.
    const score = (n, qq) => { const name = n.name.toLowerCase(); return name.startsWith(qq) ? 0 : name.includes(qq) ? 1 : n.region.toLowerCase().includes(qq) ? 2 : 3; };
    const drawFinder = () => {
      const qq = search.value.trim().toLowerCase();
      browse.textContent = browsing ? "Hide the list" : `Browse all ${N.filter(inRegion).length}`;
      browse.hidden = !!qq;
      // With nothing typed, only the search bar shows.
      lists.hidden = !qq && !browsing;
      if (lists.hidden) { lists.replaceChildren(); return; }
      if (qq) {
        const hits = N.filter((n) => inRegion(n) && score(n, qq) < 3).sort((x, y) => score(x, qq) - score(y, qq) || x.name.localeCompare(y.name));
        lists.replaceChildren(hits.length ? el("div", { class: "nav-group finder-hits" }, hits.map((n) => el("a", { href: `#${n.id}`, class: "nav-item" }, `${n.flag} ${n.name}`, el("span", { class: "muted small" }, ` · ${n.region}`))))
          : el("p", { class: "muted small" }, state.region !== "All" ? `No country in ${state.region} matches. ` : "No country matches.",
            state.region !== "All" ? el("button", { type: "button", class: "linklike", onclick: () => { const all = [...view.querySelectorAll(".chip-btn")].find((c) => c.textContent.startsWith("All nations")); if (all) all.click(); else state.region = "All"; drawFinder(); search.focus(); } }, "Search all regions") : null));
        return;
      }
      lists.replaceChildren(...GROUPS.map((g) => {
        const items = N.filter((n) => n.group === g && inRegion(n)).sort((x, y) => x.name.localeCompare(y.name));
        return items.length ? el("div", { class: "nav-group" }, el("div", { class: "nav-group-h" }, `${g} · ${items.length}`),
          items.map((n) => el("a", { href: `#${n.id}`, class: "nav-item" }, `${n.flag} ${n.name}`))) : null;
      }).filter(Boolean));
    };
    search.addEventListener("input", drawFinder);
    search.addEventListener("keydown", (e) => { if (e.key === "Enter") { const first = lists.querySelector(".nav-item"); if (first) first.click(); } });

    // Everything below the filter row re-renders against the chosen region.
    const body = el("div", {});
    const drawBody = () => {
      hideTip();
      drawFinder();
      // The map can be shaded by the readiness rank or by any field of the governance model.
      const mapSlot = el("div", {}), shadeRow = el("div", { class: "filters shade-by", role: "group", "aria-label": "Shade the map by" });
      const drawMap = () => {
        hideTip();
        shadeRow.replaceChildren(el("span", { class: "filter-label" }, "Shade by"), ...[["rank", "Readiness rank"], ...MODEL_FIELDS.filter((f) => f.key !== "bloc").map((f) => [f.key, f.label])].map(([k, t]) =>
          el("button", { class: "chip-btn small", type: "button", "aria-pressed": String(state.colorBy === k), onclick: () => { state.colorBy = k; drawMap(); } }, t)));
        mapSlot.replaceChildren(worldMap());
      };
      drawMap();
      body.replaceChildren(...[
        el("section", { class: "section" },
          el("div", { class: "card map-card" }, shadeRow,
            mapSlot,
            )),
      ]);
    };
    // Clicking elsewhere or pressing Escape closes the dropdown; the typed text stays.
    const finder = el("div", { class: "finder" }, el("label", { class: "finder-bar" }, icon("search"), search, browse), lists);
    const closeFinder = () => { if (lists.hidden) return; browsing = false; lists.hidden = true; browse.textContent = `Browse all ${N.filter(inRegion).length}`; };
    const outside = (e) => { if (!finder.isConnected) return document.removeEventListener("pointerdown", outside); if (!finder.contains(e.target)) closeFinder(); };
    document.addEventListener("pointerdown", outside);
    finder.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeFinder(); search.blur(); } });
    search.addEventListener("focus", () => { if (search.value.trim()) drawFinder(); });
    view.replaceChildren(
      pageHead("Nations"),
      finder,
      body);
    drawBody();
  }

  // The broader datasets this site draws on, linked at the source instead of re-plotted here: a reference list
  // with the publisher in the margin, the dataset and what it holds, and its latest report on the right.
  function dataSources() {
    const X = { target: "_blank", rel: "noopener noreferrer" };
    const row = (by, title, u, what, report) => el("li", {},
      el("span", { class: "mt-data-by" }, by),
      el("span", { class: "mt-data-main" }, el("a", { href: u, ...X }, title, " ↗"), el("span", {}, what)),
      report ? el("a", { class: "mt-data-pdf", href: report[1], ...X }, report[0], " ↗") : el("span", {}));
    return [
      el("h2", {}, "Where to find the wider data"),
      el("ul", { class: "mt-data" },
        row("Oxford Insights", "Government AI Readiness Index", S.oxford.u, `Readiness scores for ${OXFORD_TOTAL} governments.`, [`${OXFORD_YEAR} rankings`, S.oxford.u]),
        row("Microsoft", "AI Diffusion reports", "https://www.microsoft.com/en-us/corporate-responsibility/topics/ai-economy-institute/", "Share of working-age people using generative AI, by country, each quarter.", ["Q2 2026 report", S.msQ2.u]),
        row("Stanford HAI", "AI Index", "https://hai.stanford.edu/ai-index", "Yearly report on research, investment, talent and policy.", ["2026 report", S.aiIndex.u]),
        row("OECD", "OECD.AI Policy Observatory", "https://oecd.ai/en/", "National AI strategies and policy initiatives."),
        row("OECD", "Digital Economy Policy Platform", "https://depp.oecd.org/countries", "Country profiles of digital and AI policy."),
        row("World Bank", "World Development Indicators", "https://data.worldbank.org/", "Population, GDP per capita and internet use.")),
    ];
  }

  // ---- a nation's page, set as a briefing: the standfirst, where it stands, a dated record of what has happened
  // (facts and news in one timeline), and beside it the figures and documents a reader checks against.
  const EXT = { target: "_blank", rel: "noopener noreferrer" };
  // A section title on a nation page sits under a short rule in ink.
  const cpHead = (title, aside) => el("header", { class: "cp-h" }, el("h2", {}, title), aside ? el("p", {}, aside) : null);
  const railHead = (title) => el("h2", { class: "cp-rh" }, title);
  // A source line: how many independent sources agree, then each source as a plain link.
  const cpSources = (x) => el("div", { class: "cp-src" }, badge(x.level, x.sources.length), sourceChips(x.sources));
  const cpNote = (text) => (text ? el("p", { class: "cp-note" }, el("span", {}, "Note "), text) : null);

  // Where it stands: the coded governance model as three short verdicts. The full rule shows on hover, and "Why"
  // opens the facts and agreements each verdict rests on. Bloc is left out, as on the map.
  function standing(n) {
    if (!MODEL.codes[n.id]) return null;
    const cell = (f) => {
      const c = codeOf(n, f.key), gloss = (MODEL_GLOSS[f.key] || {})[c.v];
      // "Why" lists the sources the verdict rests on, each once; a membership with no source of its own shows its line.
      const seen = new Set(), items = [];
      for (const b of c.basis) {
        (b.sources || []).filter((x) => x && x.u && !seen.has(x.u)).forEach((x) => { seen.add(x.u); items.push(el("li", {}, el("a", { class: "src", href: x.u, ...EXT }, x.t || domain(x.u), " ↗"))); });
        if (!(b.sources || []).length && b.text) items.push(el("li", {}, b.text));
      }
      const basis = items.length ? el("ul", { class: "cp-basis", hidden: true }, items) : null;
      const why = basis ? el("button", { type: "button", class: "cp-why", "aria-expanded": "false", onclick: () => {
        basis.hidden = !basis.hidden; why.setAttribute("aria-expanded", String(!basis.hidden)); why.textContent = basis.hidden ? "Why" : "Hide";
      } }, "Why") : null;
      return el("div", { class: "cp-st" },
        el("dt", {}, f.label),
        el("dd", {},
          el("span", { class: "cp-st-v", title: c.def }, swatch(c.color), c.label),
          gloss ? el("span", { class: "cp-st-g" }, gloss) : null,
          why, basis));
    };
    return el("section", { class: "cp-stands", "aria-labelledby": "cp-stands-h" },
      el("h2", { class: "cp-rh", id: "cp-stands-h" }, "At a glance"),
      el("dl", { class: "cp-st-grid" }, MODEL_FIELDS.filter((f) => f.key !== "bloc").map(cell)));
  }

  // The figures box: one line per figure, each with its year and the source it comes from.
  function figure(label, value, sub, src) {
    return el("div", { class: "cp-fig" + (value === "—" ? " is-na" : "") },
      el("dt", {}, label),
      el("dd", { class: "cp-fig-v" }, value),
      el("dd", { class: "cp-fig-s" }, sub, " · ", el("a", { href: src.u, ...EXT, title: src.t }, domain(src.u), " ↗")));
  }
  function figures(n) {
    const ms = n.msAdoption, st = n.stats;
    const wb = "Not reported by the World Bank";
    return el("dl", { class: "cp-figs" },
      st.population ? figure("Population", compact(st.population.v), `${fmtInt(st.population.v)} in ${st.population.year}`, st.population.src || S.wbPop) : figure("Population", "—", wb, S.wbPop),
      st.gdpPerCapita ? figure("GDP per capita", `$${fmtInt(st.gdpPerCapita.v)}`, `Current US$, ${st.gdpPerCapita.year}`, S.wbGdp) : figure("GDP per capita", "—", wb, S.wbGdp),
      st.internet ? figure("Internet users", `${st.internet.v.toFixed(1)}%`, `Of population, ${st.internet.year}`, S.wbNet) : figure("Internet users", "—", wb, S.wbNet),
      n.oxford ? figure("AI readiness", `#${n.oxford.rank}`, `Of ${OXFORD_TOTAL}, Oxford Insights ${OXFORD_YEAR}`, S.oxford) : figure("AI readiness", "—", "Not in the Oxford Insights index", S.oxford),
      ms
        ? figure("Uses generative AI", `${(ms.q2_2026 ?? ms.h2_2025).toFixed(1)}%`,
          ms.regional ? `${ms.regionLabel || "West Africa"} regional estimate, ${ms.q2_2026 ? "Q2 2026" : "H2 2025"}` : ms.q2_2026 ? `Working-age, Q2 2026, world #${ms.rankLatest}` : "Working-age, H2 2025",
          ms.q2_2026 ? S.msQ2 : S.msH2)
        : figure("Uses generative AI", "—", "Not reported separately by Microsoft", S.msQ2));
  }

  // Key documents per nation (strategies, laws, official guidance), from data/documents.js.
  function keyDocuments(n) {
    const docs = (D.docs || {})[n.id] || [];
    // Nothing listed: the block is left out rather than shown empty.
    if (!docs.length) return null;
    return el("section", { class: "cp-docs" },
      railHead(docs.length > 1 ? "Key documents" : "Key document"),
      docs.map((d) => el("article", { class: "cp-doc" },
        el("p", { class: "cp-doc-k" }, [d.kind, d.year].filter(Boolean).join(", ")),
        el("a", { class: "cp-doc-t", href: d.u, ...EXT }, d.t, " ↗"),
        d.by ? el("p", { class: "cp-doc-by" }, d.by) : null,
        d.note ? el("p", { class: "cp-doc-note" }, d.note) : null,
        // Where the file is published, so readers can see its context.
        d.from ? el("p", { class: "cp-doc-from" }, "From ", el("a", { href: d.from.u, ...EXT }, d.from.t, " ↗")) : null,
        itemActions(docKey(d, n), docSnap(d, n)))));
  }

  // The day and month of a date, the year being shown by the group it sits in.
  const dayMonth = (d) => (/^\d{4}$/.test(d) ? "" : fmtDate(d).replace(/\s?\d{4}$/, ""));
  function factEntry(f, i) {
    return el("article", { class: "cp-item cp-fact", id: `fact-${i}` },
      f.topic ? el("p", { class: "cp-kind" }, f.topic) : null,
      el("p", { class: "cp-text" }, f.text),
      cpNote(f.note),
      el("div", { class: "cp-foot" }, cpSources(f)));
  }
  function newsEntry(item, n, used) {
    const img = newsImage(item, used);
    let pic = null;
    const art = el("article", { class: "cp-item cp-news" });
    if (img) {
      const im = el("img", { src: img.url, alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
      // The picture links to the page it came from. One that fails to load, or is too small to show sharply, is dropped.
      pic = el("a", { class: "cp-pic", href: img.src.u, ...EXT, tabindex: "-1", "aria-hidden": "true" }, im);
      const drop = () => { pic.remove(); art.classList.remove("has-pic"); };
      im.addEventListener("error", drop);
      im.addEventListener("load", () => { if (im.naturalWidth && im.naturalWidth < 200) drop(); });
      art.classList.add("has-pic");
    }
    art.append(
      el("div", { class: "cp-news-text" },
        el("p", { class: "cp-kind is-news" }, "In the news"),
        // The headline opens the article itself (the first source listed).
        el("h4", { class: "cp-hl" }, el("a", { href: item.sources[0].u, ...EXT }, item.title)),
        el("p", { class: "cp-sum" }, item.summary),
        cpNote(item.note),
        el("div", { class: "cp-foot" }, cpSources(item), itemActions(newsKey(item, n), newsSnap(item, n)))));
    if (pic) art.prepend(pic);
    return art;
  }
  // Facts and news in one dated record, newest first, grouped by year; entries on the same date share one date.
  // Topic filters narrow it; anything before 2024 waits behind "Earlier background".
  function timeline(n, target) {
    const entries = [...n.facts.map((x, i) => ({ x, i, topic: x.topic })), ...n.news.map((x) => ({ x, news: true, topic: "News" }))];
    const topics = ["All", ...TOPICS.filter((t) => n.facts.some((f) => f.topic === t)), ...new Set(n.facts.map((f) => f.topic).filter((t) => t && !TOPICS.includes(t))), ...(n.news.length ? ["News"] : [])];
    let active = "All", showOlder = !!target && !isRecent(target);
    const list = el("div", { class: "cp-tl" });
    const years = (pool) => {
      const used = new Set(), out = [];
      let yr = null, ol = null, ev = null, last = null;
      for (const e of pool) {
        const y = e.x.date.slice(0, 4);
        if (y !== yr) { yr = y; ol = el("ol", { class: "cp-evs" }); out.push(el("section", { class: "cp-year" }, el("h3", { class: "cp-yr" }, y), ol)); last = null; }
        if (e.x.date !== last) { last = e.x.date; ev = el("div", { class: "cp-ev-body" }); ol.append(el("li", { class: "cp-ev" }, el("time", { datetime: e.x.date }, dayMonth(e.x.date)), ev)); }
        ev.append(e.news ? newsEntry(e.x, n, used) : factEntry(e.x, e.i));
      }
      return out;
    };
    const draw = () => {
      const pool = entries.filter((e) => active === "All" || e.topic === active).sort((a, b) => byDateDesc(a.x, b.x) || (a.news ? 1 : 0) - (b.news ? 1 : 0));
      const recent = pool.filter((e) => isRecent(e.x)), older = pool.filter((e) => !isRecent(e.x));
      const kids = years(recent);
      if (!recent.length) kids.push(el("p", { class: "cp-empty" }, `Nothing on record since 2024${active === "All" ? "" : " in this topic"}.`));
      if (older.length) {
        kids.push(el("button", { type: "button", class: "cp-older", "aria-expanded": String(showOlder), onclick: () => { showOlder = !showOlder; draw(); } },
          showOlder ? "Hide earlier background" : `Earlier background: ${older.length} ${older.length === 1 ? "entry" : "entries"} before 2024`));
        if (showOlder) kids.push(el("div", { class: "cp-earlier" }, years(older)));
      }
      list.replaceChildren(...kids);
    };
    const filterRow = topics.length > 2 ? el("div", { class: "cp-filter", role: "group", "aria-label": "Show entries by topic" }) : null;
    const drawFilters = () => filterRow && filterRow.replaceChildren(...topics.map((t) =>
      el("button", { type: "button", "aria-pressed": String(t === active), onclick: () => { active = t; drawFilters(); draw(); } },
        t, el("span", {}, String(t === "All" ? entries.length : entries.filter((e) => e.topic === t).length)))));
    drawFilters(); draw();
    return el("section", { class: "cp-record" },
      cpHead("Facts and news"),
      filterRow, list);
  }

  // `focus` is the part of the address after the nation, e.g. "f3" in #sg/f3: open on that fact and mark it.
  // A button that copies a link to share. Country pages, agreements and the main sections have their own
  // preview (title, summary, picture) when the link is posted in a message.
  function copyLink(where) {
    const btn = el("button", { class: "linklike copy-link", type: "button" }, "Copy link");
    btn.addEventListener("click", async () => {
      const url = location.protocol.startsWith("http") ? location.origin + where : location.href;
      try { await navigator.clipboard.writeText(url); btn.textContent = "Link copied"; }
      catch { btn.textContent = url; }
      setTimeout(() => { btn.textContent = "Copy link"; }, 1800);
    });
    return btn;
  }
  function renderNation(n, focus) {
    const target = /^f\d+$/.test(focus || "") ? n.facts[+focus.slice(1)] : null;
    // Unranked nations sort after the ranked ones, alphabetically.
    const ranked = [...N].sort((a, b) => byRank(a, b) || a.name.localeCompare(b.name));
    const pos = ranked.indexOf(n);
    const docs = keyDocuments(n);
    view.replaceChildren(el("article", { class: "cp" },
      locatorMap(n),
      el("div", { class: "cp-card" },
        el("header", { class: "cp-head" },
          el("div", { class: "cp-head-text" },
            el("h1", {}, n.name),
            el("p", { class: "cp-stand" }, n.summary),
            el("p", { class: "cp-synth" }, "This summary is an editorial synthesis of the sourced facts below. ", copyLink(`/${n.id}`)))),
        standing(n)),
      el("div", { class: "cp-body" + (docs ? "" : " no-docs") },
        // In the page's order the figures and documents come first, so on a phone they sit above the record.
        el("aside", { class: "cp-rail", "aria-label": "Figures and documents" },
          el("section", {}, railHead("In figures"), figures(n)),
          docs),
        el("div", { class: "cp-main" }, timeline(n, target))),
      ...nationPartners(n),
      ...(n.oxford ? [el("section", { class: "cp-sec" },
        cpHead("Readiness profile"),
        pillarBars(n))] : []),
      el("nav", { class: "cp-pager", "aria-label": "Neighbouring nations by readiness rank" },
        pos > 0 ? el("a", { href: `#${ranked[pos - 1].id}`, rel: "prev" }, el("span", {}, "Ranked above"), `← ${ranked[pos - 1].name}`) : el("span", {}),
        pos < ranked.length - 1 ? el("a", { href: `#${ranked[pos + 1].id}`, rel: "next" }, el("span", {}, "Ranked below"), `${ranked[pos + 1].name} →`) : el("span", {}))));
    if (target) requestAnimationFrame(() => {
      const node = document.getElementById(`fact-${n.facts.indexOf(target)}`);
      if (node) { node.classList.add("is-target"); node.scrollIntoView({ block: "center" }); }
    });
  }

  // ---- news ranking. There is no click or engagement data, so the relevance sorts read each item's own text,
  // sources and date. Every ranked item shows the signals that placed it, and Method explains the rules.
  const NEWS_SORTS = [["relevance", "Relevance"], ["newest", "Newest"]];
  const NEWS_THEMES = [
    ["Strategies and plans", /strateg|roadmap|action plan|national plan/i],
    ["Laws and regulation", /\b(law|act|bill|decree|regulat\w*|legislat\w*)\b/i],
    ["Data centres and compute", /data cent(re|er)|supercomput|ai factor|gpu|compute|gigafactor/i],
    ["Partnerships and MoUs", /memorandum|\bmou\b|partnership|agreement|joint statement/i],
    ["Skills and education", /skill|training|educat|school|universit|literacy|teacher|student/i],
    ["AI in government services", /public service|government service|civil servant|e-government|chatbot|assistant|portal/i],
    ["Rankings and indices", /\bindex\b|\brank|ranking/i],
    ["Safety, ethics and misuse", /safety|ethic|deepfake|disinformation|misinformation|misuse|manipulat/i],
    ["Investment and funding", /invest|\bfund|billion|million/i],
    ["China and WAICO", /china|chinese|waico|shanghai/i],
  ];
  const DECIDED = /\b(adopt|approv|pass|enact|sign|promulgat|in force|took effect|launch|endors|ratif|unveil)/i;
  const IMPACT_RULES = [
    [5, "a law or binding rule", (t) => /\b(law|act|bill|decree|regulation|legislation)\b/i.test(t) && DECIDED.test(t)],
    [4, "a strategy or policy decision", (t) => /\b(strateg\w*|polic\w*|roadmap|framework|guidelines?|action plan)\b/i.test(t) && DECIDED.test(t)],
    [4, "billion-scale money", (t) => /\d\s?(billion|bn)\b/i.test(t)],
    [2, "million-scale money", (t) => /\d\s?(million|mn)\b/i.test(t) && !/\d\s?(billion|bn)\b/i.test(t)],
    [3, "a new public body", (t) => /\b(ministry|authority|agency|council|office|institute|commission|unit|centre|center)\b/i.test(t) && /\b(creat|establish|set up|new|appoint)/i.test(t)],
    [2, "compute infrastructure", (t) => /data cent(re|er)|supercomput|ai factor|gpu|gigafactor|campus/i.test(t)],
    [2, "an international agreement", (t) => /memorandum|\bmou\b|agreement|partnership|treaty|joint statement|declaration/i.test(t)],
    [-1.5, "an event or training", (t) => /\b(workshop|seminar|conference|summit|webinar|course|forum|panel|hackathon)\b/i.test(t)],
  ];
  const INSIGHT_RULES = [
    [3, "data or an assessment", (t) => /\b(index|ranks?|ranking|ranked|score[sd]?|survey|report|study|assessment|readiness|audit|evaluation)\b/i.test(t)],
    [1.5, "a percentage", (t) => /\d+(\.\d+)?\s?(%|per ?cent)/i.test(t)],
    [1, "a comparison", (t) => /\b(first|only|largest|lowest|highest|leads?|behind|ahead of|top)\b/i.test(t)],
  ];
  const LEVEL_BONUS = { verified: 1.5, corroborated: 0.75, single: 0, dataset: 0.75 };
  // Relevance blends three signals, each scaled 0–1 across the items being ranked and weighted equally:
  // trending (recent, on themes with a lot of recent news), impact (decisions, money, institutions) and
  // insight (data, figures, caveats). More independent sources add a small bonus.
  // "Strategies and plans" -> "strategies and plans", but keep acronyms such as "AI" and "MoUs" as they are.
  const lowerFirst = (t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);
  function rankNews(items, mode) {
    const now = dateValue(D.meta.asOf);
    const daysAgo = (x) => Math.max(0, (now - (dateValue(x.date) ?? now)) * 365);
    const text = (x) => `${x.title}. ${x.summary}`;
    if (mode !== "relevance") {
      const out = [...items].sort((a, b) => byDateDesc(a.x, b.x));
      return { list: (mode === "oldest" ? out.reverse() : out).map((r) => ({ ...r, why: null })), themes: [] };
    }
    // Trending: a theme's heat is the recency-weighted number of items on it.
    const heat = new Map(NEWS_THEMES.map(([name]) => [name, 0]));
    const themesOf = (x) => NEWS_THEMES.filter(([, re]) => re.test(text(x))).map(([name]) => name);
    for (const { x } of items) for (const th of themesOf(x)) heat.set(th, heat.get(th) + Math.exp(-daysAgo(x) / 30));
    const maxHeat = Math.max(1e-9, ...heat.values());
    const parts = items.map((r) => {
      const t = text(r.x);
      const ths = themesOf(r.x).sort((a, b) => heat.get(b) - heat.get(a));
      const trend = Math.exp(-daysAgo(r.x) / 21) * (1 + ths.reduce((sum, th) => sum + heat.get(th) / maxHeat, 0));
      const impactHits = IMPACT_RULES.filter(([, , test]) => test(t));
      const impact = impactHits.reduce((sum, [w]) => sum + w, 0);
      const insightHits = INSIGHT_RULES.filter(([, , test]) => test(t));
      // Concrete figures (not years or dates) make an item more informative, up to three.
      const figures = new Set((t.replace(/\b(19|20)\d{2}\b/g, " ").match(/\d[\d.,]*/g) || []).filter((v) => v.length > 1 || +v > 1)).size;
      const insight = insightHits.reduce((sum, [w]) => sum + w, 0) + Math.min(3, figures) * 0.75 + (r.x.note ? 1.5 : 0);
      const insightWhy = [...insightHits.map(([, label]) => label), ...(figures ? ["specific figures"] : []), ...(r.x.note ? ["a caveat noted"] : [])];
      return { r, trend, impact, insight, themes: ths, impactWhy: impactHits.filter(([w]) => w > 0).map(([, label]) => label), insightWhy };
    });
    const scale = (key) => {
      const vals = parts.map((p) => p[key]), lo = Math.min(...vals), hi = Math.max(...vals);
      return (v) => (hi > lo ? (v - lo) / (hi - lo) : 0);
    };
    const sT = scale("trend"), sI = scale("impact"), sN = scale("insight");
    const list = parts.map((p) => {
      const t = sT(p.trend), i = sI(p.impact), n = sN(p.insight);
      const score = (t + i + n) / 3 + LEVEL_BONUS[p.r.x.level] * 0.05;
      // Name the signals that pulled the item up, strongest first.
      const why = [
        [t, p.themes.length ? `trending (${p.themes.slice(0, 2).map(lowerFirst).join(", ")})` : "recent"],
        [i, p.impactWhy.length ? `impact (${p.impactWhy.slice(0, 2).join(", ")})` : null],
        [n, p.insightWhy.length ? `insight (${p.insightWhy.slice(0, 2).join(", ")})` : null],
      ].filter(([v, label]) => label && v >= 0.3).sort((a, b) => b[0] - a[0]).map(([, label]) => label);
      if (p.r.x.level !== "single") why.push(LEVELS[p.r.x.level].label);
      return { ...p.r, score, why: [`Relevant for: ${why.join("; ") || "no strong signals"}`] };
    }).sort((a, b) => b.score - a.score);
    const recent = (name) => items.filter(({ x }) => daysAgo(x) <= 60 && NEWS_THEMES.find(([nm]) => nm === name)[1].test(text(x))).length;
    const themes = [...heat].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name]) => ({ name, n: recent(name) })).filter((th) => th.n > 0);
    return { list, themes };
  }

  function renderNews() {
    const items = N.flatMap((n) => n.news.filter(isRecent).map((x) => ({ x, n })));
    const PAGE = 18;
    let level = "verified", theme = null, shownCount = PAGE, cards = [], railN = 4, used = new Set(), shownList = [], flow = {};
    const noLead = new Set();
    const layout = () => { flow = {}; grid.replaceChildren(...newsPaper(cards[0], cards.slice(1), railN, flow)); };
    if (!NEWS_SORTS.some(([k]) => k === state.newsSort)) state.newsSort = "newest";
    const grid = el("div", { class: "nw-grid nw-paper" }), more = el("div", { class: "nw-more" });
    const sortSeg = el("div", { class: "seg", role: "group", "aria-label": "Sort the news" });
    const themeRow = el("div", { class: "nw-themes" }), count = el("span", { class: "nw-count" });
    const levelSel = el("select", { class: "select", "aria-label": "Filter by number of sources" },
      [["all", "Sources: any"], ...["verified", "corroborated", "single"].map((k) => [k, LEVELS[k].label])].map(([k, lab]) => el("option", { value: k, selected: k === level }, lab)));
    const draw = (keepCount) => {
      if (!keepCount) shownCount = PAGE;
      sortSeg.replaceChildren(...NEWS_SORTS.map(([k, lab]) =>
        el("button", { class: "seg-btn", type: "button", "aria-pressed": String(state.newsSort === k), onclick: () => { state.newsSort = k; theme = null; draw(); } }, lab)));
      const pool = items.filter(({ x, n }) => inRegion(n) && (level === "all" || x.level === level));
      const ranked = rankNews(pool, state.newsSort);
      const themeRe = theme ? NEWS_THEMES.find(([name]) => name === theme)[1] : null;
      const themed = themeRe ? ranked.list.filter(({ x }) => themeRe.test(`${x.title}. ${x.summary}`)) : ranked.list;
      // Items confirmed by two or more independent sources come first; single-source items follow, in the same order.
      const shown = [...themed.filter(({ x }) => x.level !== "single"), ...themed.filter(({ x }) => x.level === "single")];
      themeRow.replaceChildren(...(ranked.themes.length ? [el("span", { class: "filter-label" }, "Hot in the last 60 days"),
        ...ranked.themes.map((t) => el("button", { class: "chip-btn small", type: "button", "aria-pressed": String(theme === t.name), onclick: () => { theme = theme === t.name ? null : t.name; draw(); } }, `${t.name} · ${t.n}`))] : []));
      // The first item is the lead story; the rest fill the grid a page at a time.
      // The lead is the best-ranked story with a picture among the top ten, so the top of the page is never a bare
      // headline beside a tall column. Pictures that failed to load are skipped.
      const li = shown.slice(0, 10).findIndex(({ x }) => !noLead.has(x) && newsImage(x));
      if (li > 0) shown.unshift(...shown.splice(li, 1));
      used = new Set(); shownList = shown;
      cards = shown.slice(0, shownCount + 1).map(({ x, n }, i) => newsCard(x, n, { lead: i === 0, used, paper: true }));
      railN = 4;
      if (shown.length) layout(); else grid.replaceChildren(el("p", { class: "muted" }, "No items match these filters."));
      fitSoon();
      drawMore();
    };
    // "Show more" adds the next batch below the page as it stands: nothing already shown is rebuilt or moved.
    const drawMore = () => {
      const left = shownList.length - shownCount - 1;
      more.replaceChildren(...(left > 0 ? [el("button", { class: "show-more", type: "button", onclick: () => {
        const at = shownCount + 1; shownCount += PAGE;
        const fresh = shownList.slice(at, shownCount + 1).map(({ x, n }) => newsCard(x, n, { used, paper: true }));
        cards.push(...fresh);
        grid.append(...newsRows(fresh, flow));
        drawMore();
        // Keyboard focus moves to the first new story instead of falling back to the page.
        const t = fresh[0] && fresh[0].querySelector(".nw-title a");
        if (t) t.focus({ preventScroll: true });
      } }, `Show ${Math.min(PAGE, left)} more of ${left}`)] : []));
    };
    const levelDD = dropdown(levelSel);
    // When a picture turns out to be missing or too small, the page is set again so its item joins the briefs.
    let relayout = 0;
    grid.addEventListener("nw-nopic", () => {
      clearTimeout(relayout);
      // Only the first page is set again; once more has been shown, a story that loses its picture stays where it is.
      relayout = setTimeout(() => {
        if (shownCount !== PAGE || !cards.length || !grid.contains(cards[0])) return;
        // A lead that lost its picture gives its place to the next story with one.
        if (cards[0].classList.contains("no-pic") && shownList[0]) { noLead.add(shownList[0].x); draw(true); return; }
        layout(); fitRail();
      }, 120);
    });
    // Beside the lead, the "In brief" column takes as many briefs as fit down to the lead's foot, so both columns end together.
    const fitRail = () => {
      const rail = grid.querySelector(".nw-rail-list");
      if (!rail || !grid.isConnected || !rail.children.length) return;
      const lead = cards[0].getBoundingClientRect(), box = rail.getBoundingClientRect();
      const beside = box.left >= lead.right - 1;
      const want = beside ? Math.max(2, Math.min(8, Math.floor((lead.bottom - box.top + 16) / (box.height / rail.children.length)))) : 4;
      const spare = cards.slice(1).filter((c) => c.classList.contains("no-pic")).length;
      // After "Show more" the page is never rebuilt, so the column keeps its count.
      if (shownCount === PAGE && want !== railN && (want < railN || spare > railN)) { railN = want; layout(); }
    };
    let fitT = 0;
    const fitSoon = () => { clearTimeout(fitT); fitT = setTimeout(() => (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitRail), 60); };
    const onResize = () => { if (!grid.isConnected) return removeEventListener("resize", onResize); fitSoon(); };
    addEventListener("resize", onResize);
    levelSel.addEventListener("change", () => { level = levelSel.value; draw(); });
    draw();
    view.replaceChildren(
      pageHead("News"),
      el("div", { class: "nw-filterrow" },
        el("div", { class: "filter-bar nw-region" }, regionFilter(() => draw())),
        el("div", { class: "nw-controls" }, sortSeg, levelDD, count)),
      themeRow, grid, more);
  }

  // ---------------------------------------------------------------- collaborations (country to country)
  const PLACES = D.places || {};
  // A party is either one of the nations here or an outside partner from ATLAS.places.
  function party(key) {
    const n = byId(key);
    if (n) return { key, name: n.name, flag: n.flag, geo: n.geo, nation: n };
    const p = PLACES[key];
    return p ? { key, name: p.name, flag: p.flag, geo: p.geo, nation: null } : null;
  }
  // Short forms people type, matched exactly in the collaborations search.
  const COLLAB_ALIASES = { ae: ["uae", "emirates"], us: ["us", "usa", "america"], gb: ["uk", "britain"], kr: ["korea"], coe: ["coe"], waico: ["waico"], asean: ["asean"], oecd: ["oecd", "gpai"] };
  const COLLAB_BODIES = new Set(["coe", "waico", "asean", "oecd"]); // group hubs that are organisations, not countries
  const collabParties = (c) => (c.kind === "bilateral" ? [c.a, c.b] : [c.hub, ...c.members]);
  const partiesOf = (c) => collabParties(c).map(party).filter(Boolean);
  const countriesIn = (c) => collabParties(c).filter((k) => !COLLAB_BODIES.has(k)).length;
  const monthYear = (d) => fmtDate(d).replace(/^\d+ /, "");
  // A country "pill": flag and name, linking to the nation page when the country is on this site.
  const pill = (p, host) => el(p.nation ? "a" : "span", { class: "cpill" + (p.nation ? "" : " is-outside"), href: p.nation ? `#${p.key}` : null, title: p.nation ? `Open ${p.name}` : `${p.name} (not one of the nations on this site)` },
    el("span", { class: "cpill-flag", "aria-hidden": "true" }, p.flag), p.name, host ? el("span", { class: "cpill-host" }, COLLAB_BODIES.has(p.key) ? "coordinator" : "host") : null);
  const partiesRow = (c) => {
    const ps = partiesOf(c);
    if (c.kind === "bilateral") return el("div", { class: "cparties" }, pill(ps[0]), el("span", { class: "cparties-link", role: "img", "aria-label": "and" },
      s("svg", { viewBox: "0 0 20 10", width: 20, height: 10, fill: "none", stroke: "currentColor", "stroke-width": 1.4, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" },
        s("path", { d: "M1.5 5h17M5 1.5 1.5 5 5 8.5M15 1.5 18.5 5 15 8.5" }))), pill(ps[1]));
    return el("div", { class: "cparties" }, pill(ps[0], true),
      ps.length > 1 ? [el("span", { class: "cparties-link", "aria-label": "with" }, "+"), ...ps.slice(1).map((p) => pill(p))] : el("span", { class: "muted small" }, "members not listed"));
  };
  // The inside of a list row: flags, who and what, and the month. With `from`, a two-country row names only the partner.
  function collabRowParts(c, from) {
    const ps = partiesOf(c);
    const show = c.kind === "bilateral" ? (from ? ps.filter((p) => p.key !== from) : ps) : ps.slice(0, 1);
    const who = c.kind === "bilateral" ? (from ? `With ${show[0].name}` : `${ps[0].name} & ${ps[1].name}`) : c.short;
    const what = c.kind === "bilateral" ? c.short : c.members.length ? `${countriesIn(c)} countries shown` : `Group hosted by ${ps[0].name}`;
    return [
      // The Collaborations list shows the title alone; a nation's page adds what the agreement is.
      el("span", { class: "cx-row-text" }, el("span", { class: "cx-who" }, who), from ? el("span", { class: "cx-what" }, what) : null),
      el("span", { class: "cx-date" }, monthYear(c.date))];
  }

  // ---- a nation's AI partners, shown on its page
  // Who the nation is linked to in each agreement: the other country, a group's host, or (as host) the members.
  const collabLinks = (n, list) => list.flatMap((c) => (c.kind === "bilateral" ? [[c, c.a === n.id ? c.b : c.a]]
    : c.hub === n.id ? c.members.map((m) => [c, m]) : [[c, c.hub]]));
  function partnerMap(n, links) {
    const keys = [...new Set(links.map(([, k]) => k))].filter((k) => party(k));
    const W = narrowScreen() ? 420 : 560, H = 400;
    const places = [n.geo, ...keys.map((k) => party(k).geo)];
    // The map frames the nation and its partners together, zoomed until they fill it.
    const frame = (g, ms) => g.fitPoints(places, { ms, maxK: 3.2, padPx: 70 });
    const globe = createGlobe({ W, H, pad: 14, maxK: 10, cls: "np-map", view0: { lon: n.geo[0], lat: n.geo[1], k: 1 }, home: (g) => frame(g, 600),
      label: `Map of ${n.name}'s AI partners: ${keys.map((k) => party(k).name).join(", ")}.`,
      fills: (f) => (f.id === n.isoN ? { fill: "@on" } : null) });
    if (!globe) return el("p", { class: "muted" }, "Map libraries failed to load.");
    const lines = links.filter(([, k]) => party(k)).map(([c, k]) => {
      const node = s("path", { class: `collab-line np-line ${c.kind}` }, s("title", {}, `${c.short}: ${party(k).name}`));
      globe.over.append(node);
      return { node, samples: globe.arcSamples(n.geo, party(k).geo, c.kind === "bilateral" ? 1 : 0.75) };
    });
    const few = keys.length <= 10;
    // Places this map names itself get no second name from the map underneath.
    globe.skipLabels([n, ...(few ? keys.map((k) => party(k)) : [])].map((p) => p && p.isoN).filter(Boolean));
    const mark = (p, isHome) => {
      const g = s("g", { class: "collab-dot" + (isHome ? " is-lit" : p.nation ? "" : " is-outside") });
      const circle = s("circle", { r: isHome ? 6.5 : 4 }, s("title", {}, p.name));
      const text = isHome || few ? s("text", { class: "map-label" + (isHome ? " is-strong" : "") }, p.name) : null;
      g.append(...[circle, text].filter(Boolean));
      globe.top.append(g);
      return { geo: p.geo, g, circle, text, w: p.name.length * (isHome ? 7.8 : 7.2) + 4, x: 0, y: 0 };
    };
    // The nation itself is last in the list so it draws on top, but its name is placed first.
    const marks = [...keys.map((k) => mark(party(k), false)), mark({ name: n.name, geo: n.geo, nation: n }, true)];
    globe.onDraw(() => {
      for (const l of lines) l.node.setAttribute("d", globe.arcPath(l.samples));
      const vis = [];
      for (const m of marks) {
        const p = globe.point(m.geo), on = p.z > 0.02;
        m.g.style.display = on ? "" : "none";
        if (!on) continue;
        m.x = p.x; m.y = p.y;
        m.circle.setAttribute("cx", p.x); m.circle.setAttribute("cy", p.y);
        vis.push(m);
      }
      const placed = [];
      for (const m of [...vis].reverse()) {
        if (!m.text) continue;
        const spot = labelSpot(m.x, m.y, m.w, placed, vis, globe);
        m.text.style.display = spot ? "" : "none";
        if (spot) { m.text.setAttribute("x", spot.x + 2); m.text.setAttribute("y", spot.y + 11); }
      }
    });
    frame(globe, 0);
    return el("div", { class: "np-mapwrap" }, globe.node);
  }
  // An agreement on a nation's page opens in place: what it is and its sources. Only the link below leaves the page.
  function npRow(c, from) {
    const info = el("div", { class: "np-info", hidden: true },
      c.text ? el("p", {}, c.text) : null,
      (c.sources || []).length ? el("ul", { class: "np-src" }, c.sources.map((x) => el("li", {},
        el("a", { class: "src", href: x.u, target: "_blank", rel: "noopener noreferrer" }, x.t || domain(x.u), " ↗")))) : null);
    const row = el("button", { type: "button", class: "cx-row", "aria-expanded": "false", onclick: () => {
      info.hidden = !info.hidden; row.setAttribute("aria-expanded", String(!info.hidden)); row.classList.toggle("is-on", !info.hidden);
    } }, ...collabRowParts(c, from));
    return el("div", { class: "np-item" }, row, info);
  }
  function nationPartners(n) {
    const list = (D.collaborations || []).filter((c) => collabParties(c).includes(n.id)).sort(byDateDesc);
    if (!list.length) return [];
    const links = collabLinks(n, list);
    const twoWay = [...new Map(list.filter((c) => c.kind === "bilateral").map((c) => { const k = c.a === n.id ? c.b : c.a; return [k, party(k)]; })).values()].filter(Boolean);
    return [el("section", { class: "cp-sec" },
      cpHead("AI partners"),
      el("div", { class: "np" },
        partnerMap(n, links),
        el("div", { class: "np-side" },
          twoWay.length ? el("div", { class: "np-block" }, el("div", { class: "np-label" }, "Two-country partners"), el("p", { class: "np-names" }, twoWay.flatMap((p, i) => [i ? ", " : null,
            p.nation ? el("a", { href: `#${p.key}` }, p.name) : el("span", { title: `${p.name} (not one of the nations on this site)` }, p.name)]))) : null,
          el("div", { class: "np-block" }, el("div", { class: "np-label" }, "Agreements"),
            expandable((k) => el("div", { class: "np-rows" }, list.slice(0, k).map((c) => npRow(c, n.id))),
              list.length, { limit: 5, hint: "agreements, newest first", noun: "agreements" })),
          el("a", { class: "np-more", href: "#collab" }, "All agreements on the map →"))))];
  }

  function renderCollab(initialId) {
    const all = [...(D.collaborations || [])].sort(byDateDesc);
    const byCid = new Map(all.map((c) => [c.id, c]));
    // A link to one agreement (#collab/<id>) opens it with the tour paused.
    const linked = byCid.has(initialId);
    const st = { q: "", from: "", to: "", countries: [], regions: [], kind: "", sel: linked ? initialId : null, playing: false, hold: false };
    const filtersOn = () => !!(st.q.trim() || st.from || st.to || st.countries.length || st.regions.length || st.kind);
    const regionsOf = (c) => collabParties(c).map((k) => byId(k)).filter(Boolean).map((n) => n.group);
    const counts = new Map();
    all.forEach((c) => collabParties(c).forEach((k) => counts.set(k, (counts.get(k) || 0) + 1)));
    const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
    const names = (k) => { const p = party(k); return p ? [norm(p.name), ...(COLLAB_ALIASES[k] || [])] : []; };
    // A full country name (or common short form) shows exactly that country's agreements;
    // anything else matches country names, titles and descriptions.
    const exactKey = () => { const q = norm(st.q); return q ? [...counts.keys()].find((k) => names(k).includes(q)) || null : null; };
    const shownList = () => {
      let base = all;
      // Month range, both ends included. An agreement dated only by year counts for the whole of that year.
      if (st.from) base = base.filter((c) => (c.date.length === 4 ? `${c.date}-12` : c.date.slice(0, 7)) >= st.from);
      if (st.to) base = base.filter((c) => (c.date.length === 4 ? `${c.date}-01` : c.date.slice(0, 7)) <= st.to);
      // Several countries or regions: agreements involving any of them.
      if (st.countries.length) base = base.filter((c) => collabParties(c).some((k) => st.countries.includes(k)));
      if (st.regions.length) base = base.filter((c) => regionsOf(c).some((g) => st.regions.includes(g)));
      if (st.kind) base = base.filter((c) => c.kind === st.kind);
      const q = norm(st.q);
      if (!q) return base;
      const k = exactKey();
      if (k) return base.filter((c) => collabParties(c).includes(k));
      return base.filter((c) => collabParties(c).some((x) => names(x).some((n) => n.includes(q))) || norm(c.title).includes(q) || norm(c.short || "").includes(q) || norm(c.text).includes(q));
    };

    // ---- map
    // Room above and below the sphere so the routes that rise off it are not clipped.
    const sq = narrowScreen(), W = sq ? 440 : 960, H = sq ? 440 : 800;
    const START = { lon: 20, lat: 25, k: 1 };
    const mapCard = el("div", { class: "card cx-map" });
    let paint = () => {};
    // Countries with agreements answer to the pointer: an outline on hover, their list on click.
    const isoKey = new Map();
    for (const [k] of counts) { const p = byId(k) || PLACES[k]; if (p && p.isoN) isoKey.set(p.isoN, k); }
    const globe = createGlobe({ W, H, pad: sq ? 58 : 78, maxK: 8, cls: "collab-map", view0: START, onUser: () => pause(), fills: (f) => (isoKey.has(f.id) ? { id: isoKey.get(f.id) } : null),
      home: (g) => { const c = byCid.get(st.sel); if (c) fit(c, 600); else g.flyTo(START, 600); },
      label: `Map of ${all.length} AI agreements between countries. The selected agreement is drawn brightly and its countries are shaded.` });
    if (!globe) mapCard.append(el("p", { class: "muted" }, "Map libraries failed to load."));
    else {
      const lineLayer = s("g", {}), onLayer = s("g", {}), hitLayer = s("g", {}), dotLayer = s("g", {});
      globe.over.append(lineLayer, onLayer, hitLayer);
      globe.top.append(dotLayer);
      // Every agreement is a faint route above the surface. The faint routes share four paths (two kinds, shown
      // or dimmed by the search) so a moving map updates four elements, not hundreds. A wider invisible copy of
      // each route takes the pointer; those are only brought up to date once the map stops.
      const faint = {};
      for (const kind of ["bilateral", "group"]) for (const out of [false, true]) lineLayer.append(faint[kind + out] = s("path", { class: `collab-line ${kind}${out ? " is-out" : ""}` }));
      const segs = [];
      let hoverSeg = null; // the route under the pointer keeps its hit shape current while the map moves
      // The hover highlight is its own thin line: the hit shape stays wide so routes are easy to point at.
      const hoverLine = s("path", { class: "collab-hover" });
      lineLayer.append(hoverLine);
      for (const c of all) {
        const pairs = c.kind === "bilateral" ? [[c.a, c.b]] : c.members.map((m) => [c.hub, m]);
        for (const [mi, [k1, k2]] of pairs.entries()) {
          const a = party(k1), b = party(k2);
          if (!a || !b) continue;
          const hit = s("path", { class: "collab-hit", "data-id": c.id });
          hit.addEventListener("pointermove", (e) => { if (!globe.svg.classList.contains("is-dragging")) showTip(e, [el("div", { class: "tv" }, c.short || c.title), el("div", { class: "tl" }, partiesOf(c).map((p) => p.name).join(c.kind === "bilateral" ? " ⟷ " : ", ")), el("div", { class: "tl small", style: "margin-top:4px" }, "Click for details")]); });
          hit.addEventListener("pointerleave", () => { hideTip(); if (hoverSeg && hoverSeg.hit === hit) { hoverSeg = null; hoverLine.setAttribute("d", ""); } });
          hitLayer.append(hit);
          const seg = { c, mi, hit, d: "", out: false, samples: globe.arcSamples(a.geo, b.geo, c.kind === "bilateral" ? 1 : 0.75) };
          hit.addEventListener("pointerenter", () => { hoverSeg = seg; hoverLine.setAttribute("d", seg.d); });
          segs.push(seg);
        }
      }
      // A dot for every country or body with an agreement, sized by how many it has.
      const dots = [...counts.keys()].map((k) => ({ k, p: party(k) })).filter((d) => d.p).map((d) => {
        const n = counts.get(d.k), plural = n > 1 ? "s" : "";
        const g = s("g", { class: "collab-dot" + (d.p.nation ? "" : " is-outside"), "data-k": d.k, tabindex: "-1", role: "button", "aria-label": `${d.p.name}: ${n} agreement${plural}. Show them.` });
        const circle = s("circle", {}), text = s("text", { class: "map-label is-strong" }, d.p.name);
        g.append(circle, text);
        g.addEventListener("pointermove", (e) => showTip(e, [el("div", { class: "tv" }, `${d.p.flag} ${d.p.name}`), el("div", { class: "tl" }, `${n} agreement${plural}`), el("div", { class: "tl small", style: "margin-top:4px" }, "Click to list them")]));
        g.addEventListener("pointerleave", hideTip);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter") selectCountry(d.k); });
        dotLayer.append(g);
        return { ...d, n, g, circle, text, lit: false, named: false, out: false };
      });
      let onLines = [], filled = [], hitAt = 0;
      globe.onSettle(() => { for (const sg of segs) sg.hit.setAttribute("d", sg.d); });
      globe.onDraw(() => {
        const merged = { bilateralfalse: "", bilateraltrue: "", groupfalse: "", grouptrue: "" };
        // At rest (nothing picked or filtered, not zoomed in) a group agreement shows only its first few routes, which
        // keeps the globe light on phones; every route returns once a country or agreement is picked or the map zooms.
        const sparse = !st.sel && !filtersOn() && globe.view.k < 1.4;
        for (const sg of segs) { sg.d = sparse && sg.mi >= 4 ? "" : globe.arcPath(sg.samples); merged[sg.c.kind + sg.out] += sg.d; }
        for (const k in merged) faint[k].setAttribute("d", merged[k]);
        for (const o of onLines) { o.glow.setAttribute("d", o.seg.d); o.line.setAttribute("d", o.seg.d); }
        if (hoverSeg) { hoverSeg.hit.setAttribute("d", hoverSeg.d); hoverLine.setAttribute("d", hoverSeg.d); }
        // The invisible hover targets normally catch up when the map settles; during the slow idle turn it never does,
        // so they are refreshed a few times a second as well, keeping routes hoverable while the globe moves.
        const now = performance.now();
        if (now - hitAt > 150) { hitAt = now; for (const sg of segs) sg.hit.setAttribute("d", sg.d); }
        const u = globe.unit();
        for (const d of dots) {
          const p = globe.point(d.p.geo), on = p.z > 0.02;
          d.g.style.display = on ? "" : "none";
          if (!on) continue;
          const r = (d.lit ? 4.5 : 1.8 + Math.min(d.n, 5) * 0.35) * u;
          d.circle.setAttribute("cx", p.x); d.circle.setAttribute("cy", p.y); d.circle.setAttribute("r", r);
          // Dots fade as they near the edge; ones outside the current search stay dim.
          d.g.style.opacity = (d.out ? 0.3 : 1) * (d.lit ? 1 : Math.min(1, 0.3 + p.z * 2.2));
          d.x = p.x; d.y = p.y; d.on = true;
        }
        // Names of the selected agreement's countries, each placed where it covers no other name or lit dot.
        const litDots = dots.filter((d) => d.lit && d.g.style.display !== "none"), placed = [];
        for (const d of dots) {
          const spot = d.named && d.g.style.display !== "none" ? labelSpot(d.x, d.y, (d.p.name.length * 7.8 + 4) * u, placed, litDots, globe) : null;
          d.text.style.display = spot ? "" : "none";
          if (spot) { d.text.setAttribute("x", spot.x + 2 * u); d.text.setAttribute("y", spot.y + 11 * u); }
        }
      });
      // Clicks are resolved from the point, because a drag hands the pointer to the map itself.
      globe.svg.addEventListener("click", (e) => {
        if (globe.wasDrag()) return;
        for (const n of document.elementsFromPoint(e.clientX, e.clientY)) {
          const dot = n.closest && n.closest(".collab-dot");
          if (dot) { hideTip(); selectCountry(dot.dataset.k); return; }
          if (n.classList && n.classList.contains("collab-hit")) { hideTip(); select(n.dataset.id, true); return; }
        }
        const k = globe.featureAt(...framePt(e));
        if (k) { hideTip(); selectCountry(k); }
      });
      // Hovering a country outlines it and names it; the outline follows the pointer and clears when it leaves.
      const framePt = (e) => { const r = globe.svg.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * globe.H]; };
      let hoverKey = null;
      globe.svg.addEventListener("pointermove", (e) => {
        if (globe.svg.classList.contains("is-dragging")) return;
        const onThing = e.target.closest && (e.target.closest(".collab-dot") || e.target.closest(".collab-hit"));
        const k = onThing ? null : globe.featureAt(...framePt(e));
        if (k !== hoverKey) { hoverKey = k; globe.setOutline(k); globe.svg.style.cursor = k ? "pointer" : ""; }
        if (k) { const p = party(k), n = counts.get(k); showTip(e, [el("div", { class: "tv" }, `${p.flag} ${p.name}`), el("div", { class: "tl" }, `${n} agreement${n > 1 ? "s" : ""}`), el("div", { class: "tl small", style: "margin-top:4px" }, "Click to list them")]); }
        else if (!onThing) hideTip();
      });
      globe.svg.addEventListener("pointerleave", () => { if (hoverKey) { hoverKey = null; globe.setOutline(null); globe.svg.style.cursor = ""; } });
      paint = () => {
        const c = byCid.get(st.sel), list = shownList();
        const shownIds = new Set(list.map((x) => x.id)), shownKeys = new Set(list.flatMap(collabParties));
        for (const sg of segs) sg.out = !shownIds.has(sg.c.id);
        // The selected agreement: bright routes with a glow, its countries shaded, its dots ringed and named.
        onLayer.replaceChildren();
        onLines = segs.filter((sg) => c && sg.c.id === c.id).map((seg) => {
          const glow = s("path", { class: `collab-glow ${c.kind}` }), line = s("path", { class: `collab-line is-on ${c.kind}` });
          onLayer.append(glow, line);
          return { seg, glow, line };
        });
        for (const iso of filled) globe.setFill(iso, null);
        filled = c ? collabParties(c).map((k) => (byId(k) || PLACES[k] || {}).isoN).filter(Boolean) : [];
        for (const iso of filled) globe.setFill(iso, "@on");
        const lit = new Set(c ? collabParties(c) : []);
        // Name every country in the selected agreement; for large groups only the host.
        const named = new Set(c ? (lit.size <= 6 ? lit : [c.hub]) : []);
        globe.skipLabels([...named].map((k) => (byId(k) || PLACES[k] || {}).isoN).filter(Boolean));
        for (const d of dots) {
          d.lit = lit.has(d.k); d.named = named.has(d.k); d.out = !shownKeys.has(d.k);
          d.g.classList.toggle("is-lit", d.lit);
          d.g.setAttribute("tabindex", d.lit ? "0" : "-1");
          if (d.lit) dotLayer.append(d.g); // lit dots draw above the rest
        }
        globe.draw();
      };
      mapCard.append(globe.node);
    }
    // Move the map to the selected agreement's countries and zoom until they fill it, with room for labels.
    const fit = (c, ms = 1800) => {
      if (!globe || !c) return;
      const pts = partiesOf(c).map((p) => p.geo);
      const hub = c.kind !== "bilateral" && party(c.hub);
      globe.fitPoints(pts, { ms, maxK: pts.length > 1 ? 3.4 : 2.6, padPx: sq ? 56 : 100, snap: 2, lead: hub && hub.geo ? hub.geo : null });
    };

    // ---- tour controls (over the map) and the detail panel
    const tour = el("div", { class: "cx-tour" });
    const detail = el("article", { class: "card cx-detail", "aria-live": "polite" });
    // In full view only the map is on screen, so a compact copy of the details sits over it.
    const fullInfo = el("aside", { class: "cx-fullinfo", "aria-label": "Selected agreement" });
    if (globe) globe.node.append(fullInfo);
    const drawFullInfo = (c) => {
      const list = shownList();
      const others = filtersOn() ? list.filter((x) => !c || x.id !== c.id).slice(0, 8) : [];
      fullInfo.replaceChildren(
        ...(c ? [
          el("div", { class: "cx-detail-top" },
                        el("span", { class: "muted small" }, fmtDate(c.date))),
          el("h3", { class: "cx-fulltitle" }, c.title),
          partiesRow(c),
          el("p", { class: "ink2 cx-fulltext" }, c.text),
          el("div", { class: "fact-meta" }, badge(c.level, c.sources.length), sourceChips(c.sources)),
        ] : [el("p", { class: "muted" }, "No agreements match the search.")]),
        ...(others.length ? [
          el("div", { class: "cx-fulllist" }, others.map((x) => el("button", { type: "button", class: "cx-fullrow", onclick: () => select(x.id, true) }, el("span", { class: "cx-fullrow-t" }, x.short || x.title), el("span", { class: "muted small" }, fmtDate(x.date))))),
        ] : []));
    };
    const drawTour = () => {
      const list = shownList();
      const i = list.findIndex((c) => c.id === st.sel);
      const btn = (label, icon, fn) => el("button", { class: "spot-btn", type: "button", "aria-label": label, title: label, onclick: fn }, icon);
      tour.replaceChildren(
        btn("Previous agreement", "‹", () => { step(-1); pause(); }),
        btn(st.playing ? "Pause the tour" : "Play the tour", st.playing ? "❚❚" : "▶", () => { st.playing ? pause() : play(); }),
        btn("Next agreement", "›", () => { step(1); pause(); }),
        el("span", { class: "cx-count" }, !list.length ? "0 shown" : i < 0 ? `${list.length} agreements` : `${i + 1} of ${list.length}`),
        ...(st.playing ? [el("span", { class: "cx-progress", "aria-hidden": "true" }, el("i", { style: `animation-duration:${TOUR_MS}ms` }))] : []));
    };
    const drawDetail = () => {
      const c = byCid.get(st.sel);
      drawFullInfo(c);
      // Nothing is selected until the visitor picks an agreement; the panel stays out of the way until then.
      detail.hidden = !c; // with nothing to show, the list below says so itself
      if (!c) { detail.replaceChildren(el("p", { class: "muted" }, "No agreements match the search.")); return; }
      detail.replaceChildren(
        el("div", { class: "cx-detail-top" },
          el("h2", { class: "cx-title" }, c.title),
          el("span", { class: "muted small cx-detail-date" }, fmtDate(c.date))),
        partiesRow(c),
        el("p", { class: "ink2 cx-text" }, c.text),
        el("div", { class: "fact-meta" }, badge(c.level, c.sources.length), sourceChips(c.sources)),
        ...(c.note ? [el("p", { class: "note" }, c.note)] : []),
        itemActions(collabKey(c), collabSnap(c)));
    };

    // ---- list
    const search = el("input", { type: "search", class: "dir-search cx-search", placeholder: "Search a country or topic", "aria-label": "Search agreements by country or topic" });
    const status = el("p", { class: "muted small cx-status", "aria-live": "polite" });
    const rows = el("div", { class: "cx-rows", role: "listbox", "aria-label": "Agreements" });
    const row = (c) => el("button", { class: "cx-row", type: "button", role: "option", "data-id": c.id, "aria-selected": "false", onclick: () => select(c.id, true) }, ...collabRowParts(c));
    const drawList = () => {
      const list = shownList();
      const k = exactKey();
      status.textContent = !filtersOn() ? "" : k || st.countries.length === 1 ? `${list.length} involving ${party(k || st.countries[0]).name}` : st.q.trim() ? `${list.length} matching “${st.q.trim()}”` : `${list.length} of ${all.length} agreements`;
      let year = null;
      const out = [];
      for (const c of list) {
        const y = c.date.slice(0, 4);
        if (y !== year) { year = y; out.push(el("div", { class: "cx-year", role: "presentation" }, y)); }
        out.push(row(c));
      }
      rows.replaceChildren(...(out.length ? out : [el("p", { class: "muted small cx-empty" }, "No agreements match.")]));
    };
    const markRow = (scroll) => {
      rows.querySelectorAll(".cx-row").forEach((n) => { const on = n.dataset.id === st.sel; n.classList.toggle("is-on", on); n.setAttribute("aria-selected", String(on)); });
      const r = rows.querySelector(`.cx-row[data-id="${st.sel}"]`);
      // Keep the active row in view inside the list without moving the page.
      if (scroll && r && rows.scrollHeight > rows.clientHeight + 4 && (r.offsetTop < rows.scrollTop + 32 || r.offsetTop + r.offsetHeight > rows.scrollTop + rows.clientHeight))
        rows.scrollTo({ top: r.offsetTop - rows.clientHeight / 3, behavior: "smooth" });
    };
    rows.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      step(e.key === "ArrowDown" ? 1 : -1); pause();
      const r = rows.querySelector(`.cx-row[data-id="${st.sel}"]`);
      if (r) r.focus();
    });

    // ---- state changes
    const TOUR_MS = 6000; // each agreement is shown for six seconds
    let timer = null;
    // The address names the agreement on screen once the tour stops, so it can be shared.
    const syncUrl = () => {
      go(st.playing || !st.sel ? "collab" : `collab/${st.sel}`, true);
    };
    const update = (scroll = true) => { paint(); drawTour(); drawDetail(); markRow(scroll); syncUrl(); };
    function select(id, byUser) {
      st.sel = id;
      if (byUser) {
        st.playing = false; clearInterval(timer);
        if (matchMedia("(max-width: 900px)").matches && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      update();
      fit(byCid.get(id));
      if (byUser && !matchMedia("(max-width: 900px)").matches) revealDetail();
    }
    // Bring the agreement's description up into view while keeping most of the globe on screen.
    function revealDetail() {
      const d = detail.getBoundingClientRect(), g = mapCard.getBoundingClientRect(), vh = innerHeight;
      const want = Math.min(d.height, vh * 0.5);           // how much of the description to show
      let by = d.top + want - vh + 16;                     // scroll needed for that much to fit
      by = Math.min(by, g.top + g.height * 0.35);          // never scroll the globe's middle out of view
      if (by > 8) scrollBy({ top: by, behavior: reducedMotion() ? "auto" : "smooth" });
    }
    function step(dir) {
      const list = shownList();
      if (!list.length) return;
      const i = list.findIndex((c) => c.id === st.sel);
      select(list[i < 0 ? 0 : (i + dir + list.length) % list.length].id);
    }
    function play() {
      st.playing = true;
      clearInterval(timer);
      timer = setInterval(() => {
        if (!rows.isConnected) { clearInterval(timer); return; }
        if (st.hold || document.hidden) return;
        step(1);
      }, TOUR_MS);
      drawTour(); syncUrl();
    }
    function pause() { if (!st.playing) return; st.playing = false; clearInterval(timer); drawTour(); syncUrl(); }
    function selectCountry(k) { st.countries = k ? [k] : []; st.q = ""; search.value = ""; pause(); refresh(true); drawFilters(); }

    // ---- filters: year, country, region and type, above the map and list
    const filters = el("div", { class: "cx-filters", role: "group", "aria-label": "Filter agreements" });
    // The earliest and latest months with an agreement bound the From and To pickers.
    const MS = all.map((c) => (c.date.length === 4 ? `${c.date}-01` : c.date.slice(0, 7))).sort();
    const FIRST = MS[0], LAST = MS[MS.length - 1];
    const COUNTRIES = [...counts.keys()].map((k) => ({ k, p: party(k), n: counts.get(k) })).filter((d) => d.p).sort((a, b) => a.p.name.localeCompare(b.p.name));
    const REGIONS = ["Europe", "Middle East", "Asia-Pacific", "Africa", "Americas"].filter((g) => all.some((c) => regionsOf(c).includes(g)));
    const drawFilters = () => {
      // The filters are rebuilt on every change; put keyboard focus back on the same one afterwards.
      const had = [...filters.querySelectorAll(".dd")].findIndex((d) => d.contains(document.activeElement));
      queueMicrotask(() => { if (had >= 0) { const b = filters.querySelectorAll(".dd")[had]; if (b) b.querySelector(".dd-btn").focus(); } });
      // Ticking several keeps the menu open; the list and map update underneath it without a rebuild.
      const multi = (label, plural, key, options) => multiDropdown({ label, plural, options, values: st[key], onChange: (v) => { st[key] = v; pause(); refresh(true); syncClear(); } });
      const month = (label, key, min, max, idle) => monthPicker({ label, value: st[key], min, max, idle, onChange: (v) => { st[key] = v; pause(); refresh(true); drawFilters(); } });
      const clear = el("button", { type: "button", class: "cx-clear", onclick: () => { st.q = st.from = st.to = st.kind = ""; st.countries = []; st.regions = []; search.value = ""; refresh(true); drawFilters(); if (!matchMedia("(pointer: coarse)").matches) search.focus({ preventScroll: true }); } }, "Clear");
      const syncClear = () => { clear.hidden = !filtersOn(); };
      filters.replaceChildren(
        month("From", "from", FIRST, st.to || LAST, FIRST),
        month("To", "to", st.from || FIRST, LAST, LAST),
        clear);
      syncClear();
    };
    drawFilters();
    function refresh() {
      const list = shownList();
      drawList();
      // Filtering keeps the chosen agreement if it is still listed; otherwise nothing is selected.
      if (st.sel && !list.some((c) => c.id === st.sel)) st.sel = null;
      update();
      if (st.playing) play();
    }
    search.addEventListener("input", () => { st.q = search.value; refresh(true); drawFilters(); });

    const stage = el("div", { class: "cx-main" }, el("div", { class: "cx-mapwrap" }, mapCard), detail);
    // Hovering the map or the details pauses the tour so they can be read.
    stage.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") st.hold = true; });
    stage.addEventListener("pointerleave", () => { st.hold = false; });

    drawList();
    update(false);
    fit(byCid.get(st.sel), 0);
    // The map turns slowly until the visitor first touches it or picks an agreement (any move stops the turn).
    // An agreement opened from a link keeps the map still and framed on it.
    if (globe && !st.playing && !st.sel) globe.spin(1.5);
    // Nothing is selected and nothing cycles unless asked.
    if (linked) requestAnimationFrame(() => markRow(true));

    view.replaceChildren(
      Object.assign(pageHead("Agreements", "AI policy beyond the frontier"), { className: "page-head is-center" }),
      collabViews(""),
      filters,
      el("section", { class: "cx" },
        el("div", { class: "cx-side card" }, el("div", { class: "cx-side-in" }, search, status, rows)),
        stage));
  }

  // ---------------------------------------------------------------- collaborations: other views
  // The Collaborations tab has two views: the agreements themselves and how AI policy spread over time. They share
  // one switch under the page title.
  const COLLAB_VIEWS = [["", "Map"], ["spread", "Timeline"]];
  const collabViews = (current) => el("nav", { class: "cx-views", "aria-label": "Agreements views" },
    COLLAB_VIEWS.map(([k, lab]) => el("a", { class: "cx-view", href: k ? `#collab/${k}` : "#collab", "aria-current": k === current ? "page" : null }, lab)));
  const monthKey = (d) => (d.length === 4 ? `${d}-06` : d.slice(0, 7));
  const monthLabel = (k) => fmtDate(k);
  const GULF = new Set(["ae", "sa", "qa", "bh", "kw", "om"]);
  // Who an agreement ties a country to, in words, for the timeline's list.
  const partnerKind = (c) => {
    const ks = collabParties(c);
    if (ks.some((k) => GULF.has(k))) return "Gulf partnership";
    if (ks.includes("us")) return "With the United States";
    if (ks.some((k) => k === "cn" || k === "waico")) return "With China";
    if (ks.includes("coe")) return "Council of Europe treaty";
    return c.kind === "group" ? "Group agreement" : "Agreement";
  };

  // ---- Spread: the globe through time. Countries take colour as they adopt a national AI strategy, come under
  // the EU AI Act, or join the African Union's continental strategy; agreements are drawn as they are signed.
  function renderSpread() {
    const end = monthKey(D.meta.asOf), months = [];
    for (let y = 2017, m = 1; `${y}-${String(m).padStart(2, "0")}` <= end; m === 12 ? (y++, m = 1) : m++) months.push(`${y}-${String(m).padStart(2, "0")}`);
    const yearOf = (t) => { const m = /\b(19|20)\d\d\b/.exec(t || ""); return m ? m[0] : null; };
    const hasRef = (n, ref) => Object.values(MODEL.codes[n.id] || {}).some((xs) => (xs || []).includes(ref));
    const KINDS = {
      strategy: { label: "National AI strategy", color: "var(--cat-2)", gloss: "Placed at the start of the year it was adopted" },
      eu: { label: "EU AI Act applies", color: "var(--cat-1)", gloss: "In force for EU members from August 2024" },
      au: { label: "African Union strategy", color: "var(--cat-3)", gloss: "Endorsed for AU members in July 2024" },
    };
    // When each country first took each colour.
    const marks = N.map((n) => {
      const y = yearOf(n.glance && n.glance.firstStrategy);
      return { n, strategy: y ? `${y}-01` : null, eu: codeOf(n, "route").v === "eu" ? "2024-08" : null, au: hasRef(n, "#au") ? "2024-07" : null };
    });
    const colourAt = (mk, m) => (mk.eu && mk.eu <= m ? "eu" : mk.strategy && mk.strategy <= m ? "strategy" : mk.au && mk.au <= m ? "au" : null);
    const deals = [...(D.collaborations || [])].map((c) => ({ c, m: monthKey(c.date) })).sort((a, b) => a.m.localeCompare(b.m));
    const events = [
      ...marks.filter((x) => x.strategy).map((x) => ({ m: x.strategy, kind: "strategy", text: `${x.n.name}: national AI strategy`, href: `#${x.n.id}` })),
      ...deals.map(({ c, m }) => ({ m, kind: "deal", text: c.short || c.title, sub: partnerKind(c), href: `#collab/${c.id}` })),
      { m: "2024-07", kind: "au", text: "African Union endorses its Continental AI Strategy" },
      { m: "2024-08", kind: "eu", text: "EU AI Act enters into force" },
    ].sort((a, b) => a.m.localeCompare(b.m));

    let i = months.length - 1, playing = false, timer = 0;
    const sq = narrowScreen(), W = sq ? 440 : 900, H = sq ? 440 : 640;
    const START = { lon: 20, lat: 18, k: 1 };
    const globe = createGlobe({ W, H, pad: sq ? 40 : 56, maxK: 8, cls: "spread-map", modeSwitch: false, flatOnly: true, view0: START, onUser: () => { stop(); },
      fills: (f) => { const mk = marks.find((x) => x.n.isoN === f.id); return mk ? { id: mk.n.id } : null; },
      label: "Globe of national AI strategies and agreements over time" });
    const card = el("div", { class: "card spr-map" });
    const lineOld = s("path", { class: "spr-line" }), lineNew = s("path", { class: "spr-line is-new" }), rings = s("g", {});
    const segs = [];
    if (globe) {
      card.append(globe.node);
      globe.over.append(lineOld, lineNew); globe.top.append(rings);
      for (const { c, m } of deals) {
        const pairs = c.kind === "bilateral" ? [[c.a, c.b]] : c.members.map((x) => [c.hub, x]);
        for (const [k1, k2] of pairs) { const a = party(k1), b = party(k2); if (a && b) segs.push({ m, samples: globe.arcSamples(a.geo, b.geo, c.kind === "bilateral" ? 1 : 0.75) }); }
      }
      globe.onDraw(() => {
        const m = months[i], recent = months[Math.max(0, i - 5)];
        let dOld = "", dNew = "";
        for (const sg of segs) { if (sg.m > m) continue; const d = globe.arcPath(sg.samples); if (sg.m >= recent) dNew += d; else dOld += d; }
        lineOld.setAttribute("d", dOld); lineNew.setAttribute("d", dNew);
        // A ring round each country that changed colour in the last three months.
        const from = months[Math.max(0, i - 2)];
        rings.replaceChildren(...marks.filter((mk) => ["strategy", "eu", "au"].some((k) => mk[k] && mk[k] >= from && mk[k] <= m)).map((mk) => {
          const p = globe.point(mk.n.geo); if (p.z <= 0.02) return null;
          return s("circle", { class: "spr-ring", cx: p.x, cy: p.y, r: 7 * globe.unit() });
        }).filter(Boolean));
      });
    } else card.append(el("p", { class: "muted" }, "Map libraries failed to load."));

    const dateEl = el("div", { class: "spr-date", "aria-live": "off" }), counts = el("div", { class: "spr-counts" }), feed = el("ol", { class: "spr-feed" });
    const slider = el("input", { type: "range", class: "spr-slider", min: 0, max: months.length - 1, value: i, "aria-label": "Month" });
    const playLabel = el("span", {}), playBtn = el("button", { type: "button", class: "spr-play" }, el("i", { class: "spr-play-ico", "aria-hidden": "true" }), playLabel);
    // Above the slider, one bar per month: how many strategies and agreements are dated to it. Years are marked below.
    const last = Math.max(1, months.length - 1), monthAt = new Map(months.map((m, j) => [m, j])), load = months.map(() => 0);
    for (const e of events) if (monthAt.has(e.m)) load[monthAt.get(e.m)]++;
    const most = Math.max(1, ...load);
    const bars = load.map((n) => el("i", { style: `height:${n ? Math.max(10, Math.round(Math.sqrt(n / most) * 100)) : 0}%` }));
    const scrub = el("div", { class: "spr-scrub" },
      el("div", { class: "spr-hist", "aria-hidden": "true" }, bars),
      slider,
      el("div", { class: "spr-years", "aria-hidden": "true" }, months.map((m, j) => (m.endsWith("-01") ? el("span", { style: `left:${(j / last) * 100}%` }, m.slice(0, 4)) : null))));
    const paint = () => {
      const m = months[i];
      slider.value = i; slider.style.setProperty("--p", `${(i / last) * 100}%`);
      slider.setAttribute("aria-valuetext", monthLabel(m));
      bars.forEach((bar, j) => { bar.classList.toggle("is-on", j <= i); bar.classList.toggle("is-now", j === i); });
      dateEl.textContent = monthLabel(m);
      playLabel.textContent = playing ? "Pause" : i === months.length - 1 ? "Play from 2017" : "Play";
      playBtn.classList.toggle("is-playing", playing);
      if (globe) for (const mk of marks) { const k = colourAt(mk, m); globe.setFill(mk.n.isoN, k ? KINDS[k].color : null); }
      const nStrat = marks.filter((mk) => mk.strategy && mk.strategy <= m).length, nDeals = deals.filter((d) => d.m <= m).length;
      counts.replaceChildren(
        el("div", {}, el("b", {}, nStrat), el("span", {}, nStrat === 1 ? "national strategy" : "national strategies")),
        el("div", {}, el("b", {}, nDeals), el("span", {}, nDeals === 1 ? "agreement" : "agreements")));
      const upTo = events.filter((e) => e.m <= m).slice(-8).reverse();
      feed.replaceChildren(...upTo.map((e) => el("li", { class: `spr-ev is-${e.kind}${e.m === m ? " is-now" : ""}` },
        el("time", {}, monthLabel(e.m)), e.href ? el("a", { href: e.href }, e.text) : el("span", {}, e.text), e.sub ? el("span", { class: "spr-sub" }, e.sub) : null)));
      if (globe) globe.invalidate();
    };
    const stop = () => { playing = false; clearInterval(timer); paint(); };
    const play = () => {
      if (i >= months.length - 1) i = 0;
      playing = true;
      clearInterval(timer);
      timer = setInterval(() => { if (!card.isConnected) return clearInterval(timer); if (i >= months.length - 1) return stop(); i++; paint(); }, 140);
      paint();
    };
    playBtn.addEventListener("click", () => (playing ? stop() : play()));
    slider.addEventListener("input", () => { if (playing) { playing = false; clearInterval(timer); } i = +slider.value; paint(); });
    const key = el("div", { class: "spr-key" }, Object.values(KINDS).map((k) => el("div", { class: "spr-key-i" }, swatch(k.color), el("span", {}, el("span", { class: "lg-label" }, k.label), el("span", { class: "lg-gloss" }, k.gloss)))),
      el("div", { class: "spr-key-i" }, el("i", { class: "spr-key-line" }), el("span", {}, el("span", { class: "lg-label" }, "Agreement"), el("span", { class: "lg-gloss" }, "Darker in its first six months"))));
    paint();
    view.replaceChildren(
      Object.assign(pageHead("Agreements", "AI policy beyond the frontier"), { className: "page-head is-center" }),
      collabViews("spread"),
      el("section", { class: "spr" },
        el("div", { class: "spr-main" }, card,
          el("div", { class: "spr-panel" },
            el("div", { class: "spr-now" }, playBtn, dateEl, counts),
            scrub),
          key),
        el("aside", { class: "spr-side" }, el("h2", { class: "spr-h" }, "Latest by this date"), feed)));
  }

  // ---------------------------------------------------------------- findings (#findings)
  // What the coded model shows across all nations. Every number is counted from the data when the page is drawn,
  // and every group opens to the nations behind it, each linked to the fact or agreement its code rests on.
  function renderFindings() {
    const total = N.length;
    const cnt = (key, v) => N.filter((n) => codeOf(n, key).v === v).length;
    const of = (key, v) => N.filter((n) => codeOf(n, key).v === v);
    const median = (xs) => { const a = xs.filter((x) => x != null).sort((x, y) => x - y); return a.length ? a[Math.floor((a.length - 1) / 2)] : null; };
    const nchip = (n, href, extra) => el("a", { class: "nchip", href }, `${n.flag} ${n.name}`, extra ? el("span", { class: "nchip-x" }, extra) : null);
    // The nations behind each value of a field, each linking to what its code rests on.
    const evidence = (key, { skip = [], extra } = {}) => el("details", { class: "fd-evidence" },
      el("summary", {}, "See the nations behind each number"),
      fieldOf(key).values.filter((val) => !skip.includes(val.v)).map((val) => {
        const list = of(key, val.v).sort((a, b) => a.name.localeCompare(b.name));
        return list.length ? el("div", { class: "fd-group" },
          el("h3", {}, swatch(val.color), `${val.label} · ${list.length}`),
          el("p", { class: "muted small" }, val.def),
          el("div", { class: "nchips" }, list.map((n) => nchip(n, evidenceHref(n, key), extra && extra(n))))) : null;
      }));
    const onMap = (key) => el("button", { type: "button", class: "table-toggle", onclick: () => { state.colorBy = key; go("nations"); } }, `Show ${fieldOf(key).label.toLowerCase()} on the map →`);
    const finding = (i, claim, ...body) => el("section", { class: "card fd" }, el("div", { class: "fd-num" }, String(i)), el("div", { class: "fd-body" }, el("h2", {}, claim), body));

    // 3: size and income by approach
    const gdp = (n) => (n.stats.gdpPerCapita ? n.stats.gdpPerCapita.v : null), pop = (n) => (n.stats.population ? n.stats.population.v : null);
    const sizeRows = fieldOf("posture").values.map((val) => {
      const list = of("posture", val.v);
      return [el("span", {}, swatch(val.color), val.label), String(list.length), compact(median(list.map(pop))), `$${fmtInt(median(list.map(gdp)))}`, `#${median(list.map(rankOf))}`];
    });
    // 4: compute, with income
    const hasCompute = N.filter((n) => codeOf(n, "compute").v !== "none");
    const medGdp = (v) => `$${fmtInt(median(of("compute", v).map(gdp)))}`;
    const allIn = (v, group) => of("compute", v).every((n) => n.group === group);
    // 5: outside bodies
    const OUTSIDE = /UNESCO|UNDP|World Bank/;
    const helped = N.map((n) => ({ n, i: n.facts.findIndex((f) => OUTSIDE.test(f.text)) })).filter((x) => x.i >= 0);
    const helpedIn = (v) => helped.filter((x) => codeOf(x.n, "posture").v === v).length;
    // 6: agreements
    const collabs = D.collaborations || [];
    const partyTo = (c, id) => c.a === id || c.b === id || c.hub === id || (c.members || []).includes(id);
    const inAny = N.filter((n) => collabs.some((c) => partyTo(c, n.id)));
    const inPair = N.filter((n) => collabs.some((c) => c.kind === "bilateral" && partyTo(c, n.id)));
    const multi = of("bloc", "multi").map((n) => n.name);

    view.replaceChildren(el("article", { class: "findings" },
      pageHead("Findings"),
      el("p", { class: "note fd-note" }, "Each nation is coded on four questions: what leads its AI policy, where its rules come from, where its compute comes from, and which outside power it is tied to. The codes are editorial readings of the sourced facts, the rules are in ", el("a", { href: "#method" }, "Method"), ", and every count below is recalculated from the data. “None on record” means this site has no sourced fact, which is not proof that nothing exists.", SCOPE.pending.length ? ` So far the site covers ${N.length} countries: all ${N.filter((n) => !isLarge(n)).length} with fewer than 15 million people and ${N.filter(isLarge).length} of the ${N.filter(isLarge).length + SCOPE.pending.length} larger ones. The other ${SCOPE.pending.length} are still to be added.` : ""),

      finding(1, "Few countries outside the frontier write their own AI rules.",
        el("p", {}, `${cnt("route", "own")} of ${total} have an AI law or bill of their own. ${cnt("route", "eu")} take the EU AI Act as members of the EU or the EEA, ${cnt("route", "regional")} sit under a regional body's framework or a treaty, and ${cnt("route", "none")} have no AI rules on record. For most of them the question is which outside rulebook to live under, not what to write.`),
        shareBar("route", N), el("div", { class: "fd-foot" }, onMap("route")), evidence("route")),

      finding(2, "Most lead with a strategy, not a law.",
        el("p", {}, `${cnt("posture", "adopt")} nations lead with adoption: a national strategy, programme or investment to use and build AI. ${cnt("posture", "regulate")} lead with binding rules. ${cnt("posture", "align")} have no strategy or law of their own yet and are aligning with an outside framework or working from an assessment led by a body such as UNESCO or UNDP, and ${cnt("posture", "absent")} have no AI policy yet.`),
        shareBar("posture", N), el("div", { class: "fd-foot" }, onMap("posture")), evidence("posture")),

      finding(3, "The smaller and poorer the state, the more its AI policy is written elsewhere, or not at all.",
        el("p", {}, "Nations that lead with their own strategy or rules are larger and richer, and rank higher on government AI readiness, than those that are aligning with outside frameworks. Those with no AI policy yet are the smallest and poorest."),
        el("div", { class: "fd-scroll" }, table(["Approach", "Nations", "Median population", "Median GDP per capita", "Median readiness rank"], sizeRows, [1, 2, 3, 4])),
        el("p", { class: "muted small fd-src" }, `Population and GDP per capita: World Bank. Readiness rank: Oxford Insights ${OXFORD_YEAR}, of `, String(OXFORD_TOTAL), " governments; unranked nations are left out of that median. ", sourceChips([S.wbPop, S.wbGdp, S.oxford]))),

      finding(4, "Owning compute is for the rich. The rest share it or bring in a partner.",
        el("p", {}, `${hasCompute.length} nations have an AI computing facility or plan on record. ${cnt("compute", "shared")} share one${allIn("shared", "Europe") ? ", all of them in Europe, through EuroHPC AI Factories or a consortium supercomputer" : ""}. ${cnt("compute", "own")} have a national facility of their own (median GDP per capita ${medGdp("own")}), and ${cnt("compute", "foreign")} rely on a foreign company, government or donor (median ${medGdp("foreign")}).`),
        shareBar("compute", hasCompute),
        el("p", { class: "muted small fd-src" }, `The other ${total - hasCompute.length} have nothing on record. That partly reflects gaps in this site's facts, so read this finding as a pattern among the ${hasCompute.length}, not a census.`),
        el("div", { class: "fd-foot" }, onMap("compute")), evidence("compute", { skip: ["none"], extra: (n) => (gdp(n) ? `$${compact(gdp(n))}` : null) })),

      finding(5, "Outside bodies often hold the pen.",
        el("p", {}, `${helped.length} nations have a fact on this site in which UNESCO, UNDP or the World Bank takes part, most often by running the readiness assessment or helping to draft the strategy. They include ${helpedIn("align")} of the ${cnt("posture", "align")} nations coded as aligning and ${helpedIn("absent")} of the ${cnt("posture", "absent")} with no AI policy yet.`),
        el("details", { class: "fd-evidence" }, el("summary", {}, "See the nations and the facts"),
          el("div", { class: "nchips" }, helped.sort((a, b) => a.n.name.localeCompare(b.n.name)).map((x) => nchip(x.n, `#${x.n.id}/f${x.i}`))))),

      finding(6, "They cooperate in groups more than in pairs, and few are tied to more than one big power.",
        el("p", {}, `${inAny.length} of ${total} are party to at least one AI agreement between governments, but only ${inPair.length} have a two-country deal; the other ${inAny.length - inPair.length} appear only in groups such as CARICOM, the Pacific Islands Forum or the Council of Europe convention. On ties to the big powers, ${cnt("bloc", "eu")} are tied to Europe, ${cnt("bloc", "us")} to the United States and ${cnt("bloc", "cn")} to China. ${multi.length ? `Only ${multi.length} are tied to more than one: ${multi.join(", ")}.` : ""}`),
        shareBar("bloc", N.filter((n) => codeOf(n, "bloc").v !== "none")),
        el("p", { class: "muted small fd-src" }, `The other ${cnt("bloc", "none")} have no such tie on record. Deals with other partners, such as the Gulf states, India, Japan or South Korea, are on the `, el("a", { href: "#collab" }, "Agreements"), " page."),
        evidence("bloc", { skip: ["none"] }))));
  }

  // ---------------------------------------------------------------- search and ask (#ask)
  // One field, read three ways: a name goes straight to its page, a topic lists instruments grouped by approach, a
  // question is answered as a short brief by /api/ask (see api/ask.js). All three are read through a country lens:
  // the reader's own country and the countries most like it come first.
  const K_LENS = "atlas-lens";
  const Lens = {
    read() { try { const v = JSON.parse(localStorage.getItem(K_LENS)); if (v && byId(v.home)) return { home: v.home, add: (v.add || []).filter(byId), remove: (v.remove || []).filter(byId) }; } catch {} return { home: null, add: [], remove: [] }; },
    write(v) { try { localStorage.setItem(K_LENS, JSON.stringify(v)); } catch {} },
  };
  // What a country is matched on (data/peers.js): population within a third to three times, and the same legal
  // tradition. Income group is held in the data but not used: the reader asked for it to be left out.
  const peerAttrs = (n) => { const a = ((D.peers || {}).attrs || {})[n.id] || []; return { pop: n.stats && n.stats.population ? n.stats.population.v : null, legal: a[1] || null }; };
  function peerMatch(home, n) {
    const h = peerAttrs(home), c = peerAttrs(n);
    const ratio = h.pop && c.pop ? c.pop / h.pop : null;
    const m = { pop: ratio != null && ratio >= 1 / 3 && ratio <= 3, legal: !!h.legal && h.legal === c.legal };
    return { n, attrs: c, m, score: m.pop + m.legal, far: ratio ? Math.abs(Math.log(ratio)) : 99 };
  }
  // The comparable countries: every country that matches on both, nearest in size first (up to 8); if that leaves
  // fewer than 6, countries with the same legal tradition outside the size band, nearest in size first, then
  // countries of similar size. Then the reader's own additions and removals.
  function peerSet(lens) {
    const home = byId(lens.home);
    if (!home) return [];
    const all = N.filter((n) => n.id !== home.id).map((n) => peerMatch(home, n)).sort((a, b) => b.score - a.score || a.far - b.far);
    let auto = all.filter((x) => x.score === 2).slice(0, 8);
    if (auto.length < 6) auto = auto.concat(all.filter((x) => x.score === 1).sort((a, b) => b.m.legal - a.m.legal || a.far - b.far).slice(0, 6 - auto.length));
    const out = auto.filter((x) => !lens.remove.includes(x.n.id));
    for (const id of lens.add) if (!out.some((x) => x.n.id === id)) { const x = all.find((y) => y.n.id === id); if (x) out.push(Object.assign({ manual: true }, x)); }
    return out;
  }

  // Words, as the server reads them (api/ask.js).
  const SEARCH_STOP = new Set("a an and are as at be been by do does did for from has have how in is it its of on or that the their there this to was were what when where which who whom why will with about any into than then them they had not you your can could would should i me my we our ai artificial intelligence".split(" "));
  const searchNorm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const searchStem = (w) => (w.length > 4 ? w.replace(/(ies|es|s|ing|ed)$/, "") : w);
  const searchToks = (s) => (searchNorm(s).match(/[a-z0-9]+/g) || []).filter((w) => !SEARCH_STOP.has(w)).map(searchStem);
  const SEARCH_ALSO = { law: ["act", "bill", "legislation", "statute"], legislation: ["law", "act", "bill"], regulation: ["law", "act", "bill", "regulat"], procurement: ["procure", "purchas", "tender", "buy"], deepfake: ["deepfak", "imitation", "likeness", "synthetic"], school: ["education", "student", "teacher"], education: ["school", "student", "teacher"], guidance: ["guideline", "guide", "framework"], strategy: ["roadmap", "plan"], compute: ["supercomputer", "gpu", "datacentre"], health: ["hospital", "medical", "healthcare"], police: ["policing", "facial"], election: ["electoral", "vote"], child: ["children", "minor"], copyright: ["author", "intellectual"], privacy: ["data protection", "personal data"] };
  let searchIndex = null;
  // Every instrument (data/instruments.js) and every other record, with its words, built on first use.
  function searchData() {
    if (searchIndex) return searchIndex;
    const I = D.instruments, inst = I.build(D), ids = new Set(inst.map((x) => x.id)), other = [], byRecord = new Map();
    const words = (t) => new Set(searchToks(t));
    for (const x of inst) { x.words = words(x.text); x.flat = searchNorm(x.text); }
    for (const n of N) {
      byRecord.set(`country:${n.id}`, { id: `country:${n.id}`, kind: "country", n: [n.id], title: `${n.name}: country page`, date: "", level: null, href: `#${n.id}`, links: [] });
      n.facts.forEach((f) => { const id = I.factId(n, f); byRecord.set(id, { id, kind: "fact", n: [n.id], title: `${n.name}: ${f.topic || "fact"}`, date: f.date || "", level: f.level, href: `#${n.id}`, links: (f.sources || []).map((s) => [s.t, s.u]) }); if (!ids.has(id)) other.push({ id, kind: "fact", n: [n.id], title: I.first(f.text), year: (String(f.date || "").match(/\d{4}/) || [""])[0], href: `#${n.id}`, sources: f.sources || [], words: words(`${f.topic} ${f.text}`), flat: searchNorm(f.text) }); });
      n.news.forEach((f) => { const id = I.newsId(n, f); byRecord.set(id, { id, kind: "news", n: [n.id], title: `${n.name}: ${f.title}`, date: f.date || "", level: f.level, href: `#${n.id}`, links: (f.sources || []).map((s) => [s.t, s.u]) }); other.push({ id, kind: "news", n: [n.id], title: f.title, year: (String(f.date || "").match(/\d{4}/) || [""])[0], href: `#${n.id}`, sources: f.sources || [], words: words(`${f.title} ${f.summary}`), flat: searchNorm(`${f.title} ${f.summary}`) }); });
      ((D.docs || {})[n.id] || []).forEach((d) => { const id = I.docId(n, d); byRecord.set(id, { id, kind: "document", n: [n.id], title: `${n.name}: ${d.t}`, date: String(d.year || ""), level: null, href: `#${n.id}`, links: [[d.t, d.u]] }); });
    }
    for (const c of D.collaborations) { const id = I.collabId(c); byRecord.set(id, { id, kind: "agreement", n: [], title: `Agreement: ${c.title}`, date: c.date || "", level: c.level, href: `#collab/${c.id}`, links: (c.sources || []).map((s) => [s.t, s.u]) }); }
    const codes = new Map(inst.map((x) => [x.id, x]));
    return (searchIndex = { inst, other, byRecord, codes });
  }
  // A record matches when each word of the query, or a word that means the same, is in it.
  function searchMatch(q) {
    const toks = [...new Set(searchToks(q))];
    if (!toks.length) return () => false;
    const sets = toks.map((w) => [w, ...(SEARCH_ALSO[w] || []).map(searchStem)]);
    return (x) => sets.every((alts) => alts.some((w) => (w.includes(" ") ? x.flat.includes(w) : x.words.has(w) || (w.length >= 5 && x.flat.includes(w)))));
  }
  // What the reader typed: a name, a question or a topic.
  function searchIntent(q) {
    const k = searchNorm(q).replace(/[^a-z0-9]+/g, " ").trim();
    const same = (t) => searchNorm(t).replace(/[^a-z0-9]+/g, " ").trim() === k;
    const n = N.find((x) => same(x.name)) || (k.length >= 4 ? N.find((x) => same(x.name.replace(/\s*\(.*\)$/, ""))) : null);
    if (n) return { type: "go", href: `#${n.id}` };
    const c = D.collaborations.find((x) => same(x.title) || (x.short && same(x.short)));
    if (c) return { type: "go", href: `#collab/${c.id}` };
    for (const m of N) { const d = ((D.docs || {})[m.id] || []).find((x) => same(x.t)); if (d && !/^EU AI Act/.test(d.t)) return { type: "go", href: `#${m.id}` }; }
    // A topic is a word or a short phrase ("procurement", "deepfake rules"). Anything that reads as a sentence is a
    // question, whether or not it ends in a question mark: a question word or a verb anywhere, "I", "we", or five words or more.
    const words = q.trim().split(/\s+/);
    if (/\?\s*$/.test(q) || words.length >= 5 || /\b(what|which|who|whom|how|why|where|when|should|can|could|does|do|did|is|are|was|were|has|have|will|would|compare|list|explain|tell|show|find|i|i'm|im|we|we're|my|our|us|me|curious|wondering|looking|want|need)\b/i.test(q)) return { type: "ask" };
    return { type: "topic" };
  }
  // Narrowing a question asks for in its own words, so the reader does not have to press a button to get it.
  function searchNarrowing(q) {
    const f = {}, k = ` ${searchNorm(q).replace(/[^a-z0-9]+/g, " ")} `;
    if (/ (binding|legally binding|in force|enacted|mandatory|enforceable) /.test(k) && !/ non binding | not binding /.test(k)) f.binding = true;
    // "Comparable countries" is not read as a limit: the country lens already puts them first, and limiting to them often leaves nothing.
    if (/ (recent|recently|latest|lately|newest|this year|last year|since 2024|since 2025|2025|2026|now|currently|being passed|being drafted|under way|underway) /.test(k)) f.since = true;
    const named = N.filter((n) => k.includes(` ${searchNorm(n.name).replace(/[^a-z0-9]+/g, " ")} `));
    if (named.length === 2 && / (compare|compared|versus|vs|against|differ|difference|between) /.test(k)) return { compare: named.map((n) => n.id) };
    return f;
  }

  const ASK_PIVOTS = [["binding", "Binding only"], ["since", "Since 2024"]];
  // mode: "" (empty) | "topic" | "ask". brief: the sections of an answer as they arrive.
  let askState = { q: "", mode: "", f: {}, busy: false, brief: null, error: null, saved: null, more: {}, read: false };
  const b64 = { enc: (u8) => btoa(String.fromCharCode(...u8)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), dec: (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0)) };
  async function pack(obj) {
    const raw = new TextEncoder().encode(JSON.stringify(obj));
    if (typeof CompressionStream !== "function") return "j" + b64.enc(raw);
    const buf = await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer();
    return "d" + b64.enc(new Uint8Array(buf));
  }
  async function unpack(s) {
    const u8 = b64.dec(s.slice(1));
    if (s[0] === "j") return JSON.parse(new TextDecoder().decode(u8));
    return JSON.parse(await new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text());
  }

  // The Search page is drawn by search.js (with search-viz.js and search-preview.js) when it has loaded; it gets
  // this page's helpers through the bridge below. The older page underneath stays as the fallback.
  const ARCH = (window.ARCH = { D, N, view, el, byId, go, href, fmtDate, dateValue, domain, compact, pageHead, pageKey, CLEAN, isDark, Lens, peerSet, peerAttrs, peerMatch, searchData, searchMatch, searchIntent, searchNarrowing, pack, unpack, newsImage, badge, shortName });
  function renderAsk() {
    if (window.ArchSearch && typeof window.ArchSearch.render === "function") return window.ArchSearch.render(ARCH);
    const I = D.instruments;
    let lens = Lens.read();
    // An address can carry the question (/ask?q=…), the reader's country for a first visit (&as=nz), or a saved brief (#b=…).
    if (!askState.read) {
      askState.read = true;
      const p = new URLSearchParams(CLEAN ? location.search : "");
      if (!lens.home && byId(p.get("as"))) { lens = { home: p.get("as"), add: [], remove: [] }; Lens.write(lens); }
      const saved = CLEAN && /^#b=/.test(location.hash) ? location.hash.slice(3) : null;
      if (saved) unpack(saved).then((s) => { askState = Object.assign(askState, { q: s.q, mode: "ask", f: s.f || {}, brief: restore(s), saved: s, busy: false, error: null }); if (pageKey() === "ask") renderAsk(); }).catch(() => { askState.error = "That saved answer could not be opened."; if (pageKey() === "ask") renderAsk(); });
      else if (p.get("q")) { askState.q = p.get("q").slice(0, 300); askState.mode = p.get("m") === "ask" ? "ask" : searchIntent(askState.q).type === "ask" ? "ask" : "topic"; if (askState.mode === "ask") { askState.f = searchNarrowing(askState.q); askState.inferred = true; queueMicrotask(() => ask()); } }
    }
    const peers = () => peerSet(lens);
    const peerIds = () => peers().map((x) => x.n.id);
    const address = (extra) => { if (!CLEAN) return; const p = new URLSearchParams(); if (askState.q) p.set("q", askState.q); if (askState.mode === "ask") p.set("m", "ask"); if (lens.home) p.set("as", lens.home); history.replaceState(null, "", "/ask" + (askState.q ? "?" + p : "") + (extra || "")); };

    const input = el("input", { type: "search", class: "ask-input", placeholder: "A country, a topic or a question", "aria-label": "Search or ask", maxlength: "300", autocomplete: "off", value: askState.q });
    const lensBox = el("div", { class: "lens" });
    const out = el("div", { class: "ask-out", "aria-live": "polite", "data-no-gloss": true });
    const examples = ["What policies or laws have you seen that would be useful for governing autonomous agents?", "What have countries without their own AI law done about AI in public services?", "How have small states set up an AI regulator, and what did it take?", "Are there partnerships worth joining on AI safety testing?"];

    // ---- the country lens
    const lensOpen = false;
    function drawLens() {
      const home = byId(lens.home), set = peers();
      const pick = el("select", { class: "lens-select", "aria-label": "Viewing as", onchange: (e) => { lens = { home: e.target.value || null, add: [], remove: [] }; Lens.write(lens); drawLens(); address(); draw(); } },
        el("option", { value: "" }, "Choose your country"), N.slice().sort((a, b) => a.name.localeCompare(b.name)).map((n) => el("option", { value: n.id, selected: n.id === lens.home || null }, n.name)));
      const kids = [el("div", { class: "lens-line" }, el("label", { class: "lens-label" }, "Viewing as ", pick),
        home ? null : el("span", { class: "lens-peers" }, "Results are then ranked for your country."))];
      // The comparable countries still rank results; the panel that lists and edits them is kept below but not shown.
      if (home && lensOpen) {
        const h = peerAttrs(home), src = (D.peers || {}).sources || {};
        const cell = (text, ok) => el("td", { class: ok === false ? "is-off" : null }, text || "No value", ok === false ? el("span", { class: "sr-only" }, " (differs)") : null);
        const row = (x, own) => el("tr", { class: own ? "is-home" : null },
          el("th", { scope: "row" }, el("a", { href: `#${x.n.id}` }, x.n.name), x.manual ? el("span", { class: "lens-tag" }, "added by you") : null),
          cell(x.attrs.pop ? compact(x.attrs.pop) : null, own ? null : x.m.pop), cell(x.attrs.legal, own ? null : x.m.legal),
          el("td", {}, own ? null : el("button", { type: "button", class: "linklike small", onclick: () => { if (x.manual) lens.add = lens.add.filter((id) => id !== x.n.id); else lens.remove.push(x.n.id); Lens.write(lens); drawLens(); draw(); } }, "Remove")));
        const rest = N.filter((n) => n.id !== home.id && !set.some((x) => x.n.id === n.id)).sort((a, b) => a.name.localeCompare(b.name));
        kids.push(el("div", { class: "lens-why" },
          el("p", {}, `Countries are compared with ${home.name} on two things: a population between a third and three times its own, and the same legal tradition. Those matching both come first, nearest in size first; if fewer than six do, countries with the same legal tradition outside that size range are added, nearest in size first. A struck-through value is one that differs.`),
          el("div", { class: "table-scroll" }, el("table", { class: "ref-table lens-table" },
            el("thead", {}, el("tr", {}, el("th", {}, "Country"), el("th", {}, "Population"), el("th", {}, "Legal tradition"), el("th", {}, el("span", { class: "sr-only" }, "Remove")))),
            el("tbody", {}, row({ n: home, attrs: h, m: {} }, true), set.map((x) => row(x))))),
          el("div", { class: "lens-edit" },
            el("select", { "aria-label": "Add a country", onchange: (e) => { const id = e.target.value; if (!id) return; lens.remove = lens.remove.filter((x) => x !== id); if (!lens.add.includes(id)) lens.add.push(id); Lens.write(lens); drawLens(); draw(); } }, el("option", { value: "" }, "Add a country"), rest.map((n) => el("option", { value: n.id }, n.name))),
            lens.add.length || lens.remove.length ? el("button", { type: "button", class: "linklike small", onclick: () => { lens.add = []; lens.remove = []; Lens.write(lens); drawLens(); draw(); } }, "Reset to the automatic set") : null),
          el("p", { class: "lens-src" }, "Sources: ", ["population", "legal"].filter((k) => src[k]).flatMap((k, i) => [i ? "; " : "", el("a", { href: src[k].u, target: "_blank", rel: "noopener noreferrer" }, src[k].t)]), ". Income is not used. Whether a country has a frontier AI lab, and how far it relies on foreign AI providers, are not used either: no official source gives them for every country.")));
      }
      lensBox.replaceChildren(...kids);
    }

    // ---- shared pieces
    const bind = (b) => (b ? el("span", { class: `bind bind-${b}` }, I.BINDING[b]) : el("span", { class: "bind bind-none" }, "Not coded"));
    let citeScope = "";
    const jump = (n, scope = citeScope) => () => { const t = document.getElementById(`ask-src-${scope}${n}`); if (!t) return; t.scrollIntoView({ behavior: "smooth", block: "center" }); t.classList.remove("is-hit"); void t.offsetWidth; t.classList.add("is-hit"); };
    // Text with its [1] marks turned into small numerals that point at the footnotes below.
    const inline = (t) => String(t).replace(/\s+(?=\[\d)/g, "").split(/(\[\d+(?:,\s*\d+)*\])/).flatMap((part) => {
      const m = /^\[([\d,\s]+)\]$/.exec(part);
      return m ? m[1].split(",").map((x) => el("button", { type: "button", class: "ask-cite", "aria-label": `Footnote ${x.trim()}`, onclick: jump(x.trim()) }, x.trim())) : [part];
    });
    const countryCell = (ids) => el("td", { class: "ref-country" }, ids.length ? ids.slice(0, 3).flatMap((id, i) => { const n = byId(id); return n ? [i ? ", " : "", el("a", { href: `#${id}` }, n.name)] : []; }) : "Several", ids.length > 3 ? ` and ${ids.length - 3} more` : "");
    // Rows in three bands: the reader's country, the comparable countries, everyone else.
    const band = (ids) => (lens.home && ids.includes(lens.home) ? 0 : ids.some((id) => peerIds().includes(id)) ? 1 : 2);
    const divider = (label, cols) => el("tr", { class: "ref-divider" }, el("th", { colspan: String(cols), scope: "colgroup" }, label));
    function banded(rows, cols, make) { return (lens.home ? rows.slice().sort((a, b) => band(a.n) - band(b.n)) : rows).map(make); }

    // ---- a topic: instruments grouped by approach
    function drawTopic() {
      const data = searchData(), hit = searchMatch(askState.q);
      const found = data.inst.filter(hit).sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const others = data.other.filter(hit).sort((a, b) => String(b.year).localeCompare(String(a.year)));
      const askLink = el("button", { type: "button", class: "linklike", onclick: () => { askState.mode = "ask"; ask(); } }, "Ask it as a question instead");
      const head = el("header", { class: "brief-head" }, el("h2", { class: "brief-title" }, askState.q),
        el("p", { class: "brief-meta" }, found.length ? `${found.length} instrument${found.length === 1 ? "" : "s"}, grouped by approach. Records to ${fmtDate(D.meta.asOf)}. ` : `No instruments match. Records to ${fmtDate(D.meta.asOf)}. `, askLink, "."));
      const table = (rows, key, make, headRow, cols) => {
        const open = askState.more[key], sorted = lens.home ? rows.slice().sort((a, b) => band(a.n) - band(b.n)) : rows, shown = open ? sorted : sorted.slice(0, 8);
        return [el("div", { class: "table-scroll" }, el("table", { class: "ref-table" }, el("thead", {}, headRow), el("tbody", {}, banded(shown, cols, make)))),
          sorted.length > 8 ? el("button", { type: "button", class: "linklike small ref-more", onclick: () => { askState.more[key] = !open; draw(); } }, open ? "Show fewer" : `Show all ${sorted.length}`) : null];
      };
      const instRow = (x) => el("tr", {}, countryCell(x.n),
        el("td", { class: "ref-what" }, el("div", { class: "ref-title" }, x.sources[0] ? el("a", { href: x.sources[0].u, target: "_blank", rel: "noopener noreferrer" }, x.title) : x.title), x.line ? el("div", { class: "ref-line" }, x.line.length > 190 ? x.line.slice(0, 187).replace(/\s+\S*$/, "") + "…" : x.line) : null, x.level === "single" ? el("div", { class: "ref-flag" }, "Single source") : null),
        el("td", {}, bind(x.binding)), el("td", { class: "ref-num" }, x.year || ""), el("td", {}, x.status));
      const groups = I.APPROACHES.map(([key, label, note]) => ({ key, label, note, rows: found.filter((x) => x.approach === key) })).filter((g) => g.rows.length);
      out.replaceChildren(head,
        ...groups.map((g) => el("section", { class: "ref-group" }, el("h3", {}, g.label, el("span", { class: "ref-count" }, String(g.rows.length))), el("p", { class: "ref-note" }, g.note),
          table(g.rows, g.key, instRow, el("tr", {}, el("th", {}, "Country"), el("th", {}, "Instrument"), el("th", {}, "Type"), el("th", {}, "Year"), el("th", {}, "Status")), 5))),
        others.length ? el("section", { class: "ref-group" }, el("h3", {}, "Other records on this topic", el("span", { class: "ref-count" }, String(others.length))), el("p", { class: "ref-note" }, "Facts and news items that mention it but are not a law, guidance, strategy or agreement."),
          table(others, "other", (x) => el("tr", {}, countryCell(x.n), el("td", { class: "ref-what" }, el("div", { class: "ref-title" }, x.sources[0] ? el("a", { href: x.sources[0].u, target: "_blank", rel: "noopener noreferrer" }, x.title) : x.title)), el("td", { class: "ref-num" }, x.year || "")), el("tr", {}, el("th", {}, "Country"), el("th", {}, "Record"), el("th", {}, "Year")), 3)) : "",
        el("p", { class: "ask-note" }, "Types and statuses are this site's reading of each record. Open the source before citing. ", el("a", { href: "#method" }, "Method")));
    }

    // ---- a question: the brief
    const sourceLine = (s) => {
      const title = s.title.replace(/^Agreement: |^Term: /, "").replace(/: country page$/, "");
      const meta = [s.kind === "country" ? "Country page" : s.kind === "agreement" ? "Agreement" : s.kind === "document" ? "Document" : s.kind === "term" ? "Definition" : s.kind === "news" ? "News" : "Fact", s.date ? fmtDate(s.date) : null, s.level === "single" ? "single source" : null, s.late ? "not yet audited" : null, s.gone ? "no longer on the site" : null].filter(Boolean).join(", ");
      return el("li", { class: "ask-source", id: `ask-src-${citeScope}${s.n}` }, el("span", { class: "ask-source-n" }, s.n),
        el("div", {}, el("a", { class: "ask-source-title", href: s.href }, title), el("div", { class: "ask-source-meta" }, meta),
          s.links.length ? el("div", { class: "ask-source-links" }, s.links.map(([t, u]) => el("a", { href: u, target: "_blank", rel: "noopener noreferrer", title: t }, domain(u), " ↗"))) : null));
    };
    const lensLine = (b) => { const h = byId(b.home); return h ? `For ${h.name}.` : ""; };
    // One answer. `turn` is 1 for the question and 2 for the follow-up; `live` is the answer still being written or just finished.
    function briefNodes(b, q, turn, live) {
      const kids = [];
      citeScope = `${turn}-`;
      const active = ASK_PIVOTS.filter(([k]) => askState.f[k]).map(([, l]) => l.toLowerCase()).concat(askState.f.compare ? [`${askState.f.compare.map((id) => byId(id).name).join(" and ")} only`] : []);
      kids.push(el("header", { class: turn === 2 ? "brief-head is-follow" : "brief-head" }, el("h2", { class: "brief-title" }, q),
        el("p", { class: "brief-meta" }, b ? lensLine(b) : lensLine({ home: lens.home, peers: peerIds() }), active.length ? ` Narrowed to ${active.join(", ")}.` : "", b && b.asOf ? ` Records to ${fmtDate(b.asOf)}.` : "", b && b.made ? ` Generated ${fmtDate(b.made)}.` : "", askState.saved ? " Saved answer." : "")));
      if (live && askState.error) kids.push(el("p", { class: "ask-wait" }, askState.error));
      if (b && b.none) kids.push(el("section", { class: "brief-sec" }, el("p", { class: "brief-short" }, b.none)));
      const sec = (title, ...body) => el("section", { class: "brief-sec" }, el("h3", {}, title), ...body);
      const stepList = (items) => el("ol", { class: "brief-options" }, items.map((o) => el("li", {}, el("div", { class: "brief-opt-head" }, el("strong", {}, o.label), el("span", { class: "brief-effort" }, `${o.effort[0].toUpperCase()}${o.effort.slice(1)} effort`)), el("p", {}, inline(o.text)))));
      if (b && b.short) kids.push(el("section", { class: "brief-sec is-answer" }, el("p", { class: "brief-short" }, inline(b.short))));
      if (b && b.steps) kids.push(sec("Practical steps", el("p", { class: "ref-note" }, "From least to most effort, each with a government that has done it. These are options, not advice."), stepList(b.steps)));
      if (b && b.rows) kids.push(sec("Who has done this", el("div", { class: "table-scroll" }, el("table", { class: "ref-table" },
        el("thead", {}, el("tr", {}, el("th", {}, "Country"), el("th", {}, "Instrument"), el("th", {}, "Year"), el("th", {}, "Type"), el("th", {}, "Status"), el("th", {}, "Source"))),
        el("tbody", {}, banded(b.rows.slice().sort((x, y) => band(x.n) - band(y.n)), 6, (r) => el("tr", {}, countryCell(r.n),
          el("td", { class: "ref-what" }, r.title ? el("div", { class: "ref-title" }, r.title) : null, el("div", { class: r.title ? "ref-line" : "ref-title is-plain" }, r.summary), r.level === "single" || r.late ? el("div", { class: "ref-flag" }, [r.level === "single" ? "Single source" : null, r.late ? "Not yet audited" : null].filter(Boolean).join(". ")) : null),
          el("td", { class: "ref-num" }, r.year || ""), el("td", {}, bind(r.binding)), el("td", {}, r.status || "Not coded"),
          el("td", { class: "ref-src" }, r.link ? el("a", { href: r.link, target: "_blank", rel: "noopener noreferrer" }, domain(r.link), " ↗") : null, inline(`[${r.cite}]`)))))))));
      if (b && b.partners) kids.push(sec("Partnerships to consider", el("div", { class: "table-scroll" }, el("table", { class: "ref-table" },
        el("thead", {}, el("tr", {}, el("th", {}, "Agreement or group"), el("th", {}, "Why it is relevant"), el("th", {}, "Year"), el("th", {}, "Type"), el("th", {}, "Source"))),
        el("tbody", {}, b.partners.map((r) => el("tr", {}, el("td", { class: "ref-country" }, el("a", { href: r.href }, r.title || "Agreement")), el("td", { class: "ref-what" }, el("div", { class: "ref-title is-plain" }, r.summary)),
          el("td", { class: "ref-num" }, r.year || ""), el("td", {}, bind(r.binding)), el("td", { class: "ref-src" }, r.link ? el("a", { href: r.link, target: "_blank", rel: "noopener noreferrer" }, domain(r.link), " ↗") : null, inline(`[${r.cite}]`)))))))));
      // Answers saved before the layout changed keep their two older sections.
      if (b && b.patterns) kids.push(sec("Patterns", el("dl", { class: "brief-dl" }, b.patterns.flatMap((p) => [el("dt", {}, p.name), el("dd", {}, inline(p.text))]))));
      if (b && b.options) kids.push(sec("Starting options", stepList(b.options)));
      if (b && b.gaps && b.gaps.length) kids.push(sec("What the data doesn't show", el("ul", { class: "brief-gaps" }, b.gaps.map((g) => el("li", {}, inline(g))))));
      if (live && askState.busy) kids.push(el("p", { class: "ask-wait" }, b && (b.short || b.rows) ? "The next section is being written." : "Reading the record."));
      if (b && b.sources.length) kids.push(el("section", { class: "brief-sec ask-sources" }, el("h3", {}, "Footnotes"), el("ol", {}, b.sources.map(sourceLine))));
      if (b && b.done) {
        const pivot = (on, label, f) => el("button", { type: "button", class: "pivot", "aria-pressed": String(!!on), onclick: () => { askState.f = f; askState.inferred = false; askState.first = null; ask(); } }, label);
        const pair = b.compare && b.compare.every(byId) ? b.compare : null;
        const note = el("span", { class: "brief-copied", role: "status" });
        const say = (t) => { note.textContent = t; setTimeout(() => { if (note.textContent === t) note.textContent = ""; }, 2400); };
        // Where the browser will not copy, the text is shown selected so it can be copied by hand.
        const byHand = (text) => { const old = out.querySelector(".brief-manual"); if (old) old.remove(); const ta = el("textarea", { class: "brief-manual", readonly: true, rows: text.includes("\n") ? "12" : "3", "aria-label": "Text to copy" }); ta.value = text; note.parentNode.after(ta); ta.focus(); ta.select(); say("Select and copy the text below."); };
        const copy = (text, done) => (navigator.clipboard ? navigator.clipboard.writeText(text).then(() => say(done), () => byHand(text)) : byHand(text));
        if (!b.none && turn === 1 && live) kids.push(el("div", { class: "brief-pivots" }, el("span", { class: "brief-pivots-label" }, "Narrow or compare"),
          ASK_PIVOTS.map(([k, label]) => pivot(askState.f[k], label, Object.assign({}, askState.f, { [k]: !askState.f[k], compare: null }))),
          pair ? pivot(false, `Compare ${byId(pair[0]).name} and ${byId(pair[1]).name}`, { compare: pair }) : null,
          askState.f.compare ? pivot(true, "All countries", {}) : null));
        else if (turn === 1 && live && Object.keys(askState.f).some((k) => askState.f[k])) kids.push(el("div", { class: "brief-pivots" }, pivot(false, "Ask again without narrowing", {})));
        if (!b.none) kids.push(el("div", { class: "brief-actions" },
          el("button", { type: "button", class: "brief-btn", onclick: async () => copy(briefText(b, await link(b)), "Copied.") }, "Copy as briefing note"),
          el("button", { type: "button", class: "brief-btn", onclick: async () => { const u = await link(b); if (turn === 1) address(u.slice(u.indexOf("#"))); copy(u, "Link copied."); } }, "Copy link to this answer"), note));
        kids.push(el("p", { class: "ask-note" }, b.none ? "" : `Generated from ${b.used} record${b.used === 1 ? "" : "s"}. Check sources before citing.`, b.dropped ? ` ${b.dropped} statement${b.dropped === 1 ? " was" : "s were"} left out because ${b.dropped === 1 ? "its" : "their"} source could not be matched.` : "", " ", el("a", { href: "#method" }, "Method")));
      }
      return kids;
    }
    // A conversation is two answers long for now: the question, one follow-up, then a note that this is the limit.
    function drawBrief() {
      const first = askState.first, b = askState.brief;
      const kids = first ? [...briefNodes(first, first.q, 1, false), ...briefNodes(b, (b && b.q) || askState.follow || "", 2, true)] : briefNodes(b, askState.q, 1, true);
      const done = b && b.done && !askState.busy;
      if (done && !first && !askState.saved) {
        const more = el("input", { type: "search", class: "ask-input follow-input", placeholder: "Ask a follow-up", "aria-label": "Ask a follow-up", maxlength: "300", autocomplete: "off" });
        kids.push(el("form", { class: "ask-form follow-form", onsubmit: (e) => { e.preventDefault(); const t = more.value.replace(/\s+/g, " ").trim(); if (t.length >= 3) ask(t); } }, more, el("button", { type: "submit" }, "Ask")));
      } else if (done && first) kids.push(el("p", { class: "follow-limit" }, "This is the limit for now: one question and one follow-up. Stay tuned for further updates."));
      out.replaceChildren(...kids);
    }
    // What a link to a brief carries: its words and the ids of its records, not the records themselves.
    const link = async (b) => `${location.origin}/ask#b=${await pack({ v: 2, q: b.q || askState.q, f: b.f || {}, home: b.home, peers: b.peers, asOf: b.asOf, made: b.made, used: b.used, dropped: b.dropped, compare: b.compare, short: b.short, rows: (b.rows || []).map((r) => ({ id: r.id, cite: r.cite, summary: r.summary })), partners: (b.partners || []).map((r) => ({ id: r.id, cite: r.cite, summary: r.summary })), steps: b.steps, patterns: b.patterns, options: b.options, gaps: b.gaps, src: b.sources.map((s) => s.id) })}`;
    // A saved brief is rebuilt from this site's own records, so its table and footnotes show them as they stand now.
    function restore(s) {
      const data = searchData();
      const sources = (s.src || []).map((id, i) => Object.assign({ n: i + 1, late: false }, data.byRecord.get(id) || { id, kind: "fact", title: "A record", date: "", level: null, href: "#ask", links: [], gone: true }));
      const rebuild = (list) => (list || []).map((r) => { const rec = data.byRecord.get(r.id), code = data.codes.get(r.id); return rec ? { id: r.id, cite: r.cite, summary: r.summary, n: code ? code.n : rec.n, title: rec.kind === "document" || rec.kind === "agreement" ? rec.title.replace(/^Agreement: /, "").replace(/^[^:]+: /, rec.kind === "document" ? "" : "$&") : "", year: (String(rec.date).match(/\d{4}/) || [""])[0], binding: code ? code.binding : null, status: code ? code.status : null, link: rec.links[0] ? rec.links[0][1] : null, level: rec.level, late: false, href: rec.href } : null; }).filter(Boolean);
      const rows = rebuild(s.rows), partners = rebuild(s.partners);
      return { q: s.q, f: s.f || {}, steps: s.steps, partners: partners.length ? partners : null, home: s.home, peers: s.peers || [], asOf: s.asOf, made: s.made, used: s.used, dropped: s.dropped, compare: s.compare, short: s.short, rows: rows.length ? rows : null, patterns: s.patterns, options: s.options, gaps: s.gaps, sources, done: true };
    }
    function briefText(b, url) {
      const plain = (t) => String(t).replace(/\s*\[([\d,\s]+)\]/g, " [$1]");
      const name = (ids) => ids.map((id) => (byId(id) || {}).name).filter(Boolean).slice(0, 3).join(", ") || "Several countries";
      const L = [b.q || askState.q, lensLine(b), `Source: Archipelago, records to ${fmtDate(b.asOf)}. Generated ${fmtDate(b.made)}.`, ""];
      if (b.short) L.push(plain(b.short), "");
      if (b.steps) L.push("PRACTICAL STEPS (least to most effort)", ...b.steps.map((o, i) => `${i + 1}. ${o.label} (${o.effort} effort): ${plain(o.text)}`), "");
      if (b.rows) L.push("WHO HAS DONE THIS", ...b.rows.map((r) => `- ${name(r.n)}${r.year ? `, ${r.year}` : ""}. ${r.title ? r.title + ". " : ""}${r.summary} ${r.binding ? `(${I.BINDING[r.binding]}; ${String(r.status).toLowerCase()})` : "(type not coded)"} [${r.cite}]`), "");
      if (b.partners) L.push("PARTNERSHIPS TO CONSIDER", ...b.partners.map((r) => `- ${r.title}${r.year ? `, ${r.year}` : ""}. ${r.summary} [${r.cite}]`), "");
      if (b.patterns) L.push("PATTERNS", ...b.patterns.map((p) => `- ${p.name}: ${plain(p.text)}`), "");
      if (b.options) L.push("STARTING OPTIONS (least to most effort)", ...b.options.map((o, i) => `${i + 1}. ${o.label} (${o.effort} effort): ${plain(o.text)}`), "");
      if (b.gaps && b.gaps.length) L.push("WHAT THE DATA DOESN'T SHOW", ...b.gaps.map((g) => `- ${plain(g)}`), "");
      L.push("FOOTNOTES", ...b.sources.map((s) => `[${s.n}] ${s.title.replace(/^Agreement: /, "")}${s.date ? ` (${fmtDate(s.date)})` : ""}${s.level === "single" ? ", single source" : ""}${s.late ? ", not yet audited" : ""}. ${s.links.length ? s.links.map(([, u]) => u).join(" ; ") : location.origin + href(s.href)}`), "",
        `Generated from ${b.used} records. Check sources before citing.`, url);
      return L.join("\n");
    }
    let asking = 0;
    async function ask(followUp) {
      const q = followUp || input.value.replace(/\s+/g, " ").trim() || askState.q;
      if (q.length < 3) return;
      const run = ++asking, home = lens.home, ps = peerIds();
      // A follow-up keeps the first answer on the page and sends its words along, so the second answer continues from it.
      const first = followUp && askState.brief && askState.brief.done ? askState.brief : null;
      const said = first ? [first.short, ...(first.steps || []).map((o) => `${o.label}: ${o.text}`), ...(first.rows || []).map((r) => `${r.n.map((id) => (byId(id) || {}).name).join(", ")}: ${r.summary}`)].filter(Boolean).join(" ").replace(/\s*\[[\d,\s]+\]/g, "") : "";
      askState = Object.assign(askState, first ? { first, follow: q, f: {}, busy: true, brief: null, error: null } : { q, first: null, follow: "", mode: "ask", busy: true, brief: null, error: null, saved: null });
      if (!first) address();
      draw(); input.blur();
      const b = { q, f: askState.f, home, peers: ps, sources: [], made: ((d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`)(new Date()) };
      const take = (o) => {
        if (o.error) { askState.error = o.error; return; }
        if (o.answer && !o.s) { b.short = o.answer; b.sources = (o.sources || []).map((x) => Object.assign({ id: x.title, late: false }, x)); Object.assign(b, { done: true, used: b.sources.length, dropped: 0, asOf: D.meta.asOf }); askState.brief = b; return; }
        if (o.sources) b.sources.push(...o.sources);
        if (o.s === "none") { b.none = o.text; b.gaps = o.gaps || []; b.done = true; }
        else if (o.s === "short") b.short = o.text;
        else if (o.s === "rows") b.rows = o.rows;
        else if (o.s === "steps") b.steps = o.items;
        else if (o.s === "partners") b.partners = o.rows;
        else if (o.s === "gaps") b.gaps = o.items;
        else if (o.s === "end") Object.assign(b, { done: true, used: o.used, dropped: o.dropped, asOf: o.asOf, compare: o.pivots && o.pivots.compare });
        askState.brief = b;
      };
      try {
        const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ q, home, peers: ps, f: askState.f }, first ? { turn: 2, prev: { q: first.q || askState.q, a: said } } : {})) });
        if (!res.body || !res.ok) { const d = await res.json().catch(() => ({})); take(d.s ? d : { error: d.error || "Search failed. Try again." }); }
        else {
          const reader = res.body.getReader(), dec = new TextDecoder();
          let buf = "";
          for (;;) {
            const { done, value } = await reader.read();
            buf += dec.decode(value || new Uint8Array(), { stream: !done });
            const lines = buf.split("\n"); buf = done ? "" : lines.pop();
            for (const l of lines) if (l.trim()) { try { take(JSON.parse(l)); } catch {} }
            if (run !== asking) return;
            if (pageKey() === "ask") draw();
            if (done) break;
          }
          if (!b.done && !askState.error) askState.error = "The answer was cut short. Try again.";
        }
      } catch { askState.error = CLEAN ? "Search failed. Check your connection and try again." : "Questions only work on the published site."; }
      if (run !== asking) return;
      askState.busy = false;
      // Narrowing the page inferred from the wording, which then found nothing, is dropped and the question asked again.
      if (!first && askState.inferred && b.none && Object.keys(askState.f).some((k) => askState.f[k])) { askState.inferred = false; askState.f = {}; return ask(); }
      askState.inferred = false;
      if (pageKey() === "ask") draw();
    }
    function draw() {
      if (askState.mode === "ask") return drawBrief();
      if (askState.mode === "topic" && askState.q) return drawTopic();
      if (askState.error) return out.replaceChildren(el("p", { class: "ask-wait" }, askState.error));
      out.replaceChildren(el("section", { class: "ask-start" }, el("h2", {}, "Questions an analyst might ask"),
        el("ul", { class: "ask-examples" }, examples.map((x) => el("li", {}, el("button", { type: "button", onclick: () => { input.value = x; submit(); } }, x))))));
    }
    function submit() {
      const q = input.value.replace(/\s+/g, " ").trim();
      if (q.length < 2 || askState.busy) return;
      const it = searchIntent(q);
      if (it.type === "go") { askState = Object.assign(askState, { q: "", mode: "", brief: null, error: null }); return go(it.href.slice(1)); }
      askState = Object.assign(askState, { q, f: {}, more: {}, brief: null, first: null, follow: "", error: null, saved: null, mode: it.type });
      // A topic that matches nothing in the register is asked as a question, so the reader always gets an answer.
      if (it.type === "topic") { const hit = searchMatch(q), data = searchData(); if (!data.inst.some(hit) && !data.other.some(hit)) askState.mode = "ask"; }
      if (askState.mode === "ask") { askState.f = searchNarrowing(q); askState.inferred = true; return ask(); }
      address(); draw();
    }
    view.replaceChildren(el("article", { class: "ask" },
      pageHead("Search"),
      lensBox,
      el("form", { class: "ask-form", role: "search", onsubmit: (e) => { e.preventDefault(); submit(); } }, input, el("button", { type: "submit" }, "Ask")),
      out));
    drawLens(); draw();
    if (!askState.q && !askState.busy) input.focus({ preventScroll: true });
  }

  function renderMethod() {
    const claims = allClaims();
    const cnt = (lv) => claims.filter((c) => c.level === lv).length;
    const srcCount = new Set(claims.flatMap((c) => c.sources.map((x) => x.u))).size;
    const grp = (g) => N.filter((n) => n.group === g).length;
    const LV = ["verified", "corroborated", "single"], LC = { verified: "var(--good)", corroborated: "var(--accent)", single: "var(--warning)" };
    const li = (...kids) => el("li", {}, ...kids);
    // The audit history, kept short and folded away; METHODOLOGY.md in the project holds the full record.
    const audits = [
      ["31 Dec 2026", "Thirteenth audit. News searched for 24 to 31 December, with a wider look for older gaps; 47 news items and 198 facts added for 119 countries, and 84 summaries updated. Readiness ranks moved to the 2026 Oxford Insights index, AI use to Microsoft's Q2 2026 figures, and population, income and internet use to the World Bank's latest release. Slovakia's AI law is confirmed as signed and published; Vanuatu's permit rule for AI services was missing and is added. Seven members added to the World AI Cooperation Organization, and 36 key documents added. 2,255 links requested; one was not found and was removed. Ukraine's strategy stays a draft: the European Commission calls it adopted, but no adopted text was found."],
      ["24 Dec 2026", "Twelfth audit. News searched for 14 to 24 December; 36 news items and 72 facts added for 57 countries, and 29 summaries updated. Every new item rests on a page that was opened and read, and a sample was opened a second time. 1,751 links requested: 1,546 opened, 115 behind bot checks or rate limits that are not bypassed, 72 gave no answer, 3 not found and replaced. Fifteen agreements added, among them the Argentina–US memorandum and the New Delhi Declaration, and twelve corrected; fifteen founding members added to WAICO from the published list of 29."],
      ["19 Dec 2026", "Search rebuilt as a conversation. Answers fit their length to the question, stream sentence by sentence with every citation checked, and can be followed up five times. One chart per answer where it helps, with every date, count and status filled from the records. Every source opens a preview; key documents show as cards linking to the official file."],
      ["14 Dec 2026", "Eleventh audit. News searched for 7 to 14 December; 34 news items and 86 facts added for 65 countries, and 41 summaries updated. Last week's additions were checked against their sources. 1,616 links requested: 1,437 opened, 114 behind bot checks or rate limits that are not bypassed, 43 gave no answer, 2 not found. Georgia, Pakistan and Lesotho added to WAICO, and a Spain–Andorra memorandum added."],
      ["6 Dec 2026", "Tenth audit. News searched for all 186 countries and every record re-read; 55 summaries updated. 86 links to law firms, consultancies, PR wires and a trade lobby replaced, and OECD.AI is no longer cited. 1,562 links requested: 1,398 opened, 90 behind bot checks that are not bypassed, 44 gave no answer, 2 dead and replaced by archive copies. Ten agreements added, nine corrected."],
      ["29 Nov 2026", "Ninth audit. 1,132 links requested; one dead page replaced by its archive copy. OECD.AI citations removed from 13 claims and 2 key documents; eight badges lowered. Pending bills and strategies re-checked in 12 countries."],
      ["22 Nov 2026", "Eighth audit. 854 pages re-fetched (788 read automatically, 3 more in a browser, the rest behind bot checks that are not bypassed). Group agreements corrected to include the larger countries added on 5 November: India and Brazil in GPAI (now 47 members), Brazil, India, Indonesia and Nigeria in the Bletchley Declaration, Belarus and Brazil in WAICO, and ten more signatories of Pax Silica from the State Department's list. The San Francisco Declaration re-sourced to the State Department's release. One dead link replaced; one unsupported date range removed from a Turkmenistan news item."],
      ["16 Nov 2026", "Seventh audit. 794 pages re-fetched. Benin's strategy and Kiribati's ICT policy re-sourced after their links died; no badge changed."],
      ["5 Nov 2026", "Sixth audit. 775 pages re-fetched (730 read automatically, 13 in a browser, 32 behind bot checks that are not bypassed). Lesotho corrected: its AI policy was validated in 2025, not published on 17 August 2026. Unsupported details removed from Qatar, Norway and Cuba; the UAE's 2017 launch and the UAE–Malaysia–Rwanda agreement re-sourced; two dead links dropped."],
      ["26 Oct 2026", "Fifth audit. 782 links re-fetched; no source removed, no badge changed. All 110 key-document links alive."],
      ["24 Oct 2026", "Fourth audit. 51 citations that broke the source rule removed (trackers, aggregators, newsletters, consultancies); 41 badges lowered; 12 dead pages pointed at Internet Archive copies."],
      ["21 Oct 2026", "The last 19 small states added, and every agreement re-read: three dropped as not AI agreements between governments."],
      ["20 Oct 2026", "Third audit. About 760 links re-fetched; more rule-breaking sources removed, 16 badges lowered; São Tomé's unconfirmed $10 billion memorandum removed."],
      ["14 Oct 2026", "Second audit. Every index figure re-checked against its dataset (all matched); tracker and blog sources removed and 28 unsupported claims cut."],
      ["10 Oct 2026", "First full audit. Every cited page fetched, every claim's dates, numbers and names checked against it, every mismatch reviewed by hand. About 50 dead links replaced; unconfirmed figures removed."],
    ];
    const fullAudits = audits.filter((a) => /audit/i.test(a[1])).length;
    const num = (n) => n.toLocaleString("en-GB");
    const p = (...kids) => el("p", {}, ...kids);
    const names = (list) => list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}` : list[0];
    const log = (rows) => el("ul", { class: "mt-log" }, rows.map(([d, what]) => el("li", {}, el("time", {}, d), el("span", {}, what))));
    view.replaceChildren(el("article", { class: "method" },
      pageHead("Method"),

      el("h2", {}, "How claims are checked"),
      p("Every claim links to the pages it rests on. Each one was read against the source itself: a government site, an official release, the publisher's own table or PDF, and independent news coverage."),
      p(`The badge beside a claim counts the independent sources that agree. Pages from one organisation count once, and so do articles that reprint another outlet's text. The ${num(claims.length)} claims across ${N.length} countries divide like this, by number of sources:`),
      el("div", { class: "levelbar", role: "img", "aria-label": LV.map((l) => `${LEVELS[l].label}: ${cnt(l)}`).join(", ") }, LV.map((l) => el("span", { style: `flex:${cnt(l)};background:${LC[l]}`, title: `${LEVELS[l].label}: ${cnt(l)}` }))),
      el("div", { class: "mt-key" }, LV.map((l) => el("div", { style: `flex:${cnt(l)}` }, el("strong", {}, num(cnt(l))), l === "verified" ? "3+" : l === "corroborated" ? "2" : "1", el("span", {}, l === "single" ? " source" : " sources")))),
      p("Sources are governments and parliaments, international organisations, established news outlets and research bodies. AI-policy trackers, law firms, consultancies, PR wires, vendor and personal blogs and Wikipedia are not used."),
      p("Where sources disagree, the claim gives the best-supported version and a note shows the disagreement."),

      el("h2", {}, "Which countries are covered"),
      p("Archipelago covers countries outside the AI frontier: those that neither produce frontier AI models nor hold a key place in the AI chip supply chain, by the measure of ", el("a", { href: SCOPE.source.u, ...EXT }, "Stanford's AI Index 2026"), `. That leaves out ${names(SCOPE.frontier.map((f) => f[0]))}. ${SCOPE.exception.why}`),
      p(`${N.length} countries are covered so far: every sovereign state under 15 million people and ${N.filter(isLarge).length} larger ones.${SCOPE.pending.length ? ` ${names(SCOPE.pending)} will follow once enough of their facts are sourced.` : ""} Territories are not included.`),
      el("details", {}, el("summary", {}, "Why each frontier country is left out"),
        table(["Country", "Why"], SCOPE.frontier.map(([name, why]) => [name, why]))),

      dataSources(),

      el("h2", {}, "How countries are coded"),
      p("Each country is coded on four questions so that approaches can be compared and mapped. A code is an editorial reading of the sourced facts, and each country's page lists what its codes rest on."),
      p("Approach is the one judgement call. The other three follow set rules, in order. Bloc counts only institutional ties and agreements between governments, and \u201Cnone on record\u201D means no sourced fact here, not proof that nothing exists."),

      el("details", {}, el("summary", {}, "The four questions, their codes and the rule for each"),
        table(["Question", "Code", "Rule"], MODEL_FIELDS.flatMap((f) => f.values.map((val, i) => [i ? "" : f.label, el("span", { class: "code-chip" }, swatch(val.color), val.label), val.def])))),

      el("h2", {}, "How news is ordered"),
      p("Items confirmed by two or more sources come before single-source items in every sort. Relevance adds three equal signals read from each item: how much its theme is trending over the last 60 days, its likely impact, and how much it adds in data or figures. No click or popularity data is used."),

      el("h2", {}, "Audits"),
      p(`Every cited page has been requested again and every claim re-read ${fullAudits} times since launch.`),
      log(audits.slice(0, 2)),
      el("details", {}, el("summary", {}, "Earlier audits"), log(audits.slice(2))),

      el("h2", {}, "Limits"),
      p(`This is a snapshot as of ${fmtDate(D.meta.asOf)}. Summaries are editorial synthesis, not quotation. Figures reported by a programme are that programme's own, and some Microsoft usage figures are regional estimates and say so. Map boundaries are approximate and take no position on disputed borders.`),
      p("The site was compiled by Claude, an AI model made by Anthropic. Anthropic is party to agreements described here with Rwanda and Singapore, is in talks with Estonia, and signed the Paris Call; those claims rely on the parties' public statements. The Central African Republic page reports an Anthropic finding about misuse of Claude."),
    ));
  }

  // ---------------------------------------------------------------- privacy, terms and contact
  const LEGAL_DATE = "23 November 2026";
  // Web3Forms access key: messages from the contact form are emailed to the address it was created with,
  // so the address itself never appears in the site. Create one at web3forms.com.
  const W3F_KEY = "2d4717fa-70d8-447e-8418-3f71d5653db6";
  // A cap on emails to the host from one browser: at most `max` a day. It is kept in the browser, so it stops
  // casual floods, not someone who clears their storage; Web3Forms applies its own spam checks on top.
  const sendCap = (kind, max) => {
    const k = `atlas-sent:${kind}`, day = 24 * 60 * 60 * 1000;
    let times = [];
    try { times = (JSON.parse(localStorage.getItem(k)) || []).filter((t) => Date.now() - t < day); } catch {}
    return { ok: times.length < max, note() { times.push(Date.now()); try { localStorage.setItem(k, JSON.stringify(times)); } catch {} } };
  };
  function legalPage(title, ...body) {
    view.replaceChildren(el("article", { class: "method legal" },
      pageHead("", title), el("p", { class: "legal-date" }, `Last updated ${LEGAL_DATE}`), ...body));
  }
  const ext = (label, u) => el("a", { href: u, target: "_blank", rel: "noopener" }, label);
  function renderPrivacy() {
    const li = (...k) => el("li", {}, ...k);
    const b = (lead, text) => li(el("strong", {}, lead), " ", text);
    const contact = (t) => el("a", { href: "#contact" }, t);
    legalPage("Privacy Policy",
      el("p", {}, "This Privacy Policy explains how Archipelago (“Archipelago”, “we”, “us” or “our”) collects, uses and shares information when you use this website (the “Service”). By using the Service, you agree to the collection and use of information as described in this policy."),
      el("h2", {}, "1. Information We Collect"),
      el("p", {}, "The Service does not offer user accounts, and we do not collect your name or a password."),
      el("ul", {},
        b("Communications.", "When you contact us through the contact form, we collect your email address and the content of your message. When you flag an item as suspicious and give a reason, the reason and the item it concerns are sent to us; no name or email address is attached."),
        b("Log data.", "Our hosting provider automatically records standard technical information, such as your IP address, browser type, and the dates and times of requests."),
        b("Usage data.", "We use Vercel Web Analytics and Speed Insights to count visits and measure how fast pages load. They record the pages viewed, the referring website, and the approximate country, device type, operating system and browser of each visit. They do not use cookies, and visitors are counted using an anonymised identifier that is discarded after 24 hours, so they do not identify you or follow you across websites."),
        b("Information stored on your device.", "The Service uses your browser\u2019s local storage to remember your preferences, such as theme and map view, and the items you save or mark. Apart from the reasons described above, this information stays on your device and is not sent to us.")),
      el("p", {}, "We do not use advertising or analytics cookies, and we do not track you across other websites."),
      el("h2", {}, "2. How We Use Information"),
      el("p", {}, "We use the information we collect to provide, maintain and secure the Service, to understand how it is used so we can improve it, and to respond to your messages and requests. We do not use your information for advertising, and we do not sell your personal information."),
      el("h2", {}, "3. How We Share Information"),
      el("p", {}, "We do not share your personal information with third parties except as described below."),
      el("ul", {},
        b("Service providers.", el("span", {}, "We rely on third-party providers to operate the Service: ", ext("Vercel", "https://vercel.com/legal/privacy-policy"), " (hosting, visit analytics and performance measurement) and Web3Forms (delivery of contact form messages and flag reasons). These providers process information on our behalf and under their own privacy policies.")),
        b("Third-party content.", "News preview images are loaded directly from the websites of the publishers that produced them. When an image is displayed, that publisher may receive your IP address and browser information. Links to external websites are governed by the privacy policies of those websites."),
        b("Legal requirements.", "We may disclose information if required to do so by law or in response to a valid legal request.")),
      el("h2", {}, "4. Data Retention"),
      el("p", {}, "Messages sent through the contact form are retained for as long as needed to respond to you and maintain our records. Information stored on your device remains there until you remove it."),
      el("h2", {}, "5. Your Rights and Choices"),
      el("ul", {},
        b("Access and portability.", "You can download a copy of the items you have saved or marked from the Saved page."),
        b("Device data.", "You can remove information stored on your device by clearing this site’s data in your browser settings."),
        b("Messages.", el("span", {}, "You can ask us to delete a message you sent us through the ", contact("contact form"), "."))),
      el("p", {}, "Depending on where you live, you may have additional rights under applicable law, such as the right to access, correct or delete your personal information or to object to its processing. To exercise these rights, please contact us."),
      el("h2", {}, "6. Security"),
      el("p", {}, "We use reasonable technical measures to protect information, including encryption in transit. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security. Information stored in your browser is only as secure as your device."),
      el("h2", {}, "7. Children’s Privacy"),
      el("p", {}, "The Service is not directed to children under 13, and we do not knowingly collect personal information from them. If we learn that we have collected personal information from a child under 13, we will delete it."),
      el("h2", {}, "8. International Data Transfers"),
      el("p", {}, "Our service providers may process and store information in countries other than the one in which you live. By using the Service, you understand that your information may be transferred to and processed in those countries."),
      el("h2", {}, "9. Changes to This Policy"),
      el("p", {}, "We may update this Privacy Policy from time to time. When we do, we will revise the “Last updated” date at the top of this page. Your continued use of the Service after a change takes effect constitutes acceptance of the revised policy."),
      el("h2", {}, "10. Contact Us"),
      el("p", {}, "If you have questions about this Privacy Policy or our handling of your information, please reach us through the ", contact("contact form"), "."));
  }
  function renderTerms() {
    const li = (...k) => el("li", {}, ...k);
    const contact = (t) => el("a", { href: "#contact" }, t);
    legalPage("Terms of Service",
      el("p", {}, "These Terms of Service (“Terms”) govern your access to and use of the Archipelago website (the “Service”), operated by Archipelago (“Archipelago”, “we”, “us” or “our”). By accessing or using the Service, you agree to be bound by these Terms."),
      el("h2", {}, "1. The Service"),
      el("p", {}, "Archipelago provides research summaries on how countries use and govern artificial intelligence, compiled from publicly available sources. The Service is provided free of charge. We may modify, suspend or discontinue the Service, or any part of it, at any time and without notice."),
      el("h2", {}, "2. Informational Purposes Only"),
      el("p", {}, "The content on the Service is provided for general informational purposes only and does not constitute legal, policy, financial or other professional advice. While we make reasonable efforts to verify content against the sources cited, we do not guarantee that it is accurate, complete or current. You should review the cited sources and verify information independently before relying on it."),
      el("h2", {}, "3. Acceptable Use"),
      el("p", {}, "You agree not to:"),
      el("ul", {},
        li("interfere with, disrupt or attempt to circumvent the security of the Service;"),
        li("use automated means to submit messages through the contact form; or"),
        li("use the Service for any unlawful purpose or to send spam.")),
      el("h2", {}, "4. Intellectual Property"),
      el("p", {}, "The Service, including its design, text and compilation of data, is owned by Archipelago and protected by applicable intellectual property laws. You may access the Service and quote from it for personal and non-commercial purposes, provided you credit Archipelago as the source."),
      el("h2", {}, "5. Third-Party Content and Links"),
      el("p", {}, "The Service links to third-party websites and documents and displays preview images loaded from publishers’ websites. This content belongs to its respective owners. We do not control or endorse third-party content and are not responsible for it. If you are a rights holder and would like content removed, please reach us through the ", contact("contact form"), "."),
      el("h2", {}, "6. Termination"),
      el("p", {}, "We may restrict or terminate access to the Service at any time for anyone who violates these Terms. You may stop using the Service at any time."),
      el("h2", {}, "7. Disclaimer of Warranties"),
      el("p", {}, "The Service is provided on an “as is” and “as available” basis, without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the Service will be uninterrupted, secure or error-free."),
      el("h2", {}, "8. Limitation of Liability"),
      el("p", {}, "To the fullest extent permitted by law, Archipelago shall not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of data, arising out of or relating to your use of, or inability to use, the Service."),
      el("h2", {}, "9. Changes to These Terms"),
      el("p", {}, "We may update these Terms from time to time. When we do, we will revise the “Last updated” date at the top of this page. Your continued use of the Service after a change takes effect constitutes acceptance of the revised Terms."),
      el("h2", {}, "10. Contact Us"),
      el("p", {}, "If you have questions about these Terms, please reach us through the ", contact("contact form"), ". Our ", el("a", { href: "#privacy" }, "Privacy Policy"), " explains how we handle your information."));
  }
  function renderContact() {
    const field = (lab, input) => el("div", { class: "acct-field" }, el("label", { class: "acct-label", for: input.id }, lab), input);
    const signedIn = Store.isCloud() ? Store.displayName() : "";
    const email = el("input", { class: "acct-input", id: "ctEmail", type: "email", autocomplete: "email", required: true, value: signedIn || "" });
    const topic = el("select", { class: "acct-input", id: "ctTopic" },
      ["A correction", "A question", "Something else"].map((t) => el("option", {}, t)));
    const msg = el("textarea", { class: "acct-input", id: "ctMsg", rows: 6, required: true, maxlength: 5000 });
    // Hidden from people; bots that fill every field are dropped by Web3Forms.
    const trap = el("input", { type: "checkbox", name: "botcheck", class: "ct-trap", tabindex: "-1", "aria-hidden": "true" });
    const status = el("p", { class: "acct-err", role: "status", hidden: true });
    const submit = el("button", { class: "acct-btn primary", type: "submit" }, "Send");
    const form = el("form", { class: "ct-form" }, field("Your email", email), field("About", dropdown(topic)), field("Message", msg), trap, status, submit);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const show = (t, ok) => { status.textContent = t; status.hidden = false; status.classList.toggle("ok", !!ok); };
      if (!W3F_KEY) return show("The contact form isn't set up yet.");
      if (!msg.value.trim()) { msg.focus(); return show("Write a message first."); }
      const cap = sendCap("contact", 3);
      if (!cap.ok) return show("You've sent the most messages allowed in a day. Please try again tomorrow.");
      submit.disabled = true; submit.textContent = "Sending…";
      try {
        const r = await fetch("https://api.web3forms.com/submit", {
          method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: W3F_KEY, subject: `Archipelago: ${topic.value}`, from_name: "Archipelago contact form",
            email: email.value.trim(), replyto: email.value.trim(), topic: topic.value, message: msg.value, botcheck: trap.checked }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || !j.success) throw new Error(j.message || "failed");
        cap.note();
        form.replaceChildren(el("p", { class: "acct-info" }, "Thanks, your message was sent. The reply will come to the email you gave."));
      } catch {
        show("Couldn't send that. Check your connection and try again.");
        submit.disabled = false; submit.textContent = "Send";
      }
    });
    legalPage("Contact", form);
    view.querySelector(".legal-date").remove();
    if (W3F_KEY && !sendCap("contact", 3).ok) { // say so before anyone writes a message that can't go
      status.textContent = "You've sent the most messages allowed in a day. Please try again tomorrow."; status.hidden = false; submit.disabled = true;
    }
  }

  // ---------------------------------------------------------------- profiles, saved items and review marks
  // Everything is kept in this browser's localStorage (no server yet): a list of profiles with salted
  // password hashes, and per profile the saved items and review marks (read & vetted / seems suspicious + note).
  // Nothing the user writes is ever deleted by the app: an edited or cleared note keeps its earlier text in
  // `history`, emptied marks are kept (hidden) with that history, recent snapshots of the whole profile are kept,
  // and restores merge rather than replace. The profile can also be mirrored to a file on disk (see Backup).
  const Store = (() => {
    const K_PROFILES = "atlas-profiles", K_USER = "atlas-user", GUEST = "~guest";
    const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
    const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
    const hash = (salt, pw) => window.atlasGate.sha256(`${salt}:${pw}`);
    const newSalt = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
    const idOf = (name) => name.trim().toLowerCase();
    const now = () => new Date().toISOString();
    let user = read(K_USER, null);
    if (user && !read(K_PROFILES, {})[user]) user = null;
    let data = null, lastError = null;
    const load = () => { data = user ? Object.assign({ saved: {}, marks: {} }, read(`atlas-data:${user}`, {})) : null; };
    const SNAP_EVERY = 5 * 60 * 1000, SNAP_KEEP = 30, HISTORY_KEEP = 50;
    const snapshots = () => read(`atlas-snapshots:${user}`, []);
    const save = () => {
      if (!user) return;
      const ok = write(`atlas-data:${user}`, data);
      lastError = ok ? null : "This browser refused to save (storage full or blocked). Download a copy now so nothing is lost.";
      // Keep a rolling set of snapshots, at most one every five minutes.
      const snaps = snapshots();
      if (ok && (!snaps.length || Date.now() - Date.parse(snaps[0].at) > SNAP_EVERY)) {
        snaps.unshift({ at: now(), data: JSON.parse(JSON.stringify(data)) });
        write(`atlas-snapshots:${user}`, snaps.slice(0, SNAP_KEEP));
      }
    };
    const listeners = new Set();
    const emit = (why) => listeners.forEach((fn) => fn(why));
    // Ask the browser not to clear this site's storage to free up space (granted silently in most browsers).
    const persist = () => { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch {} };
    // Merge two copies of a profile: every item from both is kept, the newer version of each wins, histories combine.
    const mergeInto = (target, incoming) => {
      for (const [k, v] of Object.entries(incoming.saved || {})) if (!target.saved[k] || (v.at || "") > (target.saved[k].at || "")) target.saved[k] = v;
      for (const [k, v] of Object.entries(incoming.marks || {})) {
        const cur = target.marks[k];
        if (!cur) { target.marks[k] = v; continue; }
        const [newer, older] = (v.at || "") > (cur.at || "") ? [v, cur] : [cur, v];
        const seen = new Set(), history = [];
        for (const h of [...(newer.history || []), ...(older.history || []), ...(older.note || older.status ? [{ note: older.note || "", status: older.status || null, at: older.at }] : [])]) {
          const id = `${h.at}|${h.note}|${h.status}`;
          if (!seen.has(id) && !(h.note === (newer.note || "") && h.status === (newer.status || null))) { seen.add(id); history.push(h); }
        }
        target.marks[k] = { ...newer, history: history.sort((a, b) => (b.at || "").localeCompare(a.at || "")).slice(0, HISTORY_KEEP) };
      }
    };
    if (user) persist();
    load();
    return {
      user: () => user,
      displayName: () => (user ? read(K_PROFILES, {})[user].name : null),
      onChange: (fn) => listeners.add(fn),
      lastError: () => lastError,
      create(name, pw) {
        const id = idOf(name), all = read(K_PROFILES, {});
        if (!/^[\w .-]{2,32}$/.test(name.trim())) return "Use 2–32 letters, numbers, spaces, dots or dashes.";
        if (all[id]) return "That name is taken on this browser. Sign in instead.";
        if (pw.length < 4) return "Use a password of at least 4 characters.";
        const salt = newSalt();
        all[id] = { name: name.trim(), salt, hash: hash(salt, pw), created: now() };
        if (!write(K_PROFILES, all)) return "This browser is not letting the site store anything (private mode?).";
        user = id; write(K_USER, user); load(); persist(); emit("auth");
        return null;
      },
      signIn(name, pw) {
        const p = read(K_PROFILES, {})[idOf(name)];
        if (!p || p.hash !== hash(p.salt, pw)) return "Name or password not recognised on this browser.";
        user = idOf(name); write(K_USER, user); load(); persist(); emit("auth");
        return null;
      },
      // Profiles only exist in this browser, so a forgotten password can be replaced here; the notes are kept.
      resetPassword(name, pw) {
        const id = idOf(name), all = read(K_PROFILES, {});
        if (!all[id]) return "No profile with that name on this browser.";
        if (pw.length < 4) return "Use a password of at least 4 characters.";
        const salt = newSalt();
        all[id] = { ...all[id], salt, hash: hash(salt, pw) };
        if (!write(K_PROFILES, all)) return "This browser is not letting the site store anything.";
        user = id; write(K_USER, user); load(); persist(); emit("auth");
        return null;
      },
      signOut() { user = null; try { localStorage.removeItem(K_USER); } catch {} load(); emit("auth"); },
      data: () => data,
      // An unsaved item stays as a dated "removed" entry, so syncing with another device can't bring it back.
      isSaved: (key) => !!(data && data.saved[key] && !data.saved[key].removed),
      toggleSave(key, snap) {
        if (data.saved[key] && !data.saved[key].removed) data.saved[key] = { ...data.saved[key], removed: true, at: now() };
        else data.saved[key] = { ...snap, at: now() };
        save(); emit("data");
      },
      mark: (key) => (data && data.marks[key]) || null,
      // patch: { status?: "vetted" | "sus" | null, note?: string }. The previous note and status go into history first.
      setMark(key, patch, snap) {
        const old = data.marks[key] || {};
        const next = { ...old, ...snap, ...patch, at: now() };
        const changed = (next.note || "") !== (old.note || "") || (next.status || null) !== (old.status || null);
        if (changed && (old.note || old.status)) next.history = [{ note: old.note || "", status: old.status || null, at: old.at }, ...(old.history || [])].slice(0, HISTORY_KEEP);
        data.marks[key] = next;
        save(); emit("data");
      },
      exportData: () => ({ format: "atlas-profile", version: 2, profile: user ? read(K_PROFILES, {})[user].name : null, exported: now(), saved: data.saved, marks: data.marks }),
      // Restore from a downloaded or backed-up copy, or from a snapshot. Merges, so nothing current is lost.
      importData(obj) {
        if (!obj || typeof obj !== "object" || (!obj.saved && !obj.marks)) return "That file is not an Archipelago backup.";
        const before = Object.keys(data.saved).length + Object.keys(data.marks).length;
        mergeInto(data, obj);
        save(); emit("data");
        return `Restored. ${Object.keys(data.saved).length + Object.keys(data.marks).length - before} items were added back; the rest were merged.`;
      },
      snapshots,
      isCloud: () => !!(user && user.startsWith("sb:")),
      // Switch to the profile of a signed-in account. A browser-only profile that was signed in a moment
      // ago is merged into it, so its notes come along.
      useCloud(uid, email) {
        const id = `sb:${uid}`, prev = user, all = read(K_PROFILES, {});
        if (!all[id] || all[id].name !== email) { all[id] = { name: email, cloud: true, created: (all[id] && all[id].created) || now() }; write(K_PROFILES, all); }
        if (prev === id) return;
        user = id; write(K_USER, user); load();
        if (prev && !prev.startsWith("sb:")) { mergeInto(data, read(`atlas-data:${prev}`, {})); save(); }
        persist(); emit("auth");
      },
      // Merge the copy held by the account into this browser's copy.
      // Returns true when the account's copy brought in something this browser didn't have.
      mergeRemote(obj) {
        if (!data || !obj) return false;
        const before = JSON.stringify(data);
        mergeInto(data, { saved: obj.saved || {}, marks: obj.marks || {} });
        if (JSON.stringify(data) === before) return false;
        save(); emit("sync"); return true;
      },
      payload: () => ({ saved: data.saved, marks: data.marks }),
      // With online accounts switched off, bring the notes of any account used on this browser into the
      // signed-in profile, so they stay reachable. The account's own copy is left as it is.
      // A profile with no name or password, for saving and flagging without signing in. It lives in this browser.
      isGuest: () => user === GUEST,
      useGuest() {
        if (user) return;
        const all = read(K_PROFILES, {});
        if (!all[GUEST]) { all[GUEST] = { name: "This browser", guest: true, created: now() }; if (!write(K_PROFILES, all)) return; }
        user = GUEST; write(K_USER, user); load(); persist(); emit("auth");
      },
      absorbCloud() {
        if (!data || user === GUEST || (user && user.startsWith("sb:"))) return;
        const before = JSON.stringify(data);
        for (const id of Object.keys(read(K_PROFILES, {}))) if (id === GUEST || id.startsWith("sb:")) mergeInto(data, Object.assign({ saved: {}, marks: {} }, read(`atlas-data:${id}`, {})));
        if (JSON.stringify(data) !== before) { save(); emit("data"); }
      },
    };
  })();

  // ---------------------------------------------------------------- accounts (Supabase)
  // Email and password accounts. Supabase keeps passwords hashed; "Confirm email" is off, so a new account
  // is signed in straight away. Supabase sends password-reset links. The links come back to this page with ?code=, which supabase-js exchanges
  // for a session (PKCE, so the hash router is left alone). Each account's saved items and notes live in one row of `atlas_profiles`
  // (see supabase/schema.sql), readable and writable only by that account. This browser keeps its own copy
  // too; every sync merges the two, so nothing written on either side is lost.
  // Online accounts are switched off for now: profiles are browser-only. Set ACCOUNTS_ON to true and put the
  // supabase-js script tag back in index.html to turn them on again; the privacy policy and terms need updating too.
  const ACCOUNTS_ON = false;
  // While accounts are off, everyone can save and flag without signing in (kept in their browser). The sign-in
  // control is shown only on a browser that has opened the private address #signin once, or has a named profile.
  const K_OWNER = "atlas-owner";
  const ownerMode = () => { if (ACCOUNTS_ON || (Store.user() && !Store.isGuest())) return true; try { return localStorage.getItem(K_OWNER) === "1"; } catch { return false; } };
  const SB_URL = "https://nozgqlqanjwmoyigesep.supabase.co", SB_KEY = "sb_publishable_jo_3XTRCBFG04zIymzhM5Q_LiWVyF4I";
  const Cloud = (() => {
    const sb = ACCOUNTS_ON && window.supabase && window.supabase.createClient
      ? window.supabase.createClient(SB_URL, SB_KEY, { auth: { flowType: "pkce", persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;
    const back = () => location.origin + location.pathname;
    // A link opened in another browser can't be exchanged there; the address is confirmed all the same.
    let linkNote = null;
    if (/[?&]code=/.test(location.search) || /^#error/.test(location.hash)) {
      if (/^#error/.test(location.hash)) linkNote = /expired/i.test(location.hash) ? "That link has expired. Ask for a new one." : "That link didn't work. Try signing in.";
      setTimeout(() => { history.replaceState(null, "", CLEAN ? location.pathname : location.pathname + (/^#error/.test(location.hash) ? "#collab" : location.hash)); }, 1500);
    }
    let session = null, status = "off", timer = null, chain = Promise.resolve(), ready = false;
    const listeners = new Set();
    const emit = () => listeners.forEach((fn) => fn());
    async function syncNow() {
      if (!sb || !session || !Store.isCloud()) return;
      status = "syncing"; emit();
      const uid = session.user.id;
      const got = await sb.from("atlas_profiles").select("data").eq("user_id", uid).maybeSingle();
      if (got.error) { status = "error"; emit(); return; }
      const changed = !!(got.data && got.data.data && Store.mergeRemote(got.data.data));
      const put = await sb.from("atlas_profiles").upsert({ user_id: uid, email: session.user.email, data: Store.payload(), updated_at: new Date().toISOString() });
      status = put.error ? "error" : "ok"; emit();
      // Show what came from another browser, unless a note is being typed.
      if (changed && !(document.activeElement && document.activeElement.tagName === "TEXTAREA")) route(true);
    }
    const sync = () => (chain = chain.then(syncNow, syncNow));
    async function adopt(s, fresh) {
      session = s;
      if (s) {
        // A stored sign-in can outlive its account (deleted in Supabase); ask the server before using it.
        const check = await sb.auth.getUser();
        if (check.error && check.error.status >= 400 && check.error.status < 500) {
          session = null;
          await sb.auth.signOut({ scope: "local" });
          if (Store.isCloud()) { Store.signOut(); route(true); }
          return;
        }
        const was = Store.user();
        Store.useCloud(s.user.id, s.user.email);
        await sync();
        if (fresh || was !== Store.user()) route(true);
      } else if (Store.isCloud()) { Store.signOut(); route(true); }
    }
    if (sb) {
      // Supabase advises not to call it from inside this callback, so the work runs on the next tick.
      sb.auth.onAuthStateChange((event, s) => {
        if (event === "TOKEN_REFRESHED" || event === "USER_UPDATED") { session = s; return; }
        if (event === "PASSWORD_RECOVERY") setTimeout(() => accountDialog(null, "newpw"), 0);
        const first = !ready; ready = true;
        setTimeout(() => adopt(s, event === "SIGNED_IN" && !first), 0);
      });
      window.addEventListener("focus", () => { if (session && Store.isCloud()) sync(); });
    }
    return {
      available: !!sb,
      status: () => status,
      onChange: (fn) => listeners.add(fn),
      schedule() { if (!session || !Store.isCloud()) return; clearTimeout(timer); timer = setTimeout(sync, 1200); },
      sync,
      linkNote: () => { const n = linkNote; linkNote = null; return n; },
      validEmail: (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),
      // Each returns null on success or a message to show.
      async signIn(email, pw) {
        const { error } = await sb.auth.signInWithPassword({ email, password: pw });
        if (!error) return null;
        if (/not confirmed/i.test(error.message)) return "Confirm your email first: open the link we sent you. Check spam if it isn't there.";
        return /invalid login|credentials/i.test(error.message) ? "Email or password not recognised." : error.message;
      },
      // Returns { msg } on failure or { sent: true } when a confirmation email is on its way.
      async signUp(email, pw) {
        const { data, error } = await sb.auth.signUp({ email, password: pw, options: { emailRedirectTo: back(), data: { terms_agreed: LEGAL_DATE, terms_agreed_at: new Date().toISOString() } } });
        if (error) return { msg: /already|registered|exists/i.test(error.message) ? "That email already has an account. Sign in instead."
          : /rate|too many|security purposes/i.test(error.message) ? "Too many attempts. Wait a few minutes and try again." : error.message };
        // An address that already has an account comes back with no identities and no email is sent.
        if (data.user && data.user.identities && !data.user.identities.length) return { msg: "That email already has an account. Sign in instead." };
        return data.session ? {} : { sent: true };
      },
      async sendReset(email) {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: back() });
        return error ? (/rate|too many|security purposes/i.test(error.message) ? "Too many emails were sent. Wait a few minutes and try again." : error.message) : null;
      },
      async setPassword(pw) {
        const { error } = await sb.auth.updateUser({ password: pw });
        return error ? error.message : null;
      },
      async signOut() {
        clearTimeout(timer);
        if (session) await sync();
        session = null; status = "off";
        if (sb) await sb.auth.signOut();
        Store.signOut(); route(true);
      },
    };
  })();

  // Mirror of the profile in a file on the user's computer, rewritten after every change. It survives clearing the
  // browser's data. Needs the File System Access API (Chrome, Edge, Brave, Arc, Opera); the file handle is kept in
  // IndexedDB, and browsers ask again for permission to write after a restart.
  const Backup = (() => {
    const supported = typeof window.showSaveFilePicker === "function";
    let handle = null, status = "off", lastWrite = null, timer = null;
    const listeners = new Set();
    const emit = () => listeners.forEach((fn) => fn());
    const db = () => new Promise((res, rej) => {
      const r = indexedDB.open("atlas", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    const kv = async (mode, fn) => {
      const d = await db();
      return new Promise((res, rej) => { const t = d.transaction("kv", mode); const q = fn(t.objectStore("kv")); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); });
    };
    const key = () => `backup-file:${Store.user()}`;
    async function writeNow() {
      if (!handle || !Store.user()) return;
      try {
        const w = await handle.createWritable();
        await w.write(JSON.stringify(Store.exportData(), null, 2));
        await w.close();
        lastWrite = new Date(); status = "ok";
      } catch { status = "error"; }
      emit();
    }
    return {
      supported,
      status: () => status, lastWrite: () => lastWrite, fileName: () => (handle ? handle.name : null),
      onChange: (fn) => listeners.add(fn),
      async init() {
        handle = null; status = "off"; lastWrite = null;
        if (supported && Store.user()) {
          try {
            handle = (await kv("readonly", (st) => st.get(key()))) || null;
            if (handle) status = (await handle.queryPermission({ mode: "readwrite" })) === "granted" ? "ok" : "paused";
            if (status === "ok") await writeNow();
          } catch { handle = null; status = "off"; }
        }
        emit();
      },
      async choose() {
        const name = `atlas-${(Store.displayName() || "profile").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-backup.json`;
        try { handle = await window.showSaveFilePicker({ suggestedName: name, types: [{ description: "Archipelago backup", accept: { "application/json": [".json"] } }] }); }
        catch { return; } // picker closed
        try { await kv("readwrite", (st) => st.put(handle, key())); } catch {}
        await writeNow();
      },
      async reconnect() {
        if (!handle) return;
        status = (await handle.requestPermission({ mode: "readwrite" })) === "granted" ? "ok" : "paused";
        if (status === "ok") await writeNow(); else emit();
      },
      schedule() { if (status !== "ok") return; clearTimeout(timer); timer = setTimeout(writeNow, 800); },
    };
  })();
  // Downloads are the backup in browsers without file access; remember when the last one was made.
  const lastDownload = () => { try { return localStorage.getItem(`atlas-lastdownload:${Store.user()}`); } catch { return null; } };
  function downloadBackup() {
    const blob = new Blob([JSON.stringify(Store.exportData(), null, 2)], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: `atlas-${slug(Store.displayName())}-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(a); a.click(); a.remove();
    try { localStorage.setItem(`atlas-lastdownload:${Store.user()}`, new Date().toISOString()); } catch {}
  }
  // Changes not yet in any copy outside the browser (for browsers without the backup file).
  const unbackedChanges = () => {
    const d = Store.data(); if (!d) return 0;
    const since = lastDownload() || "";
    return [...Object.values(d.saved), ...Object.values(d.marks)].filter((x) => (x.at || "") > since).length;
  };

  // Browser-only profile dialog, used while online accounts are switched off (ACCOUNTS_ON).
  // Modes: signin, create, reset (choose a new password for a profile on this browser).
  function localDialog(then, mode = "signin") {
    const dlg = el("dialog", { class: "acct-dialog", "aria-labelledby": "acctTitle" });
    let typedName = "";
    const shut = () => { if (dlg.open) dlg.close(); dlg.remove(); };
    const draw = () => {
      const creating = mode === "create", resetting = mode === "reset";
      const err = el("p", { class: "acct-err", role: "alert", hidden: true });
      const field = (lab, input) => el("div", { class: "acct-field" }, el("label", { class: "acct-label", for: input.id }, lab), input);
      const name = el("input", { class: "acct-input", id: "acctName", type: "text", autocomplete: "username", autocapitalize: "none", spellcheck: "false", required: true, value: typedName });
      name.addEventListener("input", () => { typedName = name.value; });
      const pw = el("input", { class: "acct-input", id: "acctPw", type: "password", autocomplete: creating || resetting ? "new-password" : "current-password", required: true });
      const pw2 = creating || resetting ? el("input", { class: "acct-input", id: "acctPw2", type: "password", autocomplete: "new-password", required: true }) : null;
      const label = creating ? "Create profile" : resetting ? "Save new password" : "Sign in";
      const submit = el("button", { class: "acct-btn primary acct-submit", type: "submit" }, label);
      const fail = (m) => { err.textContent = m; err.hidden = false; };
      const go = (m) => { mode = m; draw(); };
      const tab = (m, lab) => el("button", { class: "seg-btn", type: "button", "aria-pressed": String(mode === m), onclick: () => { if (mode !== m) go(m); } }, lab);
      const form = el("form", { method: "dialog", onsubmit: (e) => {
        e.preventDefault();
        err.hidden = true;
        if (pw2 && pw.value !== pw2.value) return fail("The two passwords don't match.");
        const m = creating ? Store.create(name.value, pw.value) : resetting ? Store.resetPassword(name.value, pw.value) : Store.signIn(name.value, pw.value);
        if (m) return fail(m);
        Store.absorbCloud();
        shut();
        if (then) then();
        route(true);
      } },
        el("button", { class: "acct-close", type: "button", "aria-label": "Close", onclick: () => shut() }, "×"),
        el("div", { class: "acct-head" }, el("h2", { id: "acctTitle" }, creating ? "Create a profile" : resetting ? "Choose a new password" : "Welcome back")),
        resetting ? null : el("div", { class: "seg acct-tabs", role: "group", "aria-label": "Sign in or create a profile" }, tab("signin", "Sign in"), tab("create", "Create profile")),
        field("Name", name), field(resetting ? "New password" : "Password", pw), pw2 ? field("Confirm password", pw2) : null,
        err, submit,
        mode === "signin" ? el("button", { class: "linklike small acct-forgot", type: "button", onclick: () => go("reset") }, "Forgot your password?")
          : resetting ? el("button", { class: "linklike small acct-forgot", type: "button", onclick: () => go("signin") }, "Back to sign in") : null);
      dlg.replaceChildren(form);
      (typedName ? pw : name).focus();
    };
    dlg.addEventListener("close", () => dlg.remove());
    document.body.append(dlg);
    dlg.showModal();
    draw();
  }

  // Sign-in / create-account dialog. `then` runs after a successful sign-in (e.g. the save the user clicked).
  // Modes: signin, create, reset (email a reset link), newpw (set a new password after opening that link).
  function accountDialog(then, mode = "signin", note = null) {
    if (!ACCOUNTS_ON) return localDialog(then, mode === "create" ? "create" : "signin");
    const dlg = el("dialog", { class: "acct-dialog", "aria-labelledby": "acctTitle" });
    let typedEmail = "";
    // Removed as well as closed, so a second dialog never finds this one's fields by id.
    const shut = () => { if (dlg.open) dlg.close(); dlg.remove(); };
    const wait = async () => { for (let i = 0; i < 200 && !Store.isCloud(); i++) await new Promise((r) => setTimeout(r, 25)); };
    const draw = (info = note) => {
      note = null;
      const creating = mode === "create", resetting = mode === "reset", newpw = mode === "newpw";
      const err = el("p", { class: "acct-err", role: "alert", hidden: true });
      const field = (lab, input) => el("div", { class: "acct-field" }, el("label", { class: "acct-label", for: input.id }, lab), input);
      const email = newpw ? null : el("input", { class: "acct-input", id: "acctEmail", type: "email", autocomplete: "email", autocapitalize: "none", spellcheck: "false", required: true, value: typedEmail });
      if (email) email.addEventListener("input", () => { typedEmail = email.value; });
      const pw = resetting ? null : el("input", { class: "acct-input", id: "acctPw", type: "password", autocomplete: creating || newpw ? "new-password" : "current-password", required: true });
      const pw2 = creating || newpw ? el("input", { class: "acct-input", id: "acctPw2", type: "password", autocomplete: "new-password", required: true }) : null;
      // Creating an account needs this box ticked; the links open in a new tab so the form isn't lost.
      const agree = creating ? el("input", { type: "checkbox", id: "acctAgree", required: true }) : null;
      const doc = (lab, hash) => el("a", { href: hash, target: "_blank", rel: "noopener" }, lab);
      const label = creating ? "Create account" : resetting ? "Email me a reset link" : newpw ? "Save new password" : "Sign in";
      const submit = el("button", { class: "acct-btn primary acct-submit", type: "submit" }, label);
      const fail = (m) => { err.textContent = m; err.hidden = false; submit.disabled = false; submit.textContent = label; };
      const go = (m, msg) => { mode = m; draw(msg); };
      const tab = (m, lab) => el("button", { class: "seg-btn", type: "button", "aria-pressed": String(mode === m), onclick: () => { if (mode !== m) go(m); } }, lab);
      const form = el("form", { method: "dialog", onsubmit: async (e) => {
        e.preventDefault();
        err.hidden = true;
        if (!Cloud.available) return fail("Couldn't reach the sign-in service. Check your connection and reload the page.");
        const em = email ? email.value.trim().toLowerCase() : "", p = pw ? pw.value : "";
        if (email && !Cloud.validEmail(em)) return fail("Enter a valid email address.");
        if ((creating || newpw) && p.length < 8) return fail("Use a password of at least 8 characters.");
        if ((creating || newpw) && p !== pw2.value) return fail("The two passwords don't match.");
        if (creating && !agree.checked) return fail("Tick the box to agree to the Terms and Privacy Policy.");
        submit.disabled = true; submit.textContent = "One moment…";
        if (resetting) {
          const m = await Cloud.sendReset(em);
          return m ? fail(m) : go("signin", `If ${em} has an account, a reset link is on its way. Open it in this browser.`);
        }
        if (newpw) {
          const m = await Cloud.setPassword(p);
          if (m) return fail(m);
          shut(); return;
        }
        if (creating) {
          const r = await Cloud.signUp(em, p);
          if (r.msg) return fail(r.msg);
          if (r.sent) return go("signin", `Almost done. We sent a confirmation link to ${em}. Open it, then sign in here. Check spam if it isn't there.`);
        } else {
          const m = await Cloud.signIn(em, p);
          if (m) return fail(m);
        }
        await wait();
        shut();
        if (then) then();
        route(true); // redraw so every icon on the page shows this account's marks
      } },
        el("button", { class: "acct-close", type: "button", "aria-label": "Close", onclick: () => shut() }, "×"),
        el("div", { class: "acct-head" },
          el("h2", { id: "acctTitle" }, creating ? "Create an account" : resetting ? "Reset your password" : newpw ? "Choose a new password" : "Welcome back"),
          resetting ? el("p", { class: "ink2 small" }, "We'll email you a link to choose a new password.") : null),
        resetting || newpw ? null : el("div", { class: "seg acct-tabs", role: "group", "aria-label": "Sign in or create an account" }, tab("signin", "Sign in"), tab("create", "Create account")),
        info ? el("p", { class: "small acct-info", role: "status" }, info) : null,
        email ? field("Email", email) : null,
        pw ? field(newpw ? "New password" : "Password", pw) : null,
        pw2 ? field("Confirm password", pw2) : null,
        agree ? el("label", { class: "acct-agree small", for: "acctAgree" }, agree, el("span", {}, "I agree to the ", doc("Terms of Service", "#terms"), " and ", doc("Privacy Policy", "#privacy"), ".")) : null,
        err,
        submit,
        mode === "signin" ? el("button", { class: "linklike small acct-forgot", type: "button", onclick: () => go("reset") }, "Forgot your password?")
          : resetting ? el("button", { class: "linklike small acct-forgot", type: "button", onclick: () => go("signin") }, "Back to sign in") : null,
        null);
      dlg.replaceChildren(form);
      (email && !typedEmail ? email : pw || email).focus();
    };
    dlg.addEventListener("close", () => dlg.remove());
    document.body.append(dlg);
    dlg.showModal();
    draw();
  }
  // A confirmation or reset link that couldn't sign in here says why.
  setTimeout(() => { const n = Cloud.linkNote(); if (n && !Store.isCloud()) accountDialog(null, "signin", n); }, 1200);
  // Run fn if signed in, otherwise ask for a profile first.
  // Run fn against a profile: the signed-in one, or this browser's no-name profile when nobody is signed in.
  const needUser = (fn) => { if (!Store.user()) Store.useGuest(); return Store.user() ? fn() : accountDialog(fn, "signin"); };

  // Header account control: "Sign in", or the profile name with a small menu.
  const accountEl = document.getElementById("account");
  let acctCleanup = null;
  // Distinct items saved, flagged or noted: one item saved and flagged counts once.
  const listCount = (d) => new Set([...Object.keys(d.saved).filter((k) => !d.saved[k].removed), ...Object.keys(d.marks).filter((k) => d.marks[k].status || d.marks[k].note)]).size;
  function renderAccount() {
    if (acctCleanup) { acctCleanup(); acctCleanup = null; }
    if (!Store.user() || Store.isGuest()) {
      const g = Store.isGuest() ? Store.data() : null;
      const count = g ? listCount(g) : 0;
      accountEl.replaceChildren(...[
        count ? el("a", { class: "acct-open", href: "#saved" }, `Saved (${count})`) : null,
        ownerMode() ? el("button", { class: "acct-open", type: "button", onclick: () => accountDialog(null, "signin") }, "Sign in") : null].filter(Boolean));
      return;
    }
    const d = Store.data();
    const n = listCount(d);
    const cst = ACCOUNTS_ON && Store.isCloud() ? Cloud.status() : null;
    const syncLine = cst ? { ok: ["is-ok", "Saved to your account"], syncing: ["is-ok", "Saving to your account…"], error: ["is-warn", "Couldn't reach your account: retry"], off: ["is-warn", "Not connected to your account"] }[cst] : null;
    const bst = Backup.supported ? Backup.status() : (unbackedChanges() ? "download" : "ok-dl");
    const backupLine = { ok: ["is-ok", "Backup file up to date"], paused: ["is-warn", "Backups paused: resume"], error: ["is-warn", "Backup failed: check"], off: ["is-warn", "Set up a backup"],
      download: ["is-warn", `${unbackedChanges()} change${unbackedChanges() === 1 ? "" : "s"} not backed up`], "ok-dl": ["is-ok", "Backed up (download)"] }[bst];
    const panel = el("div", { class: "acct-menu", hidden: true },
      el("p", { class: "muted small" }, `Signed in as ${Store.displayName()}`),
      syncLine ? el("button", { class: `nav-item linklike acct-backup ${syncLine[0]}`, type: "button", onclick: () => Cloud.sync() }, syncLine[1])
        : el("a", { class: `nav-item acct-backup ${backupLine[0]}`, href: "#saved", onclick: () => close() }, backupLine[1]),
      el("a", { class: "nav-item", href: "#saved", onclick: () => close() }, "Saved & reviewed", n ? ` (${n})` : ""),
      el("button", { class: "nav-item linklike", type: "button", onclick: () => { close(); if (Store.isCloud()) Cloud.signOut(); else { Store.signOut(); route(true); } } }, "Sign out"));
    const btn = el("button", { class: "acct-open is-in", type: "button", "aria-expanded": "false", "aria-haspopup": "true", onclick: () => (panel.hidden ? open() : close()) },
      el("span", { class: "acct-avatar", "aria-hidden": "true" }, Store.displayName().slice(0, 1).toUpperCase()), el("span", { class: "acct-name" }, Store.displayName()));
    const outside = (e) => { if (!accountEl.contains(e.target)) close(); };
    function open() { panel.hidden = false; btn.setAttribute("aria-expanded", "true"); document.addEventListener("pointerdown", outside); const f = panel.querySelector(".nav-item"); if (f) f.focus(); }
    panel.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); btn.focus(); } });
    function close() { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); document.removeEventListener("pointerdown", outside); }
    acctCleanup = close;
    accountEl.replaceChildren(btn, panel);
  }

  // A star that saves an item to the profile.
  function saveBtn(key, snap) {
    const b = el("button", { class: "ia-btn ia-save", type: "button" });
    const draw = () => {
      const on = Store.isSaved(key);
      b.setAttribute("aria-pressed", String(on));
      b.title = on ? "Saved. Click to remove" : "Save";
      b.setAttribute("aria-label", b.title);
      b.textContent = on ? "★" : "☆";
    };
    b.addEventListener("click", () => needUser(() => { Store.toggleSave(key, snap); draw(); }));
    draw();
    return b;
  }
  // Save star, review icons (✓ read & vetted, ⚠ seems suspicious) and the note they open.
  const MARKS = { vetted: { icon: "✓", label: "Read & vetted" }, sus: { icon: "⚠", label: "Seems suspicious" } };
  function itemActions(key, snap) {
    const box = el("div", { class: "ia" });
    let editing = false, showHistory = false, sent = "";
    const draw = () => {
      const m = Store.mark(key);
      const markBtn = (k) => el("button", { class: `ia-btn ia-${k}`, type: "button", "aria-pressed": String(!!m && m.status === k), title: m && m.status === k ? `${MARKS[k].label}. Click to clear` : `Mark as ${MARKS[k].label.toLowerCase()}`,
        "aria-label": MARKS[k].label, onclick: () => needUser(() => {
          const cur = Store.mark(key);
          const off = cur && cur.status === k;
          Store.setMark(key, { status: off ? null : k }, snap);
          editing = !off && k === "sus"; sent = ""; draw();
        }) }, MARKS[k].icon);
      const bar = el("div", { class: "ia-bar" }, saveBtn(key, snap), ownerMode() || (m && m.status === "vetted") ? markBtn("vetted") : null, markBtn("sus"),
        m && m.status ? el("span", { class: `ia-state ia-state-${m.status}` }, MARKS[m.status].label) : null,
        sent ? el("span", { class: "ia-sent small", role: "status" }, sent) : null);
      const kids = [bar];
      if (editing) {
        // Flagging something as suspicious asks for the reason straight away.
        const sus = !!m && m.status === "sus";
        const report = sus && !ownerMode() && !!W3F_KEY && sendCap("flag", 5).ok; // a visitor's reason is emailed to the site, up to the daily cap
        const ask = sus ? el("label", { class: "ia-ask", for: `iaNote-${slug(key)}` }, "Why does this seem suspicious?", report ? el("span", { class: "ia-ask-sub" }, "Your reason will be emailed to the site host, with the item it is about. No name or email address is attached.") : null) : null;
        const ta = el("textarea", { class: "ia-note-input", id: `iaNote-${slug(key)}`, rows: "3", placeholder: sus ? "Wrong date, dead link, weak source…" : "Your note", "aria-label": sus ? "Why does this seem suspicious?" : "Note" });
        ta.value = (m && m.note) || "";
        const done = (keep) => {
          const text = ta.value.trim(), changed = text !== ((m && m.note) || "");
          if (keep && report && !text) { ta.focus(); ta.placeholder = "Add a reason to send it"; return; }
          if (keep) Store.setMark(key, { note: text }, snap);
          const cap = sendCap("flag", 5);
          if (keep && report && text && changed && !cap.ok) sent = "Saved in this browser. Today's limit for emails to the host has been reached.";
          else if (keep && report && text && changed) {
            cap.note();
            sent = "Emailed to the site host. Thank you.";
            const link = snap.href ? location.origin + location.pathname + snap.href : location.href;
            fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ access_key: W3F_KEY, subject: "Archipelago: item flagged as suspicious", from_name: "Archipelago flag", item: snap.title || key, details: snap.sub || "", page: link, source: snap.ext || "", message: text }) })
              .then((r) => { if (!r.ok) throw 0; }).catch(() => { sent = "Saved in this browser, but the email to the site host failed."; draw(); });
          }
          editing = false; draw();
        };
        ta.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) done(true); if (e.key === "Escape") done(false); });
        kids.push(el("div", { class: "ia-edit" }, ask, ta,
          el("div", { class: "ia-edit-actions" },
            el("button", { class: "acct-btn primary small", type: "button", onclick: () => done(true) }, report ? "Email reason to host" : sus ? "Save reason" : "Save note"),
            el("button", { class: "acct-btn small", type: "button", onclick: () => done(false) }, "Cancel"))));
      } else if (m && m.note) kids.push(el("p", { class: `ia-note ia-note-${m.status || "plain"}` }, m.note));
      // Earlier versions of the note and mark, newest first, each restorable.
      const hist = (m && m.history) || [];
      if (hist.some((h) => h.note) && !editing) {
        kids.push(el("details", { class: "ia-history", open: showHistory || null, ontoggle: (e) => { showHistory = e.target.open; } },
          el("summary", {}, `Earlier versions (${hist.length})`),
          el("ol", {}, hist.map((h) => el("li", {},
            el("div", { class: "ia-history-meta" }, `${fmtDate((h.at || "").slice(0, 10))}${h.status ? ` · ${MARKS[h.status].label}` : ""}`,
              el("button", { class: "linklike small", type: "button", onclick: () => { Store.setMark(key, { note: h.note || "", status: h.status || null }, snap); draw(); } }, "Restore")),
            h.note ? el("p", { class: "ia-history-note" }, h.note) : el("p", { class: "muted small" }, "(no note)"))))));
      }
      box.replaceChildren(...kids);
      const ta = box.querySelector("textarea");
      if (ta) ta.focus({ preventScroll: true });
    };
    draw();
    return box;
  }
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  // `noteKey` keeps readers' notes attached when a news item's date or title is corrected later.
  const newsKey = (item, n) => item.noteKey || `news:${n.id}:${item.date}:${slug(item.title)}`;
  const newsSnap = (item, n) => ({ type: "news", title: item.title, sub: `${n.flag} ${n.name} · ${fmtDate(item.date)}`, href: `#${n.id}`, ext: item.sources[0] && item.sources[0].u });
  // `keyU` is a document's former link, kept so notes made before the link changed stay attached.
  const docKey = (d, n) => d.noteKey || `doc:${n.id}:${d.keyU || d.u}`;
  const docSnap = (d, n) => ({ type: "doc", title: d.t, sub: `${n.flag} ${n.name} · ${d.kind}${d.year ? ` · ${d.year}` : ""}`, href: `#${n.id}`, ext: d.u });
  const collabKey = (c) => `collab:${c.id}`;
  const collabSnap = (c) => ({ type: "collab", title: c.title, sub: `${partiesOf(c).map((p) => p.name).slice(0, 4).join(", ")}${partiesOf(c).length > 4 ? "…" : ""} · ${fmtDate(c.date)}`, href: `#collab/${c.id}` });

  // #saved: the profile's saved items and review marks.
  function renderSaved() {
    if (!Store.user()) Store.useGuest();
    if (!Store.user()) { go("collab", true); route(); return; }
    const d = Store.data();
    const TYPES = { collab: "Agreement", news: "News", doc: "Key document" };
    const body = el("div", { class: "section" });
    // Entries come from the browser's storage or an imported backup file, so their links are checked before use:
    // only addresses inside this site (#...) and ordinary web addresses are followed.
    const inSite = (h) => (typeof h === "string" && /^#[\w./-]*$/.test(h) ? h : "#collab");
    const webUrl = (u) => (typeof u === "string" && /^https?:\/\//i.test(u) ? u : null);
    const entry = (key, x) => el("article", { class: "sv-item" },
      el("div", { class: "sv-top" }, el("span", { class: "kd-kind" }, TYPES[x.type] || "Item"), el("span", { class: "muted small" }, x.sub)),
      el("a", { class: "sv-title", href: inSite(x.href) }, x.title),
      webUrl(x.ext) ? el("a", { class: "src", href: webUrl(x.ext), target: "_blank", rel: "noopener noreferrer" }, domain(x.ext), " ↗") : null,
      itemActions(key, { type: x.type, title: x.title, sub: x.sub, href: inSite(x.href), ext: webUrl(x.ext) }));
    // One list at a time, chosen with a toggle. Notes lists every item with a note, whether or not it is also marked.
    const draw = () => {
      const saved = Object.entries(d.saved).filter(([, v]) => !v.removed).sort((a, b) => b[1].at.localeCompare(a[1].at));
      const marks = Object.entries(d.marks).sort((a, b) => b[1].at.localeCompare(a[1].at));
      const tabs = [
        ["saved", "Saved", saved, "Nothing saved yet. Use ☆ on an agreement, a news item or a key document."],
        ["vetted", "Read & vetted", marks.filter(([, m]) => m.status === "vetted"), "Nothing marked ✓ yet."],
        ["sus", "Seems suspicious", marks.filter(([, m]) => m.status === "sus"), "Nothing flagged ⚠ yet."],
        ["note", "Notes", marks.filter(([, m]) => (m.note || "").trim() || (m.history || []).some((h) => h.note)), "No notes yet."],
      ].filter(([k, , l]) => l.length || (k !== "note" && (k !== "vetted" || ownerMode()))); // notes now come only from flag reasons, so the tab shows only when there are some
      if (!tabs.some(([k]) => k === state.savedTab)) state.savedTab = "saved";
      const [, , list, empty] = tabs.find(([k]) => k === state.savedTab);
      body.replaceChildren(
        el("div", { class: "seg sv-tabs", role: "group", "aria-label": "Show" }, tabs.map(([k, lab, l]) =>
          el("button", { class: "seg-btn", type: "button", "aria-pressed": String(state.savedTab === k), onclick: () => { state.savedTab = k; draw(); } }, lab, el("span", { class: "sv-count" }, String(l.length))))),
        el("div", { class: "card sv-list" }, list.length ? list.map(([k, x]) => entry(k, x)) : el("p", { class: "muted" }, empty)));
    };
    draw();
    view.replaceChildren(
      pageHead("Your list", "Saved & reviewed"),
      body,
      backupPanel());
  }

  // Backups and restores, on the Saved page. Redraws itself when the backup state changes.
  let backupBox = null, backupMsg = "";
  // After a restore, redraw the whole page so the lists show what came back, and keep the message.
  const afterRestore = (text) => { backupMsg = text; route(true); };
  function backupPanel() {
    backupBox = el("section", { class: "section card bk" });
    drawBackupPanel(true);
    return backupBox;
  }
  // `initial` draws the panel before it is on the page; later calls only redraw it while it is shown.
  function drawBackupPanel(initial) {
    if (!backupBox || (!initial && !backupBox.isConnected) || !Store.user()) return;
    const msg = el("p", { class: "small bk-msg", role: "status" }, backupMsg);
    backupMsg = "";
    const time = (d) => d.toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    const st = Backup.status();
    let fileRow;
    if (!Backup.supported) {
      const n = unbackedChanges(), last = lastDownload();
      fileRow = el("p", { class: "small" }, `This browser can't keep a backup file up to date, so download a copy now and then. `,
        last ? `Last download: ${time(new Date(last))}.` : "No copy downloaded yet.", n ? el("strong", {}, ` ${n} change${n === 1 ? "" : "s"} since then.`) : null);
    } else if (st === "ok") {
      fileRow = el("p", { class: "small bk-ok" }, `● Backing up every change to “${Backup.fileName()}” on this computer`, Backup.lastWrite() ? ` · last saved ${time(Backup.lastWrite())}` : "", ".");
    } else if (st === "paused") {
      fileRow = el("p", { class: "small bk-warn" }, `Backups to “${Backup.fileName()}” are paused until you allow it again (browsers ask after a restart). `,
        el("button", { class: "acct-btn small primary", type: "button", onclick: () => Backup.reconnect() }, "Resume backups"));
    } else if (st === "error") {
      fileRow = el("p", { class: "small bk-warn" }, "The last write to the backup file failed (was it moved or deleted?). Choose the file again. ");
    } else {
      fileRow = el("p", { class: "small bk-warn" }, "No backup file yet. Pick a file on your computer and every change will be written to it, so your notes survive even if this browser's data is cleared.");
    }
    const fileInput = el("input", { type: "file", accept: ".json,application/json", hidden: true });
    fileInput.addEventListener("change", async () => {
      const f = fileInput.files[0]; if (!f) return;
      let text;
      try { text = Store.importData(JSON.parse(await f.text())); } catch { text = "Couldn't read that file. Pick a .json backup downloaded from this site."; }
      afterRestore(text);
    });
    const snaps = Store.snapshots();
    const snapSelect = el("select", { class: "select", "aria-label": "Earlier version" }, snaps.map((sn, i) => el("option", { value: String(i) }, time(new Date(sn.at)))));
    backupBox.replaceChildren(...[
      el("h2", {}, "Backups"),
      el("p", { class: "muted small" }, Store.isCloud()
        ? "Notes are never deleted. Earlier versions are kept, and restores merge."
        : "Nothing here is ever deleted. Earlier versions are kept, and restores merge. This list lives only in this browser, so keep a copy."),
      Store.lastError() ? el("p", { class: "small bk-warn" }, Store.lastError()) : null,
      fileRow,
      el("div", { class: "acct-actions" },
        Backup.supported ? el("button", { class: "acct-btn" + (st === "ok" ? "" : " primary"), type: "button", onclick: () => Backup.choose() }, st === "ok" ? "Use a different backup file" : "Choose a backup file") : null,
        el("button", { class: "acct-btn" + (!Backup.supported ? " primary" : ""), type: "button", onclick: () => { downloadBackup(); drawBackupPanel(); } }, "Download a copy"),
        el("button", { class: "acct-btn", type: "button", onclick: () => fileInput.click() }, "Restore from a file"), fileInput),
      snaps.length ? el("div", { class: "bk-snaps" },
        el("span", { class: "small" }, "Or bring back an earlier version saved in this browser:"), dropdown(snapSelect),
        el("button", { class: "acct-btn small", type: "button", onclick: () => afterRestore(Store.importData(snaps[+snapSelect.value].data)) }, "Restore")) : null,
      msg].filter(Boolean));
  }
  // The header count follows every change. Pages redraw on sign-in and sign-out only, so a note being written stays open.
  Store.onChange((why) => {
    if (why === "data") { Backup.schedule(); Cloud.schedule(); }
    if (why === "auth") Backup.init();
    renderAccount();
    drawBackupPanel();
  });
  Backup.onChange(() => { renderAccount(); drawBackupPanel(); });
  Cloud.onChange(() => renderAccount());

  // ---------------------------------------------------------------- routing
  const tabsEl = document.getElementById("tabs");
  // Nations menu: a button that opens a searchable panel grouped by region (a native <select> sizes itself
  // to its longest option, which left a wide gap in the nav).
  function renderTabs(key) {
    const current = byId(key);
    const isNations = !!current || key === "nations" || key === "overview";
    const isCollab = key === "collab" || (!isNations && !["news", "findings", "method", "ask", "privacy", "terms", "contact"].includes(key) && !(key === "saved" && (Store.user() || ownerMode())));
    // The section links share one bar; Search is a bar of its own beside it. Method is linked from the footer.
    tabsEl.replaceChildren(
      el("div", { class: "tabs-main" },
        el("a", { class: "tab", href: "#collab", "aria-current": isCollab ? "page" : null, "data-label": "Agreements" }, "Agreements"),
        el("a", { class: "tab", href: "#news", "aria-current": key === "news" ? "page" : null, "data-label": "News" }, "News"),
        el("a", { class: "tab", href: "#nations", "aria-current": isNations ? "page" : null, "data-label": "Nations" }, "Nations")),
      el("a", { class: "tab", href: "#ask", "aria-current": key === "ask" ? "page" : null, "data-label": "Search" }, el("span", { class: "tab-ico", "aria-hidden": "true" }), "Search"));
  }
  let routed = false;
  function route(keepScroll) {
    if (document.documentElement.classList.contains("is-locked")) return;
    hideTip();
    const key = pageKey();
    const [head, sub] = key.split("/");
    renderTabs(key.startsWith("collab/") ? "collab" : head);
    const n = byId(head);
    if (n) { renderNation(n, sub); document.title = `${n.name} — Archipelago`; }
    else if (key === "news") { renderNews(); document.title = "News — Archipelago"; }
    else if (key === "nations" || key === "overview") { renderNations(); document.title = "Nations — Archipelago"; }
    // The Findings page is switched off for now; renderFindings stays so it can come back.
    else if (key === "method") { renderMethod(); document.title = "Method — Archipelago"; }
    else if (key === "ask") { renderAsk(); document.title = "Search — Archipelago"; }
    else if (key === "saved" && (Store.user() || ownerMode())) { renderSaved(); document.title = "Saved & reviewed — Archipelago"; }
    // The private way in: marks this browser as the owner's and opens the sign-in dialog over the home page.
    else if (key === "signin" && !ACCOUNTS_ON) {
      try { localStorage.setItem(K_OWNER, "1"); } catch {}
      go("collab", true);
      renderTabs("collab"); renderAccount(); renderCollab(""); document.title = "Archipelago";
      if (!Store.user() || Store.isGuest()) accountDialog(null, "signin");
    }
    else if (key === "privacy") { renderPrivacy(); document.title = "Privacy Policy — Archipelago"; }
    else if (key === "terms") { renderTerms(); document.title = "Terms of Service — Archipelago"; }
    else if (key === "contact") { renderContact(); document.title = "Contact — Archipelago"; }
    else if (key === "collab/spread") { renderSpread(); document.title = "How AI policy spread — Archipelago"; }
    // Collaborations is the landing page. An address that names nothing gets a short page saying so.
    else if (["collab", "saved", "findings", "signin"].includes(key) || (head === "collab" && sub && !key.slice(7).includes("/") && (D.collaborations || []).some((c) => c.id === sub))) { renderCollab(key.startsWith("collab/") ? key.slice(7) : ""); document.title = "Archipelago"; }
    else {
      renderTabs("");
      view.replaceChildren(el("article", { class: "method notfound" }, el("h1", { class: "notfound-h" }, "Page not found"),
        el("p", {}, "Nothing on this site has that address. It may have been mistyped, or the page may have moved."),
        el("p", {}, el("a", { href: href("#collab") }, "Agreements"), " · ", el("a", { href: href("#news") }, "News"), " · ", el("a", { href: href("#nations") }, "Nations"), " · ", el("a", { href: href("#ask") }, "Search"))));
      document.title = "Page not found — Archipelago";
    }
    if (keepScroll !== true) {
      scrollTo(0, 0);
      // Move keyboard and screen-reader focus to the new page, unless the page has already placed it.
      if (routed && !view.contains(document.activeElement)) view.focus({ preventScroll: true });
    }
    routed = true;
    trackPage(key, !!n);
  }
  // Pages are rebuilt on every visit, so the browser's remembered scroll position would land somewhere arbitrary.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  // Page changes are reported to Vercel Web Analytics by hand (once per page, not per redraw), with countries and
  // agreements grouped under one route each.
  // Country pages and agreements are grouped under one route each. The script only loads on the deployed site.
  let trackedPage = null;
  function trackPage(key, isNation) {
    const [head, sub] = key.split("/");
    const known = ["collab", "news", "findings", "nations", "method", "ask", "saved", "privacy", "terms", "contact"];
    const page = isNation ? `/${head}` : head === "overview" ? "/nations" : known.includes(head) ? `/${head}${head === "collab" && sub ? `/${sub}` : ""}` : "/collab";
    if (page === trackedPage || typeof window.va !== "function") return;
    trackedPage = page;
    window.va("pageview", { path: page, route: isNation ? "/[country]" : head === "collab" && sub ? "/collab/[agreement]" : page });
  }

  // ---------------------------------------------------------------- theme
  const toggle = document.getElementById("themeToggle");
  try { const t = localStorage.getItem("wv-theme"); if (t) document.documentElement.dataset.theme = t; } catch {}
  toggle.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("wv-theme", next); } catch {}
    route(true);
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => route(true));

  document.getElementById("asOf").textContent = fmtDate(D.meta.asOf);
  addEventListener("scroll", hideTip, { passive: true });
  // On the web: an old "#" link (/#ng) moves to its path (/ng), and the files behind paths (/p/ng.html,
  // /index.html) show the path instead. Links inside the site then change the page without reloading it.
  if (CLEAN) {
    if (location.hash && !/^#(error|b=)/.test(location.hash)) history.replaceState(null, "", href(location.hash)); // #b=… is a saved brief on the Search page, not an old-style address
    else {
      const p = location.pathname.replace(/^\/+|\/+$/g, "").replace(/\.html$/, "").replace(/^p\//, "")
        .replace(/^collab-(.+)$/, "collab/$1").replace(/^(index|app|collab)$/, "");
      if ("/" + p !== location.pathname) history.replaceState(null, "", "/" + p);
    }
    for (const a of document.querySelectorAll('a[href^="#"]')) a.setAttribute("href", href(a.getAttribute("href")));
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || /\.[a-z0-9]+$/i.test(u.pathname)) return;
      e.preventDefault();
      go(u.pathname.slice(1) || "collab");
    });
  }
  window.atlasGate.ready(() => {
    addEventListener(CLEAN ? "popstate" : "hashchange", (e) => {
      route();
      // Back and Forward return to where the reader was on that page.
      const y = e.state && e.state.y;
      if (y) requestAnimationFrame(() => scrollTo(0, y));
    });
    renderAccount();
    route();
    Backup.init();
  });
})();
