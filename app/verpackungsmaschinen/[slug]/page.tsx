import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { ArchMatrix, FamilyCard, StageImage, TypePlate } from "@/components/Cyklop";
import { ArrowRightIcon, PhoneIcon } from "@/components/Icons";
import { categories, families, familiesBy, findFamily, offerHref, serviceSteps } from "@/lib/cyklop";
import { site } from "@/lib/site";
import { ldJson } from "@/lib/jsonld";
import { asset } from "@/lib/asset";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return families.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const f = findFamily(slug);
  if (!f) return {};
  return {
    title: `Cyklop ${f.name}: ${f.type}`,
    alternates: { canonical: `/verpackungsmaschinen/${f.slug}/` },
    description: `${f.summary} In der Schweiz beraten, geliefert, in Betrieb genommen und gewartet von Bastech. Preis auf Anfrage.`,
    openGraph: { images: [{ url: f.image }] },
  };
}

export default async function FamilyPage({ params }: Params) {
  const { slug } = await params;
  const f = findFamily(slug);
  if (!f) notFound();

  const cat = categories.find((c) => c.id === f.category)!;
  const related = familiesBy(f.category).filter((r) => r.slug !== f.slug);
  const hasDims = Boolean(f.modelColumns);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Cyklop ${f.name}`,
    description: f.summary,
    image: `${site.url}${f.image}`,
    brand: { "@type": "Brand", name: "Cyklop" },
    category: cat.title,
    additionalProperty: f.plate.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Verpackungsmaschinen", item: `${site.url}/verpackungsmaschinen/` },
      { "@type": "ListItem", position: 2, name: cat.title, item: `${site.url}/verpackungsmaschinen/#${cat.id}` },
      { "@type": "ListItem", position: 3, name: f.name },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(productJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(breadcrumbJsonLd)} />

      <section className="mx-auto max-w-[1320px] px-5 pb-16 pt-8 sm:px-8 md:pb-20">
        <nav aria-label="Brotkrümel" className="text-[14px] text-ink-soft">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/verpackungsmaschinen/" className="transition-colors duration-200 hover:text-brand">
                Verpackungsmaschinen
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/verpackungsmaschinen/#${cat.id}`} className="transition-colors duration-200 hover:text-brand">
                {cat.title}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="font-semibold text-ink">
              {f.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <StageImage
              src={f.image}
              alt={`${f.name}, ${f.type}`}
              opaque={f.opaque}
              priority
              sizes="(max-width: 1024px) 90vw, 640px"
              className="aspect-square rounded-lg border border-line"
              pad="p-[9%]"
            />
            {f.gallery && f.gallery.length > 1 && (
              <ul className="mt-3 grid grid-cols-4 gap-3">
                {f.gallery.map((g) => (
                  <li key={g.src} className="stage aspect-square rounded-md border border-line">
                    <div className="absolute inset-0 p-[12%]">
                      <div className="relative h-full w-full">
                        <Image src={asset(g.src)} alt={g.alt} fill sizes="140px" className="stage-img object-contain" />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h1 className="text-4xl sm:text-5xl">{f.name}</h1>
            <p className="mt-2 text-[17px] font-semibold text-brand">{f.type}</p>
            <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-ink-soft">{f.summary}</p>

            <TypePlate
              className="mt-8"
              title={`Cyklop ${f.name}`}
              subtitle={cat.title}
              specs={f.plate}
              footer={
                <p className="text-[13px] leading-relaxed text-ink-soft">
                  <span className="font-semibold text-ink">Preis auf Anfrage.</span> Lieferung,
                  Inbetriebnahme, Schulung und Service in der Schweiz durch Bastech.
                </p>
              }
            />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={offerHref(f.name)}
                className="pressable rounded-md bg-brand px-7 py-4 text-[16px] font-semibold text-on-brand transition-colors duration-200 hover:bg-brand-deep"
              >
                Offerte anfordern
              </Link>
              {site.contacts.map((c) => (
                <a
                  key={c.short}
                  href={c.href}
                  className="pressable flex items-center gap-2.5 rounded-md border border-line bg-white px-4 py-3 transition-colors duration-200 hover:border-brand hover:text-brand"
                >
                  <PhoneIcon size={16} className="text-brand" />
                  <span className="leading-tight">
                    <span className="block text-[12px] font-semibold text-ink-soft">{c.short}</span>
                    <span className="tabular-nums block text-[15px] font-bold">{c.phone}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-12 space-y-4 text-[16px] leading-relaxed text-ink-soft">
              {f.description.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[64ch]">
                  {p}
                </p>
              ))}
            </div>

            <h2 className="mt-12 text-2xl sm:text-3xl">Auf einen Blick</h2>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {f.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-[15px] leading-relaxed">
                  <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/60" />
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {f.arches && (
        <section className="border-y border-line bg-surface">
          <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
            <Reveal>
              <h2 className="text-2xl sm:text-3xl">Lieferbare Bogengrössen</h2>
              <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-ink-soft">
                Breite × Höhe des Bogens in Millimetern. Wir helfen Ihnen, die passende Grösse für
                Ihre Packstücke zu wählen.
              </p>
            </Reveal>
            <Reveal delay={0.08} className="typenschild mt-8 max-w-[760px] px-5 pb-5 pt-6">
              <ArchMatrix arches={f.arches} />
            </Reveal>
          </div>
        </section>
      )}

      <section className={`mx-auto max-w-[1320px] px-5 py-16 sm:px-8 ${f.arches ? "" : "border-t border-line"}`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl">{f.models.length === 1 ? "Modell" : "Modelle"}</h2>
            <div className="relative mt-6 overflow-x-auto">
              <table className="w-full min-w-[440px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-ink/20 text-[13px] text-ink-soft">
                    <th scope="col" className="py-2.5 pr-4 font-semibold">Modell</th>
                    {hasDims && (
                      <>
                        <th scope="col" className="py-2.5 pr-4 font-semibold">{f.modelColumns!.width}</th>
                        <th scope="col" className="py-2.5 pr-4 font-semibold">{f.modelColumns!.height}</th>
                      </>
                    )}
                    <th scope="col" className="py-2.5 font-semibold">Hinweis</th>
                  </tr>
                </thead>
                <tbody>
                  {f.models.map((m, i) => (
                    <tr key={`${m.name}-${i}`} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-semibold">{m.name}</th>
                      {hasDims && (
                        <>
                          <td className="tabular-nums py-3 pr-4">{m.width ?? <NoValue />}</td>
                          <td className="tabular-nums py-3 pr-4">{m.height ?? <NoValue />}</td>
                        </>
                      )}
                      <td className="py-3 text-ink-soft">{m.note ?? ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {f.note && <p className="mt-5 max-w-[64ch] text-[14px] leading-relaxed text-ink-soft">{f.note}</p>}
          </Reveal>

          {f.options && (
            <Reveal delay={0.08}>
              <h2 className="text-2xl sm:text-3xl">Optionen</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {f.options.map((o) => (
                  <li key={o} className="py-3 text-[15px] leading-relaxed">
                    {o}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[14px] text-ink-soft">Optionen und Preise stellen wir Ihnen in der Offerte zusammen.</p>
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-brand-deep text-on-brand">
        <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
          <h2 className="max-w-[24ch] text-2xl sm:text-3xl">Geliefert und betreut von Bastech</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceSteps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-brand-soft pt-4">
                <p className="tabular-nums text-[15px] font-bold text-brand-soft">{i + 1}</p>
                <h3 className="mt-1.5 text-[17px]">{step.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-on-brand/75">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl sm:text-3xl">Mehr aus {cat.title}</h2>
            <Link
              href={`/verpackungsmaschinen/#${cat.id}`}
              className="hit group inline-flex items-center gap-2 text-[15px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
            >
              Ganze Kategorie ansehen
              <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 3).map((r) => (
              <li key={r.slug} className="h-full">
                <FamilyCard family={r} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand variant="offerte" />
    </>
  );
}

/** Leere Tabellenzelle: leiser Punkt statt Strich, für Screenreader ausgeschrieben */
function NoValue() {
  return (
    <>
      <span className="text-ink-soft/50" aria-hidden>
        ·
      </span>
      <span className="sr-only">keine Angabe</span>
    </>
  );
}
