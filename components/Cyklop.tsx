import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Family, Spec } from "@/lib/cyklop";
import { asset } from "@/lib/asset";
import { ArrowRightIcon } from "@/components/Icons";

/** Technische Daten als Typenschild: Name, Typ, Kennwerte in tabellarischen Ziffern */
export function TypePlate({
  title,
  subtitle,
  specs,
  footer,
  className = "",
}: {
  title: string;
  subtitle?: string;
  specs: Spec[];
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`typenschild px-5 pb-4 pt-5 ${className}`}>
      <p className="text-[17px] font-bold leading-tight [font-stretch:112%]">{title}</p>
      {subtitle && <p className="mt-0.5 text-[13px] text-ink-soft">{subtitle}</p>}
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-line pt-3">
        {specs.map((s) => (
          <div key={s.label} className="contents">
            <dt className="text-[13px] leading-snug text-ink-soft">{s.label}</dt>
            <dd className="tabular-nums text-[14px] font-semibold leading-snug">{s.value}</dd>
          </div>
        ))}
      </dl>
      {footer && <div className="mt-3 border-t border-line pt-3">{footer}</div>}
    </div>
  );
}

/** Maschine auf der hellen Prüfstand-Bühne */
export function StageImage({
  src,
  alt,
  opaque,
  sizes,
  priority,
  className = "",
  pad = "p-[8%]",
}: {
  src: string;
  alt: string;
  opaque?: boolean;
  sizes: string;
  priority?: boolean;
  className?: string;
  pad?: string;
}) {
  return (
    <div className={`stage ${className}`}>
      <div className={`absolute inset-0 ${pad}`}>
        <div className="relative h-full w-full">
          <Image
            src={asset(src)}
            alt={alt}
            fill
            sizes={sizes}
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            data-opaque={opaque ? "true" : undefined}
            className="stage-img object-contain object-bottom"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Karte einer Produktfamilie im Katalog; die ganze Karte führt zur Detailseite.
 * Kennwerte stehen auf einem kompakten Typenschild wie im Hero. `wide` ist die
 * Leitmaschine einer Kategorie: quer, mit vollem Typenschild.
 */
export function FamilyCard({ family, wide = false }: { family: Family; wide?: boolean }) {
  const specs = wide ? family.plate : family.plate.slice(0, 2);
  const models = family.models.length === 1 ? "1 Modell" : `${family.models.length} Modelle`;
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_8px_24px_-12px_rgba(20,40,70,0.25)] ${
        wide ? "lg:flex-row" : ""
      }`}
    >
      <StageImage
        src={family.image}
        alt={`${family.name}, ${family.type}`}
        opaque={family.opaque}
        sizes={wide ? "(max-width: 1024px) 90vw, 560px" : "(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 400px"}
        className={wide ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[400px] lg:w-1/2" : "aspect-[4/3]"}
        pad={wide ? "p-[7%]" : undefined}
      />
      <div className={`flex flex-1 flex-col p-5 ${wide ? "lg:p-8" : ""}`}>
        <h3 className={wide ? "text-2xl sm:text-3xl" : "text-xl"}>
          <Link
            href={`/verpackungsmaschinen/${family.slug}/`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {family.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-[14px] text-ink-soft">{family.type}</p>
        <p className={`mt-3 text-[15px] leading-relaxed text-ink-soft ${wide ? "max-w-[52ch]" : ""}`}>
          {family.summary}
        </p>
        <div className="mt-auto pt-5">
          <div className={`typenschild ${wide ? "px-5 pb-4 pt-4" : "px-4 pb-3 pt-3"}`}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
              {specs.map((s) => (
                <div key={s.label} className="contents">
                  <dt className="text-[13px] leading-snug text-ink-soft">{s.label}</dt>
                  <dd className="tabular-nums text-[13px] font-semibold leading-snug">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3">
              <span className="text-[13px] text-ink-soft">{models} · Preis auf Anfrage</span>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-brand">
                Details
                <ArrowRightIcon size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Übersicht der lieferbaren Bogengrössen als Raster */
export function ArchMatrix({ arches }: { arches: NonNullable<Family["arches"]> }) {
  const has = (w: number, h: number) => arches.available.some(([aw, ah]) => aw === w && ah === h);
  const isStd = (w: number, h: number) => arches.standard[0] === w && arches.standard[1] === h;
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[420px] border-collapse text-[14px]">
        <caption className="sr-only">Lieferbare Bogengrössen, Breite mal Höhe in Millimetern</caption>
        <thead>
          <tr>
            <th scope="col" className="pb-2 pr-3 text-left text-[13px] font-semibold text-ink-soft">
              Höhe \ Breite
            </th>
            {arches.widths.map((w) => (
              <th key={w} scope="col" className="tabular-nums pb-2 text-center text-[13px] font-semibold text-ink-soft">
                {w.toLocaleString("de-CH")} mm
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {arches.heights.map((h) => (
            <tr key={h} className="border-t border-line">
              <th scope="row" className="tabular-nums py-2.5 pr-3 text-left text-[13px] font-semibold text-ink-soft">
                {h.toLocaleString("de-CH")} mm
              </th>
              {arches.widths.map((w) => (
                <td key={w} className="py-2 text-center">
                  {has(w, h) ? (
                    <span
                      className={`tabular-nums inline-block min-w-[86px] rounded-md px-2 py-1 text-[13px] font-semibold ${
                        isStd(w, h) ? "bg-brand text-on-brand" : "bg-brand-tint text-brand-deep"
                      }`}
                    >
                      {w.toLocaleString("de-CH")} × {h.toLocaleString("de-CH")}
                      {isStd(w, h) && <span className="sr-only"> (Standard)</span>}
                    </span>
                  ) : (
                    <>
                      <span className="text-line" aria-hidden>
                        ·
                      </span>
                      <span className="sr-only">nicht erhältlich</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[13px] text-ink-soft">
        <span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-brand align-middle" aria-hidden />
        Standardbogen, kurzfristig lieferbar
      </p>
    </div>
  );
}
