# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Seit 2026 stehen neue Cyklop-Maschinen vorne, der Service ist das Rückgrat (Entscheid des Kunden):

1. **Betriebe, die eine neue Verpackungsmaschine suchen** (Logistik-, Betriebs- und Produktionsleiter, Einkäufer). Sie wollen umreifen, Paletten wickeln, Kartons verschliessen oder Klebeband spenden. Job: die passende Cyklop-Maschine finden, verstehen, wer sie in der Schweiz liefert, in Betrieb nimmt und wartet, und eine Offerte anfordern.
2. **Betriebs- und Produktionsleiter, Techniker mit Störfall.** Eine Maschine steht, die Produktion wartet, gesucht wird vom Handy in der Werkhalle. Job: sofort einen Menschen erreichen, der die Maschine kennt und ehrlich sagt, ob und wie schnell sie wieder läuft.
3. **Industriebetriebe mit Automations-, Förder- und Verpackungsprojekten**, die über den Vertriebspartner Colangelo Industrial Solutions kommen. Job: Bastech als Umsetzungs-, Inbetriebnahme- und After-Sales-Partner in der Schweiz verstehen.
4. **Nebenrolle: Occasionen.** Einzelne geprüfte Gebrauchtmaschinen und Ersatzteile in einem kleinen Register; viele davon sind Fabrikate von Cyklop-Wettbewerbern und werden deshalb nicht beworben.

Gemeinsam: B2B, Deutschschweiz, technisch versiert, wenig Geduld für Marketingprosa, hohes Bedürfnis nach Verbindlichkeit und direktem Kontakt.

## Product Purpose

Bastech Betriebe AG (Mehlsecken LU, AG seit 2008, UID CHE-114.373.376) bietet technische Dienstleistung und Handel für die Industrie. Seit 2026 ist Bastech **Cyklop-Vertriebspartner Schweiz** (Titel ohne Exklusivitätsanspruch): Beratung, Verkauf, Lieferung, Inbetriebnahme, Schulung und Service von Cyklop-Umreifungsmaschinen, Palettenwicklern, Kartonverschliessern/-aufrichtern (Marchetti) und Klebebandspendern. Dazu Service und Revisionen, mechanische Reparaturen und Ersatzteile für alle Fabrikate, Neuentwicklungen und Sonderlösungen, Occasionen als kleines Register.

Die Website ersetzt eine veraltete WordPress-Seite. Sie soll Anfragen erzeugen (Anruf, Offerte, WhatsApp, Formular), das Cyklop-Sortiment zeigen und Bastech als seriösen, direkten Partner positionieren. Erfolg heisst: mehr qualifizierte Kontaktaufnahmen, gute Auffindbarkeit über Google (inkl. Google Business Profile) und ein Auftritt, der wie eine 10'000-Franken-Website wirkt.

## Positioning

Wer bei Bastech anruft, spricht direkt mit den zwei Menschen, die nachher an der Maschine stehen: Inhaber André Basler und Danilo Falzarano (Service & Technik). Kein Callcenter, keine Disposition, keine Ticketnummer. Dazu Fachwissen für Maschinen, für die es offiziell keinen Herstellersupport mehr gibt, ehrliche Empfehlungen (reparieren oder ersetzen) und geprüfte Occasionen mit transparenter Zustandsbeschreibung.

Zielgruppe ist die **allgemeine Schweizer Industrie**. Die grafische Industrie ist eine Kundengruppe unter mehreren (Verpackung, Logistik, Produktion, Automation), nicht der Kern und nicht die "Herkunft", die hervorgehoben werden soll.

## Operating Context

- Werkstatt in Mehlsecken LU (Kreuzmatte 1a, 6260); Vor-Ort-Einsätze in der ganzen Schweiz.
- Kunden kontaktieren typischerweise per Handy: Anruf, WhatsApp mit Foto/Video der Maschine oder des Typenschilds, seltener Formular.
- Zwei Ansprechpartner mit je eigener Handynummer: André Basler 079 388 67 68, Danilo Falzarano 079 919 17 29 (Zuordnung vom Kunden noch zu bestätigen).
- Partnerschaft mit Colangelo Industrial Solutions (Elvis Colangelo, Chiasso TI) für Industrieautomation, Robotik, Fördertechnik, Verpackungs- und End-of-Line-Systeme; Bastech übernimmt technische Unterstützung, Inbetriebnahme und After-Sales-Service.
- Hersteller, mit denen Bastech vertraut ist: Müller Martini, MBO, ATS-Tanner, Strapex, Mosca, Technotrans, Siemens, SEW Eurodrive, Baumer, Heidolph, Becker, Rietschle. Strapex, Mosca und ATS-Tanner sind Cyklop-Wettbewerber und erscheinen auf der Website nicht mehr als Marken.
- Cyklop-Sortiment und technische Daten stammen aus der internen Cyklop-Preisliste Schweiz 2026 und von cyklop.com. Die Preisliste selbst (Preise, Händlerrabatte) ist vertraulich und gehört nie ins Repository.

## Capabilities and Constraints

- Statische Website (Next.js, statischer Export), muss auf beliebigem Hosting laufen und an den Kunden übergebbar sein. Aktuell temporäre Vorschau auf GitHub Pages unter Unterpfad; Livegang später auf eigener Domain (bastechbetriebeag.ch) und Kunden-Accounts.
- Kontaktformular über Web3Forms; Access-Key beim Build als `NEXT_PUBLIC_WEB3FORMS_KEY`. Ohne Key öffnet das Formular das E-Mail-Programm mit der ausgefüllten Anfrage.
- Suchmaschinen sind gesperrt, bis `npm run build:live` (`NEXT_PUBLIC_ALLOW_INDEXING=true`) bewusst freigibt. Jede Seite trägt eine Content-Security-Policy mit Skript-Hashes (`scripts/csp.mjs`), Header-Vorlagen für Apache (`public/.htaccess`) und Cloudflare/Netlify (`public/_headers`).
- Regelbasierter Service-Assistent ohne KI-Backend (bewusst, damit die Seite statisch und kostenlos bleibt).
- **Cyklop-Preise werden nie publiziert:** überall "Preis auf Anfrage", Offerte passend zu Ausführung und Optionen.
- Occasionspreise in CHF (Beträge aus alter EUR-Liste übernommen, vom Kunden zu bestätigen).
- Kein Tracking, kein Cookie-Banner.
- **Bestätigte Zusagen**, die die Website verbindlich machen darf: Rückmeldung unter 24 Stunden; schweizweit im Einsatz; bei Stillstand auch ausserhalb der Bürozeiten telefonisch erreichbar.
- Offizielles OK von Cyklop zum Online-Stellen liegt seit 04.10.2026 vor.
- Offen: Bildrechte schriftlich festhalten, Exklusivität (nicht behaupten), ob Verbrauchsmaterial und weitere Produkte dazukommen, Adress-Diskrepanz (Website Mehlsecken vs. Handelsregister Beim Kreuz 21, Langnau b. Reiden), Rollenbezeichnung von Danilo, Erreichbarkeitszeiten im Detail, weitere echte Referenzberichte.

## Brand Commitments

- Name: Bastech Betriebe AG. Claim: "Technische Dienstleistung und Handel für die Industrie".
- Logo: blaues Signet (Kreis mit Pferdekopf und Schraubenschlüssel) plus Wortmarke, Vektordaten in `assets/bastech-logo.pdf`, freigestelltes Signet in `public/images/logo-mark.png`. Markenblau aus dem Logo ist bindend.
- Sprache: Deutsch (Schweiz), "ss" statt "ß", CHF-Notation `CHF 3'500.–`. Keine Gedankenstriche in Fliesstexten (ausdrücklicher Wunsch), keine Emojis, keine KI-Floskeln.
- Voice: direkt, handfest, ehrlich, technisch fundiert. Kein Marketing-Pathos.
- Authentizität ist zentral: Nichts darf KI-generiert wirken. Echte Menschen (Porträts von André, Danilo, Elvis), echte Maschinenfotos, echte Herstellerlogos.

## Evidence on Hand

- Porträts: `public/images/team-inhaber.webp` (André Basler), `team-danilo.webp` (Danilo Falzarano), `team-elvis.webp` (Elvis Colangelo), Avatare `avatar-andre.webp`, `avatar-danilo.webp`.
- Maschinenfotos aus dem eigenen Bestand: `public/images/maschine-*.webp`.
- Cyklop-Produktfotos (freigestellt, von shop.cyklop.com) und Cyklop-Logos in `public/cyklop/`; Online-Stellen von Cyklop freigegeben (04.10.2026), Bildrechte schriftlich festhalten.
- Herstellerlogos in `public/logos/` (von Herstellern bzw. Wikimedia bezogen), nur noch Fabrikate ohne Konkurrenz zu Cyklop.
- Ein echtes Testimonial: Patrick Näther, Leiter Technischer Support, Swissprinters AG, Zofingen, wörtlich von der bisherigen Website zitiert (Auszug mit […]).
- Occasions- und Ersatzteilliste in `lib/machines.ts` (aus alter Produktliste).
- Partnerprofil Elvis Colangelo (Text vom Kunden geliefert).
- **Nicht vorhanden, nicht erfinden:** weitere Kundenreferenzen oder Fallberichte, Werkstattfotos, Zertifikate, Google-Bewertungen, Herkunftsangaben zu Cyklop über "seit 1912" hinaus.

## Product Principles

1. **Anruf und Offerte sind die Conversion.** Zwei benannte Handynummern sind auf jeder Seite einen Daumendruck entfernt, "Offerte anfordern" führt mit vorausgefüllter Maschine ins Formular; WhatsApp ist der dritte Weg.
2. **Preis auf Anfrage, immer.** Keine Preise, Rabatte oder Listenwerte von Cyklop auf der Website oder im Code.
3. **Menschen vor Maschinen.** André und Danilo sind das Produkt: sichtbar, benannt, mit Gesicht, überall wo Vertrauen entscheidet.
4. **Ehrlich statt vollmundig.** Nur belegbare Zusagen, nur echte Referenzen, Zustandsbeschreibungen statt Verkaufsprosa.
5. **Ganze Industrie, keine Nische.** Formulierungen, Beispiele und Metadaten sprechen Produktions-, Verpackungs-, Logistik- und Automationsbetriebe gleichermassen an.
6. **Übergebbar und wartbar.** Inhalte zentral gepflegt (`lib/site.ts`, `lib/cyklop.ts`, `lib/machines.ts`), statisch, ohne laufende Kosten, damit der Kunde die Seite selbst betreiben kann.

## Accessibility & Inclusion

Nutzung häufig mobil in Werkhallen: grosse Touch-Ziele, kontrastreiche Typografie, Inhalte nie von Animationen abhängig (Reduced-Motion und Hintergrund-Tab-Fallbacks), Formularfelder mit Labels, semantisches HTML.
