import type { ReactNode } from "react";

/**
 * Bild-Reveal per clip-path von unten, gekoppelt an die Scroll-Position
 * (reines CSS, siehe .reveal-img in globals.css). Ohne Unterstützung oder bei
 * Reduced Motion ist das Bild einfach da.
 */
export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal-img ${className}`}>{children}</div>;
}
