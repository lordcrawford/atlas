/* Archipelago Search: the diagrams and charts inside an answer (window.ArchViz).
   The model chooses which one to show; every mark, number, date and country in it comes from the records the
   server sent (or, for the comparison, from window.ATLAS). Nothing here writes a value of its own: a missing
   value is left out or shown as "not on record".
   Five visuals (timeline, bars, matrix, map, compare) plus the practical steps and the "who has done this" list.
   Instrument type is drawn the same way everywhere: Binding = solid disc, Binding if passed = half-filled ring,
   Non-binding = hollow ring. The reader's country is drawn in the accent colour and comparable countries a
   little heavier than the rest. Every mark that stands for a record is a real button or link.
   The module needs nothing at load time; it takes the page's helpers from ctx.A when called and falls back to
   its own when they are missing, so it also runs in tools/viz-demo.html without app.js. */
(function () {
  "use strict";
  const SVGNS = "http://www.w3.org/2000/svg";
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const OXFORD_TOTAL = window.ATLAS.meta.oxfordTotal; // governments in the Oxford Insights index
  const BIND = { yes: "Binding", ifpassed: "Binding if passed", no: "Non-binding" };
  const BIND_ORDER = ["yes", "ifpassed", "no"];
  const APPROACH = { guidance: "Guidance", amend: "Amending law", statute: "New statute", international: "International", strategy: "Strategy" };
  const KIND = { fact: "Fact on record", news: "News report", document: "Key document", agreement: "Agreement", country: "Country page", term: "Glossary" };
  const EFFORT = { low: ["Low effort", 1], medium: ["Medium effort", 2], high: ["High effort", 3] };
  const BANDS = ["Your country", "Comparable countries", "Other countries"];

  const s = (tag, attrs, ...kids) => {
    const n = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null && v !== false) n.setAttribute(k, v);
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k);
    return n;
  };
  const yearOf = (d) => (String(d == null ? "" : d).match(/\d{4}/) || [""])[0];
  const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  // The page's helpers, or stand-ins when a helper is missing.
  function kit(ctx) {
    ctx = ctx || {};
    const A = ctx.A || window.ARCH || {}, D = A.D || window.ATLAS || {}, N = A.N || D.nations || [];
    const href = typeof A.href === "function" ? A.href : (h) => h;
    const el = typeof A.el === "function" ? A.el : function (tag, attrs, ...kids) {
      const n = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs || {})) {
        if (v == null || v === false) continue;
        if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
        else if (k === "href") n.setAttribute(k, href(v)); else n.setAttribute(k, v === true ? "" : v);
      }
      for (const k of kids.flat()) if (k != null && k !== false) n.append(k instanceof Node ? k : document.createTextNode(String(k)));
      return n;
    };
    const byId = typeof A.byId === "function" ? A.byId : (id) => N.find((n) => n.id === id);
    const name = (id) => { const n = byId(id); return n ? n.name : null; };
    const fmtDate = typeof A.fmtDate === "function" ? A.fmtDate : (d) => {
      const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(d || "");
      return !m ? d || "" : m[3] ? `${+m[3]} ${MONTHS[+m[2] - 1]} ${m[1]}` : m[2] ? `${MONTHS[+m[2] - 1]} ${m[1]}` : m[1];
    };
    const domain = typeof A.domain === "function" ? A.domain : (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
    const compact = typeof A.compact === "function" ? A.compact : (v) => (v >= 1e9 ? (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? (v / 1e6).toFixed(v >= 1e7 ? 1 : 2).replace(/\.0+$/, "") + "M" : v >= 1e3 ? Math.round(v / 1e3) + "K" : String(v));
    const lens = ctx.lens || {}, peers = new Set(lens.peers || []);
    // 0 = the reader's country, 1 = a comparable country, 2 = the rest.
    const tier = (ids) => { const a = [].concat(ids || []); return lens.home && a.includes(lens.home) ? 0 : a.some((i) => peers.has(i)) ? 1 : 2; };
    const tierClass = (ids) => ["is-home", "is-peer", ""][tier(ids)];
    const canOpen = typeof ctx.open === "function";
    const open = (ref, from) => { try { ctx.open(ref, { from }); } catch (e) { /* the panel is another module's; a failure there must not break the chart */ } };
    // Where a record lives on the site, read from its id, for when there is no preview panel to open.
    const pageOf = (id) => { const p = String(id || "").split(":"); return p[0] === "collab" ? `#collab/${p[1]}` : p[1] && byId(p[1]) ? `#${p[1]}` : null; };
    // A mark or label that stands for a record: a button that opens the preview, or a link to its page, or plain text.
    const rec = (id, to, attrs, ...kids) => {
      if (id && canOpen) return el("button", Object.assign({ type: "button", onclick: (e) => open(id, e.currentTarget) }, attrs), ...kids);
      const h = to || pageOf(id);
      return h ? el("a", Object.assign({ href: h }, attrs), ...kids) : el("span", attrs, ...kids);
    };
    // A country name: a link to its page that opens the preview instead when there is one (a modified click still follows the link).
    const country = (id, attrs, label) => {
      const n = byId(id);
      if (!n) return label ? el("span", attrs, label) : null;
      return el("a", Object.assign({ href: `#${id}`, onclick: (e) => { if (canOpen && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); open(`country:${id}`, e.currentTarget); } } }, attrs), label || n.name);
    };
    const cite = (n) => {
      if (n == null || n === "") return null;
      if (typeof ctx.cite === "function") { try { const c = ctx.cite(n); if (c) return c; } catch (e) { /* fall through to the plain mark */ } }
      return el("span", { class: "sv-cite", "aria-label": `Footnote ${n}` }, String(n));
    };
    // Prose with [n] marks: the shell's renderer when it is there, otherwise the marks become plain footnote numbers.
    const inline = (text) => {
      if (typeof ctx.inline === "function") { try { const r = ctx.inline(text); if (r) return [].concat(r); } catch (e) { /* plain text below */ } }
      const out = [];
      String(text || "").split(/(\s*\[\d+(?:\s*,\s*\d+)*\])/).forEach((part) => {
        const m = /^\s*\[([\d,\s]+)\]$/.exec(part);
        if (m) m[1].split(",").forEach((x) => out.push(cite(x.trim()))); else if (part) out.push(part);
      });
      return out;
    };
    return { ctx, A, D, N, el, href, byId, name, fmtDate, domain, compact, lens, tier, tierClass, canOpen, open, rec, country, cite, inline };
  }

  // The one drawing of instrument type used across the page.
  function mark(binding, size) {
    const z = size || 12, c = z / 2, r = c - 0.9, b = BIND[binding] ? binding : "na";
    const g = s("svg", { class: `sv-m sv-m-${b}`, viewBox: `0 0 ${z} ${z}`, width: z, height: z, "aria-hidden": "true", focusable: "false" });
    if (b === "yes") g.append(s("circle", { cx: c, cy: c, r: c, fill: "currentColor" }));
    else if (b === "ifpassed") g.append(s("circle", { cx: c, cy: c, r, fill: "none", stroke: "currentColor", "stroke-width": 1.6 }), s("path", { d: `M${c} ${c - r}A${r} ${r} 0 0 0 ${c} ${c + r}Z`, fill: "currentColor" }));
    else if (b === "no") g.append(s("circle", { cx: c, cy: c, r, fill: "none", stroke: "currentColor", "stroke-width": 1.6 }));
    else g.append(s("circle", { cx: c, cy: c, r: 1.6, fill: "currentColor" }));
    return g;
  }
  const bindWord = (K, b) => (BIND[b] ? K.el("span", { class: `bind bind-${b}` }, BIND[b]) : null);
  const legend = (K, withNone) => K.el("p", { class: "sv-legend" },
    BIND_ORDER.map((b) => K.el("span", { class: "sv-legend-i" }, mark(b, 11), BIND[b])),
    withNone ? K.el("span", { class: "sv-legend-i" }, K.el("i", { class: "sv-none", "aria-hidden": "true" }), "Nothing on record") : null);

  // The frame every visual sits in. A chart's own words are kept to its title and one line: the server's note
  // when there is one, otherwise a one-sentence caption saying what is shown. A legend or link may sit beside it.
  function figure(K, kind, block, body, caption, extra) {
    const id = `sv${++SEQ}`;
    return K.el("figure", { class: `sv-fig sv-${kind}`, "aria-labelledby": block.title ? `${id}t` : null, "aria-label": block.title ? null : `${kind} chart` },
      block.title || block.note ? K.el("header", { class: "sv-head" },
        block.title ? K.el("h3", { class: "sv-title", id: `${id}t` }, block.title) : null,
        block.note ? K.el("p", { class: "sv-note" }, block.note) : null) : null,
      body,
      (caption && !block.note) || extra ? K.el("figcaption", { class: "sv-cap" }, caption && !block.note ? K.el("span", {}, caption) : null, extra || null) : null);
  }
  let SEQ = 0;

  // ---------------------------------------------------------------- timeline
  // One row per item, oldest first: its mark sits on a shared time strip and its words beside it, so labels can
  // never collide however the dates cluster. A date known only to the year or month is drawn as the span it
  // could fall in, with the mark in the middle, not as a false point.
  function span(d) {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(String(d || ""));
    if (!m) return null;
    const y = +m[1], mo = m[2] ? +m[2] - 1 : null;
    if (mo == null) return { a: y, b: y + 1, at: y + 0.5, loose: true, text: m[0] };
    if (!m[3]) return { a: y + mo / 12, b: y + (mo + 1) / 12, at: y + (mo + 0.5) / 12, loose: true, text: m[0] };
    const at = y + (mo + (+m[3] - 1) / 31) / 12;
    return { a: at, b: at, at, text: m[0] };
  }
  function timeline(block, K) {
    const { el } = K, items = ((block.data || {}).items || []).map((it) => ({ it, t: span(it.date) })).filter((x) => x.t);
    if (!items.length) return null;
    items.sort((p, q) => p.t.at - q.t.at);
    // The strip covers only the time the records span: whole months when they sit within half a year, quarters
    // up to two and a half years, whole years beyond. A label names the stretch that follows its tick, so the
    // last tick (the end of the strip) has none.
    const lo = Math.min(...items.map((x) => x.t.a)), hi = Math.max(...items.map((x) => x.t.b));
    const mLo = Math.floor(lo * 12 + 1e-6), mHi = Math.max(mLo + 1, Math.ceil(hi * 12 - 1e-6)), my = (m) => `${MONTHS[m % 12]} ${Math.floor(m / 12)}`;
    const ticks = []; let t0, t1, ends;
    if (mHi - mLo <= 6) {
      t0 = mLo / 12; t1 = mHi / 12; ends = [my(mLo), my(mHi - 1)];
      for (let m = mLo; m <= mHi; m++) ticks.push({ at: m / 12, major: true, label: m === mHi ? "" : m === mLo || m % 12 === 0 ? my(m) : MONTHS[m % 12] });
    } else if (mHi - mLo <= 30) {
      const q0 = Math.floor(mLo / 3), q1 = Math.ceil(mHi / 3), nq = q1 - q0; t0 = q0 / 4; t1 = q1 / 4; ends = [my(q0 * 3), my(q1 * 3 - 1)];
      for (let q = q0; q <= q1; q++) ticks.push({ at: q / 4, major: q % 4 === 0, label: q === q1 ? "" : q % 4 === 0 ? String(q / 4) : q === q0 ? (q % 4 === 3 && nq > 3 ? "" : my(q * 3)) : nq <= 6 || (nq <= 8 && q % 4 === 2) ? MONTHS[(q % 4) * 3] : "" });
    } else {
      t0 = Math.floor(lo); t1 = Math.max(t0 + 1, Math.ceil(hi - 1e-9)); ends = [String(t0), String(t1 - 1)];
      const n = t1 - t0, step = n <= 6 ? 1 : n <= 12 ? 2 : n <= 30 ? 5 : 10;
      for (let y = t0; y <= t1; y++) ticks.push({ at: y, major: (y - t0) % step === 0 || y === t1, label: y < t1 && (y - t0) % step === 0 ? String(y) : "" });
    }
    // The strip is only as wide as the span needs (a few pixels per month, quarter or year, within limits), so the
    // words get the rest of the line. Labels are thinned to what fits that width.
    const units = mHi - mLo <= 6 ? [(t1 - t0) * 12, 34] : mHi - mLo <= 30 ? [(t1 - t0) * 4, 20] : [t1 - t0, 24];
    const stripW = Math.round(Math.max(88, Math.min(176, units[0] * units[1]))), every = Math.max(1, Math.ceil(((mHi - mLo <= 6 ? 58 : 36) * units[0]) / stripW));
    let seen = 0; for (const k of ticks) if (k.label) { if (seen++ % every) k.label = ""; }
    const pos = (t) => ((t - t0) / (t1 - t0)) * 100;
    const ya = String(ends[0]).slice(-4), yb = String(ends[1]).slice(-4);
    for (const k of ticks) k.x = pos(k.at);
    const axis = el("div", { class: "sv-tl-axis", "aria-hidden": "true" }, el("div", { class: "sv-tl-in" }, ticks.filter((t) => t.label).map((t) => el("span", { class: "sv-tl-tl", style: `left:${t.x}%` }, t.label)),
      // On a narrow screen the strip is too short for every label, so only its two ends are named.
      ya === yb ? el("span", { class: "sv-tl-end is-one" }, ends[0] === ends[1] || /^\d+$/.test(ends[0]) ? ends[0] : `${ends[0].slice(0, 3)}–${ends[1]}`) : [el("span", { class: "sv-tl-end is-a" }, ya), el("span", { class: "sv-tl-end is-b" }, yb)]));
    const grid = el("div", { class: "sv-tl-grid", "aria-hidden": "true" }, el("div", { class: "sv-tl-in" }, ticks.map((t) => el("i", { class: t.major ? "is-major" : "", style: `left:${t.x}%` }))));
    const rows = items.map(({ it, t }, i) => {
      const who = it.country || (it.n || []).map(K.name).filter(Boolean).slice(0, 3).join(", ");
      let label = String(it.label || "").trim();
      if (who && label.toLowerCase().startsWith(who.toLowerCase() + ": ")) label = label.slice(who.length + 2);
      // A label cut off at the server's length limit is trimmed back to its last whole word.
      if (label.length >= 66 && /[A-Za-z0-9]$/.test(label) && label.lastIndexOf(" ") > 30) label = label.slice(0, label.lastIndexOf(" ")).replace(/[\s,;:(\-–]+$/, "") + "…";
      const own = !!who && label.toLowerCase().startsWith(who.toLowerCase()) && !/[a-z]/i.test(label.charAt(who.length));
      const x = pos(t.at), wide = t.loose && pos(t.b) - pos(t.a) > 3;
      const meta = [K.fmtDate(t.text), it.status].filter(Boolean).join(" · ");
      return el("li", { class: `sv-tl-row ${K.tierClass(it.n)}`, style: `--i:${i}` },
        el("div", { class: "sv-tl-lane", "aria-hidden": "true" }, el("div", { class: "sv-tl-in" },
          wide ? el("i", { class: "sv-tl-span", title: "Date known only to the year or month", style: `left:${pos(t.a)}%;width:${pos(t.b) - pos(t.a)}%` }) : null,
          el("i", { class: "sv-tl-lead", style: `left:${x}%` }),
          el("span", { class: "sv-tl-mark", style: `left:${x}%` }, mark(it.binding, 12)))),
        // A label that already opens with the country's name is not given the name twice: its own opening is set in bold.
        K.rec(it.id, null, { class: "sv-tl-label", title: own ? label : [who, label].filter(Boolean).join(": ") }, who ? el("b", {}, who) : null, own ? label.slice(who.length) : [who && label ? " " : null, label]),
        el("div", { class: "sv-tl-meta" }, el("span", { class: "sv-num" }, meta), BIND[it.binding] ? el("span", { class: "sv-sr" }, `, ${BIND[it.binding]}`) : null, K.cite(it.cite)));
    });
    const loose = items.some((x) => x.t.loose && pos(x.t.b) - pos(x.t.a) > 3);
    const cap = loose ? "A bar under a mark is a date known only to the year or month." : `${count(items.length, "record", "records")} from the answer's sources, oldest first.`;
    const fig = figure(K, "timeline", block, [axis, el("div", { class: "sv-tl-body" }, grid, el("ol", { class: "sv-tl-rows" }, rows))], cap, legend(K));
    fig.style.setProperty("--strip-w", `${stripW + 20}px`);
    return fig;
  }

  // ---------------------------------------------------------------- bars
  // Counts over every instrument record that matches the topic. Categories run across as horizontal bars with the
  // value at the bar's end; years stand as columns. A bar opens to show the countries inside it.
  function whoList(K, ids) {
    const seen = [...new Set(ids || [])].filter(K.byId).sort((a, b) => K.tier(a) - K.tier(b) || K.name(a).localeCompare(K.name(b)));
    return seen.length ? K.el("span", { class: "sv-who" }, seen.flatMap((id, i) => [i ? ", " : null, K.country(id, { class: `sv-c ${K.tierClass(id)}` })])) : K.el("span", { class: "sv-who sv-quiet" }, "Countries not on record");
  }
  function bars(block, K) {
    const { el } = K, d = block.data || {}, list = (d.bars || []).filter((b) => b && b.value != null);
    if (!list.length) return null;
    const unit = d.unitLabel || (d.unit && d.unit !== "instruments" ? d.unit : "laws and policies"), dim = d.dimension, max = Math.max(1, ...list.map((b) => b.value));
    const total = d.total != null ? d.total : null;
    const by = { status: "status", binding: "type", approach: "approach", year: "year", region: "region" }[dim] || dim || "group";
    const one = (n) => (n === 1 && !/\s/.test(unit) ? unit.replace(/s$/, "") : unit);
    const sayN = (b) => `${b.value} ${one(b.value)}${(b.n || []).length ? `, ${count(new Set(b.n).size, "country", "countries")}` : ""}`;
    let body;
    if (dim === "year") {
      // Every year between the first and the last is drawn, so a gap reads as a gap.
      const have = new Map(list.map((b) => [+yearOf(b.key || b.label), b])), ys = [...have.keys()].filter(Boolean);
      const cols = []; for (let y = Math.min(...ys); y <= Math.max(...ys); y++) cols.push(have.get(y) || { key: String(y), label: String(y), value: 0, n: [] });
      const hint = () => el("span", { class: "sv-quiet" }, "Select a year to see the countries."), out = el("div", { class: "sv-reveal", "aria-live": "polite" }, hint());
      const show = (b, btn) => {
        const on = btn.getAttribute("aria-pressed") === "true";
        body.querySelectorAll(".sv-col").forEach((x) => x.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", String(!on));
        out.replaceChildren(...(on ? [hint()] : [el("span", { class: "sv-reveal-k" }, `${b.label}: `), whoList(K, b.n)]));
      };
      const thin = cols.length > 12;
      body = el("div", { class: "sv-cols-wrap" }, el("div", { class: `sv-cols${thin ? " is-thin" : ""}`, role: "list", style: `--n:${cols.length}` }, cols.map((b, i) => {
        const empty = !b.value;
        const lab = thin && i % 2 && i !== cols.length - 1 ? "" : cols.length > 7 ? `’${String(b.label).slice(-2)}` : b.label;
        return el("div", { role: "listitem", class: "sv-col-slot" }, empty
          ? el("div", { class: "sv-col is-empty" }, el("span", { class: "sv-col-plot" }, el("i", { class: "sv-col-bar" })), el("span", { class: "sv-col-l" }, lab), el("span", { class: "sv-sr" }, `${b.label}: none`))
          : el("button", { type: "button", class: "sv-col", "aria-pressed": "false", "aria-label": `${b.label}: ${sayN(b)}. Show the countries.`, onclick: (e) => show(b, e.currentTarget) },
            el("span", { class: "sv-col-plot" }, el("span", { class: "sv-col-v sv-num", style: `bottom:${(b.value / max) * 100}%` }, b.value), el("i", { class: "sv-col-bar", style: `height:${(b.value / max) * 100}%;--i:${i}` })),
            el("span", { class: "sv-col-l sv-num" }, lab)));
      })), out);
    } else {
      const order = dim === "binding" ? [...list].sort((a, b) => BIND_ORDER.indexOf(a.key) - BIND_ORDER.indexOf(b.key)) : [...list].sort((a, b) => b.value - a.value);
      body = el("ul", { class: "sv-bar-list" }, order.map((b, i) => {
        const who = el("div", { class: "sv-bar-who", hidden: true }, whoList(K, b.n));
        const btn = el("button", { type: "button", class: "sv-bar", "aria-expanded": "false", "aria-label": `${b.label}: ${sayN(b)}. Show the countries.`,
          onclick: (e) => { const on = who.hidden; who.hidden = !on; e.currentTarget.setAttribute("aria-expanded", String(on)); } },
          el("span", { class: "sv-bar-l" }, dim === "binding" ? mark(b.key, 11) : null, el("span", {}, b.label)),
          el("span", { class: "sv-bar-t" }, el("i", { class: "sv-bar-f", style: `--w:${b.value / max};--i:${i}` }), el("span", { class: "sv-bar-v sv-num" }, b.value)),
          el("span", { class: "sv-bar-c", "aria-hidden": "true" }, (b.n || []).length ? count(new Set(b.n).size, "country", "countries") : ""));
        return el("li", {}, btn, who);
      }));
    }
    const head = total != null ? el("p", { class: "sv-total" }, el("span", { class: "sv-total-n sv-num" }, total), el("span", { class: "sv-total-u" }, one(total))) : null;
    const cap = `Every matching record on the site, counted by ${by}.`;
    const more = d.href ? el("a", { class: "sv-more", href: d.href }, total != null ? `See all ${total}` : "See the full list", el("span", { "aria-hidden": "true" }, " →")) : null;
    return figure(K, "bars", block, [head, body], cap, more);
  }

  // ---------------------------------------------------------------- matrix
  // Countries down, the five approaches across. A cell holds the type mark, the status, the year and a count when
  // there is more than one record. It is a real table, so it reads aloud as one.
  function matrix(block, K) {
    const { el } = K, d = block.data || {}, I = (K.D.instruments || {}).APPROACHES || [];
    const rows = (d.rows || []).filter((r) => r && (r.country || K.name(r.n)));
    // A column that is empty for every country says nothing, so it is left out.
    const cols = (d.cols && d.cols.length ? d.cols : I.map((a) => [a[0], a[1]])).map(([k, l]) => [k, l, APPROACH[k] || l]).filter(([k]) => rows.some((r) => (r.cells || {})[k]));
    if (!rows.length || !cols.length) return null;
    const banded = rows.map((r, i) => ({ r, i, t: K.tier(r.n) })).sort((a, b) => a.t - b.t || a.i - b.i);
    const showBands = !!K.lens.home && banded.some((x) => x.t < 2) && banded.some((x) => x.t === 2);
    const say = (c) => [BIND[c.binding], c.status, c.year, c.count > 1 ? `${c.count} records` : null].filter(Boolean).join(", ");
    const body = [], list = [];
    let last = -1, k = 0;
    for (const { r, t } of banded) {
      if (showBands && t !== last) { body.push(el("tr", { class: "sv-mx-band" }, el("th", { colspan: cols.length + 1, scope: "colgroup" }, BANDS[t]))); list.push(el("li", { class: "sv-mxl-band" }, BANDS[t])); }
      last = t;
      const nm = r.country || K.name(r.n), has = cols.filter(([key]) => (r.cells || {})[key]);
      body.push(el("tr", { class: K.tierClass(r.n), style: `--i:${k++}` },
        el("th", { scope: "row" }, K.country(r.n, { class: "sv-mx-c" }, nm) || nm),
        cols.map(([key, , short]) => {
          const c = (r.cells || {})[key];
          if (!c) return el("td", { title: "Nothing on file" }, el("i", { class: "sv-none", "aria-hidden": "true" }), el("span", { class: "sv-sr" }, "Nothing on file"));
          return el("td", {}, K.rec(c.id, `#${r.n}`, { class: "sv-mx-cell", "aria-label": `${nm}, ${short}: ${say(c) || "on record"}`, title: say(c) },
            el("span", { class: "sv-mx-m" }, mark(c.binding, 13), c.count > 1 ? el("span", { class: "sv-mx-n sv-num", "aria-hidden": "true" }, c.count) : null),
            el("span", { class: "sv-mx-s", "aria-hidden": "true" }, c.status || ""), c.year ? el("span", { class: "sv-mx-y sv-num", "aria-hidden": "true" }, c.year) : null));
        })));
      // The same row for a narrow screen: the country, then a line for each approach it has something under.
      list.push(el("li", { class: `sv-mxl-c ${K.tierClass(r.n)}` },
        el("div", { class: "sv-mxl-n" }, K.country(r.n, { class: "sv-mx-c" }, nm) || nm),
        has.length ? el("ul", { class: "sv-mxl-l" }, has.map(([key, , short]) => { const c = r.cells[key]; return el("li", {}, K.rec(c.id, `#${r.n}`, { class: "sv-mxl-i", "aria-label": `${nm}, ${short}: ${say(c) || "on record"}` },
          mark(c.binding, 13), el("span", { class: "sv-mxl-a" }, short), el("span", { class: "sv-mxl-s sv-num" }, [c.status, c.year].filter(Boolean).join(" · "), c.count > 1 ? el("span", { class: "sv-mx-n" }, ` ${c.count} records`) : null))); }))
          : el("p", { class: "sv-quiet sv-mxl-0" }, "Nothing on file")));
    }
    const foot = el("tr", { class: "sv-mx-sum" }, el("th", { scope: "row" }, "Countries with one"), cols.map(([key]) => { const n = rows.filter((r) => (r.cells || {})[key]).length; return el("td", { class: "sv-num" }, `${n} of ${rows.length}`); }));
    const table = el("table", { class: "sv-mx", style: `--cols:${cols.length}` },
      el("thead", {}, el("tr", {}, el("th", { scope: "col" }, el("span", { class: "sv-sr" }, "Country")), cols.map(([, full, short]) => el("th", { scope: "col", title: full }, el("span", {}, short))))),
      el("tbody", {}, body), el("tfoot", {}, foot));
    const cap = "Each mark is the most recent record of that kind; a number beside it counts the records.";
    return figure(K, "matrix", block, [table, el("ul", { class: "sv-mxl" }, list)], cap, legend(K));
  }

  // ---------------------------------------------------------------- map
  // One to three groups of countries on a small map, with the lists beside it. The map closes in on the
  // highlighted countries when they sit together; states too small to see are marked with a dot.
  let WORLD = null;
  function world() {
    if (WORLD) return WORLD;
    if (!window.WORLD_TOPO || !window.topojson || !window.d3 || !window.d3.geoNaturalEarth1) return null;
    const fc = window.topojson.feature(window.WORLD_TOPO, window.WORLD_TOPO.objects.countries);
    // As in app.js: no Antarctica, and the finer shapes for small and island states.
    const finer = new Map((window.WORLD_SMALL || []).map((f) => [f.id, f]));
    let fs = fc.features.filter((f) => f.id !== "010").map((f) => finer.get(f.id) || f);
    const have = new Set(fs.map((f) => f.id));
    for (const f of finer.values()) if (!have.has(f.id)) fs.push(f);
    for (const f of fs) if (f.id == null && f.properties && f.properties.name === "Kosovo") f.id = "XKX";
    return (WORLD = fs);
  }
  function map(block, K) {
    const { el } = K, d3 = window.d3, groups = ((block.data || {}).groups || []).slice(0, 3).map((g, gi) => ({ g, gi, ids: [...new Set(g.n || [])].filter(K.byId) })).filter((x) => x.ids.length);
    if (!groups.length) return null;
    const colour = (gi) => (groups.length === 1 ? "var(--accent)" : `var(--cat-${gi + 1})`);
    const groupOf = new Map(); let shared = 0;
    for (const { gi, ids } of groups) for (const id of ids) { if (groupOf.has(id)) shared++; else groupOf.set(id, gi); }
    const fs = world();
    const lists = el("div", { class: "sv-map-lists" }, groups.map(({ g, gi, ids }) => el("section", { class: "sv-map-g" },
      el("h4", { class: "sv-map-gh" }, el("i", { class: "sv-key", style: `background:${colour(gi)}`, "aria-hidden": "true" }), el("span", {}, g.label || `Group ${gi + 1}`), el("span", { class: "sv-map-gn sv-num" }, ids.length), (g.cites || []).map((n) => K.cite(n))),
      el("p", { class: "sv-map-names" }, [...ids].sort((a, b) => K.tier(a) - K.tier(b) || K.name(a).localeCompare(K.name(b))).flatMap((id, i) => [i ? ", " : null, K.country(id, { class: `sv-c ${K.tierClass(id)}`, "data-n": id })])))));
    let svg = null, dots = 0;
    if (fs && d3) {
      const W = 640, H = 340, byIso = new Map(fs.map((f) => [String(f.id), f]));
      const on = [...groupOf.keys()].map((id) => { const n = K.byId(id), f = byIso.get(String(n.isoN)); return { id, n, f, at: n.geo || (f ? d3.geoCentroid(f) : null) }; }).filter((x) => x.at);
      const proj = d3.geoNaturalEarth1(), rad = Math.PI / 180;
      // Centre on the mean longitude of the highlighted countries (taken on the circle, so the Pacific holds
      // together), and close in when they sit within one part of the world.
      const sx = on.reduce((a, x) => a + Math.sin(x.at[0] * rad), 0), cx = on.reduce((a, x) => a + Math.cos(x.at[0] * rad), 0);
      const mean = Math.atan2(sx, cx) / rad, off = (l) => Math.abs(((l - mean + 540) % 360) - 180);
      const spread = Math.max(0, ...on.map((x) => off(x.at[0])));
      const whole = () => proj.rotate([-10, 0]).fitExtent([[6, 8], [W - 6, H - 8]], { type: "FeatureCollection", features: fs });
      whole(); const s0 = proj.scale();
      if (on.length && spread < 70) {
        proj.rotate([-mean, 0]).fitExtent([[56, 44], [W - 56, H - 44]], { type: "MultiPoint", coordinates: on.map((x) => x.at) });
        // One country, or several at one spot, gives no extent to fit: centre on it at the closest view.
        const fit = isFinite(proj.scale()) && proj.scale() > 0, sc = Math.min(fit ? proj.scale() : s0 * 2.2, s0 * 4.2);
        if (sc < s0 * 1.25) whole();
        else { const c = (fit && on.length > 1 && proj.invert([W / 2, H / 2])) || on[0].at; proj.scale(sc).translate([W / 2, H / 2]); const p = proj(c); proj.translate([W - p[0], H - p[1]]); }
      }
      proj.clipExtent([[-2, -2], [W + 2, H + 2]]);
      const path = d3.geoPath(proj), isoOn = new Map(on.filter((x) => x.f).map((x) => [x.f, x]));
      const hot = (id, yes) => { fig.querySelectorAll(`[data-n="${id}"]`).forEach((x) => x.classList.toggle("is-hot", yes)); };
      const land = s("g", { class: "sv-map-land" }), lit = s("g", { class: "sv-map-on" }), pts = s("g", { class: "sv-map-dots" });
      for (const f of fs) { if (isoOn.has(f)) continue; const p = path(f); if (p) land.append(s("path", { d: p })); }
      const act = (node, x) => { node.addEventListener("mouseenter", () => hot(x.id, true)); node.addEventListener("mouseleave", () => hot(x.id, false)); node.addEventListener("click", (e) => { if (K.canOpen) K.open(`country:${x.id}`, e.currentTarget); else if (K.A.go) K.A.go(x.id); else location.href = K.href(`#${x.id}`); }); node.append(s("title", {}, x.n.name)); return node; };
      on.forEach((x, i) => {
        const p = x.f ? path(x.f) : null, area = p ? path.area(x.f) : 0;
        const cls = `${K.tierClass(x.id)}`, fill = colour(groupOf.get(x.id));
        if (p) lit.append(act(s("path", { d: p, class: cls, "data-n": x.id, style: `fill:${fill};--i:${i}` }), x));
        // Too small to see at this scale (or not in the shapes at all): a dot where the country is.
        if (!p || area < 36) { const q = proj(x.at); if (q && q[0] > 0 && q[0] < W && q[1] > 0 && q[1] < H) { dots++; pts.append(act(s("circle", { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: 3.6, class: cls, "data-n": x.id, style: `fill:${fill};--i:${i}` }), x)); } }
      });
      svg = s("svg", { class: "sv-map-svg", viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": `Map: ${groups.map(({ g, ids }) => `${g.label}: ${ids.map(K.name).join(", ")}`).join(". ")}` }, land, lit, pts);
    }
    const cap = shared ? `${count(shared, "country appears", "countries appear")} in more than one group and ${shared === 1 ? "is" : "are"} coloured for the first.` : dots ? "A dot marks a state too small to see at this scale." : `${count(groupOf.size, "country", "countries")} named in the records cited.`;
    const fig = figure(K, "map", block, el("div", { class: "sv-map-wrap" }, svg ? el("div", { class: "sv-map-box" }, svg) : null, lists), cap);
    // Hovering a name lights its shape, and the other way round.
    lists.querySelectorAll("a[data-n]").forEach((a) => { const id = a.getAttribute("data-n"), f = (y) => () => fig.querySelectorAll(`[data-n="${id}"]`).forEach((x) => x.classList.toggle("is-hot", y)); a.addEventListener("mouseenter", f(true)); a.addEventListener("mouseleave", f(false)); a.addEventListener("focus", f(true)); a.addEventListener("blur", f(false)); });
    return fig;
  }

  // ---------------------------------------------------------------- compare
  // Two to four countries side by side. Structural rows come from the site's own data. Where every country has
  // the same value the row closes into one quiet line, so the rows that differ are the ones left standing.
  function compare(block, K) {
    const { el, D } = K, d = block.data || {}, ns = (d.n || []).map(K.byId).filter(Boolean).slice(0, 4);
    if (ns.length < 2) return null;
    const none = () => el("span", { class: "sv-quiet" }, "Not on record");
    const rows = [];
    const row = (label, cells, same, hint) => {
      const all = same && same.every((v) => v != null && v === same[0]);
      rows.push(el("div", { class: `sv-cmp-row${all ? " is-same" : ""}`, role: "row" },
        el("div", { class: "sv-cmp-k", role: "rowheader", title: hint || null }, label),
        all ? el("div", { class: "sv-cmp-all", role: "cell" }, el("span", { class: "sv-cmp-allk" }, ns.length === 2 ? "Both" : `All ${ns.length}`), cells[0] || none())
          : cells.map((c, i) => el("div", { class: "sv-cmp-v", role: "cell", "data-c": ns[i].name }, c || none()))));
    };
    const pops = ns.map((n) => (n.stats && n.stats.population ? n.stats.population.v : null)), popMax = Math.max(1, ...pops.filter(Boolean));
    row("Population", ns.map((n, i) => (pops[i] ? el("span", { class: "sv-cmp-fig" }, el("span", { class: "sv-num sv-cmp-big" }, K.compact(pops[i])), el("i", { class: "sv-cmp-bar", "aria-hidden": "true" }, el("i", { style: `--w:${pops[i] / popMax}` }))) : null)));
    const legal = ns.map((n) => { if (typeof K.A.peerAttrs === "function") { try { return K.A.peerAttrs(n).legal; } catch (e) { /* read the data directly */ } } const a = ((D.peers || {}).attrs || {})[n.id]; return a ? a[1] : null; });
    row("Legal tradition", legal.map((v) => v && el("span", {}, v)), legal);
    for (const f of (D.model || {}).fields || []) {
      const keys = ns.map((n) => { const c = ((D.model.codes || {})[n.id] || {})[f.key]; return c ? c[0] : null; });
      row(f.label, keys.map((k) => { const v = (f.values || []).find((x) => x[0] === k); return v ? el("span", { title: v[2] || null, class: k === "none" || k === "absent" ? "sv-quiet" : null }, v[1]) : null; }), keys, f.q);
    }
    row("AI readiness", ns.map((n) => (n.oxford && n.oxford.rank ? el("span", { class: "sv-cmp-fig" }, el("span", { class: "sv-num sv-cmp-big" }, `#${n.oxford.rank}`), el("i", { class: "sv-cmp-scale", "aria-hidden": "true" }, el("i", { style: `left:${((n.oxford.rank - 1) / (OXFORD_TOTAL - 1)) * 100}%` }))) : el("span", { class: "sv-quiet" }, "Not ranked"))), null, `Oxford Insights rank among ${OXFORD_TOTAL} governments; a mark further left is a higher rank`);
    const gl = (k) => ns.map((n) => (n.glance && n.glance[k] && /\w/.test(n.glance[k]) ? String(n.glance[k]) : null));
    const first = gl("firstStrategy"), latest = gl("latestStrategy");
    if (first.some(Boolean)) row("First AI strategy", first.map((v) => v && el("span", { class: "sv-num" }, v)), first.map((v) => v && yearOf(v)));
    if (latest.some(Boolean)) row("Latest strategy", latest.map((v) => v && el("span", { class: "sv-num" }, v)));
    const I = D.instruments || {}, docs = ns.map((n) => (D.docs || {})[n.id] || []);
    if (docs.some((x) => x.length)) row("Key documents", ns.map((n, i) => (docs[i].length ? el("ul", { class: "sv-cmp-list" }, docs[i].map((doc) => {
      const id = typeof I.docId === "function" ? I.docId(n, doc) : null, metaTxt = [doc.kind, doc.year].filter(Boolean).join(", ");
      return el("li", {}, K.canOpen && id ? K.rec(id, null, { class: "sv-cmp-link" }, doc.t) : el("a", { class: "sv-cmp-link", href: doc.u, target: "_blank", rel: "noopener noreferrer" }, doc.t), metaTxt ? el("span", { class: "sv-cmp-meta sv-num" }, metaTxt) : null);
    })) : null)));
    const items = d.items || {};
    if (ns.some((n) => (items[n.id] || []).length)) row("On this question", ns.map((n) => ((items[n.id] || []).length ? el("ul", { class: "sv-cmp-list" }, items[n.id].map((it) => el("li", {}, K.rec(it.id, `#${n.id}`, { class: "sv-cmp-link" }, it.label || "Record"), K.cite(it.cite)))) : el("span", { class: "sv-quiet" }, "Nothing cited"))));
    const head = el("div", { class: "sv-cmp-row sv-cmp-head", role: "row" }, el("div", { class: "sv-cmp-k", role: "columnheader" }, el("span", { class: "sv-sr" }, "Measure")),
      ns.map((n) => el("div", { class: `sv-cmp-h ${K.tierClass(n.id)}`, role: "columnheader" }, K.country(n.id, { class: "sv-cmp-name" }), K.tier(n.id) < 2 ? el("span", { class: "sv-cmp-tag" }, K.tier(n.id) === 0 ? "Your country" : "Comparable") : null)));
    const cap = "From the site's country records; rows where the countries match are closed into one line.";
    return figure(K, "compare", block, el("div", { class: "sv-cmp", role: "table", style: `--n:${ns.length}`, "aria-label": `Comparison of ${ns.map((n) => n.name).join(", ")}` }, head, rows), cap);
  }

  const DRAW = { timeline, bars, matrix, map, compare };
  function visual(block, ctx) {
    if (!block || !DRAW[block.kind]) return null;
    try { return DRAW[block.kind](block, kit(ctx)) || null; } catch (e) { if (window.console) console.warn("ArchViz: could not draw", block.kind, e); return null; }
  }

  // ---------------------------------------------------------------- steps
  // The practical steps as a route from least to most effort: a rail that thickens as the effort rises, with the
  // effort named once where it changes.
  function steps(items, ctx) {
    const K = kit(ctx), { el } = K;
    const list = (items || []).filter((x) => x && (x.label || x.text)).map((x, i) => ({ x, i, e: EFFORT[x.effort] ? x.effort : null }));
    list.sort((a, b) => ((EFFORT[a.e] || [0, 9])[1] - (EFFORT[b.e] || [0, 9])[1]) || a.i - b.i);
    let last;
    return el("ol", { class: "sv-steps" }, list.map(({ x, e }, i) => {
      const firstOf = !!e && e !== last; last = e;
      const meter = e ? el("span", { class: "sv-meter", "aria-hidden": "true" }, [1, 2, 3].map((k) => el("i", { class: k <= EFFORT[e][1] ? "is-on" : "" }))) : null;
      // The stretch of rail below a step is as heavy as the step it leads to.
      const next = list[i + 1] ? list[i + 1].e || "na" : null;
      return el("li", { class: `sv-step is-${e || "na"}${next ? ` to-${next}` : ""}${firstOf ? " is-first" : ""}`, style: `--i:${i}` },
        el("div", { class: "sv-step-e" }, e ? [meter, el("span", {}, EFFORT[e][0])] : null),
        el("div", { class: "sv-step-rail", "aria-hidden": "true" }, el("i", {})),
        el("div", { class: "sv-step-b" }, x.label ? el("h4", { class: "sv-step-h" }, x.label) : null, x.text ? el("p", { class: "sv-step-p" }, K.inline(x.text)) : null));
    }));
  }

  // ---------------------------------------------------------------- rows
  // "Who has done this" and partnerships, for scanning: who and when on the left, the instrument and what it did
  // in the middle, its type and status on the right, banded by the reader's country, comparable countries, others.
  function rows(list, ctx, opts) {
    const K = kit(ctx), { el } = K, partners = !!(opts && opts.partners);
    const all = (list || []).filter(Boolean).map((r, i) => ({ r, i, t: K.tier(r.n) })).sort((a, b) => a.t - b.t || a.i - b.i);
    const banded = !!K.lens.home && all.some((x) => x.t < 2);
    const one = ({ r }, i) => {
      const ids = (r.n || []).filter(K.byId);
      const names = ids.slice().sort((a, b) => K.tier(a) - K.tier(b));
      const who = r.country ? (ids.length === 1 ? K.country(ids[0], { class: "sv-row-c" }, r.country) : el("span", { class: "sv-row-c" }, r.country))
        : names.length ? el("span", { class: "sv-row-c sv-row-parties" }, names.slice(0, 3).flatMap((id, j) => [j ? ", " : null, K.country(id, { class: K.tierClass(id) })]), names.length > 3 ? el("span", { class: "sv-quiet" }, ` and ${names.length - 3} more`) : null)
        : el("span", { class: "sv-row-c sv-quiet" }, partners ? "Agreement" : "Country not on record");
      const title = r.title || r.summary || "Record", sub = r.title && r.summary && r.summary !== r.title ? r.summary : null;
      const flags = [r.level === "single" ? "Single source" : null, r.late ? "Dated after the research cut-off" : null].filter(Boolean);
      return el("li", { class: `sv-row ${K.tierClass(r.n)}`, style: `--i:${i}` },
        el("div", { class: "sv-row-w" }, who, r.year ? el("span", { class: "sv-row-y sv-num" }, r.year) : null),
        el("div", { class: "sv-row-m" },
          K.rec(r.id, r.href, { class: "sv-row-t" }, title),
          sub ? el("p", { class: "sv-row-s" }, sub) : null,
          el("p", { class: "sv-row-f" },
            r.link ? el("a", { class: "sv-row-src", href: r.link, target: "_blank", rel: "noopener noreferrer" }, K.domain(r.link), el("span", { "aria-hidden": "true" }, " ↗")) : null,
            K.cite(r.cite), flags.map((f) => el("span", { class: "sv-row-flag" }, f)))),
        el("div", { class: "sv-row-k" }, BIND[r.binding]
          ? [el("span", { class: "sv-row-b" }, mark(r.binding, 12), bindWord(K, r.binding)), r.status ? el("span", { class: "sv-row-st" }, r.status) : null, APPROACH[r.approach] ? el("span", { class: "sv-row-st sv-row-ap" }, APPROACH[r.approach]) : null]
          : el("span", { class: "sv-row-st sv-quiet", title: "Not a law or policy, so it has no type or status." }, KIND[r.kind] || "Not coded")));
    };
    if (!all.length) return el("div", { class: "sv-rows" }, el("p", { class: "sv-quiet" }, "Nothing on record."));
    let k = 0;
    return el("div", { class: `sv-rows${partners ? " is-partners" : ""}` }, [0, 1, 2].map((t) => {
      const part = all.filter((x) => x.t === t);
      return part.length ? el("section", { class: "sv-band", "aria-label": banded ? BANDS[t] : null }, banded ? el("h4", { class: "sv-band-h" }, BANDS[t]) : null, el("ul", { class: "sv-band-l" }, part.map((x) => one(x, k++)))) : null;
    }));
  }

  window.ArchViz = { visual, steps, rows, kinds: Object.keys(DRAW) };
})();
