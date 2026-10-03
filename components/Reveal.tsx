import type { CSSProperties, ReactNode } from "react";

/**
 * Scroll-Reveals rein in CSS (animation-timeline: view(), siehe globals.css).
 * Der Inhalt ist immer sichtbar: Browser ohne Scroll-Timelines, Headless-
 * Renderer, Link-Vorschauen und Reduced Motion zeigen ihn einfach ohne
 * Bewegung. Keine Sichtbarkeit hängt an JavaScript oder an einem Timer.
 */

type RevealProps = {
  children: ReactNode;
  /** Sekunden; wird in einen kleinen Versatz innerhalb der Scroll-Strecke übersetzt */
  delay?: number;
  /** Bleibt für Kompatibilität bestehen, die Distanz ist systemweit 24px */
  y?: number;
  className?: string;
};

const step = (delay = 0) => Math.min(4, Math.round(delay / 0.05));

export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <div className={`reveal ${className}`} style={{ "--i": step(delay) } as CSSProperties}>
      {children}
    </div>
  );
}

type StaggerProps = {
  className?: string;
  itemClassName?: string;
  /** Klasse pro Element, z.B. für Spalten-/Zeilenspannen im Raster */
  itemClassNames?: (string | undefined)[];
  items: ReactNode[];
};

export function StaggerList({ items, className, itemClassName, itemClassNames }: StaggerProps) {
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li
          key={i}
          className={["reveal", itemClassName, itemClassNames?.[i]].filter(Boolean).join(" ")}
          style={{ "--i": Math.min(i, 4) } as CSSProperties}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
