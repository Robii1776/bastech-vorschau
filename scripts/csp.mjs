#!/usr/bin/env node
// Setzt nach dem Build in jede HTML-Seite von out/ eine Content-Security-Policy.
// Skripte laufen nur aus der eigenen Domain oder mit exaktem SHA-256-Hash;
// eingeschleuster Code und fremde Skripte werden vom Browser blockiert.
// Funktioniert auf jedem Hosting, auch dort, wo keine Header gesetzt werden
// können (GitHub Pages). frame-ancestors geht nur per Header, siehe public/_headers.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const OUT = path.resolve("out");

/** Externe Ziele, die die Seite wirklich braucht */
const CONNECT = ["https://api.web3forms.com"];
const FRAMES = ["https://www.openstreetmap.org"];

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith(".html") ? [p] : [];
  });
}

const INLINE = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/gi;
const isData = (attrs) => /type=["']?application\/(ld\+)?json/i.test(attrs);

function policy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.map((h) => `'sha256-${h}'`).join(" ")}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src 'self' ${CONNECT.join(" ")}`,
    `frame-src ${FRAMES.join(" ")}`,
    "form-action 'self'",
    "base-uri 'self'",
    "object-src 'none'",
  ].join("; ");
}

if (!fs.existsSync(OUT)) {
  console.error("csp: out/ fehlt, zuerst next build ausführen");
  process.exit(1);
}

let pages = 0;
for (const file of htmlFiles(OUT)) {
  let html = fs.readFileSync(file, "utf8");
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(INLINE)) {
    if (isData(attrs) || !body.trim()) continue;
    hashes.add(crypto.createHash("sha256").update(body, "utf8").digest("base64"));
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy([...hashes])}"/>`;
  const anchor = html.match(/<meta charSet="utf-8"\/?>/i);
  html = anchor
    ? html.replace(anchor[0], `${anchor[0]}${meta}`)
    : html.replace(/<head>/i, `<head>${meta}`);
  fs.writeFileSync(file, html);
  pages++;
}
console.log(`csp: Policy in ${pages} Seiten gesetzt`);
