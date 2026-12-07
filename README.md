# Bastech Betriebe AG: Website

Moderne, mehrseitige Website für die Bastech Betriebe AG (Mehlsecken LU).
Gebaut mit **Next.js 16 und Tailwind CSS 4**, statisch exportiert: läuft damit
auf jedem Hosting (Hostpoint, Infomaniak, Webland, Cloudflare Pages, Netlify …).

## Befehle

```bash
npm install         # Abhängigkeiten installieren
npm run dev         # Entwicklung: http://localhost:3000
npm run build       # Statischer Export nach ./out (für Suchmaschinen gesperrt)
npm run build:live  # Export für den Livegang, indexierbar
npm run deploy      # Vorschau auf GitHub Pages aktualisieren
npm run deploy:vercel  # Vorschau auf Vercel aktualisieren
npm run deploy:live    # Live-Seite auf Cloudflare Pages (indexierbar)
```

Nach jedem Build laufen automatisch `scripts/images.mjs` (kleinere
Bildvarianten fürs Handy) und `scripts/csp.mjs` (Content-Security-Policy in
jeder Seite).

Der Inhalt von `./out` kann direkt auf jeden Webspace hochgeladen werden.

## Vorschau online (für Roberto & Danilo)

**https://robii1776.github.io/bastech-vorschau/** (GitHub Pages)
**https://bastech-vorschau.vercel.app/** (Vercel, mit Sicherheits-Headern)

Vercel ist mit dem GitHub-Repo verbunden und baut bei jedem Push auf `main`
automatisch neu (`vercel.json`: Build `npm run build`, Ausgabe `out/`).
Von Hand geht es mit `npm run deploy:vercel`. Beide Vorschauen sind für Google
gesperrt (Meta-Tag, auf Vercel zusätzlich `X-Robots-Tag`).

Aktualisieren nach Änderungen: `npm run deploy` (baut und pusht auf den
`gh-pages`-Branch, nach 1–2 Minuten ist die Vorschau aktuell).
Quellcode: https://github.com/Robii1776/bastech-vorschau

Jeder Build ist für Suchmaschinen gesperrt (`noindex` + `robots.txt`
Disallow), bis bewusst freigegeben wird: Erst `npm run build:live` setzt
`NEXT_PUBLIC_ALLOW_INDEXING=true`. So kann die Seite nicht versehentlich vor dem
offiziellen OK von Cyklop bei Google landen.

## Livegang (Cloudflare Pages)

Die Live-Seite läuft auf Cloudflare Pages, Projekt `bastech-betriebe-ag`
(Gratis-Plan, gewerbliche Nutzung erlaubt; Vercel Hobby erlaubt das nicht).
`npm run deploy:live` baut die indexierbare Version und lädt `out/` hoch.
`public/_headers` und `public/_redirects` liefern Sicherheits-Header und die
Weiterleitung von `/produktliste/`; die `pages.dev`-Adresse bleibt für Google
gesperrt.

Einmalig nötig: Domain `bastechbetriebeag.ch` in Cloudflare hinzufügen,
Nameserver beim Registrar (Swizzonic) auf Cloudflare umstellen, im
Pages-Projekt unter „Custom domains“ `bastechbetriebeag.ch` und
`www.bastechbetriebeag.ch` eintragen.

## Struktur

| Pfad | Inhalt |
|---|---|
| `app/page.tsx` | Startseite (Hero mit Produktbühne, Sortiment, Ablauf, Service, FAQ) |
| `app/verpackungsmaschinen/` | **Cyklop-Katalog** (4 Kategorien) |
| `app/verpackungsmaschinen/[slug]/` | 13 Produkt-Detailseiten (statisch erzeugt) |
| `app/leistungen/` | Verkauf, Service, Reparaturen, Ersatzteile, Sonderlösungen |
| `app/occasionen/` | Kleines Occasionen-Register + Ersatzteilliste |
| `app/ueber-uns/` | Firmengeschichte, Team, Partner Colangelo |
| `app/kontakt/` | Formular (vorbefüllbar per `?anliegen=…&betreff=…`), Karte |
| `app/impressum/`, `app/datenschutz/` | Rechtliches (CH-DSG) |
| `lib/site.ts` | **Zentrale Firmendaten** (Telefon, Adresse, E-Mail) |
| `lib/cyklop.ts` | **Cyklop-Sortiment** (Familien, Modelle, technische Daten) |
| `lib/machines.ts` | **Occasionen- und Ersatzteilliste** (hier pflegen) |
| `components/` | Header, Footer, Formular, Karten, Produktbühne, Karte |
| `scripts/` | Nach dem Build: Bildvarianten (`images.mjs`), Sicherheitsrichtlinie (`csp.mjs`) |
| `public/.htaccess`, `public/_headers`, `public/_redirects` | Sicherheits-Header und Weiterleitungen für Apache bzw. Cloudflare/Netlify |
| `public/images/` | Fotos (von der bisherigen Website übernommen) |
| `public/cyklop/` | Cyklop-Produktfotos und Logo (WebP, Herkunft je `.json`) |

## Vor dem Livegang (offene Punkte)

- [x] **Offizielles OK von Cyklop** zum Online-Stellen des Sortiments liegt vor
      (bestätigt am 04.10.2026). Bildrechte für Produktfotos und Logo
      (Quelle: shop.cyklop.com) beim nächsten Kontakt mit Cyklop schriftlich festhalten.
- [ ] **Partnertitel**: Aktuell „Cyklop-Vertriebspartner Schweiz“. Eine
      Exklusivität („einziger Partner“) erst nach schriftlicher Bestätigung
      ergänzen (`lib/site.ts`, `site.partner`).
- [ ] **Sortimentsumfang klären**: Eingebaut ist die Preisliste 2026
      (Umreifung, Palettenwickler, Kartonverschliesser/-aufrichter,
      Klebebandspender). Verbrauchsmaterial (Stretchfolie, Band, Klebeband)
      erst ergänzen, wenn freigegeben (`lib/cyklop.ts`).
- [ ] **Preise**: Die interne Cyklop-Preisliste wird bewusst nie veröffentlicht,
      überall gilt „Preis auf Anfrage“. Die PDF gehört nicht ins Repository.

- [ ] **Web3Forms-Key**: Auf https://web3forms.com kostenlosen Access-Key für
      `info@bastech.ch` erstellen und beim Build als `NEXT_PUBLIC_WEB3FORMS_KEY`
      setzen (z.B. Datei `.env.production.local`, wird nicht eingecheckt). Ohne
      Key öffnet das Formular das E-Mail-Programm mit der fertigen Anfrage.
- [ ] **Adresse bestätigen**: Website sagt „Kreuzmatte 1a, 6260 Mehlsecken“,
      Handelsregister „Beim Kreuz 21, 6262 Langnau b. Reiden“ (Mutation 02/2026).
      Korrekte Adresse in `lib/site.ts` eintragen.
- [ ] **Team-Angaben bestätigen**: Eingebaut sind André Basler (Inhaber, per
      Handelsregister/Moneyhouse: Mitglied mit Einzelunterschrift) und
      Danilo Falzarano (Rolle aktuell „Service & Technik“, Annahme!).
      Schreibweise und Funktionen von beiden bestätigen lassen
      (Über uns, CTA-Karte, Impressum).
- [ ] **Checkliste des Kunden einarbeiten**: Erreichbarkeitszeiten (Kontakt),
      evtl. Teamfotos und weitere Mitarbeitende.
- [ ] **Claims prüfen**: „Rückmeldung unter 24 h“ ist als Versprechen eingebaut,
      mit dem Kunden bestätigen oder anpassen (`app/page.tsx`, `CtaBand.tsx`, Kontakt).
- [ ] **Preise prüfen**: Auf Kundenwunsch in CHF ausgezeichnet; Beträge stammen
      aus der alten Produktliste (dort EUR). Beträge bestätigen lassen
      (`lib/machines.ts`).
- [ ] **WhatsApp bestätigen**: Buttons verlinken auf 079 388 67 68
      (`lib/site.ts`); prüfen, ob diese Nummer WhatsApp Business nutzt.
- [ ] **Domain & DNS**: `bastechbetriebeag.ch` liegt heute bei WordPress.com
      (Nameserver). Domain zum neuen Hoster oder zu Cloudflare umziehen, dann
      Google Search Console verifizieren und `sitemap.xml` einreichen. Die alte
      Adresse `/produktliste/` leitet automatisch auf `/occasionen/` weiter.
- [ ] **E-Mail-Schutz der Domain**: `bastechbetriebeag.ch` verschickt keine
      Mails, hat aber weder SPF noch DMARC, kann also gefälscht werden. Beim
      DNS-Umzug setzen: TXT `v=spf1 -all` und `_dmarc` TXT
      `v=DMARC1; p=reject; adkim=s; aspf=s`. Zusätzlich DNSSEC aktivieren.
- [ ] **Hoster in Datenschutzerklärung** eintragen (`app/datenschutz/page.tsx`,
      Abschnitt 4), sobald feststeht, wo die Seite läuft.
- [ ] **Google Business Profile** verknüpfen (Adresse identisch zur Website halten –
      wichtig für lokales SEO).
- [ ] Neue Logins für den Kunden erstellen (Hosting, Web3Forms, Search Console)
      und Zugangsdaten sauber übergeben.

## Service-Assistent (Webbot)

`components/Assistant.tsx` ist ein geführter, regelbasierter Assistent (bewusst
ohne KI-Backend, damit die Seite statisch und kostenlos bleibt): Er erkennt
Anliegen per Stichwort (neue Maschine mit Rückfrage nach der Aufgabe,
Stillstand, Ersatzteil, Wartung, Occasion),
stellt Rückfragen und führt zu Anruf, vorbefülltem WhatsApp-Text oder
vorbefülltem Formular. Antworten lassen sich in `botReply()` pflegen.
Upgrade-Option: echtes LLM via API-Route (z.B. Claude) — braucht dann Hosting
mit Serverfunktion und API-Key, ca. Fr. 5–20/Monat je nach Nutzung.

## Sicherheit und Datenschutz

Die Seite ist statisch: kein Server-Code, keine Datenbank, keine Logins. Damit
fallen die üblichen Angriffsflächen (SQL-Injection, gehackte Plugins,
Admin-Logins wie bei WordPress) weg. Darüber hinaus:

- **Content-Security-Policy** in jeder Seite (`scripts/csp.mjs`): Skripte nur
  von der eigenen Domain oder mit exaktem SHA-256-Hash, Verbindungen nur zu
  Web3Forms, Rahmen nur von OpenStreetMap, keine Plugins, kein fremdes `<base>`.
- **Sicherheits-Header** für das Live-Hosting: HSTS, `nosniff`, Clickjacking-
  Schutz (`X-Frame-Options`, `frame-ancestors`), Referrer-Policy,
  Permissions-Policy, COOP. Vorlagen: `public/.htaccess` (Apache) und
  `public/_headers` (Cloudflare Pages/Netlify). GitHub Pages kann keine Header
  setzen; dort greift nur die CSP in den Seiten.
- **Kontaktformular**: Honeypot, Zeitfalle gegen Bots, Web3Forms-Botcheck,
  Längenbegrenzung aller Felder, verschlüsselte Übermittlung. Der Web3Forms-Key
  ist öffentlich by design und erlaubt nur die Zustellung an die hinterlegte Adresse.
- **Karte** lädt erst nach Klick (keine IP-Übermittlung an OpenStreetMap ohne
  Zustimmung). **Keine Cookies, kein Tracking**, Schriften selbst gehostet.
- **`/.well-known/security.txt`** nennt die Meldeadresse für Sicherheitslücken.
- **Abhängigkeiten**: `npm audit` regelmässig ausführen; Next.js, PostCSS und
  sharp sind auf gepatchten Versionen. Offen ist nur ein Hinweis in `gh-pages`
  (reines Entwickler-Werkzeug für die Vorschau, nicht in der ausgelieferten Seite).
- **Firewall**: Für eine statische Seite übernimmt das der Hoster bzw. ein
  vorgeschaltetes CDN. Empfehlung: Cloudflare (Gratis-Plan) vor die Domain,
  mit DDoS-Schutz, Bot Fight Mode, „Always Use HTTPS“ und den Managed Rules.
- **Vertrauliches** gehört nie ins Repository: die Cyklop-Preisliste,
  Händlerrabatte, Zugangsdaten.

## SEO / GEO

- Individuelle Title/Description und Canonical-URL pro Seite, OpenGraph, `de_CH`
- JSON-LD: `LocalBusiness` (Layout), `FAQPage` (Startseite), `ItemList`
  (Katalog), `Product` + `BreadcrumbList` (jede Produktseite)
- Open-Graph-Bild `public/og.png` (1200×630) für geteilte Links
- `sitemap.xml` und `robots.txt` werden beim Build generiert
- Semantisches HTML, sprechende Alt-Texte, saubere URL-Struktur mit Trailing Slash
- Kein Tracking → kein Cookie-Banner nötig (Datenschutz einfach halten)

## Design-Grundlagen

- Markenfarbe aus dem bestehenden Logo abgeleitet (Blau, OKLCH),
  Logo-Vektordaten unter `assets/bastech-logo.pdf`
- Schrift: Archivo Variable, eine Familie mit Breitenachse
  (Titel Expanded 800, Text normal, Zahlen tabellarisch)
- Signatur: Produktbühne im Hero mit Aufgaben-Schalter (Umreifen, Wickeln,
  Verschliessen, Kleben), Blur-Crossfade per CSS; Typenschild-Platten für
  technische Daten auf Katalog- und Detailseiten
- Animationen: Scroll-Reveals per CSS-Scroll-Timeline (Inhalt ist immer
  sichtbar, auch ohne JavaScript), Hersteller-Marquee (CSS), Akkordeon und
  Menü (Motion), alle mit `prefers-reduced-motion`-Fallback
- Design-System dokumentiert in `DESIGN.md`, Produktwahrheit in `PRODUCT.md`
- Design-Tokens zentral in `app/globals.css` (`@theme`)
- Bewusst ohne Three.js/3D gehalten (Seriosität + Ladezeit); Option für später:
  360°-Ansichten der Occasionsmaschinen
