---
name: Bastech Betriebe AG
description: Werkstatt-Visitenkarte für Cyklop-Verpackungsmaschinen und Maschinenservice, handfest, verbindlich, präzise
colors:
  bastech-blau: "oklch(45% 0.088 253)"
  nachtblau: "oklch(29% 0.058 255)"
  himmelblau: "oklch(80% 0.05 250)"
  blauton: "oklch(93.5% 0.018 250)"
  stahlgrau: "oklch(23% 0.025 255)"
  stahlgrau-weich: "oklch(42% 0.02 255)"
  linie: "oklch(89% 0.008 250)"
  papier: "oklch(98.6% 0.002 247)"
  fläche: "oklch(96.2% 0.005 247)"
  weiss-auf-blau: "oklch(98% 0.005 250)"
  bühnenweiss: "#ffffff"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 122"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 122"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 112"
  plate-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 700
    lineHeight: 1.25
    fontVariation: "'wdth' 112"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "normal"
  numeric:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.375
    fontFeature: "'tnum'"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
  section-sm: "64px"
  section: "80px"
  section-lg: "96px"
components:
  button-primary:
    backgroundColor: "{colors.bastech-blau}"
    textColor: "{colors.weiss-auf-blau}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.nachtblau}"
    textColor: "{colors.weiss-auf-blau}"
  button-inverse:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.nachtblau}"
    rounded: "{rounded.sm}"
    padding: "14px 20px"
  button-ghost:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.stahlgrau}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  button-ghost-hover:
    textColor: "{colors.bastech-blau}"
  chip:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.stahlgrau}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  chip-hover:
    textColor: "{colors.bastech-blau}"
  task-tab:
    textColor: "{colors.stahlgrau-weich}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "10px 4px"
  task-tab-active:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.nachtblau}"
  category-nav-link:
    textColor: "{colors.stahlgrau-weich}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
  category-nav-link-active:
    backgroundColor: "{colors.blauton}"
    textColor: "{colors.nachtblau}"
  model-tag:
    backgroundColor: "{colors.fläche}"
    textColor: "{colors.stahlgrau}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 8px"
  stage:
    backgroundColor: "{colors.bühnenweiss}"
  typenschild:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.stahlgrau}"
    rounded: "{rounded.sm}"
    padding: "16px 20px"
  typenschild-compact:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.stahlgrau}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  product-card:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.stahlgrau}"
    rounded: "{rounded.md}"
    padding: "20px"
  input:
    backgroundColor: "{colors.bühnenweiss}"
    textColor: "{colors.stahlgrau}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
  band-dark:
    backgroundColor: "{colors.nachtblau}"
    textColor: "{colors.weiss-auf-blau}"
    padding: "64px 20px"
---

# Design System: Bastech Betriebe AG

## Overview

**Creative North Star: "Die Werkstatt-Visitenkarte"**

Das System verhält sich wie ein sauber gefrästes Typenschild an einer Maschine: eine Grundfarbe, eine Schrift, keine Verzierung, und alles, was darauf steht, ist überprüfbar. Der Auftritt eines Zwei-Personen-Betriebs, der Cyklop-Verpackungsmaschinen liefert und Industrieanlagen am Laufen hält, muss handfest wirken, nicht wie ein Software-Startup. Titel tragen Gewicht und Breite statt Eleganz, Kennwerte laufen tabellarisch wie auf dem Schild an der Maschine, und die beiden Menschen (André, Danilo) stehen mit Name und Nummer überall dort, wo eine Anfrage entstehen kann.

Die Welt hat zwei Materialien. Das erste ist das Nachtblau-Feld: Hero, Katalog-Einstieg, Service-Versprechen, Abschluss-Band, Footer. Das zweite ist der helle Prüfstand: eine weisse Bühne mit Flächen-Boden, auf der echte, freigestellte Cyklop-Maschinen in Echtfarbe stehen, und darunter das Typenschild mit Linienrahmen und tabellarischen Werten. Bühne und Typenschild kehren an jeder Stelle wieder, an der eine Maschine gezeigt wird: im Hero, in den Sortiments-Kacheln, auf jeder Katalogkarte und auf den Detailseiten. Farblich bleibt alles in einer Blaufamilie aus dem Logo, umgeben von kühl getönten Neutralen.

Dichte: mittel. Grosszügige Sektionsabstände, Inhalte kompakt gesetzt. Gleichrangige Texte (Leistungen, Occasionen-Register) stehen als Listen mit Trennlinien; Karten sind der Ware vorbehalten, also Maschinenfamilien und Sortiments-Kacheln. Bewegung ist bewusst knapp: ein orchestrierter Moment (der Bühnenwechsel im Hero), ansonsten scroll-gekoppelte CSS-Reveals und ein langsames Umriss-Textband. Kein Inhalt hängt an JavaScript, um sichtbar zu sein.

**Key Characteristics:**
- Eine Schriftfamilie (Archivo Variable), Kontrast über die Breitenachse statt über Schriftmischung
- Eine Markenfarbe in drei Rollen: Nachtblau-Flächen, Bastech-Blau-Aktionen, Himmelblau-Akzent auf dunklem Grund
- Maschinen in Echtfarbe auf der hellen Prüfstand-Bühne, technische Daten auf dem Typenschild
- Kühl getönte Neutrale, kein Cremeton, kein reines Schwarz
- Flache Flächen, Schatten nur als Reaktion oder für Elemente, die über einem Feld schweben
- Saubere Linien-Icons (Feather-Stil), keine Unicode-Pfeile, keine Emojis
- Keine Gedankenstriche im Fliesstext, Schweizer Schreibweise (ss, `CHF 3'500.–`, `2'700 mm`)

## Colors

Eine Blaufamilie aus dem Logo, umgeben von kühl getönten Neutralen; die Sättigung sitzt in Flächen und Aktionen, nie in Text-Dekor.

### Primary
- **Bastech-Blau** (≈ #2f5785): Die Aktionsfarbe. Primäre Buttons, Textlinks („Zur Maschine", „Details", „Ganzes Sortiment"), Kategorie-Untertitel in den Sortiments-Kacheln, Prozess-Nummern mit 2px-Oberlinie, Standardbogen in der Bogen-Matrix, Fokusring, Nav-Underline. Aus dem Signet abgeleitet und bindend.
- **Nachtblau** (≈ #162c48): Die Markenfläche. Hero, Katalog-Einstieg, Service-Versprechen im Katalog, Abschluss-Band, Footer, Assistenten-Kopf. Auch Hover des primären Buttons, aktiver Aufgaben-Tab und Text auf Blauton.
- **Himmelblau** (≈ #a6c1dd): Der Akzent auf dunklem Grund. Zweiter Satzteil der Hero-Headline („ohne Stillstand."), Prozess-Nummern und Oberlinien auf Nachtblau. Nie auf hellem Grund.
- **Blauton** (≈ #e1ebf5): Getönte Fläche für Auswahlzustände und Hervorhebungen: aktiver Eintrag der Kategorieleiste, verfügbare Bogengrössen, Erfolgsmeldungen. Darauf steht Nachtblau.

### Neutral
- **Stahlgrau** (≈ #151e29): Fliesstext, Titel, Typenschild-Werte. Kein reines Schwarz.
- **Stahlgrau weich** (≈ #464e58): Sekundärtext, Typenschild-Bezeichnungen (dt), inaktive Tabs, Rollen. Dunkel genug für 4.5:1 auf Papier.
- **Linie** (≈ #d7dbe0): Trennlinien, Rahmen von Karten, Typenschild, Inputs, Ghost-Buttons und Modell-Tags; auch die Linien des Planblatt-Rasters.
- **Papier** (≈ #f9fafc): Seitenhintergrund, Header, Kategorieleiste.
- **Fläche** (≈ #f0f3f6): Wechselnde Sektionshintergründe, Boden der Prüfstand-Bühne, Tab-Leiste im Hero, Modell-Tags, Bild-Platzhalter, Kartenraster.
- **Bühnenweiss** (#ffffff): Bühne, Typenschild, Karten, Inputs, Inverse-Buttons. Reines Weiss ist hier gewollt: es hebt Ware und Daten von Papier und Fläche ab.
- **Weiss auf Blau** (≈ #f6f9fc): Text auf Nachtblau; Alpha-Stufen 80/75/65/30/15 für Lead, Sekundärtext, Spaltentitel, Ghost-Rahmen und Trennlinien.

### Named Rules
**Die Eine-Familie-Regel.** Es gibt genau eine Buntfarbe. Jede neue Fläche und jeder Zustand wird aus Bastech-Blau, Nachtblau, Himmelblau oder Blauton gebaut, oder aus dem Neutralraster. Fremdfarben stehen nur in den Produktfotos selbst und in Formular-Feedback (Rot für Fehler).

**Die Fläche-trägt-Regel.** Sättigung sitzt in grossen Flächen (Hero, Bänder, Footer) und in Aktionen. Sie sitzt nie in weichen Verläufen, Textverläufen, farbigen Seitenstreifen oder Glas-Effekten. Hart gestoppte Bänder (Bühnenboden) und 1px-Rasterlinien sind Flächen, keine Verläufe.

## Typography

**Display Font:** Archivo Variable (mit system-ui, sans-serif), Breitenachse `wdth` 122 %
**Body Font:** Archivo Variable, normalbreit
**Label/Numeric:** Archivo Variable mit tabellarischen Ziffern (`tabular-nums`)

**Character:** Eine Familie, deren Persönlichkeit aus der Breitenachse kommt: Titel breit und schwer wie eine gefräste Beschriftung, Fliesstext normalbreit und ruhig, Kennwerte tabellarisch wie auf einem Typenschild. `bold` ist global auf 600 gesetzt, damit Auszeichnungen präzise statt marktschreierisch wirken. h1 bis h3 trennen automatisch (`hyphens: auto`), damit Komposita wie „Verpackungsmaschinen" in breiter Schrift auf dem Handy nicht überlaufen.

### Hierarchy
- **Display** (800, clamp 3–4.5rem, 1.02, `wdth` 122, −0.01em): Hero-Headline, max. 13ch. Katalog- und Detail-H1 im selben Stil auf 2.25–3.75rem.
- **Headline** (800, 1.875–2.25rem, 1.02, `wdth` 122): Sektionstitel (h2), 16–24ch, `text-wrap: balance`. Die Aufgaben-Verben in den Sortiments-Kacheln (Umreifen, Wickeln, ...) stehen in derselben Stufe.
- **Title** (700, 1.125–1.25rem, 1.25, `wdth` 112): Kartentitel (h3), Prozessschritte, Personennamen; Leitmaschinen-Karte auf 1.5–1.875rem.
- **Typenschild-Titel** (700, 17px, `wdth` 112): Modellname auf dem Typenschild, Bild-Index-Einträge, Register-Einträge.
- **Body** (400, 15–17px, 1.65): Fliesstext, maximal 52–64ch. Sekundärtext in Stahlgrau weich.
- **Label** (600, 12–14px): Tabs, Kategorieleiste, Button-Beschriftung, Rollen, Bezeichnungen. Uppercase mit `tracking-wider` nur für Footer-Spaltentitel und Kontaktdaten-Bezeichnungen (Telefon, E-Mail, Adresse), nie als Sektionsauftakt.
- **Numeric** (600–700, 13–16px, tabellarisch): Typenschild-Werte, Telefonnummern, Bogenmasse, Prozess-Nummern.

### Named Rules
**Die Breiten-Regel.** Hierarchie entsteht durch Breite und Gewicht der Archivo, nie durch eine zweite Schriftfamilie. Monospace oder Serife verlässt das System.

**Die Ziffern-Regel.** Alles, was gemessen, gezählt oder gewählt wird (Kennwerte, Telefon, CHF, mm), steht tabellarisch und mindestens 600 schwer, lesbar auf dem Handy in der Werkhalle.

## Layout

Zentrierter Container mit 1320px Maximalbreite, 20px (mobil) bzw. 32px (ab sm) Aussenabstand. Header fixiert, 80px hoch, voll deckend in Papier ohne Backdrop-Blur. Sektionen wechseln zwischen Papier und Fläche, getrennt durch Linie; vertikaler Rhythmus 80–96px auf der Startseite, 64–80px im Katalog.

Layout-Grammatik: asymmetrische Zwei-Spalten-Grids (1.05fr/1fr im Hero, 1.1fr/1fr auf Detailseiten, 1.2fr/1fr im Katalog-Einstieg) statt symmetrischer Hälften. Gleichrangige Texte als Listen mit Trennlinien, Ware als Karten. Vier Spalten für Prozessschritte und den Bild-Index, drei Spalten für Familienkarten.

Wiederkehrende Kompositionen:
- **Hero als Feld mit Bühne:** links Display-H1, Lead, Kontakt-Buttons, Cyklop-Lockup und Avatare; rechts die Bühne mit Aufgaben-Schalter, die auf Desktop 128px in die folgende Papier-Sektion hineinragt. Unter 1024px: H1, Cyklop-Lockup, Bühne, dann Lead, CTA und Avatare. Unter 640px keine Telefon-Buttons im Hero; die fixe Aktionsleiste trägt sie.
- **Ungleiches Bento:** drei Spalten, zwei Zeilen; eine Kachel quer über zwei Spalten mit Bühne rechts (46 %), eine Kachel zwei Zeilen hoch, zwei Einzelkacheln. Bühnen sitzen am unteren Kachelrand.
- **Leitmaschinen-Rhythmus:** jede Katalog-Kategorie öffnet mit ihrer Leitmaschine als breiter Querkarte (volle Zeile oder zwei Spalten, je nachdem, ob der Rest in Dreierreihen aufgeht), danach Familienkarten in drei Spalten. Kategorien wechseln Papier und Fläche.
- **Detailseite:** Bühne (1:1) links, ab lg klebend unter dem Header; rechts H1, Typenschild, Aktionen, Beschreibung.

Responsive: unter `lg` (1024px) fällt jedes Grid auf eine Spalte; unter `sm` (640px) werden Zwei-Spalten-Raster gestapelt. Mobil kommt eine fixierte Aktionsleiste unten hinzu, der Assistent sitzt darüber. Touch-Ziele mindestens 44px.

## Elevation & Depth

Das System ist flach. Tiefe entsteht über Flächenwechsel (Papier/Fläche/Nachtblau), Linien und den hellen Prüfstand auf dunklem Feld. Schatten erscheinen nur als Reaktion oder für Elemente, die tatsächlich über einer Fläche schweben. Die Maschinen selbst werfen einen weichen Schatten aus ihrer Alpha-Maske (Drop-Shadow), damit sie auf dem Bühnenboden stehen.

### Shadow Vocabulary
- **Karten-Hover** (`0 8px 24px -12px rgba(20,40,70,0.25)`): Familienkarten und Sortiments-Kacheln bei Hover, zusammen mit Rahmen Bastech-Blau/40.
- **Karten-Hover auf Nachtblau** (`0 8px 24px -12px rgba(5,15,35,0.6)`): Bild-Index-Karten im Katalog-Einstieg.
- **Bühne im Feld** (`0 32px 80px -32px rgba(5,15,35,0.8)`): Einmalig unter der Hero-Bühne, die aus dem Nachtblau-Feld tritt.
- **Maschinen-Schatten** (`drop-shadow(0 22px 18px rgba(15,30,50,0.16))`): Freigestellte Produktfotos auf der Bühne.
- **Aktiver Tab** (`0 1px 3px rgba(15,30,50,0.12)`): Der gewählte Tab hebt sich aus der Flächen-Leiste.
- **Schwebend** (`0 24px 64px -24px rgba(15,30,50,0.45)`): Assistenten-Panel; Assistenten-Button `0 8px 24px -8px rgba(15,30,50,0.5)`.
- **Header-Scroll** (`0 1px 8px rgba(15,30,50,0.06)`): Nur nach dem ersten Scroll.

### Named Rules
**Die Reaktions-Regel.** Ruhezustand ist flach. Ein Schatten braucht einen Grund: Hover, Auswahl, Schweben über einem Feld, oder eine Maschine, die auf dem Bühnenboden steht. Kein Schatten auf Sektionen, Bändern, Buttons, Inputs oder dem Typenschild.

## Shapes

Kleine, konsequente Radien: 4px für Modell-Tags, 6px für Buttons, Tabs, Inputs und das Typenschild, 8px für Bühnen, Karten, Kacheln und Bilder. Vollrund nur für Chips, Avatare und den Assistenten-Button. Nichts über 8px. Rahmen sind 1px Linie. Die Bühne schneidet mit `overflow: hidden` und trägt einen hart gestoppten Boden in Fläche ab 74 % Höhe; Fotos stehen `object-contain` und `object-bottom` darauf. Fotos mit eigenem weissem Hintergrund verschwinden per `mix-blend-mode: multiply` in der Bühne und verzichten auf den Drop-Shadow. Das Planblatt-Raster (48px, 1px Linie auf Fläche) dient als Hintergrund für Platzhalter. Die Assistenten-Sprechblasen brechen eine Ecke auf 2px.

## Components

### Buttons
Tastbar und ruhig: kein Glow, kein Verlauf, Rückmeldung über Farbe und minimalen Druck.
- **Shape:** Leicht gerundet (6px), Padding 16px/28px, Label 600 in 15–16px.
- **Primary:** Bastech-Blau mit Weiss auf Blau; Hover Nachtblau. „Anfrage senden", „Offerte anfordern" auf hellem Grund, „Karte laden".
- **Inverse (auf Nachtblau):** Weiss mit Nachtblau-Text; die zwei Telefon-Buttons im Hero und im Abschluss-Band. Zweizeilig: „André · Inhaber" in Bastech-Blau 12px 600, darunter Nummer tabellarisch 16px 700, links Telefon-Icon.
- **Ghost:** Weiss mit Linie-Rahmen; Hover Rahmen und Text Bastech-Blau. Auf hellem Grund als Telefon-Button der Detailseite. Auf Nachtblau: transparent mit Rahmen Weiss/30, Hover /70.
- **Press:** Alle klickbaren Elemente mit `.pressable`: `scale(0.97)` bei `:active`, 160ms starkes Ease-out; Farb- und Rahmenübergänge 200ms.
- **Focus:** 2px Bastech-Blau-Outline mit 2px Offset (`:focus-visible`).

### Chips
- **Style:** Weiss, Linie-Rahmen, Vollrund, 13–14px 600, Padding 6px/14px.
- **State:** Hover Rahmen und Text Bastech-Blau. Für Leistungs-Sprungmarken, Assistenten-Themen und Kompetenzen; nicht für Status.

### Modell-Tags
Kleine, technische Etiketten für Modellnamen in den Sortiments-Kacheln: Fläche mit 1px Linie, 4px Radius, 13px 600 tabellarisch, Padding 2px/8px. Keine Interaktion.

### Cards / Containers
- **Corner Style:** 8px.
- **Background:** Weiss; oben (oder bei Querkarten links) die Prüfstand-Bühne in 4:3.
- **Shadow Strategy:** Flach mit Linie-Rahmen; Karten-Hover-Schatten und Rahmen Bastech-Blau/40 nur bei Hover.
- **Internal Padding:** 20px (Familienkarte), 24px (Sortiments-Kachel), 32px ab lg (Leitmaschine).
- **Familienkarte:** Titel, Typ in Stahlgrau weich, Kurztext, unten ein kompaktes Typenschild. Die ganze Karte ist ein Link (Overlay-Link auf dem Titel). Leitmaschine: quer, mit vollem Typenschild.
- **Sortiments-Kachel:** Aufgaben-Verb in Headline-Stufe, Kategorie in Bastech-Blau, Lead, Modell-Tags, „… ansehen" mit Pfeil, Bühne am unteren Rand.

### Inputs / Fields
- **Style:** Weiss, 1px Linie, 6px Radius, Padding 12px/16px, 15px Text; Label 14px 600 oberhalb, Abstand 8px.
- **Focus:** Rahmen wechselt auf Bastech-Blau.
- **Error:** Rote Meldungsfläche (einzige Fremdfarbe), Erfolg als Blauton-Fläche mit Nachtblau-Titel.

### Navigation
- **Desktop:** Fixer Papier-Header, Signet plus Wortmarke 17px 700 und Untertitel 11px. Links 15px 500 in Stahlgrau; aktiver Link Bastech-Blau mit 2px Unterstrich, inaktive mit von links wachsendem Unterstrich Bastech-Blau/75 (nur `hover: hover`). Rechts zwei Kontaktzeilen und primärer Button.
- **Kategorieleiste (Katalog):** Klebt unter dem Header (top 80px), Papier mit Linie unten, horizontal scrollbar ohne Scrollbar. Einträge 14px 600, 6px Radius; aktiv per Scrollspy in Blauton mit Nachtblau, sonst Stahlgrau weich. Ohne JS eine normale Sprungnavigation.
- **Mobile:** Burger wird zum X, Overlay in Papier, Menüpunkte 24px 600 mit Linie, beide Kontakte und primärer Button. Ohne Einblend-Animation.
- **Mobile Aktionsleiste:** Fix unten, weiss, Linie oben, vier Spalten mit Icon 18px und Label 12px 600 in Bastech-Blau, `safe-area-inset-bottom`.

### Prüfstand-Bühne (Signatur)
Weisse Fläche mit Flächen-Boden ab 74 %, darauf das freigestellte Produktfoto in Echtfarbe, unten bündig, mit 7–12 % Innenabstand und weichem Maschinen-Schatten. Formate: 4:3 auf Karten und Kacheln, 3:2 ab lg im Hero, 1:1 auf Detailseiten, quer und mindestens 400px hoch bei der Leitmaschine. Jede Maschine im System steht auf dieser Bühne.

### Typenschild (Signatur)
Die technische Datenplatte: Weiss, 1px Linie, 6px Radius. Oben Modellname (17px 700, `wdth` 112) und Typ (13px Stahlgrau weich), dann Linie, dann Kennwerte als zweispaltige Liste (Bezeichnung 13px Stahlgrau weich, Wert 13–14px 600 tabellarisch, Spaltenabstand 16–20px), dann Linie und Fusszeile mit „Preis auf Anfrage" links und Link mit Pfeil rechts. Das Schild ist allein durch Linienrahmen und tabellarische Werte definiert, ohne Eckpunkte, Nieten oder Prägung. Voll (16px/20px) im Hero, bei der Leitmaschine und auf Detailseiten; kompakt (12px/16px, zwei Kennwerte) auf jeder Familienkarte. Die Bogen-Matrix der Detailseite steht im selben Rahmen.

### Aufgaben-Schalter (Signatur)
Vier Tabs (Umreifen, Wickeln, Verschliessen, Kleben) in einer Flächen-Leiste über der Hero-Bühne, 2 Spalten mobil, 4 ab sm. Aktiver Tab weiss mit Nachtblau und leichtem Schatten. Pfeiltasten wechseln (Roving Tabindex). Der Wechsel ist die eine orchestrierte Bewegung des Systems: Die Maschine blendet über (Deckkraft, Blur 10px, Skalierung 0.97, 500ms starkes Ease-out), gleichzeitig steigen die Typenschild-Werte ein (Deckkraft und 4px, 380ms). Animiert wird erst nach dem ersten Wechsel durch den Nutzer, nie beim Laden. Alle Bilder liegen übereinander, ohne JS bleibt die erste Maschine sichtbar.

### Kinetisches Textband (Signatur)
Umriss-Typo in Archivo 800 `wdth` 125, uppercase, clamp 3–5.5rem, transparent mit 1.5px Kontur in Bastech-Blau/38, läuft 70s linear zwischen Sektionen („Umreifen · Wickeln · Verschliessen · Kleben · Service"). Dekorativ, `aria-hidden`, statisch bei Reduced Motion.

### Nachtblau-Band (Signatur)
Vollflächen in Nachtblau: Hero, Katalog-Einstieg mit Bild-Index der Kategorien (weisse Karten mit Bühne und Modellzahl), Service-Versprechen mit Himmelblau-Nummern, Abschluss-Band mit beiden Telefon-Buttons und den zwei Porträts in 4:5. Titel weiss, Lead Weiss/80, Sekundärtext Weiss/75.

### Herstellerband
Nur auf Leistungen, beschriftet „Service für alle gängigen Fabrikate, zum Beispiel": endlos laufendes Band echter Herstellerlogos in Graustufen mit 60 % Deckung, Hover farbig; 46s linear, pausiert bei Hover, seitlich maskiert, statisch bei Reduced Motion. Gehört nicht auf die Startseite.

### Karten-Platzhalter
Zwei-Klick-Karte: Vor dem Laden steht auf dem Planblatt-Raster eine weisse Karte (8px, Linie, schwebender Schatten `0 8px 24px -16px rgba(15,30,50,0.25)`) mit Ortsname, Datenschutzhinweis und primärem Button „Karte laden". Erst danach wird OpenStreetMap geladen.

### Service-Assistent
Schwebender Bastech-Blau-Button (56px, vollrund) unten rechts, erscheint erst nach 240px Scroll. Panel 380px, 8px Radius, Nachtblau-Kopf, Flächen-Sprechblasen für den Bot, Bastech-Blau für Nutzer, Chips als Themen.

### Motion
Scroll-Reveals sind reines CSS (`animation-timeline: view()`): Deckkraft 0 auf 1 und 24px nach oben, starkes Ease-out, gestaffelt um 8 % der Scroll-Strecke pro Element (max. 4 Stufen), fertig bei 60 % Sichtbarkeit. Bilder öffnen sich per Clip-Path von unten. Alles nur unter `@supports (animation-timeline: view())` und `prefers-reduced-motion: no-preference`; der Ausgangszustand ist immer sichtbar.

## Do's and Don'ts

### Do:
- **Do** jede neue Fläche aus Papier, Fläche oder Nachtblau bauen und mit 1px Linie trennen; Sektionsabstand 64–96px.
- **Do** Titel in Archivo 800 mit `wdth` 122 setzen, Fliesstext in 400 normalbreit, Kennwerte tabellarisch und mindestens 600.
- **Do** jede Maschine auf die Prüfstand-Bühne stellen (Echtfarbe, freigestellt, unten bündig) und ihre Daten auf ein Typenschild setzen; Preis immer „Preis auf Anfrage".
- **Do** beide Ansprechpartner mit Name, Rolle und Nummer zeigen, wo eine Kontaktaufnahme möglich ist (Hero ab 640px, Abschluss-Band, Detailseite, Kontakt, Footer, mobile Leiste, Assistent).
- **Do** Feather-Linien-Icons aus `components/Icons.tsx` verwenden (Strichstärke 1.8–2), 14–20px, Farbe erbt vom Text.
- **Do** Reveals rein in CSS mit Scroll-Timeline bauen, Ausgangszustand sichtbar, hinter `@supports` und Reduced Motion.
- **Do** Bewegung mit Bedeutung auf einen orchestrierten Moment pro Seite beschränken und erst nach einer Nutzeraktion auslösen.
- **Do** Schweizer Schreibweise: ss statt ß, `CHF 3'500.–`, `2'700 mm`, Kommas und Punkte statt Gedankenstriche.

### Don't:
- **Don't** eine zweite Schriftfamilie, Monospace-Zahlen oder Uppercase-Tracking-Kicker über Sektionen einführen.
- **Don't** weiche Verläufe, Textverläufe, Glas-Effekte, farbige Seitenstreifen oder Neon-Glows verwenden.
- **Don't** das Typenschild dekorieren (Eckpunkte, Nieten, Prägung, Metallstruktur); Linienrahmen und tabellarische Werte genügen.
- **Don't** Katalogware als Stimmungsfoto, im Duotone oder vor Lagerhallen-Stockbildern zeigen; jede angebotene Maschine steht in Echtfarbe auf der Bühne. Werkstattfotos (revidierte Anlagen, Porträts) bleiben echte Fotos im Bildrahmen.
- **Don't** Unicode-Pfeile („→"), Emojis oder Ping-Punkte als Symbole setzen.
- **Don't** Radien über 8px; Vollrund nur für Chips, Avatare und den Assistenten-Button.
- **Don't** Backdrop-Blur auf dem fixen Header und keine Inhalte, deren Sichtbarkeit von JavaScript oder Timern abhängt.
- **Don't** Schatten im Ruhezustand auf Sektionen, Bändern, Buttons, Inputs oder dem Typenschild.
- **Don't** Referenzen, Bewertungen, Zertifikate oder Kundenzahlen darstellen, die nicht in PRODUCT.md als vorhanden geführt sind.
