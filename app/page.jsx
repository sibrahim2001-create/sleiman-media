import { Info } from "lucide-react";
import { NavHeader } from "@/components/layout/NavHeader";
import { Hero } from "@/components/home/Hero";
import { ProcessFlow } from "@/components/home/ProcessFlow";
import { SystemsShowcase } from "@/components/home/SystemsShowcase";
import { ProcessAnalysis } from "@/components/home/ProcessAnalysis";
import { AnfrageExample } from "@/components/home/AnfrageExample";
import { ControlPrivacy } from "@/components/home/ControlPrivacy";
import { Founder } from "@/components/home/Founder";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: "Sleiman Systems – KI-Systemhaus für KMU und Handwerksbetriebe",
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
  alternates: { canonical: "https://sleiman-systems.de" },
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

export default function Startseite() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050B14]">
      <NavHeader />
      <Hero />
      <ProcessFlow />
      <SystemsShowcase />
      <ProcessAnalysis />
      <AnfrageExample />
      <ControlPrivacy />
      <Founder />
      <Faq />
      <FinalCta />
      <section className="border-t border-border/60 bg-[#050B14] py-10">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-start gap-3 rounded-xl bg-white/[0.03] p-5 ring-1 ring-white/5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280]" />
            <p className="text-xs leading-relaxed text-[#6B7280]">
              Alle Berechnungen und Planungen sind Schätzwerte und dienen
              ausschließlich der Orientierung. Die tatsächlichen Ergebnisse
              können je nach Betrieb, Prozessstruktur und Nutzung abweichen.
              Sleiman Systems übernimmt keine Garantie für bestimmte
              Einsparungen oder Ergebnisse. Die dargestellten Beispiele sind
              fiktiv und dienen der Veranschaulichung.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
