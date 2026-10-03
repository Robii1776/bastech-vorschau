import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung der Bastech Betriebe AG gemäss Schweizer Datenschutzgesetz (DSG).",
  robots: { index: false },
  alternates: { canonical: "/datenschutz/" },
};

// TODO Übergabe: Hosting-Anbieter der Live-Seite in Abschnitt 4 eintragen,
// sobald feststeht, wo die Seite betrieben wird.

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Verantwortliche Stelle",
    body: (
      <p>
        {site.name}, {site.address.street}, {site.address.zip} {site.address.city},{" "}
        {site.address.country}. Bei Fragen zum Datenschutz erreichen Sie uns unter{" "}
        <a href={`mailto:${site.email}`} className="text-brand">
          {site.email}
        </a>
        .
      </p>
    ),
  },
  {
    title: "2. Grundsatz",
    body: (
      <p>
        Wir bearbeiten Personendaten gemäss dem schweizerischen Datenschutzgesetz (DSG). Wir
        erheben nur Daten, die für die Bearbeitung Ihrer Anfrage oder den sicheren Betrieb dieser
        Website nötig sind, und verkaufen keine Daten.
      </p>
    ),
  },
  {
    title: "3. Kontaktformular, E-Mail und Telefon",
    body: (
      <>
        <p>
          Wenn Sie uns über das Formular, per E-Mail, Telefon oder WhatsApp kontaktieren, bearbeiten
          wir Ihre Angaben (zum Beispiel Name, Firma, E-Mail, Telefon, Angaben zur Maschine und
          Ihre Nachricht), um Ihre Anfrage zu beantworten und eine Offerte oder einen Auftrag
          abzuwickeln.
        </p>
        <p>
          Für den technischen Versand des Formulars nutzen wir den Dienst Web3Forms als
          Auftragsbearbeiter. Die Übermittlung erfolgt verschlüsselt. Dabei können Daten auch auf
          Servern ausserhalb der Schweiz bearbeitet werden. Ist der Formulardienst nicht verfügbar,
          öffnet das Formular stattdessen Ihr eigenes E-Mail-Programm.
        </p>
        <p>
          Wir bewahren Anfragen so lange auf, wie es für die Bearbeitung und allfällige
          gesetzliche Aufbewahrungspflichten nötig ist.
        </p>
      </>
    ),
  },
  {
    title: "4. Hosting und Server-Logdaten",
    body: (
      <p>
        Beim Aufruf dieser Website speichert der Hosting-Anbieter technisch bedingte Daten
        (IP-Adresse, Datum, Uhrzeit, aufgerufene Seite, Browsertyp) in Logdateien. Diese Daten
        dienen dem Betrieb und der Sicherheit der Website, zum Beispiel zur Abwehr von Angriffen,
        und werden nicht mit anderen Daten zusammengeführt.
      </p>
    ),
  },
  {
    title: "5. Karte, Schriften und Links zu anderen Diensten",
    body: (
      <>
        <p>
          Auf der Kontaktseite können Sie eine Karte von OpenStreetMap laden. Erst nach Ihrem Klick
          werden technisch notwendige Daten (unter anderem Ihre IP-Adresse) an die OpenStreetMap
          Foundation, St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS, Grossbritannien,
          übermittelt.
        </p>
        <p>
          Schriften und Bilder liefern wir selbst aus; beim Besuch dieser Website werden keine
          Daten an Google Fonts oder ähnliche Dienste übertragen. Links zu Google Maps, WhatsApp und
          Instagram führen erst bei einem Klick zum jeweiligen Anbieter, für den dann dessen eigene
          Datenschutzbestimmungen gelten.
        </p>
      </>
    ),
  },
  {
    title: "6. Cookies und Tracking",
    body: (
      <p>
        Diese Website setzt keine Cookies und verwendet keine Analyse- oder Werbedienste.
      </p>
    ),
  },
  {
    title: "7. Ihre Rechte",
    body: (
      <p>
        Sie haben das Recht auf Auskunft über Ihre bei uns bearbeiteten Personendaten, auf deren
        Berichtigung oder Löschung sowie auf Herausgabe Ihrer Daten. Wenden Sie sich dazu an{" "}
        <a href={`mailto:${site.email}`} className="text-brand">
          {site.email}
        </a>
        . Sie können sich zudem beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten
        (EDÖB) beschweren.
      </p>
    ),
  },
  {
    title: "8. Änderungen",
    body: (
      <p>
        Wir können diese Datenschutzerklärung jederzeit anpassen. Es gilt die jeweils auf dieser
        Website publizierte Fassung.
      </p>
    ),
  },
];

export default function DatenschutzPage() {
  return (
    <section className="mx-auto max-w-[760px] px-5 pb-24 pt-10 sm:px-8 md:pt-16">
      <h1 className="text-4xl font-bold">Datenschutzerklärung</h1>
      <p className="mt-4 text-[15px] text-ink-soft">Stand: Oktober 2026</p>

      <div className="mt-10 space-y-8 text-[16px] leading-relaxed text-ink-soft">
        {sections.map((s) => (
          <div key={s.title}>
            <h2 className="text-lg font-bold text-ink">{s.title}</h2>
            <div className="mt-3 space-y-3">{s.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
