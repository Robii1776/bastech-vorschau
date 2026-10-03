import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der Bastech Betriebe AG, Mehlsecken LU.",
  robots: { index: false },
  alternates: { canonical: "/impressum/" },
};

export default function ImpressumPage() {
  return (
    <section className="mx-auto max-w-[760px] px-5 pb-24 pt-10 sm:px-8 md:pt-16">
      <h1 className="text-4xl font-bold">Impressum</h1>

      <div className="mt-10 space-y-8 text-[16px] leading-relaxed">
        <div>
          <h2 className="text-lg font-bold">Verantwortlich für den Inhalt</h2>
          <address className="mt-3 not-italic text-ink-soft">
            {site.name}
            <br />
            {site.address.street}
            <br />
            {site.address.zip} {site.address.city}, {site.address.canton}
            <br />
            {site.address.country}
          </address>
        </div>

        <div>
          <h2 className="text-lg font-bold">Kontakt</h2>
          <p className="mt-3 text-ink-soft">
            Telefon: <a href={site.phoneHref} className="tabular-nums text-brand">{site.phone}</a>
            <br />
            E-Mail: <a href={`mailto:${site.email}`} className="text-brand">{site.email}</a>
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold">Handelsregister</h2>
          <p className="mt-3 text-ink-soft">
            Eingetragen im Handelsregister des Kantons Luzern
            <br />
            UID: {site.uid}
            <br />
            Rechtsform: Aktiengesellschaft
            <br />
            Vertretungsberechtigt: André Basler, Inhaber
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold">Haftungsausschluss</h2>
          <p className="mt-3 text-ink-soft">
            Die Inhalte dieser Website wurden mit grösstmöglicher Sorgfalt erstellt. Die
            {" "}{site.name} übernimmt jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und
            Aktualität der bereitgestellten Inhalte. Technische Angaben zu Cyklop-Maschinen
            beruhen auf Herstellerangaben, Änderungen vorbehalten. Preise nennen wir auf Anfrage.
            Angebote zu Occasionsmaschinen und Ersatzteilen sind freibleibend und unverbindlich;
            Irrtum und Zwischenverkauf vorbehalten.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold">Urheberrechte</h2>
          <p className="mt-3 text-ink-soft">
            Die auf dieser Website veröffentlichten Inhalte, Bilder und Texte unterliegen dem
            schweizerischen Urheberrecht. Jede Verwertung ausserhalb der Grenzen des
            Urheberrechts bedarf der schriftlichen Zustimmung der {site.name}.
          </p>
          <p className="mt-3 text-ink-soft">
            Cyklop, Ampag und Marchetti sind Marken der Cyklop-Gruppe. Produktfotos der
            Cyklop-Maschinen: © Cyklop. Weitere genannte Marken gehören ihren jeweiligen Inhabern.
          </p>
        </div>
      </div>
    </section>
  );
}
