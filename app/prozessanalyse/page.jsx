import { NavHeader } from "@/components/layout/NavHeader";
import { LandingView } from "@/components/landing/LandingView";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/prozessanalyse.json";
import { data } from "@/content/landing/prozessanalyse";

export const metadata = {
  title: "Kostenlose Prozessanalyse für Handwerksbetriebe | Sleiman Systems",
  description:
    "Die kostenlose Prozessanalyse ermittelt in wenigen Minuten den größten Engpass je Bereich, schätzt konservativ das Entlastungspotenzial und empfiehlt höchstens einen primären und ein ergänzendes System – inklusive Pilotprojekt.",
  keywords: [
    "Prozessanalyse Handwerk",
    "kostenlose Prozessanalyse",
    "wo lohnt sich KI im Betrieb",
    "Engpassanalyse Handwerksbetrieb",
    "Digitalisierung Handwerk Analyse",
  ],
  alternates: { canonical: "https://sleiman-systems.de/prozessanalyse" },
  openGraph: {
    title: "Kostenlose Prozessanalyse für Handwerksbetriebe | Sleiman Systems",
    description:
      "Die kostenlose Prozessanalyse ermittelt in wenigen Minuten den größten Engpass je Bereich, schätzt konservativ das Entlastungspotenzial und empfiehlt höchstens einen primären und ein ergänzendes System – inklusive Pilotprojekt.",
    url: "https://sleiman-systems.de/prozessanalyse",
    siteName: "Sleiman Systems",
    locale: "de_DE",
    images: [
      {
        url: "https://sleiman-systems.de/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kostenlose Prozessanalyse für Handwerksbetriebe | Sleiman Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kostenlose Prozessanalyse für Handwerksbetriebe | Sleiman Systems",
    description:
      "Die kostenlose Prozessanalyse ermittelt in wenigen Minuten den größten Engpass je Bereich, schätzt konservativ das Entlastungspotenzial und empfiehlt höchstens einen primären und ein ergänzendes System – inklusive Pilotprojekt.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function ProzessanalyseSeite() {
  return (
    <>
      <NavHeader />
      <main className="min-h-screen bg-[#050B14]">
        <JsonLd data={schema[0]} />
        <JsonLd data={schema[1]} />
        <JsonLd data={schema[2]} />
        <LandingView data={data} />
      </main>
      <Footer />
    </>
  );
}
