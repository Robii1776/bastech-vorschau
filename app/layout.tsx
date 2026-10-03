import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { AssistantLazy } from "@/components/AssistantLazy";
import { allowIndexing, site } from "@/lib/site";
import { ldJson } from "@/lib/jsonld";
import "./globals.css";

/**
 * Eine einzige Familie, Kontrast über die Breitenachse:
 * Archivo Variable (wdth 62–125). Display = Expanded 800,
 * Text = Normalbreite. Wirkt konstruiert wie ein Maschinenbau-CI,
 * ohne zweite Schrift und ohne Mono-Zahlen.
 */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Bastech Betriebe AG | Cyklop-Verpackungsmaschinen und Service in der Schweiz",
    template: "%s | Bastech",
  },
  description:
    "Cyklop-Verpackungsmaschinen für die Schweiz: Umreifung, Palettenwickler, Kartonverschliesser, Klebebandspender. Geliefert, in Betrieb genommen und gewartet von Bastech.",
  alternates: { canonical: "/" },
  keywords: [
    "Cyklop Schweiz",
    "Umreifungsmaschine",
    "Palettenwickler",
    "Kartonverschliesser",
    "Kartonaufrichter",
    "Klebebandspender",
    "Verpackungsmaschinen",
    "Industrieservice",
    "Maschinenreparatur",
    "Verpackungstechnik",
    "Fördertechnik",
    "Maschinenservice",
    "Umreifungstechnik",
    "Produktionsanlagen",
    "Occasionsmaschinen",
    "Revision",
    "mechanische Reparaturen",
    "Druckweiterverarbeitung",
    "Luzern",
    "Schweiz",
  ],
  openGraph: {
    type: "website",
    locale: "de_CH",
    siteName: site.name,
    title: "Bastech Betriebe AG | Cyklop-Verpackungsmaschinen und Service in der Schweiz",
    description:
      "Umreifung, Palettenwickler, Kartonverschliesser und Klebebandspender von Cyklop. Geliefert, in Betrieb genommen und gewartet von Bastech.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  referrer: "strict-origin-when-cross-origin",
  // iOS soll Modell- und UID-Nummern nicht als Telefonnummern verlinken
  formatDetection: { telephone: false },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description:
    "Cyklop-Vertriebspartner Schweiz: Verkauf, Lieferung, Inbetriebnahme und Service von Umreifungsmaschinen, Palettenwicklern, Kartonverschliessern und Klebebandspendern. Dazu Service, Reparaturen und Ersatzteile für Produktions- und Verpackungsanlagen aller Fabrikate.",
  url: site.url,
  telephone: "+41793886768",
  email: site.email,
  foundingDate: "2008",
  vatID: site.uid,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.zip,
    addressLocality: site.address.city,
    addressRegion: site.address.canton,
    addressCountry: "CH",
  },
  areaServed: { "@type": "Country", name: "Schweiz" },
  sameAs: [site.instagram],
  knowsAbout: [
    "Cyklop Verpackungsmaschinen",
    "Palettenwickler",
    "Kartonverschliesser",
    "Maschinenrevision",
    "Umreifungstechnik",
    "Banderoliermaschinen",
    "Verpackungstechnik",
    "Druckweiterverarbeitung",
    "Fördertechnik",
    "Industrieautomation",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={archivo.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={ldJson(jsonLd)}
        />
        <Header />
        <main className="pt-20">{children}</main>
        <Footer />
        <MobileActionBar />
        <AssistantLazy />
      </body>
    </html>
  );
}
