const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { createGuidanceService } = require("../server/gemini.cjs");
const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  ...Object.fromEntries(["data.js", "engine.js", "model.js", "app.js", "runtime-config.js"].map((name) => ["/" + name, [name, "text/javascript; charset=utf-8"]]))
};
const port = Number(process.env.PORT || 4173);
const host = process.argv.includes("--production") ? "0.0.0.0" : "127.0.0.1";
const aiEnabled = Boolean(process.env.GEMINI_API_KEY);
const generate = createGuidanceService({
  apiKey: process.env.GEMINI_API_KEY,
  model: process.env.GEMINI_MODEL,
  dailyLimit: process.env.GEMINI_DAILY_LIMIT
});
function json(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  response.end(JSON.stringify(body));
}
http.createServer(async (request, response) => {
  const pathname = new URL(request.url, "http://localhost").pathname;
  if (pathname === "/api/guidance") {
    if (request.method !== "POST") { json(response, 405, { mode: "local", reason: "invalid-input" }); return; }
    if (!request.headers["content-type"]?.startsWith("application/json")) {
      json(response, 400, { mode: "local", reason: "invalid-input" }); return;
    }
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of request) {
        size += chunk.length;
        if (size <= 8192) chunks.push(chunk);
      }
      if (size > 8192) { json(response, 413, { mode: "local", reason: "invalid-input" }); return; }
      const input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      json(response, 200, await generate(input.text));
    } catch { json(response, 400, { mode: "local", reason: "invalid-input" }); }
    return;
  }
  if (pathname === "/runtime-config.js") {
    response.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-store" });
    response.end("window.PayReliefConfig = " + JSON.stringify({ aiEnabled }) + ";");
    return;
  }
  const entry = files[pathname];
  if (!entry) { response.writeHead(404); response.end("Not found"); return; }
  fs.readFile(path.join(__dirname, "..", "src", entry[0]), (error, data) => {
    if (error) { response.writeHead(500); response.end("Unable to load page"); return; }
    response.writeHead(200, { "Content-Type": entry[1] });
    response.end(data);
  });
}).listen(port, host, () => console.log(`PayRelief listening on ${host}:${port}`));
