/* Local preview server that answers addresses the way Vercel does (see vercel.json):
   files as they are, /ng from p/ng.html, /collab/ke-eu from p/collab-ke-eu.html, anything else from p/app.html.
   Usage: node tools/serve.js [port]   (default 8765) */
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), PORT = +process.argv[2] || 8765;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain" };

function resolve(urlPath) {
  const p = decodeURIComponent(urlPath).replace(/\/+$/, "") || "/";
  const file = path.join(ROOT, p === "/" ? "index.html" : p);
  if (!file.startsWith(ROOT)) return null;
  if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  let m;
  if ((m = p.match(/^\/collab\/([a-z0-9-]+)$/))) return path.join(ROOT, "p", `collab-${m[1]}.html`);
  if ((m = p.match(/^\/([a-z]{2,3}|news|nations|findings|method)$/))) return path.join(ROOT, "p", `${m[1]}.html`);
  if (!/\./.test(p)) return path.join(ROOT, "p", "app.html");
  return null;
}

// Local copy of the Vercel function: POST /api/ask runs api/ask.js. The key comes from .env.local (not in git).
try { for (const l of fs.readFileSync(path.join(ROOT, ".env.local"), "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim(); } } catch {}

http.createServer((req, res) => {
  if (req.url.split("?")[0] === "/api/ask") {
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 4e4) req.destroy(); });
    // The function is loaded afresh for each question, so an edit to api/ask.js shows without restarting this server.
    req.on("end", () => { req.body = body; const fn = path.join(ROOT, "api", "ask.js"); delete require.cache[require.resolve(fn)]; delete require.cache[require.resolve(path.join(ROOT, "api", "_index.json"))]; try { require(fn)(req, res).catch(() => { res.writeHead(500); res.end("{}"); }); } catch { res.writeHead(500); res.end("{}"); } });
    return;
  }
  const file = resolve(new URL(req.url, "http://x").pathname);
  // As on Vercel, an address with nothing behind it gets 404.html (the app shell, which says "Page not found").
  if (!file || !fs.existsSync(file)) {
    const nf = path.join(ROOT, "404.html");
    if (/\.[a-z0-9]+$/i.test(req.url.split("?")[0]) || !fs.existsSync(nf)) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(404, { "Content-Type": TYPES[".html"], "Cache-Control": "no-store" });
    return fs.createReadStream(nf).pipe(res);
  }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, "127.0.0.1", () => console.log(`Archipelago on http://127.0.0.1:${PORT}`));
