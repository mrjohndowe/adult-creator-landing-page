/* ==========================================================================
   check-site.cjs — pre-deployment safety check (used by deploy.yml)
   You can also run it on your computer if Node.js is installed:
       node .github/scripts/check-site.cjs
   It verifies that:
     • config.js has no syntax errors (missing commas/quotes etc.)
     • every image/video referenced in config.js and index.html exists
       (with exact UPPER/lower case — GitHub Pages is case-sensitive)
     • no path starts with "/" (that breaks https://user.github.io/repo/)
   ========================================================================== */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..", "..");
process.chdir(root);
let errors = 0;
const err = (msg) => { console.log("::error::" + msg); errors++; };

// 1. Load config.js in a sandbox
let config;
try {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync("assets/js/config.js", "utf8"), ctx, { filename: "assets/js/config.js" });
  config = ctx.window.SITE_CONFIG;
  if (!config) throw new Error("window.SITE_CONFIG is not defined");
  console.log("✔ config.js parsed");
} catch (e) {
  err("config.js could not be read: " + e.message + " — look for a missing comma, quote or bracket near the reported line.");
  process.exit(1);
}

// 2. Collect referenced local files
const refs = new Set();
(function walk(v) {
  if (typeof v === "string") { if (/^\/?assets\//.test(v)) refs.add(v); }
  else if (v && typeof v === "object") Object.values(v).forEach(walk);
})(config);
for (const file of ["index.html", "site.webmanifest"]) {
  const txt = fs.readFileSync(file, "utf8");
  for (const m of txt.matchAll(/(?:src|href)\s*[=:]\s*"(\/?assets\/[^"]+)"/g)) refs.add(m[1]);
}
const css = fs.readdirSync("assets/css").map((f) => "assets/css/" + f);
for (const f of css) {
  for (const m of fs.readFileSync(f, "utf8").matchAll(/url\("?([^")]+)"?\)/g)) {
    if (!/^(data:|https?:)/.test(m[1])) refs.add(path.posix.join("assets/css", m[1]));
  }
}

// 3. Verify (case-sensitive, even on Windows/macOS)
function existsExact(p) {
  p = p.split(/[?#]/, 1)[0];
  let dir = ".";
  for (const part of p.split("/")) {
    if (!fs.existsSync(dir) || !fs.readdirSync(dir).includes(part)) return false;
    dir = path.join(dir, part);
  }
  return fs.statSync(dir).isFile();
}
for (const r of refs) {
  if (r.startsWith("/")) err(`Path starts with "/": ${r} — remove the leading slash so it works on project sites.`);
  else if (!existsExact(r)) err(`Missing file: ${r} — check the spelling and UPPER/lower case.`);
}
console.log(`✔ ${refs.size} referenced files checked`);

if (errors) { console.log(`✖ ${errors} problem(s) found`); process.exit(1); }
console.log("✔ All checks passed — safe to deploy");
