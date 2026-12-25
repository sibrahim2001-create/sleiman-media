import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Impressum – Sleiman Systems",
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
  alternates: { canonical: "https://sleiman-systems.de/impressum" },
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

export default function ImpressumSeite() {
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
          Impressum
        </h1>
        <div className="mt-8 space-y-6">
          <div className="rounded-xl bg-[#0B1F3A]/50 p-6 ring-1 ring-white/5">
            <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
              Angaben gemäß § 5 DDG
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
              <p>
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a
                Umsatzsteuergesetz: DE453869901
              </p>
              <p>
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Ibrahim
                Sleiman, Weserstraße 39, 12045 Berlin
              </p>
              <p>
                Verbraucherstreitbeilegung: Wir sind nicht bereit und nicht
                verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
