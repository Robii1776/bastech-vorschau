import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { BrandMarquee } from "@/components/BrandMarquee";
import { StageImage } from "@/components/Cyklop";
import { ArrowRightIcon, PhoneIcon } from "@/components/Icons";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Maschinenservice, Reparaturen und Ersatzteile",
  description:
    "Service, Revisionen, Reparaturen und Ersatzteile für Produktions- und Verpackungsanlagen aller Fabrikate, dazu Cyklop-Neumaschinen. Bastech Betriebe AG, schweizweit.",
  alternates: { canonical: "/leistungen/" },
};

type Section = {
  id: string;
  title: string;
  lead: string;
  text: string;
  points: string[];
  anliegen: string;
  cta: string;
  image: string;
  imageAlt: string;
  /** Produktfoto auf der Prüfstand-Bühne statt Werkstattfoto */
  stage?: boolean;
};

const sections: Section[] = [
  {
    id: "verkauf",
    title: "Verkauf neuer Cyklop-Maschinen",
    lead: "Die passende Maschine, fertig eingerichtet in Ihrer Produktion.",
    text: "Als Cyklop-Vertriebspartner in der Schweiz liefern wir Umreifungsmaschinen, Palettenwickler, Kartonverschliesser und Klebebandspender. Wir klären Ihren Bedarf vor Ort, nehmen die Maschine in Betrieb, schulen Ihr Team und bleiben danach Ihr Ansprechpartner für Service und Ersatzteile.",
    points: [
      "Beratung vor Ort, ohne Überdimensionierung",
      "Lieferung, Aufstellung und Inbetriebnahme",
      "Schulung Ihres Teams an der eigenen Maschine",
      "Wartung, Reparaturen und Ersatzteile aus der Schweiz",
    ],
    anliegen: "offerte",
    cta: "Offerte anfordern",
    image: "/cyklop/ampag-bridge.webp",
    imageAlt: "Cyklop Ampag Bridge Umreifungsmaschine",
    stage: true,
  },
  {
    id: "service-revisionen",
    title: "Service & Revisionen",
    lead: "Planbare Wartung statt teurer Stillstand.",
    text: "Regelmässige Wartung ist die günstigste Versicherung gegen Produktionsausfälle. Wir revidieren Maschinen komplett: zerlegen, prüfen, ersetzen, einstellen und dokumentieren jeden Schritt.",
    points: [
      "Komplette Revisionen inklusive Verschleissteil-Ersatz",
      "Wartungspläne mit fixen Intervallen für Ihren Maschinenpark",
      "Einstellung und Optimierung nach Herstellervorgaben",
      "Dokumentierter Zustand nach jedem Einsatz",
    ],
    anliegen: "wartung",
    cta: "Wartung anfragen",
    image: "/images/maschine-2.webp",
    imageAlt: "Durch Bastech revidierter Anleger mit Firmenschild",
  },
  {
    id: "reparaturen",
    title: "Mechanische Reparaturen",
    lead: "Schnelle Diagnose, fachgerechte Instandsetzung.",
    text: "Wenn eine Maschine steht, zählt jede Stunde. Wir finden die Ursache statt nur das Symptom, ob mechanisch, pneumatisch oder steuerungsseitig, und setzen instand: vor Ort bei Ihnen oder in unserer Werkstatt.",
    points: [
      "Fehlerdiagnose an Mechanik, Pneumatik und Steuerung",
      "Einsätze vor Ort in der ganzen Schweiz",
      "Instandsetzung auch älterer Maschinengenerationen",
      "Ehrliche Empfehlung: reparieren oder ersetzen",
    ],
    anliegen: "service",
    cta: "Reparatur anfragen",
    image: "/images/maschine-6.webp",
    imageAlt: "Revidierte Banderoliermaschine in der Bastech-Werkstatt",
  },
  {
    id: "ersatzteile",
    title: "Ersatzteile",
    lead: "Auch für Maschinen, die offiziell keinen Support mehr haben.",
    text: "Wir liefern Ersatz- und Verschleissteile für Produktions-, Verpackungs- und Umreifungsanlagen: Motoren, Pumpen, Frequenzumrichter, Steuerungen, Messer und Lager. Vieles ab Lager, anderes über unser Netzwerk, notfalls als Nachfertigung.",
    points: [
      "Verschleiss- und Ersatzteile ab eigenem Lager",
      "Ersatzteile für Cyklop-Maschinen und andere Fabrikate",
      "Frequenzumrichter, Motoren, Pumpen und Steuerungen",
      "Beratung zur Teile-Identifikation anhand Typenschild",
    ],
    anliegen: "ersatzteile",
    cta: "Ersatzteil anfragen",
    image: "/images/maschine-4.webp",
    imageAlt: "Maschine aus dem Bastech-Bestand mit fahrbarem Untergestell",
  },
  {
    id: "neuentwicklung",
    title: "Neuentwicklungen & Sonderlösungen",
    lead: "Wenn es die Lösung nicht zu kaufen gibt, bauen wir sie.",
    text: "Spezielle Zusatzaggregate, Anpassungen und Vorrichtungen nach Ihren Vorgaben: Wir konstruieren und fertigen Sonderlösungen, die Ihre bestehenden Maschinen produktiver machen.",
    points: [
      "Zusatzaggregate nach Kundenspezifikation",
      "Anpassungen bestehender Maschinen an neue Produkte",
      "Konstruktion, Fertigung und Inbetriebnahme aus einer Hand",
    ],
    anliegen: "sonderloesung",
    cta: "Sonderlösung anfragen",
    image: "/images/maschine-5.webp",
    imageAlt: "Kuvertanleger mit Auslageband, durch Bastech ergänzt",
  },
];

export default function LeistungenPage() {
  return (
    <>
      <section className="mx-auto max-w-[1320px] px-5 pb-14 pt-10 sm:px-8 md:pt-16">
        <Reveal>
          <h1 className="max-w-[20ch] text-4xl sm:text-5xl">Service für Ihre ganze Produktion</h1>
          <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-ink-soft">
            Neue Cyklop-Maschinen liefern wir einsatzbereit. Ihren bestehenden Maschinenpark
            warten, reparieren und revidieren wir, egal von welchem Hersteller. Mit kurzen Wegen
            und Ansprechpartnern, welche die Maschinen wirklich kennen.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <nav aria-label="Leistungsübersicht" className="flex flex-wrap gap-3">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="pressable rounded-full border border-line bg-white px-5 py-2.5 text-[14px] font-semibold transition-colors duration-200 hover:border-brand hover:text-brand"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </Reveal>
      </section>

      <BrandMarquee label="Service für alle gängigen Fabrikate, zum Beispiel" />

      <div>
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className={`scroll-mt-24 ${i % 2 === 1 ? "border-y border-line bg-surface" : ""}`}>
            <div
              className={`mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-2 ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <h2 className="text-3xl sm:text-4xl">{s.title}</h2>
                <p className="mt-3 text-[17px] font-semibold text-brand">{s.lead}</p>
                <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">{s.text}</p>
                <ul className="mt-7 space-y-3">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15px] leading-relaxed">
                      <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    href={`/kontakt/?anliegen=${s.anliegen}&betreff=${encodeURIComponent(s.title)}`}
                    className="pressable rounded-md bg-brand px-6 py-3.5 text-[15px] font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-deep"
                  >
                    {s.cta}
                  </Link>
                  {s.stage && (
                    <Link
                      href="/verpackungsmaschinen/"
                      className="hit group inline-flex items-center gap-2 text-[15px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
                    >
                      Zum Sortiment
                      <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                {s.stage ? (
                  <StageImage
                    src={s.image}
                    alt={s.imageAlt}
                    sizes="(max-width: 1024px) 90vw, 620px"
                    className="aspect-[4/3] rounded-lg border border-line"
                  />
                ) : (
                  <div className="img-frame relative aspect-[4/3] rounded-lg">
                    <Image
                      src={asset(s.image)}
                      alt={s.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 620px"
                      className="rounded-lg object-cover"
                    />
                  </div>
                )}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
          <p className="max-w-[70ch] text-[15px] leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">Occasionen & Ankauf:</span> Einzelne geprüfte
            Gebrauchtmaschinen führen wir im Register. Sie möchten eine Maschine verkaufen?
            Senden Sie uns Typ, Baujahr und Fotos.
          </p>
          <Link
            href="/occasionen/"
            className="hit group inline-flex items-center gap-2 text-[15px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
          >
            Occasionen-Register
            <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[880px] px-5 py-16 text-center sm:px-8 md:py-20">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl">Nicht sicher, welche Leistung Sie brauchen?</h2>
            <p className="mx-auto mt-3 max-w-[48ch] text-[16px] leading-relaxed text-ink-soft">
              Rufen Sie an und schildern Sie das Problem. Sie erfahren direkt am Telefon, wie wir
              vorgehen würden.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {site.contacts.map((c) => (
                <a
                  key={c.short}
                  href={c.href}
                  className="pressable flex items-center gap-2.5 rounded-md bg-brand px-5 py-3 text-on-brand transition-colors duration-200 hover:bg-brand-deep"
                >
                  <PhoneIcon size={16} />
                  <span className="text-left leading-tight">
                    <span className="block text-[12px] font-semibold text-on-brand/80">{c.short}</span>
                    <span className="tabular-nums block text-[15px] font-bold">{c.phone}</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
