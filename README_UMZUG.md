# Sleiman Systems – Website ohne Abacus

Eigenständiges Next.js-Projekt der Website sleiman-systems.de. Es braucht zum Bauen und Laufen nichts von Abacus.

**Herkunft:** Vorlage war eine Kopie der **kompilierten, veröffentlichten Website**, nicht der ursprüngliche Quellcode. Der liegt in einer anderen Unterhaltung und war hier nicht verfügbar. Texte, Aufbau und Berechnungen wurden aus der Kopie übernommen und in lesbare Dateien gebracht. Datei- und Variablennamen weichen deshalb vom Original ab. Der frühere Servercode (Speichern, E-Mail, KI) fehlte ganz.

## Vor dem Umzug unbedingt erledigen

1. **Datenschutzerklärung anpassen** (`app/datenschutz/page.jsx`). Der Text ist wortgleich übernommen. Nach dem Umzug stimmen diese Aussagen nicht mehr:
   - Abschnitt 2: „Diese Website wird bei Abacus.AI (USA) gehostet.“ Der neue Hoster gehört hinein, ebenso die Aussage zur Übermittlung in die USA.
   - Abschnitt 3: „Die Angaben werden beim Hoster gespeichert und per E-Mail-Benachrichtigung an uns weitergeleitet.“ Das Projekt speichert nichts. Es leitet nur an `FORM_ENDPOINT` weiter; was dort passiert, hängt vom gewählten Dienst ab.
   - Abschnitt 4: „Wenn Sie ‚Zwischenstand speichern‘ nutzen oder das Ergebnis absenden, werden die Daten auf dem Server gespeichert.“ Der Zwischenstand steckt jetzt im Link und im Browser.
   - Abschnitt 7: „Beim Seitenaufruf wird ein technisches Skript von apps.abacus.ai geladen“. Das Skript ist entfernt.
2. **`FORM_ENDPOINT` einrichten.** Ohne diesen Wert kann niemand das Formular absenden. Besucher sehen dann einen ehrlichen Hinweis mit E-Mail-Adresse und Telefonnummer.
3. **Domain erst danach umstellen.** An der laufenden Website und an der Domain wurde nichts geändert.

## Seiten

| Adresse | Zweck | Datei |
|---|---|---|
| `/` | Startseite mit Systemen, Beispiel, Ablauf, Gründer, FAQ | `app/page.jsx`, `components/home/` |
| `/analyse` | Prozessanalyse: Fragebogen, Ergebnis, Kontaktformular | `app/analyse/`, `components/analyse/`, `lib/analyse/` |
| `/anfrage-agent-demo` | Demo „Anfrage analysieren“ | `app/anfrage-agent-demo/`, `components/demo/` |
| `/auftragssystem` | Angebotsseite Auftragssystem | `content/landing/` |
| `/kommunikationssystem` | Angebotsseite Kommunikationssystem | `content/landing/` |
| `/nachverfolgungssystem` | Angebotsseite Nachverfolgungssystem | `content/landing/` |
| `/ki-systeme-kmu` | Übersicht KI-Systeme für KMU | `content/landing/` |
| `/prozessanalyse` | Infoseite zur Prozessanalyse | `content/landing/` |
| `/wissen` | Fragen und Antworten | `components/wissen/` |
| `/impressum` | Impressum | `app/impressum/page.jsx` |
| `/datenschutz` | Datenschutzerklärung | `app/datenschutz/page.jsx` |

`/prozessanalyse` stand nicht auf der ursprünglichen Seitenliste und fehlte in der Kopie. Die Seite ist aber online, im Menü verlinkt und in der Sitemap. Sie wurde aus der öffentlichen Seite ergänzt.

### Wo ändere ich was?

- Titel, Beschreibung und Vorschaubild einer Seite: `metadata` in der jeweiligen `page.jsx`
- Strukturierte Daten für Suchmaschinen: `content/schema/`. FAQ-Texte stehen dort zusätzlich zur Seite, also immer beide Stellen ändern.
- Fragen der Prozessanalyse: `lib/analyse/fragen.js`; Berechnung: `lib/analyse/berechnung.js`
- Kopfzeile, Fußzeile, Cookie-Hinweis: `components/layout/`
- Farben: `tailwind.config.js` und `app/globals.css`
- `public/sitemap.xml` und `public/robots.txt` sind feste Dateien. Bei neuen Seiten die Sitemap von Hand ergänzen.

## Frühere Abacus-Funktionen und ihr Ersatz

| Früher | Jetzt |
|---|---|
| Skript `apps.abacus.ai/chatllm/appllm-lib.js` | entfernt, ohne Ersatz |
| Fehlermeldungen an `/__abacus/` | entfernt, ohne Ersatz |
| `/api/analyse` und `/api/analyse/beratung` (speichern, E-Mail) | Eigene Route `/api/analyse`. Sie prüft die Angaben und leitet sie an `FORM_ENDPOINT` weiter. |
| `/api/analyse/session` (Zwischenstand auf dem Server) | Der Zwischenstand steckt im Link hinter `#stand=`, ohne Kontaktdaten. Er geht nicht an den Server. Wer den Link hat, kann die Antworten sehen. |
| Alte Links mit `?resume=` | funktionieren nicht mehr, die Daten lagen auf dem alten Server |
| `/api/anfrage-demo` (KI) | Vorbereitete Ergebnisse für die drei Beispiele, sichtbar gekennzeichnet. Bei eigenem Text sagt die Demo, dass sie nur die Beispiele auswertet. |
| E-Mail-Verschleierung von Cloudflare | E-Mail-Adressen stehen als normaler Link in der Seite |

## Umgebungsvariablen

| Name | Bedeutung |
|---|---|
| `FORM_ENDPOINT` | Adresse (http oder https), die das Formular als JSON per POST erhält. Beim normalen Betrieb wird sie beim Start gelesen und bleibt auf dem Server. |
| `STATISCHER_EXPORT` | Wird von `npm run build:static` selbst gesetzt. Nicht von Hand nötig. |

Vorlage: `.env.example`. Als `.env.local` kopieren und ausfüllen. Diese Datei nie ins Repository legen.

Gesendete Felder: `email`, `firmenname`, `ansprechpartner`, `telefon`, `einwilligung`, `gewerk`, `engpass`, `empfohlenesSystem`, `zusammenfassung`, `antworten`, `quelle`, `zeitpunkt`. Der Empfänger muss JSON annehmen und mit einem 2xx-Status antworten. Nur dann sieht der Besucher die Erfolgsmeldung. Ein Schutz gegen massenhafte Anfragen ist nicht eingebaut; er gehört in den Formular-Dienst oder den vorgeschalteten Webserver.

## Starten mit Node

Benötigt Node.js ab 20.9.

```bash
npm install
npm run build
npm start
```

Danach läuft die Website auf http://localhost:3000. Ein anderer Port geht mit `npm start -- -p 8080`. Zum Bearbeiten: `npm run dev`.

## Starten mit Docker

```bash
docker build -t sleiman-systems-website .
docker run -d --restart unless-stopped -p 3000:3000 -e FORM_ENDPOINT="https://…" sleiman-systems-website
```

Das Docker-Image konnte hier **nicht gebaut werden**, weil kein Docker-Dienst verfügbar war. Einzelheiten stehen im Prüfbericht. Vor beide Varianten gehört ein Webserver oder Dienst, der HTTPS bereitstellt.

## Statischer Export (ohne Node auf dem Server)

```bash
FORM_ENDPOINT="https://…" npm run build:static
```

Das Ergebnis liegt im Ordner `out/` und lässt sich auf einfachen Webspace laden. Zu beachten:

- Es gibt keine Serverroute. Der Browser sendet das Formular direkt an `FORM_ENDPOINT`.
- Die Adresse wird beim Bauen eingetragen und ist **öffentlich lesbar**. Keine Adresse mit geheimem Schlüssel verwenden.
- Der Empfänger muss Anfragen von der Website-Domain erlauben (CORS, auch für die Vorabfrage `OPTIONS` mit `Content-Type: application/json`).
- Der Webserver muss Adressen ohne Endung auf die HTML-Datei leiten, zum Beispiel bei nginx: `try_files $uri $uri.html $uri/index.html =404;`
- Der Befehl funktioniert unter macOS und Linux. In der Windows-Eingabeaufforderung vorher `set STATISCHER_EXPORT=1` und dann `npx next build` ausführen.

## Schriften, Bilder und Pakete

| Was | Quelle | Lizenz |
|---|---|---|
| DM Sans | Kopie der Website, Projekt googlefonts/dm-fonts | SIL Open Font License (laut Angabe in der Schriftdatei) |
| Plus Jakarta Sans | Kopie der Website, Projekt tokotype/PlusJakartaSans | SIL Open Font License (laut Schriftdatei) |
| JetBrains Mono | Kopie der Website, Projekt JetBrains/JetBrainsMono | SIL Open Font License (laut Schriftdatei) |
| Symbole | npm-Paket `lucide-react` 0.446.0 | ISC |
| `ibrahim_business_portrait-*.webp` | Kopie der Website | unbekannt |
| `og-image.png` | öffentliche Website | unbekannt |
| `favicon.svg` | Kopie der Website | unbekannt |

Alle Schriften liegen lokal in `public/fonts/`. `lucide-react` ist absichtlich auf diese Version festgelegt, weil neuere Versionen einzelne Symbole anders zeichnen.
