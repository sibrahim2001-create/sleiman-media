import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CirclePlay,
  ShieldCheck,
} from "lucide-react";
import { NavHeader } from "@/components/layout/NavHeader";
import { AnfrageAgentDemo } from "@/components/demo/AnfrageAgentDemo";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Kommunikationssystem – Live-Demo | Sleiman Systems",
  description:
    "Erleben Sie, wie aus einer unstrukturierten Kundenanfrage ein bearbeitbarer Vorgang mit fehlenden Angaben, Priorität und vorbereitetem nächsten Schritt entsteht – interaktive Demo des Kommunikationssystems.",
  keywords: [
    "KI-Systemhaus KMU",
    "KI-Systeme Handwerk",
    "Kommunikationssystem",
    "Auftragssystem",
    "Prozessanalyse KMU",
    "Digitalisierung Handwerk",
  ],
  alternates: { canonical: "https://sleiman-systems.de/anfrage-agent-demo" },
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

export default function AnfrageAgentDemoSeite() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050B14]">
      <NavHeader />
      <section className="relative pt-28 sm:pt-36">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(30,136,255,0.12),transparent)]"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary ring-1 ring-primary/20">
            <CirclePlay className="h-3.5 w-3.5" />
            Interaktive Live-Demo
          </span>
          <h1 className="mt-5 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-5xl">
            Das <span className="text-primary">Kommunikationssystem</span> in
            Aktion
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Aus einer unstrukturierten Kundenanfrage wird ein sauber
            strukturierter, bearbeitbarer Vorgang – mit erkannten fehlenden
            Angaben, eingeschätzter Priorität und einem vorbereiteten nächsten
            Schritt. Alles bleibt bearbeitbar und wird erst nach menschlicher
            Freigabe weiterverarbeitet.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
              KI bereitet vor · Mensch gibt frei
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
              Keine Nachricht wird in der Demo versendet
            </span>
          </div>
        </div>
      </section>
      <section className="relative py-14 sm:py-16">
        <AnfrageAgentDemo />
      </section>
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F3A]/60 p-8 ring-1 ring-primary/15 sm:p-14">
            <div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 blur-[100px]"
              aria-hidden
            />
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Welches System passt zu Ihrem Betrieb?
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
                Das Kommunikationssystem ist nur ein Beispiel. Die kostenlose
                Prozessanalyse untersucht Ihre bestehenden Abläufe und zeigt,
                welches System bei Ihnen tatsächlich den größten
                wirtschaftlichen Nutzen bieten kann.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/analyse"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-semibold text-white shadow-[0_0_45px_-12px_rgba(30,136,255,0.8)] transition-all hover:bg-[#3b97ff]"
                >
                  Kostenlose Prozessanalyse starten
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/#kontakt"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold text-[#CBD5E1] ring-1 ring-white/10 transition-colors hover:text-white hover:ring-primary/30"
                >
                  <CalendarClock className="h-4 w-4" />
                  Unverbindliches Auswertungsgespräch buchen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
