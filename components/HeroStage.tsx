"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { asset } from "@/lib/asset";
import { ArrowRightIcon } from "@/components/Icons";

type Slide = {
  verb: string;
  name: string;
  type: string;
  slug: string;
  image: string;
  specs: { label: string; value: string }[];
};

const slides: Slide[] = [
  {
    verb: "Umreifen",
    name: "Ampag Bridge",
    type: "Hochleistungs-Umreifungsmaschine",
    slug: "ampag-bridge",
    image: "/cyklop/ampag-bridge.webp",
    specs: [
      { label: "Leistung", value: "bis 75 Umreifungen/min" },
      { label: "Bandspannung", value: "0–450 N" },
    ],
  },
  {
    verb: "Wickeln",
    name: "Cyklobot",
    type: "Selbstfahrender Wickelroboter",
    slug: "cyklobot",
    image: "/cyklop/cyklobot.webp",
    specs: [
      { label: "Palettengrösse", value: "nach oben unbegrenzt" },
      { label: "Wickelhöhe", value: "bis 2'700 mm" },
    ],
  },
  {
    verb: "Verschliessen",
    name: "Kartonverschliesser CT 403",
    type: "Halbautomatisch, Klebeband",
    slug: "kartonverschliesser-ct-303",
    image: "/cyklop/ct403.webp",
    specs: [
      { label: "Kartonbreite", value: "100–510 mm" },
      { label: "Klebeband", value: "50 mm, oben und unten" },
    ],
  },
  {
    verb: "Kleben",
    name: "Lapomatic 2.0",
    type: "Spender für Nassklebeband",
    slug: "nassklebeband-spender",
    image: "/cyklop/lapomatic.webp",
    specs: [
      { label: "Klebeband", value: "Nassklebeband aus Papier" },
      { label: "Technik", value: "24 V, leise und sicher" },
    ],
  },
];

/**
 * Signatur der Startseite: der Aufgaben-Schalter tauscht die Maschine auf der
 * Prüfstand-Bühne. Alle Bilder liegen übereinander und blenden per CSS-
 * Transition über (unterbrechbar, kein Nachladen beim Umschalten). Ohne JS
 * bleibt die erste Maschine sichtbar.
 */
export function HeroStage() {
  const [active, setActive] = useState(0);
  // Erst nach dem ersten Wechsel animieren, nicht beim Laden der Seite
  const [switched, setSwitched] = useState(false);
  // Die übrigen Maschinen laden erst, wenn die Seite steht, damit sie dem
  // ersten Bild keine Bandbreite wegnehmen
  const [warm, setWarm] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setWarm(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(() => setWarm(true), 1500);
    return () => clearTimeout(t);
  }, []);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = slides[active];

  function select(i: number) {
    setActive(i);
    setSwitched(true);
  }

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + slides.length) % slides.length;
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-lg bg-white text-ink shadow-[0_32px_80px_-32px_rgba(5,15,35,0.8)]">
      <div
        role="tablist"
        aria-label="Aufgabe wählen"
        onKeyDown={onKey}
        className="grid grid-cols-2 gap-1 border-b border-line bg-surface p-1.5 sm:grid-cols-4"
      >
        {slides.map((s, i) => (
          <button
            key={s.verb}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`hero-tab-${i}`}
            aria-selected={i === active}
            aria-controls="hero-stage-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={`pressable min-h-11 rounded-md px-1 py-2 text-[14px] font-semibold transition-[background-color,color,box-shadow] duration-200 ${
              i === active
                ? "bg-white text-brand-deep shadow-[0_1px_3px_rgba(15,30,50,0.12)]"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {s.verb}
          </button>
        ))}
      </div>

      <div
        id="hero-stage-panel"
        role="tabpanel"
        aria-labelledby={`hero-tab-${active}`}
        className="flex flex-1 flex-col"
      >
        <div className="stage relative aspect-[4/3] lg:aspect-[3/2]">
          {slides.map((s, i) => (
            <div
              key={s.slug}
              aria-hidden={i !== active}
              className="absolute inset-0 px-[10%] pb-[6%] pt-[7%] transition-[opacity,filter,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{
                opacity: i === active ? 1 : 0,
                filter: i === active ? "none" : "blur(10px)",
                transform: i === active ? "scale(1)" : "scale(0.97)",
              }}
            >
              <div className="relative h-full w-full">
                {(i === 0 || i === active || warm) && (
                  <Image
                    src={asset(s.image)}
                    alt={i === active ? `${s.name}, ${s.type}` : ""}
                    fill
                    preload={i === 0}
                    fetchPriority={i === 0 ? "high" : "low"}
                    loading={i === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 1024px) 80vw, 460px"
                    className="stage-img object-contain object-bottom"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 sm:p-4">
          <div key={active} className={`typenschild px-5 pb-4 pt-4 ${switched ? "plate-swap" : ""}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="text-[17px] font-bold leading-tight [font-stretch:112%]">{current.name}</p>
              <p className="text-[13px] text-ink-soft">{current.type}</p>
            </div>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-line pt-3">
              {current.specs.map((spec) => (
                <div key={spec.label} className="contents">
                  <dt className="text-[13px] text-ink-soft">{spec.label}</dt>
                  <dd className="tabular-nums text-[14px] font-semibold">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3">
              <span className="text-[13px] font-semibold text-ink-soft">Preis auf Anfrage</span>
              <Link
                href={`/verpackungsmaschinen/${current.slug}/`}
                className="hit group inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
              >
                Zur Maschine
                <ArrowRightIcon size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
