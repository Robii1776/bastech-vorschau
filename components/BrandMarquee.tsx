/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/asset";

/* Nur Hersteller, die nicht mit dem Cyklop-Sortiment konkurrieren:
   Strapex, Mosca und ATS-Tanner bleiben bewusst draussen. */
const brands: { name: string; src: string; h?: number }[] = [
  { name: "Müller Martini", src: "/logos/muellermartini.svg", h: 22 },
  { name: "MBO", src: "/logos/mbo.png", h: 30 },
  { name: "Technotrans", src: "/logos/technotrans.svg", h: 20 },
  { name: "Siemens", src: "/logos/siemens.svg", h: 18 },
  { name: "SEW Eurodrive", src: "/logos/sew.svg", h: 26 },
  { name: "Baumer", src: "/logos/baumer.svg", h: 20 },
];

/**
 * Hersteller, deren Maschinen und Komponenten wir warten und reparieren.
 * Echte Logos, Graustufen, volle Farbe bei Hover. Läuft ohne JS, pausiert
 * bei Hover und Reduced Motion.
 */
export function BrandMarquee({ label = "Vertraut mit" }: { label?: string }) {
  const row = [...brands, ...brands, ...brands];
  return (
    <section aria-label="Hersteller, deren Maschinen wir betreuen" className="border-y border-line bg-white">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:gap-10 sm:px-8">
        <p className="shrink-0 text-[13px] font-semibold text-ink-soft sm:max-w-[24ch]">{label}</p>
        <div className="marquee logo-strip flex-1" aria-hidden="true">
          <div className="marquee-track items-center gap-16">
            {[...row, ...row].map((brand, i) => (
              <img
                key={`${brand.name}-${i}`}
                src={asset(brand.src)}
                alt={brand.name}
                style={{ height: brand.h ?? 24 }}
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
