const statischerExport = process.env.STATISCHER_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = statischerExport
  ? {
      output: "export",
      // *.server.js bleibt außen vor: Ohne Server gibt es keine API-Route.
      pageExtensions: ["jsx", "js"],
      env: {
        STATISCHER_EXPORT: "1",
        // Achtung: steht damit öffentlich lesbar im ausgelieferten JavaScript.
        OEFFENTLICHES_FORMULARZIEL: process.env.FORM_ENDPOINT ?? "",
      },
    }
  : {
      pageExtensions: ["server.js", "jsx", "js"],
    };

nextConfig.poweredByHeader = false;
nextConfig.turbopack = { root: import.meta.dirname };
// "next dev" soll keine AGENTS.md im Projekt anlegen.
nextConfig.agentRules = false;

export default nextConfig;
