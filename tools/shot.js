/* Takes a screenshot of a local page in headless Chrome, with optional steps first. For checking work by eye.
   node tools/shot.js <url> <out.png> [--w 1440] [--h 900] [--dark] [--mobile] [--full] [--wait 1500]
                      [--do "js"]...   each --do runs in the page, in order (may be async); "wait:800" pauses instead
                      [--until "js"]   polls this expression (up to --timeout ms, default 60000) before the shot
                      [--print "js"]   prints the JSON of this expression after the steps
   Console errors and failed requests are printed. Each run uses its own Chrome profile and port, so runs can overlap. */
const { spawn } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), http = require("http");
const args = process.argv.slice(2), url = args[0], out = args[1];
if (!url || !out) { console.error("usage: node tools/shot.js <url> <out.png> [options]"); process.exit(2); }
const flag = (n) => args.includes("--" + n);
const val = (n, d) => { const i = args.indexOf("--" + n); return i >= 0 ? args[i + 1] : d; };
const all = (n) => args.flatMap((a, i) => (a === "--" + n ? [args[i + 1]] : []));
const mobile = flag("mobile"), W = +val("w", mobile ? 390 : 1440), H = +val("h", mobile ? 844 : 900);
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const port = 9300 + Math.floor(Math.random() * 600), dir = fs.mkdtempSync(path.join(os.tmpdir(), "shot-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--disable-gpu", `--window-size=${W},${H}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const get = (p) => new Promise((res, rej) => http.get({ host: "127.0.0.1", port, path: p }, (r) => { let b = ""; r.on("data", (c) => (b += c)); r.on("end", () => res(JSON.parse(b))); }).on("error", rej));
const quit = (code) => { try { chrome.kill(); } catch {} try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} process.exit(code); };

(async () => {
  let tabs;
  for (let i = 0; i < 60; i++) { try { tabs = await get("/json"); break; } catch { await sleep(150); } }
  const tab = (tabs || []).find((t) => t.type === "page");
  if (!tab) { console.error("Chrome did not start"); quit(1); }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0; const wait = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); }
    else if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") console.log("console.error:", d.params.args.map((a) => a.value || a.description || "").join(" ").slice(0, 400));
    else if (d.method === "Runtime.exceptionThrown") console.log("exception:", ((d.params.exceptionDetails.exception || {}).description || d.params.exceptionDetails.text || "").slice(0, 600));
    else if (d.method === "Network.loadingFailed" && !d.params.canceled) console.log("request failed:", d.params.errorText);
    else if (d.method === "Network.responseReceived" && d.params.response.status >= 400) console.log("http", d.params.response.status, d.params.response.url.slice(0, 160));
  };
  const send = (method, params) => new Promise((r) => { const n = ++id; wait.set(n, r); ws.send(JSON.stringify({ id: n, method, params: params || {} })); });
  const run = async (js) => { const r = await send("Runtime.evaluate", { expression: `(async()=>{ return (${js}); })()`, awaitPromise: true, returnByValue: true }); if (r.result && r.result.exceptionDetails) console.log("step failed:", js.slice(0, 80), "->", (r.result.exceptionDetails.exception || {}).description || r.result.exceptionDetails.text); return r.result && r.result.result ? r.result.result.value : undefined; };
  await send("Runtime.enable"); await send("Page.enable"); await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: mobile ? 2 : 1, mobile });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: flag("dark") ? "dark" : "light" }] });
  // The local server turns away headless browsers (api/ask.js); this tool is the site's own test browser, so it names itself as a plain one.
  await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36" });
  await send("Page.navigate", { url });
  await sleep(+val("wait", 1500));
  for (const step of all("do")) { if (/^wait:\d+$/.test(step)) await sleep(+step.slice(5)); else { await run(step); await sleep(250); } }
  const until = val("until");
  if (until) { const end = Date.now() + +val("timeout", 60000); let ok = false; while (Date.now() < end) { if (await run(until)) { ok = true; break; } await sleep(400); } if (!ok) console.log("timed out waiting for:", until); await sleep(400); }
  const pr = val("print");
  if (pr) console.log(JSON.stringify(await run(pr), null, 1));
  let clip;
  if (flag("full")) { const m = await send("Page.getLayoutMetrics"); const s = m.result.cssContentSize; clip = { x: 0, y: 0, width: s.width, height: Math.min(s.height, 12000), scale: 1 }; }
  const shot = await send("Page.captureScreenshot", Object.assign({ format: "png", captureBeyondViewport: !!clip }, clip ? { clip } : {}));
  fs.writeFileSync(out, Buffer.from(shot.result.data, "base64"));
  console.log("saved", out);
  quit(0);
})().catch((e) => { console.error(e); quit(1); });
