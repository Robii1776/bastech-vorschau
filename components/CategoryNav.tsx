"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/**
 * Klebende Kategorieleiste im Katalog. Markiert die Kategorie, die gerade
 * im Blick ist; ohne JS bleibt sie eine normale Sprungnavigation.
 */
export function CategoryNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="Kategorien"
      className="sticky top-20 z-30 border-b border-line bg-bg"
    >
      <ul className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-5 py-2 sm:px-8 [scrollbar-width:none]">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`flex min-h-11 items-center rounded-md px-3.5 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                active === item.id ? "bg-brand-tint text-brand-deep" : "text-ink-soft hover:text-ink"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
