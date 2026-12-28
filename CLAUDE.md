# Arbeitsanleitung für Claude

Website von Sleiman Systems (sleiman-systems.de), Next.js App Router, JavaScript (JSX), Tailwind CSS. Antworte und schreibe Seitentexte auf Deutsch.

## Befehle
- `npm install` – Pakete installieren
- `npm run dev` – Entwicklungsserver auf Port 3000
- `npm run build` – Produktions-Build, muss vor jedem Commit fehlerfrei durchlaufen
- `npm start` – gebaute Seite starten
- `npm run build:static` – statischer Export nach `out/`

## Wo was steht
- Seiten: `app/<adresse>/page.jsx`, Startseite `app/page.jsx`
- Angebotsseiten (Texte): `content/landing/*.js`, Darstellung `components/landing/LandingView.jsx`
- Strukturierte Daten (SEO): `content/schema/*.json` – FAQ-Texte stehen dort zusätzlich zur Seite, immer beide Stellen ändern
- Prozessanalyse: Fragen `lib/analyse/fragen.js`, Berechnung `lib/analyse/berechnung.js`, Oberfläche `components/analyse/`
- Formularversand: `app/api/analyse/route.server.js`, Ziel über Umgebungsvariable `FORM_ENDPOINT`
- Demo „Anfrage analysieren“: `components/demo/AnfrageAgentDemo.jsx` (vorbereitete Ergebnisse, keine KI)
- Kopf, Fuß, Cookie-Hinweis: `components/layout/`
- Farben: `tailwind.config.js`, `app/globals.css`; Schriften lokal in `public/fonts/`
- `public/sitemap.xml` und `public/robots.txt` sind feste Dateien: bei neuen Seiten die Sitemap von Hand ergänzen

## Regeln
- Bestehende Adressen nicht umbenennen oder entfernen (SEO).
- Impressum und Datenschutz sind Rechtstexte: nur ändern, wenn der Inhaber es ausdrücklich verlangt.
- Keine externen Skripte oder Tracking ohne Zustimmung einbauen; keine Geheimnisse ins Repository schreiben (nur `.env.example` mit leeren Werten).
- `lucide-react` nicht aktualisieren (Version absichtlich festgelegt).
- Mehr Details: `README_UMZUG.md`, Prüfstand: `PRUEFBERICHT.md`.
