import { NavHeader } from "@/components/layout/NavHeader";
import { LandingView } from "@/components/landing/LandingView";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/nachverfolgungssystem.json";
import { data } from "@/content/landing/nachverfolgungssystem";

export const metadata = {
  title:
    "Nachverfolgungssystem – Angebote automatisch nachverfolgen | Sleiman Systems",
  description:
    "Das Nachverfolgungssystem behält offene Angebote im Blick, schlägt zum richtigen Zeitpunkt eine Nachfass-Aktion vor und bereitet die Nachricht vor. Versendet wird erst nach Ihrer Freigabe.",
  keywords: [
    "Nachverfolgungssystem",
    "Angebote nachfassen",
    "Angebotsnachverfolgung Handwerk",
    "Nachfassen automatisieren Handwerksbetrieb",
  ],
  alternates: { canonical: "https://sleiman-systems.de/nachverfolgungssystem" },
  openGraph: {
    title:
      "Nachverfolgungssystem – Angebote automatisch nachverfolgen | Sleiman Systems",
    description:
      "Das Nachverfolgungssystem behält offene Angebote im Blick, schlägt zum richtigen Zeitpunkt eine Nachfass-Aktion vor und bereitet die Nachricht vor. Versendet wird erst nach Ihrer Freigabe.",
    url: "https://sleiman-systems.de/nachverfolgungssystem",
    siteName: "Sleiman Systems",
    locale: "de_DE",
    images: [
      {
        url: "https://sleiman-systems.de/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nachverfolgungssystem – Angebote automatisch nachverfolgen | Sleiman Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Nachverfolgungssystem – Angebote automatisch nachverfolgen | Sleiman Systems",
    description:
      "Das Nachverfolgungssystem behält offene Angebote im Blick, schlägt zum richtigen Zeitpunkt eine Nachfass-Aktion vor und bereitet die Nachricht vor. Versendet wird erst nach Ihrer Freigabe.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function NachverfolgungssystemSeite() {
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
