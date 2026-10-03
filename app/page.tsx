import Image from "next/image";
import Link from "next/link";
import { Reveal, StaggerList } from "@/components/Reveal";
import { ImageReveal } from "@/components/ImageReveal";
import { KineticBand } from "@/components/KineticBand";
import { HeroStage } from "@/components/HeroStage";
import { StageImage } from "@/components/Cyklop";
import { ArrowRightIcon, PhoneIcon } from "@/components/Icons";
import { CtaBand } from "@/components/CtaBand";
import { Faq, type FaqItem } from "@/components/Faq";
import { categories, familiesBy, serviceSteps, type CategoryId } from "@/lib/cyklop";
import { site } from "@/lib/site";
import { ldJson } from "@/lib/jsonld";
import { asset } from "@/lib/asset";

const services = [
  {
    title: "Service & Revisionen",
    text: "Vorbeugende Wartung und komplette Revisionen, damit Ausfälle gar nicht erst entstehen: geplant, dokumentiert, termingerecht.",
    href: "/leistungen/#service-revisionen",
  },
  {
    title: "Mechanische Reparaturen",
    text: "Schnelle Fehlerdiagnose und fachgerechte Instandsetzung an Produktions- und Verpackungsanlagen, vor Ort oder in unserer Werkstatt.",
    href: "/leistungen/#reparaturen",
  },
  {
    title: "Ersatzteile",
    text: "Kurzfristig lieferbare Ersatz- und Verschleissteile: Motoren, Pumpen, Steuerungen und mehr, auch für ältere Maschinengenerationen praktisch aller Hersteller.",
    href: "/leistungen/#ersatzteile",
  },
  {
    title: "Neuentwicklungen",
    text: "Spezielle Zusatzaggregate und Sonderlösungen nach Ihren Vorgaben, wenn Standardkomponenten nicht mehr ausreichen.",
    href: "/leistungen/#neuentwicklung",
  },
];

const faqItems: FaqItem[] = [
  {
    q: "Was kostet eine Cyklop-Maschine?",
    a: "Das hängt von Modell, Ausführung und Optionen ab. Deshalb erhalten Sie eine Offerte, die auf Ihre Packstücke, Mengen und Platzverhältnisse zugeschnitten ist. Rufen Sie an oder senden Sie uns Ihre Anfrage, Sie erhalten innert 24 Stunden eine Rückmeldung.",
  },
  {
    q: "Wer liefert und wartet die Cyklop-Maschinen in der Schweiz?",
    a: "Wir. Bastech berät Sie, liefert, nimmt die Maschine in Betrieb, schult Ihr Team und übernimmt Wartung, Reparaturen und Ersatzteile direkt aus Mehlsecken LU, in der ganzen Schweiz.",
  },
  {
    q: "Wie schnell ist Bastech bei einem Maschinenstillstand vor Ort?",
    a: "Melden Sie sich telefonisch und schildern Sie das Problem. Sie erhalten sofort eine ehrliche Einschätzung und den nächstmöglichen Termin. Bei Stillstand sind André und Danilo auch ausserhalb der Bürozeiten erreichbar.",
  },
  {
    q: "Betreut Bastech auch Maschinen anderer Hersteller?",
    a: "Ja. Service, Revisionen, Reparaturen und Ersatzteile bieten wir für Produktions-, Verpackungs- und Förderanlagen praktisch aller Fabrikate, unter anderem Müller Martini, MBO, Siemens und SEW.",
  },
  {
    q: "Übernimmt Bastech auch regelmässige Wartungen mit Vertrag?",
    a: "Gerne. Wir erstellen für Ihren Maschinenpark einen Wartungsplan mit fixen Intervallen, damit Verschleiss früh erkannt wird und Produktionsausfälle gar nicht erst entstehen.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const tileLayout: Record<CategoryId, { box: string; stage: string; dir: string }> = {
  umreifen: { box: "lg:col-span-2", stage: "aspect-[4/3] lg:aspect-auto lg:w-[46%] lg:min-h-[340px]", dir: "lg:flex-row" },
  wickeln: { box: "lg:row-span-2", stage: "aspect-[4/3] lg:aspect-auto lg:flex-1", dir: "" },
  verschliessen: { box: "", stage: "mt-auto aspect-[4/3]", dir: "" },
  kleben: { box: "", stage: "mt-auto aspect-[4/3]", dir: "" },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(faqJsonLd)} />

      {/* Hero: auf dem Handy folgt die Produktbühne direkt auf den Titel,
          die Telefonnummern trägt dort die feste Aktionsleiste */}
      <section className="bg-brand-deep text-on-brand">
        <div className="mx-auto max-w-[1320px] px-5 pt-6 sm:px-8 md:pt-16">
          <div className="grid gap-y-8 pb-14 lg:grid-cols-[1.05fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0 lg:pb-16">
            <div className="lg:col-start-1 lg:row-start-1 lg:pt-10">
              <h1 className="max-w-[13ch] text-[clamp(3rem,6vw,4.5rem)] hyphens-manual">
                Verpacken <span className="text-brand-soft">ohne Stillstand.</span>
              </h1>
              <div className="mt-4 flex items-center gap-3 lg:hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset("/cyklop/cyklop-logo-white.webp")}
                  alt="Cyklop"
                  width={109}
                  height={24}
                  className="h-6 w-auto"
                />
                <span className="text-[14px] font-semibold text-on-brand/80">Vertriebspartner Schweiz</span>
              </div>
            </div>

            <div className="relative z-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mb-32">
              <HeroStage />
            </div>

            <div className="lg:col-start-1 lg:row-start-2 lg:mt-6">
              <p className="max-w-[50ch] text-[17px] leading-relaxed text-on-brand/80">
                Umreifungsmaschinen, Palettenwickler, Kartonverschliesser und Klebebandspender von
                Cyklop. Beraten, geliefert, in Betrieb genommen und gewartet von Bastech, direkt
                aus Mehlsecken LU.
              </p>
              <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap sm:items-center lg:mt-9">
                {site.contacts.map((c) => (
                  <a
                    key={c.short}
                    href={c.href}
                    className="pressable hidden items-center gap-3 rounded-md bg-white px-5 py-3.5 text-brand-deep transition-opacity duration-200 hover:opacity-90 sm:flex"
                  >
                    <PhoneIcon size={17} />
                    <span className="leading-tight">
                      <span className="block text-[12px] font-semibold text-brand">
                        {c.short} · {c.role}
                      </span>
                      <span className="tabular-nums block text-[16px] font-bold">{c.phone}</span>
                    </span>
                  </a>
                ))}
                <Link
                  href="/kontakt/?anliegen=offerte"
                  className="pressable rounded-md bg-white px-6 py-4 text-center text-[16px] font-semibold text-brand-deep transition-opacity duration-200 hover:opacity-90 sm:border sm:border-on-brand/30 sm:bg-transparent sm:text-on-brand sm:transition-colors sm:hover:border-on-brand/70 sm:hover:opacity-100"
                >
                  Offerte anfordern
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-on-brand/15 pt-6">
                <div className="hidden items-center gap-3 lg:flex">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset("/cyklop/cyklop-logo-white.webp")}
                    alt="Cyklop"
                    width={109}
                    height={24}
                    className="h-6 w-auto"
                  />
                  <span className="text-[14px] font-semibold text-on-brand/80">Vertriebspartner Schweiz</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {[
                      ["/images/avatar-andre.webp", "André Basler"],
                      ["/images/avatar-danilo.webp", "Danilo Falzarano"],
                    ].map(([src, name]) => (
                      <Image
                        key={name}
                        src={asset(src)}
                        alt={name}
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full border-2 border-brand-deep object-cover"
                      />
                    ))}
                  </div>
                  <p className="max-w-[30ch] text-[14px] leading-snug text-on-brand/75">
                    Sie sprechen direkt mit André und Danilo, auch bei Stillstand ausserhalb der Bürozeiten.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sortiment */}
      <section id="sortiment" className="mx-auto max-w-[1320px] px-5 pb-20 pt-16 sm:px-8 md:pb-24 lg:pt-44">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-[16ch] text-3xl sm:text-4xl">Vier Aufgaben, eine Adresse</h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
              Das Cyklop-Sortiment für die Schweiz, beraten, geliefert und gewartet von Bastech.
              Cyklop steht seit {site.partner.since} für Verpackungstechnik. Preise auf Anfrage,
              passend zu Ausführung und Optionen.
            </p>
          </div>
          <Link
            href="/verpackungsmaschinen/"
            className="hit group inline-flex items-center gap-2 text-[15px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
          >
            Ganzes Sortiment
            <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <StaggerList
          className="mt-10 grid gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto]"
          items={categories.map((cat) => {
            const fams = familiesBy(cat.id);
            const l = tileLayout[cat.id];
            return (
              <Link
                key={cat.id}
                href={`/verpackungsmaschinen/#${cat.id}`}
                className={`group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-brand/40 hover:shadow-[0_8px_24px_-12px_rgba(20,40,70,0.25)] ${l.dir}`}
              >
                <div className={`flex flex-col p-6 ${l.dir ? "lg:flex-1" : ""}`}>
                  <h3 className="text-3xl font-extrabold [font-stretch:122%]">{cat.verb}</h3>
                  <p className="mt-1 text-[15px] font-semibold text-brand">{cat.title}</p>
                  <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-ink-soft">{cat.lead}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Modelle ${cat.title}`}>
                    {fams.map((f) => (
                      <li
                        key={f.slug}
                        className="tabular-nums rounded border border-line bg-surface px-2 py-0.5 text-[13px] font-semibold"
                      >
                        {f.name.replace(/^(Kartonverschliesser|Kartonaufrichter) /, "")}
                      </li>
                    ))}
                  </ul>
                  <span className={`mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand ${l.dir ? "lg:mt-auto lg:pt-5" : ""}`}>
                    {cat.verb} ansehen
                    <ArrowRightIcon size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <StageImage
                  src={cat.heroImage}
                  alt={`${cat.title} von Cyklop`}
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className={l.stage}
                />
              </Link>
            );
          })}
          itemClassNames={categories.map((cat) => tileLayout[cat.id].box)}
        />
      </section>

      <KineticBand />

      {/* Von der Offerte bis zur Wartung */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-24">
          <Reveal>
            <h2 className="max-w-[20ch] text-3xl sm:text-4xl">Gekauft bei Bastech, betreut von Bastech</h2>
            <p className="mt-3 max-w-[58ch] text-[16px] leading-relaxed text-ink-soft">
              Eine neue Maschine ist erst dann gut, wenn sie bei Ihnen läuft. Deshalb begleiten wir
              jede Cyklop-Maschine von der ersten Beratung bis zur Wartung, mit denselben zwei
              Ansprechpartnern.
            </p>
          </Reveal>
          <StaggerList
            className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
            items={serviceSteps.map((step, i) => (
              <div key={step.title} className="border-t-2 border-brand pt-5">
                <p className="tabular-nums text-[15px] font-bold text-brand">{i + 1}</p>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-ink-soft">{step.text}</p>
              </div>
            ))}
          />
        </div>
      </section>

      {/* Service für den ganzen Maschinenpark */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-[20ch] text-3xl sm:text-4xl">Service für Ihren ganzen Maschinenpark</h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
              Nicht nur für Cyklop: Wir warten, reparieren und revidieren Produktions- und
              Verpackungsanlagen praktisch aller Fabrikate.
            </p>
          </div>
          <Link
            href="/leistungen/"
            className="hit group inline-flex items-center gap-2 text-[15px] font-semibold text-brand transition-colors duration-200 hover:text-brand-deep"
          >
            Alle Leistungen
            <ArrowRightIcon size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <StaggerList
          className="mt-10 divide-y divide-line border-y border-line"
          items={services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group grid gap-2 py-6 sm:grid-cols-[260px_1fr_auto] sm:items-baseline sm:gap-8"
            >
              <h3 className="text-lg transition-colors duration-200 group-hover:text-brand">{s.title}</h3>
              <p className="max-w-[64ch] text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
              <ArrowRightIcon
                size={18}
                className="hidden text-brand opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-1 group-hover:opacity-100 sm:block"
              />
            </Link>
          ))}
        />
        <Reveal className="mt-6">
          <p className="text-[14px] text-ink-soft">
            Einzelne geprüfte Gebrauchtmaschinen führen wir im{" "}
            <Link href="/occasionen/" className="hit font-semibold text-brand underline-offset-4 hover:underline">
              Occasionen-Register
            </Link>
            .
          </p>
        </Reveal>
      </section>

      {/* Warum Bastech */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 px-5 py-20 sm:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr]">
          <ImageReveal className="img-frame relative order-2 aspect-[4/5] max-h-[520px] rounded-lg lg:order-1">
            <div className="relative h-full w-full">
              <Image
                src={asset("/images/maschine-2.webp")}
                alt="Revidierter Anleger mit Bastech Betriebe AG Typenschild"
                fill
                sizes="(max-width: 1024px) 90vw, 520px"
                className="rounded-lg object-cover"
              />
            </div>
          </ImageReveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <h2 className="max-w-[18ch] text-3xl sm:text-4xl">Warum Betriebe mit Bastech arbeiten</h2>
            <ul className="mt-8 space-y-6">
              {[
                [
                  "Fachwissen, das man nicht googeln kann",
                  "Jahrzehntelange Erfahrung mit Produktions-, Verpackungs- und Umreifungsanlagen quer durch die Industrie, auch bei Maschinen ohne offiziellen Hersteller-Support.",
                ],
                [
                  "Einsatzbereitschaft & Flexibilität",
                  "Wir richten uns nach Ihrer Produktion, nicht umgekehrt. Kurzfristige Einsätze und unkonventionelle Lösungen gehören zum Alltag.",
                ],
                [
                  "Ehrliche Beratung",
                  "Wenn sich eine Reparatur nicht lohnt, sagen wir es Ihnen. Und wenn eine kleinere Maschine reicht, verkaufen wir Ihnen keine grössere.",
                ],
              ].map(([title, text]) => (
                <li key={title}>
                  <p className="text-[17px] font-bold">{title}</p>
                  <p className="mt-1.5 max-w-[56ch] text-[15px] leading-relaxed text-ink-soft">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Referenzen: nur echte, wörtlich zitierte Stimmen */}
      <section id="referenzen" className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Referenzen</h2>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-ink-soft">
              Seit {site.founded} betreuen wir Produktions- und Verpackungsanlagen in der ganzen
              Schweiz.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <blockquote className="max-w-[46ch]">
              <p className="text-2xl font-bold leading-snug text-brand-deep sm:text-3xl">
                «Die Zusammenarbeit zeichnet sich durch eine beeindruckende Einsatzbereitschaft und
                Flexibilität aus. […] Ein Partner, auf den wir uns jederzeit verlassen können und
                den wir uneingeschränkt weiterempfehlen.»
              </p>
              <footer className="mt-5 text-[15px] text-ink-soft">
                <span className="font-semibold text-ink">Patrick Näther</span>, Leiter Technischer
                Support, Swissprinters AG, Zofingen
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[880px] px-5 py-20 sm:px-8 md:py-24">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Häufige Fragen</h2>
            <p className="mt-3 max-w-[56ch] text-[16px] leading-relaxed text-ink-soft">
              Kurz und ehrlich beantwortet. Für alles andere rufen Sie{" "}
              <a href={site.contacts[0].href} className="font-semibold text-brand">
                André
              </a>{" "}
              oder{" "}
              <a href={site.contacts[1].href} className="font-semibold text-brand">
                Danilo
              </a>{" "}
              an.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Faq items={faqItems} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
