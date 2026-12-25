import { NavHeader } from "@/components/layout/NavHeader";
import { LandingView } from "@/components/landing/LandingView";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/auftragssystem.json";
import { data } from "@/content/landing/auftragssystem";

export const metadata = {
  title: "Auftragssystem – Angebote schneller vorbereiten | Sleiman Systems",
  description:
    "Das Auftragssystem bündelt vorhandene Angaben zu einem strukturierten Angebotsentwurf mit Positionen und offenen Punkten. Preisgestaltung und Freigabe bleiben beim Betrieb.",
  keywords: [
    "Auftragssystem",
    "Angebote schneller erstellen Handwerk",
    "Angebotsvorbereitung KI",
    "Angebotserstellung Handwerksbetrieb",
  ],
  alternates: { canonical: "https://sleiman-systems.de/auftragssystem" },
  openGraph: {
    title: "Auftragssystem – Angebote schneller vorbereiten | Sleiman Systems",
    description:
      "Das Auftragssystem bündelt vorhandene Angaben zu einem strukturierten Angebotsentwurf mit Positionen und offenen Punkten. Preisgestaltung und Freigabe bleiben beim Betrieb.",
    url: "https://sleiman-systems.de/auftragssystem",
    siteName: "Sleiman Systems",
    locale: "de_DE",
    images: [
      {
        url: "https://sleiman-systems.de/og-image.png",
        width: 1200,
        height: 630,
        alt: "Auftragssystem – Angebote schneller vorbereiten | Sleiman Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Auftragssystem – Angebote schneller vorbereiten | Sleiman Systems",
    description:
      "Das Auftragssystem bündelt vorhandene Angaben zu einem strukturierten Angebotsentwurf mit Positionen und offenen Punkten. Preisgestaltung und Freigabe bleiben beim Betrieb.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function AuftragssystemSeite() {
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
