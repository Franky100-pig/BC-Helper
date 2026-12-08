/* Smoke tests for the Electron desktop shell (run with plain Node). */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createServer, MIME } = require("../desktop/server.js");

const ROOT = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "desktop/package.json"), "utf8"));
const workflow = fs.readFileSync(path.join(ROOT, ".github/workflows/release.yml"), "utf8");
let checks = 0;

assert.equal(pkg.main, "main.js", "Electron entry point missing");
assert.ok(pkg.build.files.includes("main.js") && pkg.build.files.includes("server.js"),
  "desktop files must ship the shell and its static server");
assert.equal(pkg.build.asar, false, "static files must stay unpacked for the loopback server");
assert.ok(fs.existsSync(path.join(ROOT, "desktop/build/icon.ico")), "Windows icon missing");
assert.ok(fs.existsSync(path.join(ROOT, "desktop/build/icon.icns")), "macOS icon missing");
assert.ok(workflow.includes("--win --x64") && workflow.includes("--mac --x64 --arm64"),
  "release workflow must build both Windows and macOS architectures");
assert.ok(workflow.includes("fetch_pyodide.py desktop/app"), "release build must bundle the offline engine");
checks += 6;

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    require("node:http").get({ host: "127.0.0.1", port, path: urlPath }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => { body += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, type: res.headers["content-type"], body }));
    }).on("error", reject);
  });
}

(async () => {
  const server = await createServer(path.join(ROOT, "desktop/app"));
  try {
    const port = server.address().port;
    const index = await get(port, "/");
    assert.equal(index.status, 200, "desktop shell must serve index.html at /");
    assert.ok(index.body.includes("BC Helper"), "index.html is not the BC Helper site");
    assert.match(index.type || "", /^text\/html/, "index.html MIME type wrong");
    const js = await get(port, "/exams.js");
    assert.equal(js.status, 200, "bundled JS not served");
    assert.match(js.type || "", /^text\/javascript/, "JS MIME type wrong");
    assert.equal(MIME[".wasm"], "application/wasm", "Pyodide WASM MIME type wrong");
    // CI builds the site without the 19 MB runtime; release builds add it.
    if (fs.existsSync(path.join(ROOT, "desktop/app/pyodide/pyodide.asm.wasm"))) {
      const wasm = await get(port, "/pyodide/pyodide.asm.wasm");
      assert.equal(wasm.status, 200, "Pyodide runtime missing from desktop bundle");
      checks++;
    }
    assert.equal((await get(port, "/missing.file")).status, 404, "missing files must 404");
    const traversal = await get(port, "/%2e%2e/%2e%2e/README.md");
    assert.ok(traversal.status === 403 || traversal.status === 404, "path traversal must be blocked");
    checks += 7;
  } finally {
    server.close();
  }
  console.log("desktop:", checks, "checks passed");
})().catch((err) => { console.error(err); process.exit(1); });
