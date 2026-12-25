import { Suspense } from "react";
import { Analytics } from "@/components/layout/Analytics";
import { ChunkLoadErrorHandler } from "@/components/layout/ChunkLoadErrorHandler";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import schema from "@/content/schema/organisation.json";
import "./fonts.css";
import "./globals.css";

// Titel, Beschreibung, Canonical und OpenGraph stehen je Seite in page.jsx.
export const metadata = {
  metadataBase: new URL("https://sleiman-systems.de"),
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const VORGELADENE_SCHRIFTEN = [
  "/fonts/dm-sans-latin.woff2",
  "/fonts/plus-jakarta-sans-latin.woff2",
  "/fonts/jetbrains-mono-latin.woff2",
];

export default function RootLayout({ children }) {
  return (
    <html
      lang="de"
      className="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {VORGELADENE_SCHRIFTEN.map((href) => (
          <link
            key={href}
            rel="preload"
            href={href}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          {schema.map((eintrag) => (
            <JsonLd key={eintrag["@type"]} data={eintrag} />
          ))}
          <Suspense>
            <Analytics />
          </Suspense>
          <CookieConsent />
          <ChunkLoadErrorHandler />
        </ThemeProvider>
      </body>
    </html>
  );
}
