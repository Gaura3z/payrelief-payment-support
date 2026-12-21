const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const destination = path.join(root, "dist");
fs.mkdirSync(destination, { recursive: true });
// Remove the asset emitted by the previous version of the static build.
fs.rmSync(path.join(destination, "mock-engine.js"), { force: true });
for (const file of ["index.html", "styles.css", "runtime-config.js", "data.js", "engine.js", "model.js", "app.js"]) {
  fs.copyFileSync(path.join(root, "src", file), path.join(destination, file));
}
console.log("Static site built in dist/");
