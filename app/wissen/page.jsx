import { NavHeader } from "@/components/layout/NavHeader";
import { WissenView } from "@/components/wissen/WissenView";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/wissen.json";

export const metadata = {
  title:
    "KI-Systeme für KMU und Handwerksbetriebe – Fragen & Antworten | Sleiman Systems",
  description:
    "Klare Antworten rund um KI-Systeme für KMU und Handwerksbetriebe: Was ein System leistet, wie die Prozessanalyse funktioniert, was es kostet und wo die Grenzen liegen. KI bereitet vor, der Mensch gibt frei.",
  keywords: [
    "KI-System Handwerk",
    "KI-Systeme Handwerksbetriebe",
    "was kostet ein KI-System",
    "Prozessanalyse Handwerk",
    "KI für Handwerksbetriebe",
    "Automatisierung Handwerk",
  ],
  alternates: { canonical: "https://sleiman-systems.de/wissen" },
  openGraph: {
    title:
      "KI-Systeme für KMU und Handwerksbetriebe – Fragen & Antworten | Sleiman Systems",
    description:
      "Klare Antworten rund um KI-Systeme für KMU und Handwerksbetriebe: Was ein System leistet, wie die Prozessanalyse funktioniert, was es kostet und wo die Grenzen liegen. KI bereitet vor, der Mensch gibt frei.",
    url: "https://sleiman-systems.de/wissen",
    siteName: "Sleiman Systems",
    locale: "de_DE",
    images: [
      {
        url: "https://sleiman-systems.de/og-image.png",
        width: 1200,
        height: 630,
        alt: "KI-Systeme für KMU und Handwerksbetriebe – Fragen & Antworten | Sleiman Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "KI-Systeme für KMU und Handwerksbetriebe – Fragen & Antworten | Sleiman Systems",
    description:
      "Klare Antworten rund um KI-Systeme für KMU und Handwerksbetriebe: Was ein System leistet, wie die Prozessanalyse funktioniert, was es kostet und wo die Grenzen liegen. KI bereitet vor, der Mensch gibt frei.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function WissenSeite() {
  return (
    <>
      <NavHeader />
      <main className="min-h-screen bg-[#050B14]">
        <JsonLd data={schema[0]} />
        <JsonLd data={schema[1]} />
        <JsonLd data={schema[2]} />
        <WissenView />
      </main>
      <Footer />
    </>
  );
}
