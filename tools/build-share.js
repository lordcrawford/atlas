/* Builds the shareable pages: a copy of index.html per country and per main section, with its own title,
   description and preview image, so a link such as /ng shows Nigeria in a message or post. Vercel serves
   /ng from p/ng.html and /collab/ke-eu from p/collab-ke-eu.html (see vercel.json), and app.js opens the
   matching page. Any other address (/privacy, /ng/f3) is served p/app.html, the home page's copy.

   Run after changing countries or index.html:   node tools/build-share.js
   Add --images to redraw the preview images too (needs Playwright). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), SITE = "https://www.aiarchipelago.com";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
// index.html without the preview tags this script added last time.
const index = read("index.html").replace(/\n  <link rel="canonical"[\s\S]*?<meta name="twitter:card"[^>]*>/, "");

// Load the data the same way the browser does.
const win = {}; win.window = win;
const ctx = vm.createContext(win);
for (const m of index.matchAll(/<script src="(data\/[^"?]+)/g)) vm.runInContext(read(m[1]), ctx, { filename: m[1] });
const D = win.ATLAS, nations = D.nations;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const clip = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…"; };

const pages = [
  { key: "collab", title: "Archipelago", desc: null, img: "og" },
  { key: "collab/spread", file: "collab-spread", title: "How AI policy spread — Archipelago", desc: "Month by month, how national AI strategies, the EU AI Act and the African Union's AI strategy reached countries outside the AI frontier.", img: "og" },
  { key: "news", title: "News — Archipelago", desc: "AI policy news from countries outside the AI frontier, ranked by how many independent sources report it.", img: "og" },
  { key: "nations", title: "Nations — Archipelago", desc: `${nations.length} countries outside the AI frontier: how each governs and uses AI, with sourced facts.`, img: "og" },
  { key: "method", title: "Method — Archipelago", desc: "How Archipelago sources, checks and codes its facts.", img: "og" },
  { key: "ask", title: "Search — Archipelago", desc: "Search AI policy instruments by country and topic, or ask a question and get a short brief with footnotes, drawn from this site's sourced records.", img: "og" },
  ...nations.map((n) => ({ key: n.id, title: `${n.name} — Archipelago`, desc: n.summary, img: `og/${n.id}` })),
  ...(D.collaborations || []).map((c) => ({ key: `collab/${c.id}`, file: `collab-${c.id}`, title: `${c.title} — Archipelago`, desc: c.text, img: "og" })),
];
const baseDesc = (index.match(/<meta name="description" content="([^"]*)"/) || [])[1];

function page(p, abs = true) {
  const desc = esc(clip(p.desc || baseDesc, 200)), title = esc(p.title), url = `${SITE}/${p.key === "collab" ? "" : p.key}`;
  const meta = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Archipelago" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/${p.img}.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].map((l) => "  " + l).join("\n");
  const html = index
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${desc}" />\n${meta}`);
  // The copies are served from other paths, so their files are named from the site root.
  return abs ? html.replace(/(src|href)="(?!https?:|#|\/|data:)([^"]+)"/g, '$1="/$2"') : html;
}

fs.mkdirSync(path.join(ROOT, "p"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "p"))) if (f.endsWith(".html")) fs.unlinkSync(path.join(ROOT, "p", f));
for (const p of pages.slice(1)) fs.writeFileSync(path.join(ROOT, "p", `${p.file || p.key}.html`), page(p));
fs.writeFileSync(path.join(ROOT, "p", "app.html"), page(pages[0]));
// An address with no page behind it (/zz, /collab/nothing) is answered with 404.html: the same shell, which then says "Page not found".
fs.writeFileSync(path.join(ROOT, "404.html"), page(pages[0]));
// The home page carries the same preview tags.
fs.writeFileSync(path.join(ROOT, "index.html"), page(pages[0], false));
console.log(`${pages.length - 1} share pages and app.html written to p/`);

if (process.argv.includes("--images")) images().catch((e) => { console.error(e); process.exit(1); });

// Preview images: the site mark and name, the country and its one-line summary, on the site's off-white.
async function images() {
  const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
  const font = fs.readFileSync(path.join(ROOT, "vendor/fonts/raleway-latin.woff2")).toString("base64");
  const mark = fs.readFileSync(path.join(ROOT, "favicon.svg"), "utf8").replace(/<style>[\s\S]*?<\/style>/, "");
  const card = (name, line, geo, iso) => `<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: Raleway; src: url(data:font/woff2;base64,${font}) format("woff2"); font-weight: 100 900; }
    html, body { margin: 0; width: 1200px; height: 630px; background: #f6f4ef; color: #1d1c19; font-family: Raleway, sans-serif; overflow: hidden; }
    .c { box-sizing: border-box; height: 100%; padding: 72px 84px; display: flex; flex-direction: column; position: relative; z-index: 1; }
    .b { display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 700; color: #2b6fd6; }
    .b svg { width: 52px; height: 52px; }
    h1 { font-size: ${name.length > 18 ? 64 : 84}px; line-height: 1.04; margin: auto 0 24px; font-weight: 700; letter-spacing: -0.01em; max-width: ${geo ? 640 : 1000}px; }
    p { font-size: 29px; line-height: 1.4; margin: 0; color: #4c4a44; max-width: ${geo ? 620 : 1000}px; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
    canvas { position: absolute; right: 40px; top: 85px; }
  </style><div class="c"><div class="b">${mark}Archipelago</div><h1>${esc(name)}</h1><p>${esc(line)}</p></div>${geo ? `<canvas id="g" width="920" height="920" style="width:460px;height:460px"></canvas>` : ""}`;
  // A globe turned to the country, with the country in the site's blue.
  const globe = (geo, iso) => {
    const fs_ = topojson.feature(WORLD_TOPO, WORLD_TOPO.objects.countries).features;
    const finer = new Map((window.WORLD_SMALL || []).map((f) => [f.id, f]));
    const feats = fs_.map((f) => finer.get(f.id) || f).filter((f) => f.id !== "010");
    for (const f of finer.values()) if (!feats.some((g) => g.id === f.id)) feats.push(f);
    const cv = document.getElementById("g"), ctx = cv.getContext("2d"), R = 440;
    const proj = d3.geoOrthographic().rotate([-geo[0], -Math.max(-50, Math.min(50, geo[1]))]).scale(R).translate([460, 460]).clipAngle(90);
    const path = d3.geoPath(proj, ctx);
    const g = ctx.createRadialGradient(330, 300, 40, 460, 460, R);
    g.addColorStop(0, "#f4f7fd"); g.addColorStop(1, "#c9d5ea");
    ctx.beginPath(); ctx.arc(460, 460, R, 0, 7); ctx.fillStyle = g; ctx.fill();
    ctx.beginPath(); path(d3.geoGraticule10()); ctx.strokeStyle = "rgba(90,110,150,.12)"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.beginPath(); for (const f of feats) if (f.id !== iso) path(f);
    ctx.fillStyle = "#dcd9d1"; ctx.fill(); ctx.strokeStyle = "#f6f4ef"; ctx.lineWidth = 1.2; ctx.stroke();
    const me = feats.find((f) => f.id === iso);
    if (me) { ctx.beginPath(); path(me); ctx.fillStyle = "#2b6fd6"; ctx.fill(); }
    // Small countries also get a ring, so they can be found.
    const [x, y] = proj(geo);
    if (!me || d3.geoArea(me) < 0.002) { ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = "#2b6fd6"; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = "#2b6fd6"; ctx.fill(); }
  };
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(ROOT, "og"), { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, "og"))) fs.unlinkSync(path.join(ROOT, "og", f));
  const libs = ["vendor/d3-array.min.js", "vendor/d3-geo.min.js", "vendor/topojson-client.min.js", "vendor/countries-110m.js", "vendor/countries-small.js"];
  const shoot = async (file, name, line, n) => {
    await pg.setContent(card(name, line, n && n.geo));
    if (n) { for (const l of libs) await pg.addScriptTag({ path: path.join(ROOT, l) }); await pg.evaluate(`(${globe})(${JSON.stringify(n.geo)}, ${JSON.stringify(n.isoN)})`); }
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(ROOT, file), type: "jpeg", quality: 86 });
  };
  await shoot("og.jpg", "AI policy beyond the frontier", "How countries outside the AI frontier govern and use AI: agreements between governments, sourced facts and news.");
  for (const n of nations) await shoot(`og/${n.id}.jpg`, n.name, clip(n.summary, 230), n);
  await b.close();
  console.log(`${nations.length + 1} preview images written`);
}
