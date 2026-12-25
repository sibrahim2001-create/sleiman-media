# Prüfbericht

Stand: 25.12.2026, geprüft mit Node 22.23.4 und npm 11.21.3 unter Linux, Browser Chromium.

**Grundlage:** Verglichen wurde mit einer Kopie der kompilierten, veröffentlichten Website, nicht mit dem ursprünglichen Quellcode. Dieser war hier nicht verfügbar. An der Live-Website wurde nur gelesen.

## Offen oder nicht getestet

- **Docker nicht getestet.** Das mitgelieferte Dockerfile wurde nie gebaut. Meldung: `failed to connect to the docker API at unix:///var/run/docker.sock; check if the path is correct and if the daemon is running`. Ein Docker-Dienst ließ sich hier nicht nachinstallieren. Geprüft wurde nur ersatzweise ohne Docker: Mit genau den Dateien, die ins fertige Image kopiert werden, startet die Website und alle 11 Seiten antworten mit Status 200.
- **Formular nur mit lokalem Testempfänger geprüft.** Mit einem echten Formular-Dienst oder echter E-Mail-Zustellung wurde nicht getestet.
- **Kein anderer Browser** als Chromium, kein echtes Handy (nur Handygröße 390 × 844).
- **PDF-Knopf** (Druckdialog des Browsers) nicht geprüft.
- **Windows und macOS** nicht geprüft.
- **Datenschutztext passt nach dem Umzug nicht mehr**, siehe „Suche nach abacus und appllm“ und README_UMZUG.md.

## Installation, Build und Start

Aus einem frischen Ordner ohne `node_modules`:

- `npm install`: 103 Pakete, `found 0 vulnerabilities`
- `npm run build`: erfolgreich, Exit-Code 0, keine Fehler
- `npm start`: läuft

Ausgabe des endgültigen Builds (ohne die Fortschrittszeilen):

```
> sleiman-systems-website@1.0.0 build
> next build

▲ Next.js 16.5.3 (Turbopack)
✓ Running next.config.mjs took 12ms

  Creating an optimized production build ...
✓ Compiled successfully in 2.1s
  Running TypeScript ...
  Finished TypeScript in 1ms ...
  Collecting page data using 3 workers ...
✓ Generating static pages using 3 workers (13/13) in 301ms
  Finalizing page optimization ...

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /analyse
├ ○ /anfrage-agent-demo
├ ƒ /api/analyse
├ ○ /auftragssystem
├ ○ /datenschutz
├ ○ /impressum
├ ○ /ki-systeme-kmu
├ ○ /kommunikationssystem
├ ○ /nachverfolgungssystem
├ ○ /prozessanalyse
└ ○ /wissen

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
```

Während der Entwicklung schlug der allererste Build an einer übrig gebliebenen Import-Zeile (`MOD257`) fehl. Sie wurde entfernt, seither sind alle Builds fehlerfrei.

Auch `npm run dev` und der statische Export `npm run build:static` wurden ausgeführt und funktionieren.

## Geprüfte Seiten

| Seite | Status | Sichtbarer Text | Titel, Meta, Canonical, OG | JSON-LD | Desktop und Handy |
|---|---|---|---|---|---|
| `/` | 200 | identisch | identisch | identisch | in Ordnung |
| `/analyse` | 200 | identisch | identisch | identisch | in Ordnung |
| `/anfrage-agent-demo` | 200 | identisch | identisch | identisch | in Ordnung |
| `/auftragssystem` | 200 | identisch | identisch | identisch | in Ordnung |
| `/kommunikationssystem` | 200 | identisch | identisch | identisch | in Ordnung |
| `/nachverfolgungssystem` | 200 | identisch | identisch | identisch | in Ordnung |
| `/ki-systeme-kmu` | 200 | identisch | identisch | identisch | in Ordnung |
| `/wissen` | 200 | identisch | identisch | identisch | in Ordnung |
| `/impressum` | 200 | identisch | identisch | identisch | in Ordnung |
| `/datenschutz` | 200 | identisch | identisch | identisch | in Ordnung |
| `/prozessanalyse` | 200 | identisch | identisch | identisch | in Ordnung |

- Text und Kopfdaten wurden per Programm mit der Vorlage verglichen, auch beim statischen Export.
- „In Ordnung“ heißt: Position, Größe und zentrale Formatierung aller Elemente wurden per Programm verglichen (1280 × 800 und 390 × 844). Abweichungen gab es nur auf der Startseite durch laufende Animationen im Moment der Messung. Für einen Teil der Seiten wurden zusätzlich Bildschirmfotos nebeneinander angesehen.
- Auf allen 11 Seiten beim Laden in beiden Größen: keine externen Anfragen, keine Konsolenfehler, kein seitliches Scrollen.
- 33 interne Ziele (Links und Dateien) geprüft, alle erreichbar.
- `sitemap.xml`, `robots.txt`, `favicon.svg` und `og-image.png` sind bytegleich. `/favicon.ico` liefert 404, wie auch die Live-Website.

## Geprüfte Funktionen

- **Menü, Handymenü und Sprungnavigation:** verhalten sich wie die Vorlage.
- **Cookie-Hinweis:** Auswahl wird gespeichert und lässt sich über „Cookie-Einstellungen“ wieder öffnen.
- **Aufklappbereiche:** auf `/`, `/auftragssystem`, `/kommunikationssystem`, `/nachverfolgungssystem` und `/ki-systeme-kmu` gleicher Text wie in der Vorlage nach jedem Klick. Auf `/prozessanalyse` öffnen sie sich ebenfalls, dort war aber kein Vergleich möglich, weil der Kopie das Skript dieser Seite fehlt. `/wissen` hat keine Aufklappbereiche.
- **Prozessanalyse:** 9 vollständige Durchläufe per Klick, jeder Schritt textgleich mit der Vorlage. Zusätzlich 60 zufällige Antwortsätze, alle 60 Ergebnisse textgleich. Drei verschiedene Ergebnisse waren auf Desktop und Handy pixelgleich.
- **Zwischenstand-Link:** in einem frischen Browser geöffnet, richtige Frage erscheint.

### Formular

| Fall | Ergebnis |
|---|---|
| Ohne E-Mail-Adresse | Hinweis, nichts gesendet |
| Ohne Einwilligung | Hinweis, nichts gesendet |
| Ohne `FORM_ENDPOINT` | „Der Online-Versand ist derzeit noch nicht eingerichtet. Ihre Angaben wurden nicht gesendet. …“ |
| Testempfänger nimmt an | Daten vollständig angekommen, Erfolgsmeldung |
| Testempfänger meldet Fehler 500 | „Ihre Anfrage konnte gerade nicht zugestellt werden. …“, keine Erfolgsmeldung |
| Testempfänger nicht erreichbar | gleiche Fehlermeldung, keine Erfolgsmeldung |
| Statischer Export mit und ohne Ziel | sendet direkt beziehungsweise zeigt den Hinweis |

Lehnt der Server eine Anfrage ab (Status 502 oder 503), vermerkt der Browser das zusätzlich in seiner Konsole. Das ist normales Browserverhalten.

### Demo „Anfrage analysieren“

Alle drei Beispiele liefern ihr vorbereitetes Ergebnis mit der Kennzeichnung „Dies ist ein vorbereiteter Beispielablauf …“ und „Diese Demo arbeitet ohne KI …“. Dabei wird nichts übertragen. Bei eigenem Text erscheint der Hinweis, dass nur die drei Beispiele ausgewertet werden.

## Suche nach „abacus“ und „appllm“

Durchsucht wurden alle Projektdateien ohne `node_modules`, Groß- und Kleinschreibung egal.

| Fundstelle | Inhalt |
|---|---|
| `app/datenschutz/page.jsx`, Zeile 97 | „Diese Website wird bei Abacus.AI (USA) gehostet.“ |
| `app/datenschutz/page.jsx`, Zeile 176 | „… technisches Skript von apps.abacus.ai geladen …“ |
| `README_UMZUG.md` und `PRUEFBERICHT.md` | nur Beschreibung des Umzugs |

„appllm“ kommt im Programmcode nicht vor. Im fertigen Build stehen Treffer nur in den Dateien der Datenschutzseite, in `node_modules` gibt es keine. Es handelt sich um reinen Text, nichts wird von dort geladen.

Beide Sätze blieben wegen der Vorgabe „wortgleich“ stehen. **Nach dem Umzug sind sie falsch und müssen angepasst werden**, ebenso die Aussagen zur Speicherung beim Hoster in den Abschnitten 3 und 4.

## Nicht 1:1 übernommen

- **Quellcode:** aus der kompilierten Ausgabe neu in lesbare Dateien gebracht. Namen und Aufteilung sind nicht die des Originals.
- **Technik:** aktuelle Versionen von Next.js, React und weiteren Paketen statt der alten.
- **Formular:** Die Einwilligung wird zusätzlich auf dem Server geprüft. Die Anfrage geht an `FORM_ENDPOINT`, gespeichert wird im Projekt nichts.
- **PDF-Knopf:** Er druckt nur noch. Früher wurden dabei im Hintergrund auch Daten gesendet.
- **Zwischenstand:** steckt im Link statt auf dem Server. Alte Links mit `?resume=` gehen nicht mehr.
- **Demo:** vorbereitete Ergebnisse statt KI, mit neuen Hinweistexten. Im vorbereiteten Beispiel „Modernisierung“ steht jetzt „Haustechnik“ statt „Elektrik“, weil die Anfrage nur Haustechnik nennt.
- **Entfernt:** Abacus-Skript, Fehlermeldungen an Abacus, eine interne, für Besucher nicht erreichbare Vertriebsansicht und ungenutzter Code.
- **Ergänzt:** Seite `/prozessanalyse` und `og-image.png`. Beide fehlten in der Kopie und stammen aus der öffentlichen Website.

## Auffälligkeiten der Vorlage, unverändert gelassen

- Titel und Seite der Demo sprechen weiter von „Live-Demo“, obwohl sie jetzt vorbereitete Beispiele zeigt.
- Im Ergebnis der Prozessanalyse kann „unspecified“ stehen, und in einem Vergleichstext fehlen Umlaute („aehnliche Branche/Groesse“).
- In der Beschreibung von `/analyse` stehen „rund 2 Minuten“, auf `/prozessanalyse` „3 bis 5 Minuten“.
- Impressum und Datenschutz nennen eine andere E-Mail-Adresse als die Fußzeile.
- Die Besuchsmessung im Browser läuft unabhängig von der Cookie-Auswahl. Sie bleibt lokal, solange kein Analysedienst eingebunden wird. Vor dem Einbinden muss sie an die Zustimmung gekoppelt werden.
