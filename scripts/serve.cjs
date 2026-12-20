const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const files = {
  "/": ["index.html", "text/html; charset=utf-8"],
  "/index.html": ["index.html", "text/html; charset=utf-8"],
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  ...Object.fromEntries(["data.js", "engine.js", "model.js", "app.js"].map((name) => ["/" + name, [name, "text/javascript; charset=utf-8"]]))
};
const port = Number(process.env.PORT || 4173);
http.createServer((request, response) => {
  const entry = files[new URL(request.url, "http://localhost").pathname];
  if (!entry) { response.writeHead(404); response.end("Not found"); return; }
  fs.readFile(path.join(__dirname, "..", "src", entry[0]), (error, data) => {
    if (error) { response.writeHead(500); response.end("Unable to load page"); return; }
    response.writeHead(200, { "Content-Type": entry[1] });
    response.end(data);
  });
}).listen(port, "127.0.0.1", () => console.log(`PayRelief at http://127.0.0.1:${port}`));
