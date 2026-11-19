#!/usr/bin/env node
/* Local development server. No dependencies, just Node.js.
 *
 *   npm run dev            → http://localhost:5174
 *   PORT=8080 npm run dev  → another port
 *
 * It serves the www/ folder (the same files that go into the phone app) and prints a Wi-Fi
 * address you can open on your phone (same network). Caching is off, so a refresh always shows
 * your latest change. It sends the same security headers the app uses.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "www");
const PORT = +process.env.PORT || 5174;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8"
};
const HEADERS = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()"
};

const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end("Bad request"); }
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(file, (err, data) => {
    const time = new Date().toLocaleTimeString("da-DK");
    if (err) { res.writeHead(404, { "Content-Type": "text/plain" }); res.end("Not found: " + p); console.log(time, "404", p); return; }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", ...HEADERS });
    res.end(data);
  });
});

server.on("error", e => {
  if (e.code === "EADDRINUSE") console.error(`\nPort ${PORT} is already in use. Try: PORT=8080 npm run dev\n`);
  else console.error(e);
  process.exit(1);
});

server.listen(PORT, "0.0.0.0", () => {
  const lan = Object.values(os.networkInterfaces()).flat().filter(i => i && i.family === "IPv4" && !i.internal).map(i => i.address);
  console.log("\n  Salix (working name) is running\n");
  console.log("  On this computer:  http://localhost:" + PORT);
  lan.forEach(ip => console.log("  On your phone:     http://" + ip + ":" + PORT + "   (same Wi-Fi)"));
  console.log("\n  Stop with Ctrl+C\n");
});
