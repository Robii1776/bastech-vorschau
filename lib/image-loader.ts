import { VARIANT_WIDTHS } from "./image-widths.mjs";

/**
 * Statischer Bild-Loader: wählt die kleinste vorberechnete Variante, die die
 * angefragte Breite abdeckt; darüber das Original. Varianten entstehen erst
 * beim Build (scripts/images.mjs), im Dev-Server gilt immer das Original.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (process.env.NODE_ENV !== "production" || !src.endsWith(".webp")) return src;
  if (!src.includes("/cyklop/") && !src.includes("/images/")) return src;
  const w = VARIANT_WIDTHS.find((v) => v >= width);
  return w ? src.replace(/\.webp$/, `.w${w}.webp`) : src;
}
