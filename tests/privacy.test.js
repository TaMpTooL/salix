/* Checks the parts of docs/PRIVACY.md that a computer can check, on every `npm test`.
 * If one of these fails, don't "fix" the test: read the rule first. Adding a network call or a
 * server is a deliberate decision, written down in docs/PRIVACY.md before it goes in here. */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const WWW = path.join(ROOT, "www");

// files (relative to www/) allowed to make network calls. Empty for now: see docs/PRIVACY.md §2.
const NETWORK_ALLOWED = [];
// servers the app may talk to (connect-src). Empty for now: only the app's own files ('self').
const SERVERS_ALLOWED = [];

function files(dir, ext) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? files(p, ext) : ext.includes(path.extname(e.name)) ? [p] : [];
  });
}
const rel = p => path.relative(WWW, p).replaceAll("\\", "/");
const code = files(WWW, [".js"]).map(p => ({ name: rel(p), text: fs.readFileSync(p, "utf8") }));
const pages = files(WWW, [".html"]).map(p => ({ name: rel(p), text: fs.readFileSync(p, "utf8") }));

test("no network calls outside the allowed files", () => {
  const net = /\bfetch\s*\(|XMLHttpRequest|sendBeacon|new\s+WebSocket|new\s+EventSource|importScripts\s*\(/;
  for (const f of code) if (!NETWORK_ALLOWED.includes(f.name)) assert.doesNotMatch(f.text, net, f.name + " makes a network call");
});

test("no unsafe ways of putting text on screen or running code", () => {
  const unsafe = /\.innerHTML\b|\.outerHTML\s*=|insertAdjacentHTML|document\.write\s*\(|\beval\s*\(|new\s+Function\s*\(|setTimeout\s*\(\s*["'`]|setInterval\s*\(\s*["'`]/;
  for (const f of code) assert.doesNotMatch(f.text, unsafe, f.name + " uses an unsafe pattern");
});

test("no outside servers in the code (scripts, images, fonts, trackers)", () => {
  const url = /\b(?:https?:)?\/\/(?!localhost\b)[a-z0-9-]+\.[a-z]/i;
  for (const f of [...code, ...pages]) {
    // comments may mention web addresses; code and markup may not
    const stripped = f.text.replace(/<!--[\s\S]*?-->/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
    const hit = stripped.match(url);
    assert.ok(!hit || SERVERS_ALLOWED.some(s => hit[0].includes(s)), f.name + " points to an outside server: " + (hit && hit[0]));
  }
});

test("every page has a strict Content-Security-Policy", () => {
  for (const p of pages) {
    const m = p.text.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/);
    assert.ok(m, p.name + " has no Content-Security-Policy");
    const csp = m[1];
    assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|\*/, p.name + ": CSP allows inline code, eval or any server");
    for (const d of ["default-src 'self'", "script-src 'self'", "object-src 'none'", "base-uri 'none'"]) assert.ok(csp.includes(d), p.name + ": CSP lacks " + d);
    const connect = (csp.match(/connect-src ([^;]+)/) || [, ""])[1].trim().split(/\s+/);
    for (const s of connect) assert.ok(s === "'self'" || SERVERS_ALLOWED.includes(s), p.name + ": connect-src allows " + s);
    assert.doesNotMatch(p.text, /<script(?![^>]*\bsrc=)[^>]*>/, p.name + " has an inline script");
    assert.doesNotMatch(p.text, /\son[a-z]+\s*=/i, p.name + " has an inline event handler (onclick=…)");
    assert.doesNotMatch(p.text, /<style|\sstyle\s*=/i, p.name + " has inline styles");
  }
});

test("no secrets or personal calendar files in the project", () => {
  const ignore = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8");
  for (const pat of ["*.ics", ".env", "*.keystore", "*.jks", "*.p12", "*.p8"]) assert.ok(ignore.includes(pat), ".gitignore lacks " + pat);
  const all = files(ROOT, [".ics", ".keystore", ".jks", ".p12", ".p8"]).filter(p => !p.includes("node_modules"));
  assert.deepEqual(all.map(p => path.relative(ROOT, p)), [], "secret or calendar files found");
});

test("the placeholder app ID is still in place until the real name is chosen", () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "capacitor.config.json"), "utf8"));
  assert.equal(cfg.webDir, "www");
  assert.match(cfg.appId, /^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/, "appId must look like com.name.app");
});
