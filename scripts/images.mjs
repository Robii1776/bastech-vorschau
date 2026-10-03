#!/usr/bin/env node
// Erzeugt nach dem Build kleinere Varianten aller WebP-Bilder in out/, damit
// Handys nicht die 1100-px-Originale laden. Der Bild-Loader (lib/image-loader.ts)
// verweist im srcset auf diese Dateien: name.w384.webp, name.w640.webp, name.w828.webp.
// Bilder, die schmaler als eine Stufe sind, werden nicht vergrössert.

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { VARIANT_WIDTHS } from "../lib/image-widths.mjs";

const DIRS = ["out/cyklop", "out/images"];
const VARIANT = /\.w\d+\.webp$/;

let made = 0;
for (const dir of DIRS) {
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".webp") || VARIANT.test(file)) continue;
    const src = path.join(dir, file);
    for (const w of VARIANT_WIDTHS) {
      const dest = src.replace(/\.webp$/, `.w${w}.webp`);
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90 }).toFile(dest);
      made++;
    }
  }
}
console.log(`images: ${made} Varianten erzeugt`);
