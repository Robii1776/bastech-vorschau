import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ArrowRightIcon } from "@/components/Icons";
import { machines, parts } from "@/lib/machines";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Occasionen: geprüfte Gebrauchtmaschinen und Ersatzteile",
  description:
    "Einzelne geprüfte Gebrauchtmaschinen und Komponenten ab Lager bei Bastech Betriebe AG in Mehlsecken LU: Motoren, Pumpen, Steuerungen und Verschleissteile.",
  alternates: { canonical: "/occasionen/" },
};

export default function OccasionenPage() {
  return (
    <>
      <section className="mx-auto max-w-[1320px] px-5 pb-12 pt-10 sm:px-8 md:pt-14">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h1 className="max-w-[16ch] text-4xl sm:text-5xl">Occasionen-Register</h1>
          <div>
            <p className="max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
              Einzelne geprüfte Gebrauchtmaschinen und Komponenten aus unserem Bestand.
              Besichtigung in {site.address.city} jederzeit möglich, Preise verstehen sich als
              Verhandlungsbasis, Transport auf Anfrage.
            </p>
            <Link
              href="/verpackungsmaschinen/"
              className="hit group mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
            >
              Neue Maschinen: das Cyklop-Sortiment
              <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-10">
          <ul className="divide-y divide-line border-y border-line">
            {machines.map((m) => (
              <li key={m.slug} className="grid grid-cols-[72px_1fr] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[88px_1fr_auto_auto] sm:gap-x-6">
                <div className="img-frame relative aspect-square overflow-hidden rounded-md">
                  {m.image ? (
                    <Image
                      src={asset(m.image)}
                      alt={`${m.name}, ${m.category}`}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full items-center justify-center text-[12px] text-ink-soft">Kein Foto</span>
                  )}
                </div>
                <div>
                  <h2 className="text-[17px] font-bold leading-tight [font-stretch:112%]">{m.name}</h2>
                  <p className="mt-0.5 text-[14px] text-ink-soft">
                    {m.category}
                    {m.year ? `, Baujahr ${m.year}` : ""}
                    {m.note ? `. ${m.note}` : ""}
                  </p>
                </div>
                <span className="tabular-nums col-start-2 text-[15px] font-semibold sm:col-start-auto">
                  {m.price ?? "Preis auf Anfrage"}
                </span>
                <Link
                  href={`/kontakt/?anliegen=occasion&betreff=${encodeURIComponent(m.name)}`}
                  className="hit group col-start-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep sm:col-start-auto"
                >
                  Anfragen
                  <ArrowRightIcon size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <h2 className="max-w-[24ch] text-3xl sm:text-4xl">Komponenten &amp; Ersatzteile ab Lager</h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
              Motoren, Pumpen, Steuerungen und Verschleissteile: geprüft und kurzfristig
              verfügbar. Fehlt etwas auf der Liste?{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand">
                Fragen Sie uns direkt.
              </a>
            </p>
          </Reveal>

          <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
            {parts.map((group, gi) => (
              <Reveal key={group.title} delay={Math.min(gi * 0.05, 0.2)}>
                <h3 className="text-lg">{group.title}</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
                    >
                      <span className="text-[15px]">{item.name}</span>
                      <span className="tabular-nums text-[13px] text-ink-soft">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <p className="max-w-[64ch] text-[14px] leading-relaxed text-ink-soft">
              Alle Preise in CHF, Verhandlungsbasis (VB), exkl. Transport. Zustand und
              Verfügbarkeit auf Anfrage. Die Liste wird laufend aktualisiert.
            </p>
            <Link
              href="/kontakt/?anliegen=ersatzteile&betreff=Ersatzteile"
              className="pressable mt-6 inline-block rounded-md bg-brand px-7 py-4 text-[16px] font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-deep"
            >
              Teil anfragen
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
