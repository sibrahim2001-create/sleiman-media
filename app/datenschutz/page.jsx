import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Datenschutz – Sleiman Systems",
  description:
    "Sleiman Systems entwickelt KI-Systeme für KMU und Handwerksbetriebe: acht miteinander verbundene Systeme strukturieren Anfragen, Aufträge, Dokumentation und mehr – Ihr Team prüft und gibt frei.",
  keywords: [
    "KI-Systemhaus KMU",
    "KI-Systeme Handwerk",
    "Kommunikationssystem",
    "Auftragssystem",
    "Prozessanalyse KMU",
    "Digitalisierung Handwerk",
  ],
  alternates: { canonical: "https://sleiman-systems.de/datenschutz" },
  openGraph: {
    title: "Sleiman Systems – KI-Systemhaus für KMU und Handwerksbetriebe",
    description:
      "Sleiman Systems entwickelt KI-Systeme für KMU und Handwerksbetriebe: acht miteinander verbundene Systeme strukturieren Anfragen, Aufträge, Dokumentation und mehr.",
    images: [{ url: "https://sleiman-systems.de/og-image.png" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sleiman Systems – KI-Systemhaus für KMU und Handwerksbetriebe",
    description:
      "Sleiman Systems entwickelt KI-Systeme für KMU und Handwerksbetriebe: acht miteinander verbundene Systeme strukturieren Anfragen, Aufträge, Dokumentation und mehr.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function DatenschutzSeite() {
  return (
    <main className="relative min-h-screen bg-[#050B14]">
      <header className="border-b border-border/60 bg-[#050B14]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
              <Zap className="h-5 w-5 text-primary" strokeWidth={2.4} />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
              Sleiman <span className="text-primary">Systems</span>
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-medium text-[#CBD5E1] ring-1 ring-white/10 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zur Startseite
          </Link>
        </div>
      </header>
      <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Datenschutzerklärung
        </h1>
        <div className="mt-8 space-y-6">
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              1. Verantwortlicher
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Sleiman Systems, Inhaber: Ibrahim Sleiman (Einzelunternehmer)
              </p>
              <p>Weserstraße 39, 12045 Berlin</p>
              <p>
                Telefon:{" "}
                <a
                  href="tel:+4917620440657"
                  className="text-primary hover:underline"
                  suppressHydrationWarning
                >
                  +49 176 20440657
                </a>
              </p>
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:s.ibrahim2001@icloud.com"
                  className="text-primary hover:underline"
                  suppressHydrationWarning
                >
                  s.ibrahim2001@icloud.com
                </a>
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              2. Hosting
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Diese Website wird bei Abacus.AI (USA) gehostet. Beim Aufruf der
                Website verarbeitet der Hoster technisch notwendige Daten
                (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite,
                Browser-Informationen) in Server-Logfiles. Rechtsgrundlage ist
                Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem
                sicheren und stabilen Betrieb der Website). Dabei können Daten
                in die USA übermittelt werden.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              3. Kontaktformular und Anfragen per E-Mail oder Telefon
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Wenn Sie uns kontaktieren, verarbeiten wir Ihre Angaben (z. B.
                Name, Firma, Telefon, E-Mail, Ihre Nachricht), um Ihre Anfrage
                zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO
                (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO. Die
                Angaben werden beim Hoster gespeichert und per
                E-Mail-Benachrichtigung an uns weitergeleitet.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              4. Online-Prozessanalyse
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Wenn Sie die Prozessanalyse nutzen, verarbeiten wir Ihre
                Antworten zu Abläufen im Betrieb, das daraus errechnete Ergebnis
                und – falls Sie diese angeben – Ihre Firmen- und Kontaktdaten.
                Ihre Antworten werden zunächst nur lokal in Ihrem Browser (Local
                Storage) zwischengespeichert, damit Sie später weitermachen
                können. Wenn Sie „Zwischenstand speichern“ nutzen oder das
                Ergebnis absenden, werden die Daten auf dem Server gespeichert.
                Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a
                DSGVO, die Sie jederzeit mit Wirkung für die Zukunft widerrufen
                können.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              5. Speicherdauer
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Wir löschen Ihre Daten, sobald sie für den jeweiligen Zweck
                nicht mehr erforderlich sind und keine gesetzlichen
                Aufbewahrungspflichten entgegenstehen.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              6. Cookies und lokale Speicherung
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Diese Website verwendet nur technisch notwendige Speicherungen:
                Ihre Cookie-Auswahl, den Zwischenstand der Prozessanalyse sowie
                eine Angabe, über welche Quelle Sie auf die Website gekommen
                sind (ohne Namen oder Kontaktdaten). Derzeit sind keine externen
                Analyse- oder Werbedienste eingebunden. Ihre Auswahl können Sie
                jederzeit über „Cookie-Einstellungen“ im Seitenfuß ändern.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              7. Eingebundene Dienste
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Schriftarten werden lokal von unserem Server geladen; es findet
                keine Verbindung zu Google statt. Beim Seitenaufruf wird ein
                technisches Skript von apps.abacus.ai geladen; dabei wird Ihre
                IP-Adresse an den Hoster übermittelt (Art. 6 Abs. 1 lit. f
                DSGVO).
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              8. Ihre Rechte
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
                (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung
                (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art.
                21 DSGVO). Eine erteilte Einwilligung können Sie jederzeit
                widerrufen. Wenden Sie sich dafür an die oben genannte Adresse.
              </p>
            </div>
          </div>
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              9. Beschwerderecht
            </h2>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              <p>
                Sie können sich bei einer Datenschutz-Aufsichtsbehörde
                beschweren. Für uns zuständig ist: Berliner Beauftragte für
                Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555
                Berlin.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
