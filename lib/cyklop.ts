/**
 * Cyklop-Sortiment, das Bastech in der Schweiz vertreibt.
 * Quelle der technischen Daten: Cyklop-Preisliste Schweiz 2026 (intern) und
 * shop.cyklop.com. Preise und Händlerrabatte aus der internen Liste werden
 * bewusst nie veröffentlicht: auf der Website gilt immer "Preis auf Anfrage".
 */

export type Spec = { label: string; value: string };
export type Model = { name: string; note?: string; width?: string; height?: string };

export type Family = {
  slug: string;
  category: CategoryId;
  name: string;
  type: string;
  image: string;
  /** Bilder mit eigenem weissem Hintergrund (nicht freigestellt) */
  opaque?: boolean;
  gallery?: { src: string; alt: string }[];
  summary: string;
  description: string[];
  plate: Spec[];
  features: string[];
  models: Model[];
  /** Spaltenköpfe, wenn die Modelltabelle Kartonmasse zeigt */
  modelColumns?: { width: string; height: string };
  options?: string[];
  note?: string;
  /** Verfügbare Bogengrössen (Breite × Höhe in mm) für Umreifungsmaschinen */
  arches?: { widths: number[]; heights: number[]; available: [number, number][]; standard: [number, number] };
};

export type CategoryId = "umreifen" | "wickeln" | "verschliessen" | "kleben";

export type Category = {
  id: CategoryId;
  title: string;
  verb: string;
  lead: string;
  heroImage: string;
  accessories?: string;
};

export const categories: Category[] = [
  {
    id: "umreifen",
    title: "Umreifung",
    verb: "Umreifen",
    lead: "Vom kabellosen Handgerät bis zur Umreifungsmaschine für die Packlinie, für PP- und PET-Band.",
    heroImage: "/cyklop/ampag-bridge.webp",
  },
  {
    id: "wickeln",
    title: "Palettenwickler",
    verb: "Wickeln",
    lead: "Stretchfolie sicher um die Palette: auf dem Drehteller oder mit dem Roboter, der selbst um die Ladung fährt.",
    heroImage: "/cyklop/cyklobot.webp",
  },
  {
    id: "verschliessen",
    title: "Kartonverschliesser & Kartonaufrichter",
    verb: "Verschliessen",
    lead: "Kartons aufrichten, befüllen und verschliessen, halbautomatisch oder inline. Gefertigt von Marchetti, einer Marke der Cyklop-Gruppe.",
    heroImage: "/cyklop/ct403.webp",
    accessories:
      "Passend dazu: Scheren-, Freilauf- und motorisierte Rollenbahnen, Klebeköpfe für 25 bis 75 mm Band und Edelstahl-Ausführungen.",
  },
  {
    id: "kleben",
    title: "Klebebandspender",
    verb: "Kleben",
    lead: "Klebeband in exakter Länge, für Nassklebeband aus Papier wie für selbstklebendes Band.",
    heroImage: "/cyklop/lapomatic.webp",
  },
];

const archGrid = {
  widths: [650, 850, 1050, 1250],
  heights: [400, 500, 600, 800, 1000],
  available: [
    [850, 400],
    [650, 500],
    [850, 600],
    [1050, 600],
    [1250, 600],
    [850, 800],
    [1050, 800],
    [1250, 800],
    [850, 1000],
    [1050, 1000],
    [1250, 1000],
  ] as [number, number][],
  standard: [850, 600] as [number, number],
};

export const families: Family[] = [
  /* ---------------------------------------------------------- Umreifung */
  {
    slug: "omnistrap-380",
    category: "umreifen",
    name: "OmniStrap 380",
    type: "Akku-Umreifungsgerät",
    image: "/cyklop/omnistrap-380.webp",
    summary:
      "Spannen, verschweissen und abschneiden in einem Arbeitsgang. Kabellos und nur 3,3 kg leicht.",
    description: [
      "Der OmniStrap 380 ist ein vielseitiges und wirtschaftliches Akku-Umreifungsgerät. Er vereint Spannen, Verschweissen und Abschneiden des Umreifungsbandes in einem einzigen Arbeitsgang und reduziert so Zeit- und Handhabungsaufwand.",
      "Dank kabellosem Betrieb umreifen Sie dort, wo die Ware steht: in der Logistik, in der Papier-, Metall- und Holzindustrie oder auf dem Bau.",
    ],
    plate: [
      { label: "Band", value: "PP / PET, 16 mm, umrüstbar auf 12 mm" },
      { label: "Spannkraft", value: "250–4'500 N" },
      { label: "Gewicht", value: "3,3 kg" },
      { label: "Akku", value: "18 V / 5,0 Ah" },
    ],
    features: [
      "Spannen, Verschweissen und Abschneiden in einem Arbeitsgang",
      "Kabelloser Betrieb für maximale Mobilität",
      "Ergonomische, ausbalancierte Bauweise für ermüdungsfreies Arbeiten",
      "Für Logistik, Papier-, Metall- und Holzindustrie sowie Bauwesen",
    ],
    models: [{ name: "OmniStrap 380", note: "PP- oder PET-Band 16 mm, umrüstbar auf 12 mm" }],
    options: ["Bosch-Ladegerät GAL", "Ersatzakku 18 V / 5,0 Ah"],
  },
  {
    slug: "ampag-ci-72",
    category: "umreifen",
    name: "Ampag CI 72",
    type: "Umreifungsmaschine",
    image: "/cyklop/ampag-ci72.webp",
    summary:
      "Automatische Umreifungsmaschine für Pakete, Kartons und Druckerzeugnisse. Der solide Einstieg für mittlere Stückzahlen.",
    description: [
      "Die automatische Umreifungsmaschine CI 72 umreift Pakete, Kartons und andere Produkte, zum Beispiel Druckerzeugnisse, und lässt sich in einer Vielzahl von Branchen einsetzen.",
      "Sie ist ausgelegt für mittlere Anwendungsintensität und verarbeitet PP-Umreifungsband in 5, 9 oder 12 mm. Den Bogen wählen Sie passend zu Ihren Packstücken.",
    ],
    plate: [
      { label: "Band", value: "PP, 5 / 9 / 12 mm" },
      { label: "Leistung", value: "bis 29 Umreifungen/min" },
      { label: "Standardbogen", value: "850 × 600 mm" },
      { label: "Bogengrössen", value: "11 Varianten bis 1'250 × 1'000 mm" },
    ],
    features: [
      "Für Pakete, Kartons und Druckerzeugnisse",
      "Für mittlere Anwendungsintensität ausgelegt",
      "Standardbogen 850 × 600 mm kurzfristig lieferbar",
      "Bogen in elf Grössen erhältlich",
    ],
    models: [{ name: "Ampag CI 72", note: "Bogengrösse nach Wahl, siehe Übersicht" }],
    arches: archGrid,
  },
  {
    slug: "ampag-bridge",
    category: "umreifen",
    name: "Ampag Bridge",
    type: "Hochleistungs-Umreifungsmaschine",
    image: "/cyklop/ampag-bridge.webp",
    summary:
      "Bis zu 75 Umreifungen pro Minute mit präziser Bandspannung, Touch-Bedienung und SPS-Steuerung.",
    description: [
      "Die Cyklop Ampag Bridge ist eine leistungsstarke Umreifungsmaschine für das schnelle Umreifen von Kartons mit präziser Bandspannung. Mit bis zu 75 Umreifungen pro Minute und einer einstellbaren Bandspannung von 0 bis 450 N verbindet sie hohe Effizienz mit sicherer Umreifung.",
      "Bedient wird sie über ein HMI-Touchpanel, ausgelöst per Starttaster oder Fusspedal. Die integrierte SPS- und Treibersteuerung sorgt für zuverlässigen Betrieb und lässt die Parameter einfach an unterschiedliche Anwendungen anpassen.",
    ],
    plate: [
      { label: "Band", value: "5 / 9 / 12 mm" },
      { label: "Leistung", value: "bis 75 Umreifungen/min" },
      { label: "Bandspannung", value: "0–450 N, einstellbar" },
      { label: "Steuerung", value: "SPS, HMI-Touchpanel" },
    ],
    features: [
      "HMI-Touchpanel für einfache und flexible Bedienung",
      "Auslösung per Starttaster oder Fusspedal",
      "Integrierte SPS- und Treibersteuerung",
      "Bögen 850 × 600 mm und 650 × 500 mm kurzfristig lieferbar",
    ],
    models: [{ name: "Ampag Bridge (Ampag Speed)", note: "Bogengrösse nach Wahl, siehe Übersicht" }],
    arches: archGrid,
  },
  {
    slug: "abrollwagen-qpwm",
    category: "umreifen",
    name: "Abrollwagen QPWM",
    type: "Für Kunststoff-Umreifungsband",
    image: "/cyklop/qpwm.webp",
    summary:
      "Robuster, fahrbarer Abrollwagen für PP- und PET-Band, mit Ablage für Werkzeug und Verschlusshülsen.",
    description: [
      "Der Abrollwagen QPWM ist eine robuste und zuverlässige Lösung für die Handhabung von Kunststoff-Umreifungsband. Ein optionales Bremssystem sorgt für kontrolliertes Abrollen, der Rollenwechsel geht schnell und einfach.",
      "Er passt auch für Rollenkerne, die vom Standardmass 406 mm abweichen, und bietet mit seiner Ablage eine komplette, mobile Station für die Arbeit mit Kunststoffband.",
    ],
    plate: [
      { label: "Band", value: "PP / PET, 9–19 mm" },
      { label: "Kerndurchmesser", value: "200 / 280 / 406 mm" },
      { label: "Bremse", value: "optional" },
    ],
    features: [
      "Schneller, einfacher Rollenwechsel",
      "Kompatibel mit Kernen 200, 280 und 406 mm",
      "Ablage für Werkzeuge und Verschlusshülsen",
      "Optionales Bremssystem für kontrolliertes Abrollen",
    ],
    models: [{ name: "QPWM (Cypla PP/PET, Art. 3690)", note: "PP- oder PET-Band 9 bis 19 mm" }],
  },

  /* ---------------------------------------------------- Palettenwickler */
  {
    slug: "cyklone",
    category: "wickeln",
    name: "Cyklone",
    type: "Drehteller-Palettenwickler",
    image: "/cyklop/cyklone.webp",
    summary:
      "Halbautomatischer Drehtellerwickler, vom Einstiegsmodell mit Folienbremse bis zur Hochleistungs-Vorstreckung.",
    description: [
      "Der Cyklone wickelt palettierte Ladungen mit Stretchfolie, während sich die Palette auf dem Drehteller dreht. Eine Fotozelle am Folienschlitten erkennt die Höhe der Palette automatisch.",
      "16 patentierte Stützrollen sorgen für eine gleichmässige Winkelgeschwindigkeit über den ganzen Drehteller, die patentierte Konstruktion passt sich unterschiedlichen Bodenverhältnissen an. Die Modelle CPM1 und CPM2 arbeiten mit einer Vorstreckeinheit wie bei vollautomatischen Maschinen und speichern zehn Wickelprogramme.",
    ],
    plate: [
      { label: "Drehteller", value: "Ø 1'650 mm, optional 1'800 mm" },
      { label: "Palette max.", value: "1'000 × 1'200 mm" },
      { label: "Wickelhöhe", value: "2'300 mm, optional bis 3'300 mm" },
      { label: "Anschluss", value: "230 V einphasig, 1,5 kW" },
    ],
    features: [
      "16 patentierte Stützrollen für gleichmässigen Lauf und hohe Tragfähigkeit",
      "Fotozelle erkennt die Palettenhöhe automatisch, auch bei schwarzen Produkten",
      "Zwei Frequenzumrichter für sanften, einstellbaren Start und Stopp",
      "Tablet mit Alarmhistorie zur einfachen Fehlerdiagnose (CPM: zusätzlich WLAN und 10 Programme)",
    ],
    models: [
      { name: "Cyklone CFM", note: "Einstiegsmodell, mechanische Folienbremse, Tablet inklusive" },
      { name: "Cyklone CPM1", note: "Mechanischer Vorreckschlitten, Tablet und WLAN" },
      { name: "Cyklone CPM2", note: "Vorreckschlitten mit 2 Motoren, Tablet und WLAN" },
    ],
    options: [
      "Drehteller mit Einfahröffnung für Handhubwagen oder Stapler",
      "Auffahrrampe, auch verstärkt bis 2'500 kg",
      "Erhöhte Säule für 2'800 oder 3'300 mm Wickelhöhe",
      "Zertifiziertes Wägekit unter dem Drehteller",
      "Schneidvorrichtung und Laser-Fotozelle",
      "Mechanischer Niederhalter",
      "Stretchfolie in Streifen schneiden, für belüftete Ladungen",
    ],
    note: "Technische Daten: Palette min. 600 × 600 mm und 500 mm hoch, Drehzahl bis 12 U/min, Folienbreite 500 mm, Folienstärke 12–25 µm (LLDPE), Schutzart IP54.",
  },
  {
    slug: "cyklobot",
    category: "wickeln",
    name: "Cyklobot",
    type: "Selbstfahrender Wickelroboter",
    image: "/cyklop/cyklobot.webp",
    summary:
      "Fährt selbstständig um die Palette und wickelt sie dort, wo sie steht. Für grosse, schwere oder unförmige Ladungen.",
    description: [
      "Der Cyklobot ist ein halbautomatischer, selbstfahrender Wickelroboter. Er umwickelt palettierte Ladungen mit Stretchfolie, indem er sich um die Palette bewegt. Ein Kontaktrad erkennt beim Berühren die Abmessungen der Ladung, eine Fotozelle am Vorreckschlitten die Palettenhöhe.",
      "Nach jedem Wickelzyklus kehrt er automatisch an dieselbe Ausgangsposition zurück. Zwei 100-Ah-Batterien mit je eigenem Ladegerät verlängern die Lebensdauer, das Batteriefach ist über einen Griff in Sekunden zugänglich.",
    ],
    plate: [
      { label: "Palettengrösse", value: "ab 600 × 600 mm, nach oben unbegrenzt" },
      { label: "Wickelhöhe", value: "2'200 mm, optional 2'700 mm" },
      { label: "Batterien", value: "2 × 100 Ah, je eigenes Ladegerät" },
      { label: "Folie", value: "500 mm, 12–25 µm" },
    ],
    features: [
      "Wickelt Paletten an jedem Ort, ohne Drehteller",
      "Kontaktrad erkennt die Abmessungen der Ladung",
      "Automatische Rückkehr zur Ausgangsposition nach jedem Zyklus",
      "Tablet und WLAN, 10 Programme, Alarmhistorie",
    ],
    models: [
      { name: "Cyklobot CFM", note: "Folienschlitten mit mechanischer Bremse" },
      { name: "Cyklobot CFE", note: "Folienschlitten mit elektromechanischer Bremse" },
      { name: "Cyklobot CPM1", note: "Mechanischer Vorreckschlitten" },
      { name: "Cyklobot CPM2", note: "Vorreckschlitten mit 2 Motoren" },
    ],
    options: [
      "Lithium-Batterien (LiFePO₄), 60 oder 120 Ah",
      "Grösseres Führungsrad Ø 600 mm für überstehende Produkte",
      "Erhöhte Säule für 2'700 mm Wickelhöhe",
      "Schneidvorrichtung und Laser-Fotozelle",
    ],
    note: "Technische Daten: Palette min. 500 mm hoch, max. 2'200 mm, Anschluss 230 V einphasig, Schutzart IP54, Stretchfolie LLDPE.",
  },

  /* ------------------------------------- Kartonverschliesser & -aufrichter */
  {
    slug: "kartonverschliesser-ct-303",
    category: "verschliessen",
    name: "Kartonverschliesser CT 302, 303, 403",
    type: "Halbautomatisch",
    image: "/cyklop/ct403.webp",
    summary:
      "Verschliessen Kartons oben und unten mit Klebeband. Seitenantrieb, Formateinstellung per Handrad, von jeder Person bedienbar.",
    description: [
      "Die halbautomatischen Kartonverschliesser der Serie CT verschliessen Kartons mit Papier- oder Kunststoffklebeband. Seitliche Antriebsriemen führen den Karton durch die Maschine, die Formate stellen Sie per Handrad ein.",
      "Kompakt gebaut und einfach zu bedienen, passen sie auch in kleinere Produktionen und lassen sich mit Rollenbahnen zu ganzen Packstationen erweitern.",
    ],
    plate: [
      { label: "Kartonbreite", value: "90–810 mm, je nach Modell" },
      { label: "Kartonhöhe", value: "40–810 mm, je nach Modell" },
      { label: "Kartonlänge", value: "ab 150 mm" },
      { label: "Klebeband", value: "50 mm Standard, 25–75 mm möglich" },
    ],
    features: [
      "Seitliche Antriebsriemen für sicheren Transport",
      "Formateinstellung per Handrad",
      "Kompakt, ideal für kleinere Produktionen",
      "Erweiterbar mit Rollenbahnen und Zubehör",
    ],
    modelColumns: { width: "Breite mm", height: "Höhe mm" },
    models: [
      { name: "CT 302 SD", note: "Nur Bodenverschluss", width: "100–510" },
      { name: "CT 302 SD 65", note: "Nur Bodenverschluss", width: "120–660" },
      { name: "CT 403 SD", width: "100–510", height: "100–510" },
      { name: "CT 403 SD 65", width: "120–660", height: "120–660" },
      { name: "CT 303 SD 80", note: "Für grosse Kartons", width: "120–810", height: "120–810" },
      { name: "CT 303 SD S", note: "Für kleine Kartons", width: "90–510", height: "40–510" },
      { name: "CT 303 SD INOX", note: "Edelstahl", width: "100–510", height: "100–510" },
      { name: "CT 303 TB", width: "140–510", height: "100–510" },
      { name: "CT 303 TB 65", width: "160–660", height: "100–660" },
    ],
    options: [
      "3-Klappen-Verschliesser",
      "Kartonhalteklinge",
      "Lenkrollen und höhenverstellbare Maschinenfüsse",
      "Signalisierung bei Klebebandriss oder -ende",
      "Rollenbahnen für Ein- und Auslauf",
    ],
  },
  {
    slug: "kartonverschliesser-ct-303-sdf",
    category: "verschliessen",
    name: "Kartonverschliesser CT 303 SDF",
    type: "Automatisch, manuelle Formateinstellung",
    image: "/cyklop/ct303sdf.webp",
    opaque: true,
    summary:
      "Faltet die oberen Klappen automatisch und verschliesst oben und unten. Mit Klebeband oder Heissleim.",
    description: [
      "Befüllte Kartons laufen mit gefalteten Bodenklappen und offenen oberen Klappen ein. Die Maschine schliesst die oberen Klappen automatisch und verschliesst den Karton, wahlweise oben und unten oder nur oben.",
      "Motorisierte Seitenriemen richten die Kartons exakt aus. Breite und Höhe stellen Sie einmal manuell ein, dann verschliesst die Maschine Hunderte Kartons pro Tag. Für besonders feste Verschlüsse gibt es Heissleim-Ausführungen.",
    ],
    plate: [
      { label: "Kartonbreite", value: "100–660 mm" },
      { label: "Kartonhöhe", value: "100–660 mm" },
      { label: "Kartonlänge", value: "220–800 mm" },
      { label: "Verschluss", value: "Klebeband oder Heissleim" },
    ],
    features: [
      "Obere Klappen werden automatisch gefaltet",
      "Oben und unten oder nur oben verschliessen",
      "Motorisierte Seitenriemen richten die Kartons aus",
      "Ausführungen in Edelstahl und mit Heissleim",
    ],
    modelColumns: { width: "Breite mm", height: "Höhe mm" },
    models: [
      { name: "CT 303 SDF", note: "Ober- und Bodenverschluss", width: "100–510", height: "100–510" },
      { name: "CT 303 SDF", note: "Nur Oberverschluss", width: "100–510", height: "100–510" },
      { name: "CT 303 SDF INOX", note: "Edelstahl", width: "100–510", height: "100–510" },
      { name: "CT 303 SDF G", width: "100–510", height: "100–510" },
      { name: "CT 303 SDF 65", width: "100–660", height: "120–660" },
      { name: "CT 303 SDF 65 INOX", note: "Edelstahl", width: "100–660", height: "120–660" },
      { name: "CT 303 SDF AS", width: "100–510", height: "100–510" },
      { name: "CT 303 SDF HM TB4 / TB6", note: "Heissleim, oben und unten", width: "100–510", height: "100–510" },
      { name: "CT 303 SDF HM T4 / T6", note: "Heissleim, nur oben", width: "100–660", height: "120–660" },
    ],
    options: [
      "Seitliche Schutzeinrichtungen am Auslauf für vollständige CE-Konformität",
      "Einlauf-Zentriervorrichtungen DCA50F und DCA65F",
    ],
    note: "Die Maschinen entsprechen CE-Kategorie IIB. Für die vollständige CE-Konformität sind Schutzeinrichtungen am Auslauf erforderlich, wir beraten Sie dazu.",
  },
  {
    slug: "kartonverschliesser-ct-305",
    category: "verschliessen",
    name: "Kartonverschliesser CT 305",
    type: "Selbstformatierend",
    image: "/cyklop/ct305sdrf.webp",
    opaque: true,
    summary:
      "Passen sich automatisch an wechselnde Kartongrössen an. Vom Arbeitsplatz mit Bediener bis zur vollautomatischen Inline-Maschine.",
    description: [
      "Die selbstformatierenden Kartonverschliesser CT 305 stellen sich automatisch auf jeden einlaufenden Karton ein. Die Ausführung TBR ist für die manuelle Zuführung durch einen Bediener gedacht, SDR und SDRF arbeiten inline mit automatischer Kartonzuführung.",
      "Die SDRF-Modelle falten zusätzlich die oberen Klappen und verschliessen oben und unten gleichzeitig, vollautomatisch und ohne Aufsicht. Die Evolution-Ausführungen schaffen bis zu 14 Kartons pro Minute.",
    ],
    plate: [
      { label: "Kartonbreite", value: "100–810 mm, je nach Modell" },
      { label: "Kartonhöhe", value: "100–810 mm, je nach Modell" },
      { label: "Leistung", value: "bis 14 Kartons/min (SDRF Evolution)" },
      { label: "Zuführung", value: "manuell oder inline" },
    ],
    features: [
      "Automatische Anpassung an wechselnde Kartongrössen",
      "Inline-Betrieb mit automatischer Kartonzuführung",
      "SDRF: faltet und verschliesst oben und unten vollautomatisch",
      "Für PP- und PVC-Klebeband 50 mm",
    ],
    modelColumns: { width: "Breite mm", height: "Höhe mm" },
    models: [
      { name: "CT 305 TBR", note: "Manuelle Zuführung", width: "140–510", height: "100–510" },
      { name: "CT 305 TBR 65", note: "Manuelle Zuführung", width: "165–660", height: "100–660" },
      { name: "CT 305 SDR", note: "Inline", width: "100–510", height: "100–510" },
      { name: "CT 305 SDR 65", note: "Inline", width: "120–660", height: "120–660" },
      { name: "CT 305 SDR 80", note: "Inline", width: "120–810", height: "120–810" },
      { name: "CT 305 SDRF", note: "Inline, 7 Kartons/min", width: "100–510", height: "120–510" },
      { name: "CT 305 SDRF 65", note: "Inline, 6 Kartons/min", width: "120–660", height: "120–660" },
      { name: "CT 305 SDRF Evolution", note: "Inline, 14 Kartons/min", width: "120–510", height: "120–510" },
      { name: "CT 305 SDRF 65 Evolution", note: "Inline, 11 Kartons/min", width: "120–660", height: "120–660" },
    ],
    options: [
      "Schutzeinrichtungen am Ein- und Auslauf gemäss CE-Normen",
      "Pneumatisch betätigte obere Andruckrollen",
      "Zentriervorrichtungen DCA50, DCA65 und DCA80",
      "Energiespar-Kit mit automatischem Start und Stopp der Transportbänder",
    ],
    note: "Die Maschinen entsprechen CE-Kategorie IIB. Für die vollständige CE-Konformität sind Schutzeinrichtungen am Ein- und Auslauf erforderlich, wir beraten Sie dazu.",
  },
  {
    slug: "kartonaufrichter-ct-3000",
    category: "verschliessen",
    name: "Kartonaufrichter CT 3000",
    type: "Automatisch",
    image: "/cyklop/ct3000.webp",
    opaque: true,
    summary:
      "Richten Kartons automatisch auf und verschliessen den Boden. Tausende Kartons pro Tag, integrierbar in die Packlinie.",
    description: [
      "Die automatischen Kartonaufrichter der Serie CT 3000 richten Kartons auf und falten sie vor dem Befüllen. Dank der Falttechnik stehen auch leichte Kartons perfekt.",
      "Am Ausgang wird der Boden mit Klebeband oder Heissleim verschlossen. Die kompakten Masse erlauben den Einsatz auch bei wenig Platz, die Kartongrösse stellen Sie einfach manuell um.",
    ],
    plate: [
      { label: "Kartonbreite", value: "100–650 mm, je nach Modell" },
      { label: "Kartonhöhe", value: "100–650 mm, je nach Modell" },
      { label: "Kartonlänge", value: "220–1'000 mm" },
      { label: "Garantie", value: "24 Monate ab Rechnungsdatum" },
    ],
    features: [
      "Richtet Kartons automatisch auf, Tausende pro Tag",
      "Bodenverschluss mit Klebeband oder Heissleim",
      "Integrierbar in automatische Packlinien",
      "Ausführungen in Edelstahl und mit integriertem Bodenverschliesser",
    ],
    modelColumns: { width: "Breite mm", height: "Höhe mm" },
    models: [
      { name: "CT 3000 S", note: "Integrierter Bodenverschliesser", width: "100–380", height: "100–500" },
      { name: "CT 3000", width: "100–500", height: "100–500" },
      { name: "CT 3000 INOX", note: "Edelstahl", width: "100–500", height: "100–500" },
      { name: "CT 3000 AS", width: "100–510", height: "100–510" },
      { name: "CT 3010", width: "100–500", height: "100–500" },
      { name: "CT 3020", width: "150–650", height: "220–650" },
      { name: "CT 3030", width: "150–650", height: "220–650" },
    ],
    options: [
      "Motorisiertes Kartonmagazin für 150 oder 220 Kartons",
      "Arbeitshöhe 650 bis 950 mm mit Schutzeinrichtungen gemäss CE",
      "Industrie 4.0 und Fernsteuereinheit",
      "Signalisierung bei Klebebandriss am unteren Klebekopf",
      "Kundenspezifische RAL-Farbe",
    ],
  },
  {
    slug: "kartonaufrichter-ct-300",
    category: "verschliessen",
    name: "Kartonaufrichter CT 300",
    type: "Halbautomatisch",
    image: "/cyklop/ct300.webp",
    opaque: true,
    summary:
      "Der Bediener faltet den Karton, die Maschine klappt die Bodenklappen ein. Schneller und ergonomischer aufrichten und befüllen.",
    description: [
      "Der halbautomatische Kartonaufrichter CT 300 hilft beim Aufrichten und Befüllen von Kartons. Der Bediener faltet den Karton und legt ihn auf die Maschine, die vorderen und hinteren Bodenklappen werden automatisch eingeklappt, danach die Längsklappen.",
      "So arbeitet Ihr Team schneller und ergonomischer, und auch die Serie CT 300 lässt sich in eine Packlinie integrieren.",
    ],
    plate: [
      { label: "Kartonbreite", value: "100–510 mm" },
      { label: "Kartonhöhe", value: "100–510 mm" },
      { label: "Kartonlänge", value: "150–950 mm, je nach Modell" },
      { label: "Garantie", value: "24 Monate ab Rechnungsdatum" },
    ],
    features: [
      "Bodenklappen werden automatisch eingeklappt",
      "Ergonomisches Aufrichten und Befüllen",
      "Integrierbar in die Packlinie",
      "Auch in Edelstahl erhältlich",
    ],
    modelColumns: { width: "Breite mm", height: "Höhe mm" },
    models: [
      { name: "CT 300", width: "100–510", height: "100–510" },
      { name: "CT 310", note: "Kartonlänge bis 950 mm", width: "100–510", height: "100–510" },
      { name: "CT 300P", width: "130–510", height: "100–510" },
      { name: "CT 310P", note: "Kartonlänge bis 800 mm", width: "130–510", height: "100–510" },
      { name: "CT 310P INOX", note: "Edelstahl", width: "130–510", height: "100–510" },
    ],
  },

  /* ---------------------------------------------------- Klebebandspender */
  {
    slug: "nassklebeband-spender",
    category: "kleben",
    name: "Lapomatic & Diamond",
    type: "Spender für Nassklebeband",
    image: "/cyklop/lapomatic.webp",
    gallery: [
      { src: "/cyklop/lapomatic.webp", alt: "Lapomatic 2.0, elektrischer Nassklebeband-Spender" },
      { src: "/cyklop/diamond.webp", alt: "Diamond, Nassklebeband-Spender für den Dauereinsatz" },
    ],
    summary:
      "Spenden und befeuchten Papierklebeband in exakter Länge. Manuell, elektrisch oder mit Akku.",
    description: [
      "Nassklebeband aus Papier verschliesst Kartons sicher und manipulationsgeschützt. Die Spender befeuchten das Band gleichmässig und schneiden es in der gewünschten Länge ab, vom manuellen B-6 bis zum elektronischen Lapomatic 2.0 für den Dauereinsatz.",
      "Der Diamond nimmt Rollen bis 300 mm Durchmesser auf und hat eine abnehmbare Tastatur, damit schwere Pakete direkt auf der Palette verschlossen werden können.",
    ],
    plate: [
      { label: "Klebeband", value: "Nassklebeband aus Papier" },
      { label: "Antrieb", value: "manuell, elektrisch oder Akku" },
      { label: "Rolle", value: "bis Ø 300 mm (Diamond)" },
      { label: "Lapomatic 2.0", value: "24-V-Technik, leise und sicher" },
    ],
    features: [
      "Einstellbare Andruckplatte für alle Nassklebebänder, ohne Verstopfen",
      "Motorisiertes Schneidsystem mit exakter Längenberechnung",
      "Variabler Wasserstand und grosse Befeuchtungsbürste",
      "Akku-Ausführung für den mobilen Einsatz",
    ],
    models: [
      { name: "B-6", note: "Manuell" },
      { name: "Lapomatic 2.0", note: "Elektrisch, für den Dauereinsatz" },
      { name: "Lapomatic Battery", note: "Akku, Ladegerät inklusive" },
      { name: "Lapomagic", note: "Elektrisch" },
      { name: "Lapomatic F", note: "Elektrisch" },
      { name: "Lapomatic 200 / 200F", note: "Elektrisch, für breite Bänder" },
      { name: "Diamond", note: "Rollen bis Ø 300 mm, abnehmbare Tastatur" },
    ],
    options: [
      "Fussschalter",
      "Transportwagen",
      "Externer Sensor zur Längenerkennung",
      "USB-C-Akku mit Ladegerät und Halterahmen",
    ],
  },
  {
    slug: "klebebandspender-uli",
    category: "kleben",
    name: "ULI, Ulimatic & Ulimagic",
    type: "Spender für selbstklebendes Band",
    image: "/cyklop/ulimatic.webp",
    summary:
      "Schneiden selbstklebendes Band automatisch in der eingestellten Länge. Für wiederkehrende Klebearbeiten in Serie.",
    description: [
      "Die halbautomatischen Klebebandspender der ULI-Familie schneiden selbstklebendes Band in exakt der Länge, die Sie brauchen. Das spart Band, Zeit und Nerven bei wiederkehrenden Packstücken.",
      "Der Ulimatic ist ein kompakter elektrischer Spender: Die Länge stellen Sie am Display ein, abgegeben wird mit 15 Metern pro Minute. Ideal für mittlere bis hohe Stückzahlen mit wiederkehrenden Massen.",
    ],
    plate: [
      { label: "Klebeband", value: "selbstklebend" },
      { label: "Länge", value: "am Display einstellbar (Ulimatic)" },
      { label: "Abgabe", value: "15 m/min (Ulimatic)" },
    ],
    features: [
      "Automatischer Schnitt in der eingestellten Länge",
      "Kompakt, passt auf jeden Packtisch",
      "Für mittlere bis grosse Packstücke mit wiederkehrenden Massen",
      "Weniger Bandverbrauch durch exakte Längen",
    ],
    models: [
      { name: "ULI", note: "Halbautomatisch" },
      { name: "Ulimatic", note: "Elektrisch, Länge per Display" },
      { name: "Ulimagic", note: "Halbautomatisch" },
    ],
  },
];

export const familiesBy = (id: CategoryId) => families.filter((f) => f.category === id);

/** Leitmaschine je Aufgabe: eröffnet die Kategorie im Katalog, gleiche Wahl wie im Hero */
export const flagships: Record<CategoryId, string> = {
  umreifen: "ampag-bridge",
  wickeln: "cyklobot",
  verschliessen: "kartonverschliesser-ct-303",
  kleben: "nassklebeband-spender",
};

/** Familien einer Kategorie, Leitmaschine zuerst */
export const familiesForCatalog = (id: CategoryId) => {
  const list = familiesBy(id);
  return [...list.filter((f) => f.slug === flagships[id]), ...list.filter((f) => f.slug !== flagships[id])];
};
export const findFamily = (slug: string) => families.find((f) => f.slug === slug);
export const modelCount = (id: CategoryId) =>
  familiesBy(id).reduce((n, f) => n + f.models.length, 0);

export const offerHref = (machine: string) =>
  `/kontakt/?anliegen=offerte&betreff=${encodeURIComponent(`Cyklop ${machine}`)}`;

/** Was Bastech zu jeder Cyklop-Maschine liefert */
export const serviceSteps = [
  {
    title: "Beratung vor Ort",
    text: "Wir schauen uns Ihre Packstücke, Mengen und Platzverhältnisse an und empfehlen die passende Maschine, ehrlich und ohne Überdimensionierung.",
  },
  {
    title: "Lieferung & Inbetriebnahme",
    text: "Wir liefern, stellen auf, schliessen an und stellen die Maschine auf Ihre Formate ein, bis sie im Betrieb läuft.",
  },
  {
    title: "Schulung im Betrieb",
    text: "Ihr Team lernt Bedienung, Formatwechsel und die tägliche Pflege direkt an der eigenen Maschine.",
  },
  {
    title: "Wartung & Ersatzteile",
    text: "Service, Reparaturen und Ersatzteile aus der Schweiz. Bei Stillstand erreichen Sie André und Danilo direkt.",
  },
];
