// prints the cvs from the built site into public/ and out/
// npm run build, then: node scripts/cv-pdf.mjs [en|ar], both without a word after it. needs chrome, and python with pymupdf and pillow
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const jobs = [
  { lang: "en", page: "/cv/", file: "Nelly-Almaktoum-CV.pdf", preview: "cv-preview.webp" },
  { lang: "ar", page: "/cv/ar/", file: "Nelly-Almaktoum-CV-ar.pdf", preview: "cv-preview-ar.webp" },
].filter((job) => !process.argv[2] || job.lang === process.argv[2]);

// programs that scan cvs can't read arabic in the site's own font once it is in a pdf.
// segoe ui works, and so do words without vowel marks. only the pdf changes, the page keeps its look
const arabic = `(() => {
  const style = document.createElement("style");
  style.textContent = '@media print { .cv-wrap[dir="rtl"], .cv-wrap[dir="rtl"] * { font-family: "Segoe UI", sans-serif !important; } .cv-wrap[dir="rtl"] { font-size: 8.9pt !important; line-height: 1.36 !important; } .cv-wrap:not([dir="rtl"]) { font-family: var(--font-pro), "Segoe UI", sans-serif !important; } }';
  document.head.appendChild(style);
  const texts = document.createTreeWalker(document.querySelector(".cv-doc"), NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) texts.currentNode.data = texts.currentNode.data.replace(/[\\u064b-\\u0652\\u0670]/g, "");
})()`;

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".webp": "image/webp", ".svg": "image/svg+xml" };
const server = createServer((req, res) => {
  const path = new URL(req.url, "http://x").pathname;
  const file = join(root, "out", path.endsWith("/") ? path + "index.html" : path);
  if (!existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));

const profile = mkdtempSync(join(tmpdir(), "cv-"));
const browser = spawn(chrome, ["--headless=new", "--no-first-run", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const devtools = await new Promise((done, fail) => {
  let said = "";
  browser.on("error", fail);
  browser.stderr.on("data", (d) => {
    said += d;
    const at = said.match(/ws:\/\/([^/\s]+)/);
    if (at) done(at[1]);
  });
});

for (const { page, file } of jobs) {
  const tab = await (await fetch(`http://${devtools}/json/new?about:blank`, { method: "PUT" })).json();
  const socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((done) => (socket.onopen = done));
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const answer = JSON.parse(data);
    waiting.get(answer.id)?.(answer.result);
  };
  let id = 0;
  const send = (method, params = {}) =>
    new Promise((done) => {
      waiting.set(++id, done);
      socket.send(JSON.stringify({ id, method, params }));
    });
  const run = (expression) => send("Runtime.evaluate", { expression, awaitPromise: true });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.addScriptToEvaluateOnNewDocument", { source: `localStorage.setItem("nelmkt-theme", "light"); localStorage.setItem("nelmkt-mode", "pro")` });
  await send("Page.navigate", { url: `http://127.0.0.1:${server.address().port}${page}` });
  await new Promise((done) => setTimeout(done, 2000));
  await run("document.fonts.ready");
  await run(arabic);
  const { data } = await send("Page.printToPDF", { preferCSSPageSize: true, printBackground: true });
  writeFileSync(join(root, "public", file), Buffer.from(data, "base64"));
  socket.close();
}

server.close();
server.closeAllConnections();
const closed = new Promise((done) => browser.on("exit", done));
browser.kill();
await closed;
rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });

// tidies the text layer of the arabic pdf, checks both and makes the pictures for the home page
for (const { file, preview } of jobs) {
  const { status } = spawnSync("python", ["-X", "utf8", join(root, "scripts", "cv-pdf.py"), file, preview], { stdio: "inherit" });
  if (status) process.exit(status);
}
