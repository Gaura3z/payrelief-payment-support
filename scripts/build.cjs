const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const destination = path.join(root, "dist");
fs.mkdirSync(destination, { recursive: true });
for (const file of ["index.html", "styles.css", "mock-engine.js"]) {
  fs.copyFileSync(path.join(root, "src", file), path.join(destination, file));
}
console.log("Static site built in dist/");
