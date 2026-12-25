import { Suspense } from "react";
import { WizardV3 } from "@/components/analyse/WizardV3";

export const metadata = {
  title: "Kostenlose Prozessanalyse – Sleiman Systems",
  description:
    "Finden Sie in rund 2 Minuten Ihren größten Engpass, sehen Sie Aufwand und Umsatzpotenzial in Zahlen und erhalten Sie eine passende Systemempfehlung – mit nachvollziehbarer Bewertung.",
  keywords: [
    "KI-Systemhaus KMU",
    "KI-Systeme Handwerk",
    "Kommunikationssystem",
    "Auftragssystem",
    "Prozessanalyse KMU",
    "Digitalisierung Handwerk",
  ],
  alternates: { canonical: "https://sleiman-systems.de/analyse" },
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

export default function AnalyseSeite() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#050B14]" />}>
      <WizardV3 />
    </Suspense>
  );
}
