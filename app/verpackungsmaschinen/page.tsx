import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, StaggerList } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { CategoryNav } from "@/components/CategoryNav";
import { FamilyCard, StageImage } from "@/components/Cyklop";
import { ArrowRightIcon } from "@/components/Icons";
import { categories, families, familiesForCatalog, modelCount, serviceSteps } from "@/lib/cyklop";
import { site } from "@/lib/site";
import { ldJson } from "@/lib/jsonld";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: "Cyklop-Verpackungsmaschinen in der Schweiz",
  description:
    "Umreifungsmaschinen, Palettenwickler, Kartonverschliesser, Kartonaufrichter und Klebebandspender von Cyklop. Beratung, Lieferung, Inbetriebnahme und Service durch Bastech. Preis auf Anfrage.",
  alternates: { canonical: "/verpackungsmaschinen/" },
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Cyklop-Verpackungsmaschinen bei Bastech Betriebe AG",
  itemListElement: families.map((f, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: `${site.url}/verpackungsmaschinen/${f.slug}/`,
    name: f.name,
  })),
};

export default function VerpackungsmaschinenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(itemListJsonLd)} />

      {/* Einstieg */}
      <section className="bg-brand-deep text-on-brand">
        <div className="mx-auto grid max-w-[1320px] items-end gap-10 px-5 pb-12 pt-12 sm:px-8 md:pt-16 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="max-w-[14ch] text-4xl hyphens-manual sm:text-6xl">Verpackungs&shy;maschinen von Cyklop</h1>
            <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-on-brand/80">
              Umreifung, Palettenwickler, Kartonverschliesser und Klebebandspender aus dem
              Sortiment der Cyklop-Gruppe. Bastech berät Sie, liefert, nimmt in Betrieb und
              übernimmt den Service in der ganzen Schweiz. Preise erhalten Sie auf Anfrage,
              passend zu Ausführung und Optionen.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/cyklop/cyklop-logo-white.webp")}
              alt="Cyklop"
              width={146}
              height={32}
              className="h-8 w-auto"
            />
            <p className="text-[14px] leading-snug text-on-brand/75">
              {site.partner.title}
              <br />
              Verpackungstechnik seit {site.partner.since}
            </p>
          </div>
        </div>

        {/* Kategorien als Bild-Index */}
        <div className="mx-auto max-w-[1320px] px-5 pb-12 sm:px-8">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {categories.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg bg-white text-ink transition-shadow duration-300 hover:shadow-[0_8px_24px_-12px_rgba(5,15,35,0.6)]"
                >
                  <StageImage
                    src={cat.heroImage}
                    alt=""
                    sizes="(max-width: 1024px) 45vw, 300px"
                    className="aspect-[4/3]"
                    pad="p-[10%]"
                  />
                  <span className="flex items-center justify-between gap-2 px-4 py-3">
                    <span>
                      <span className="block text-[17px] font-bold [font-stretch:112%]">{cat.verb}</span>
                      <span className="block text-[13px] text-ink-soft">{modelCount(cat.id)} Modelle</span>
                    </span>
                    <ArrowRightIcon
                      size={16}
                      className="hidden shrink-0 rotate-90 text-brand transition-transform duration-200 group-hover:translate-y-0.5 sm:block"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CategoryNav items={categories.map((c) => ({ id: c.id, label: c.title }))} />

      {categories.map((cat, ci) => {
        const fams = familiesForCatalog(cat.id);
        // Leitmaschine quer über zwei Spalten; geht der Rest dann nicht in Dreierreihen
        // auf, nimmt sie die ganze Zeile, damit keine Lücke bleibt
        const flagshipFull = (fams.length - 1) % 3 !== 1;
        return (
          <section
            key={cat.id}
            id={cat.id}
            className={`scroll-mt-36 ${ci % 2 === 1 ? "border-y border-line bg-surface" : ""}`}
          >
            <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-20">
              <Reveal className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
                <h2 className="max-w-[18ch] text-3xl sm:text-4xl">{cat.title}</h2>
                <div>
                  <p className="max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">{cat.lead}</p>
                  {cat.accessories && (
                    <p className="mt-2 max-w-[56ch] text-[14px] leading-relaxed text-ink-soft">{cat.accessories}</p>
                  )}
                </div>
              </Reveal>
              <StaggerList
                className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                itemClassName="h-full"
                itemClassNames={fams.map((_, i) =>
                  i === 0 ? (flagshipFull ? "sm:col-span-2 lg:col-span-3" : "sm:col-span-2") : undefined,
                )}
                items={fams.map((f, i) => (
                  <FamilyCard key={f.slug} family={f} wide={i === 0} />
                ))}
              />
            </div>
          </section>
        );
      })}

      {/* Service-Versprechen */}
      <section className="bg-brand-deep text-on-brand">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-20">
          <Reveal>
            <h2 className="max-w-[22ch] text-3xl sm:text-4xl">Zu jeder Maschine: Service aus der Schweiz</h2>
          </Reveal>
          <StaggerList
            className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4"
            items={serviceSteps.map((step, i) => (
              <div key={step.title} className="border-t-2 border-brand-soft pt-5">
                <p className="tabular-nums text-[15px] font-bold text-brand-soft">{i + 1}</p>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-on-brand/75">{step.text}</p>
              </div>
            ))}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8">
        <p className="max-w-[70ch] text-[15px] leading-relaxed text-ink-soft">
          Sie suchen eine gebrauchte Maschine oder ein Ersatzteil ab Lager? Einzelne geprüfte
          Occasionen und Komponenten finden Sie im{" "}
          <Link href="/occasionen/" className="font-semibold text-brand underline-offset-4 hover:underline">
            Occasionen-Register
          </Link>
          .
        </p>
      </section>

      <CtaBand variant="offerte" />
    </>
  );
}
