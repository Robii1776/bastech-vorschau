"use client";

import { useState } from "react";

/**
 * Karte erst nach Klick laden: vorher geht keine Anfrage an OpenStreetMap,
 * also auch keine IP-Adresse.
 */
export function MapEmbed({ src, title, place }: { src: string; title: string; place: string }) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return <iframe title={title} src={src} className="h-[420px] w-full" referrerPolicy="no-referrer" />;
  }

  return (
    <div className="map-grid flex h-[420px] w-full items-center justify-center px-5">
      <div className="max-w-[46ch] rounded-lg border border-line bg-white p-6 text-center shadow-[0_8px_24px_-16px_rgba(15,30,50,0.25)]">
        <p className="text-[17px] font-bold [font-stretch:112%]">{place}</p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
          Die Karte stammt von OpenStreetMap. Erst wenn Sie sie laden, werden Daten wie Ihre
          IP-Adresse an OpenStreetMap übermittelt.
        </p>
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="pressable mt-4 rounded-md bg-brand px-5 py-3 text-[15px] font-semibold text-on-brand hover:bg-brand-deep"
        >
          Karte laden
        </button>
      </div>
    </div>
  );
}
