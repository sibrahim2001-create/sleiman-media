// Lokale Reichweitenmessung: Ereignisse landen in window.dataLayer und gehen
// an gtag, falls es eingebunden ist. Von sich aus wird nichts übertragen.
const ATTRIBUTION_KEY = "sleiman_attribution_v1";

const QUELLE_GEMELDET_KEY = "sleiman_source_fired_v1";

const SUCHMASCHINEN = [
  "google.",
  "bing.",
  "duckduckgo.",
  "ecosia.",
  "yahoo.",
  "startpage.",
];

const KI_QUELLEN = [
  "chatgpt.com",
  "chat.openai.com",
  "perplexity.ai",
  "gemini.google",
  "copilot.microsoft",
  "claude.ai",
];

const enthaeltEine = (liste, text) => liste.some((item) => text.includes(item));

function ohneLeereWerte(daten) {
  return Object.fromEntries(
    Object.entries(daten).filter(([, wert]) => wert !== undefined && wert !== ""),
  );
}

function leseAttribution() {
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY));
  } catch {
    return null;
  }
}

function hostname(adresse) {
  try {
    return new URL(adresse).hostname.toLowerCase();
  } catch {
    return "";
  }
}

// Merkt sich für die Sitzung, woher der erste Besuch kam.
function ermittleAttribution(pathname) {
  const vorhanden = leseAttribution();
  if (vorhanden) {
    return vorhanden;
  }
  const parameter = new URLSearchParams(window.location.search);
  const utmQuelle = parameter.get("utm_source") || "";
  const referrer = hostname(document.referrer);
  const vonKi = enthaeltEine(KI_QUELLEN, referrer);
  const source = utmQuelle || referrer || "direct";
  let medium = parameter.get("utm_medium") || "";
  if (!medium) {
    if (!utmQuelle && !vonKi && enthaeltEine(SUCHMASCHINEN, referrer)) {
      medium = "organic";
    } else {
      medium = source === "direct" ? "none" : "referral";
    }
  }
  const attribution = {
    source,
    medium,
    campaign: parameter.get("utm_campaign") || undefined,
    landingPage: pathname,
    referrer,
    aiReferral: vonKi || enthaeltEine(KI_QUELLEN, utmQuelle.toLowerCase()),
  };
  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {}
  return attribution;
}

export function trackEvent(name, daten = {}) {
  const attribution = leseAttribution();
  const werte = ohneLeereWerte({
    ...daten,
    source: attribution?.source,
    medium: attribution?.medium,
    landing_page: daten.landing_page || attribution?.landingPage,
  });
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...werte });
  if (typeof window.gtag === "function") {
    window.gtag("event", name, werte);
  }
}

export function trackPageView(pathname) {
  const { source, medium, aiReferral } = ermittleAttribution(pathname);
  trackEvent("page_view", { page: pathname });

  try {
    if (sessionStorage.getItem(QUELLE_GEMELDET_KEY) === "1") {
      return;
    }
    sessionStorage.setItem(QUELLE_GEMELDET_KEY, "1");
  } catch {}
  const daten = { source, landing_page: pathname };
  if (aiReferral) {
    if (enthaeltEine(["chatgpt", "openai"], source)) {
      trackEvent("chatgpt_referral", daten);
    }
    trackEvent("ai_referral", daten);
  } else if (medium === "organic") {
    trackEvent("organic_search_visit", daten);
  }
}

export function trackCtaClick(seite, position) {
  trackEvent("cta_prozessanalyse_click", {
    landing_page: seite,
    position,
  });
}

export function trackTerminbuchung(seite) {
  trackEvent("termin_buchung", {
    landing_page: seite,
  });
}

export function trackConversion(name, seite) {
  trackEvent("conversion", {
    conversion_name: name,
    landing_page: seite,
  });
}
