import { NavHeader } from "@/components/layout/NavHeader";
import { LandingView } from "@/components/landing/LandingView";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/kommunikationssystem.json";
import { data } from "@/content/landing/kommunikationssystem";

export const metadata = {
  title:
    "Kommunikationssystem – Kundenanfragen automatisch strukturieren | Sleiman Systems",
  description:
    "Das Kommunikationssystem erfasst Kundenanfragen kanalübergreifend, strukturiert sie zu einem bearbeitbaren Vorgang, erkennt fehlende Angaben und bereitet den nächsten Schritt vor. Freigabe bleibt beim Menschen.",
  keywords: [
    "Kommunikationssystem",
    "Kundenanfragen automatisch bearbeiten",
    "KI System Handwerk",
    "Anfragen strukturieren Handwerksbetrieb",
    "Anfragebearbeitung Handwerk",
  ],
  alternates: { canonical: "https://sleiman-systems.de/kommunikationssystem" },
  openGraph: {
    title:
      "Kommunikationssystem – Kundenanfragen automatisch strukturieren | Sleiman Systems",
    description:
      "Das Kommunikationssystem erfasst Kundenanfragen kanalübergreifend, strukturiert sie zu einem bearbeitbaren Vorgang, erkennt fehlende Angaben und bereitet den nächsten Schritt vor. Freigabe bleibt beim Menschen.",
    url: "https://sleiman-systems.de/kommunikationssystem",
    siteName: "Sleiman Systems",
    locale: "de_DE",
    images: [
      {
        url: "https://sleiman-systems.de/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kommunikationssystem – Kundenanfragen automatisch strukturieren | Sleiman Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kommunikationssystem – Kundenanfragen automatisch strukturieren | Sleiman Systems",
    description:
      "Das Kommunikationssystem erfasst Kundenanfragen kanalübergreifend, strukturiert sie zu einem bearbeitbaren Vorgang, erkennt fehlende Angaben und bereitet den nächsten Schritt vor. Freigabe bleibt beim Menschen.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function KommunikationssystemSeite() {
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
