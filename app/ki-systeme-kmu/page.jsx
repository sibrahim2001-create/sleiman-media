import { NavHeader } from "@/components/layout/NavHeader";
import { LandingView } from "@/components/landing/LandingView";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/ki-systeme-kmu.json";
import { data } from "@/content/landing/ki-systeme-kmu";

export const metadata = {
  title: "KI-Systeme für KMU und Handwerksbetriebe | Sleiman Systems",
  description:
    "Sleiman Systems entwickelt KI-Systeme speziell für KMU und Handwerksbetriebe: Sie bereiten Anfragen, Angebote, Nachfassen und Dokumentation vor – Fachentscheidungen und Freigaben bleiben im Betrieb.",
  keywords: [
    "KI-Systeme KMU",
    "KI Handwerksbetrieb",
    "KI-Systemhaus KMU",
    "Digitalisierung KMU",
    "Bürozeit sparen Handwerk",
    "Automatisierung Handwerk",
  ],
  alternates: { canonical: "https://sleiman-systems.de/ki-systeme-kmu" },
  openGraph: {
    title: "KI-Systeme für KMU und Handwerksbetriebe | Sleiman Systems",
    description:
      "Sleiman Systems entwickelt KI-Systeme speziell für KMU und Handwerksbetriebe: Sie bereiten Anfragen, Angebote, Nachfassen und Dokumentation vor – Fachentscheidungen und Freigaben bleiben im Betrieb.",
    url: "https://sleiman-systems.de/ki-systeme-kmu",
    siteName: "Sleiman Systems",
    locale: "de_DE",
    images: [
      {
        url: "https://sleiman-systems.de/og-image.png",
        width: 1200,
        height: 630,
        alt: "KI-Systeme für KMU und Handwerksbetriebe | Sleiman Systems",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KI-Systeme für KMU und Handwerksbetriebe | Sleiman Systems",
    description:
      "Sleiman Systems entwickelt KI-Systeme speziell für KMU und Handwerksbetriebe: Sie bereiten Anfragen, Angebote, Nachfassen und Dokumentation vor – Fachentscheidungen und Freigaben bleiben im Betrieb.",
    images: ["https://sleiman-systems.de/og-image.png"],
  },
};

export default function KiSystemeKmuSeite() {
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
