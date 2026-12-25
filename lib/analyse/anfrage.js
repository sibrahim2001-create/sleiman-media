import {
  antwortenVon,
  fragenListe,
  istBeantwortet,
  parseAuswahl,
} from "@/lib/analyse/ablauf";
import { berechneAnalyse } from "@/lib/analyse/berechnung";

export const EMAIL_MUSTER = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const KONTAKT_HINWEIS =
  "Bitte schreiben Sie uns an kontakt@sleiman-systems.de oder rufen Sie an: +49 176 20440657.";

export const MELDUNGEN = {
  nichtEingerichtet: `Der Online-Versand ist derzeit noch nicht eingerichtet. Ihre Angaben wurden nicht gesendet. ${KONTAKT_HINWEIS}`,
  fehlgeschlagen: `Ihre Anfrage konnte gerade nicht zugestellt werden. ${KONTAKT_HINWEIS}`,
};

// Nur beim statischen Export gesetzt (siehe next.config.mjs). Dann gibt es
// keine Serverroute und der Browser sendet direkt an FORM_ENDPOINT.
const STATISCHER_EXPORT = process.env.STATISCHER_EXPORT === "1";
const DIREKTES_ZIEL = process.env.OEFFENTLICHES_FORMULARZIEL;

function antwortAlsText(frage, antworten) {
  const auswahl = frage.options
    ? parseAuswahl(antworten[frage.id]).map(
        (wert) => frage.options.find((o) => o.value === wert)?.label ?? wert,
      )
    : [antworten[frage.id]];
  const freitext = antworten[`${frage.id}__andersText`];
  const text = auswahl.join(", ") + (freitext ? ` (${freitext})` : "");
  return text.trim() || "keine Angabe";
}

export function erstelleAnfrage(daten, kontakt, einwilligung) {
  const antworten = antwortenVon(daten);
  const empfehlung = berechneAnalyse(daten).primaer;
  const zusammenfassung = fragenListe(daten)
    .filter((frage) => !frage.showIf || frage.showIf(antworten))
    .filter((frage) => istBeantwortet(frage, antworten))
    .map((frage) => `${frage.text}\n→ ${antwortAlsText(frage, antworten)}`)
    .join("\n\n");
  return {
    email: kontakt.email.trim(),
    firmenname: kontakt.firmenname.trim(),
    ansprechpartner: kontakt.ansprechpartner.trim(),
    telefon: kontakt.telefon.trim(),
    einwilligung,
    gewerk: daten.gewerk,
    engpass: empfehlung?.area.label ?? "",
    empfohlenesSystem: empfehlung?.area.system ?? "",
    zusammenfassung,
    antworten,
    quelle: "Prozessanalyse /analyse",
    zeitpunkt: new Date().toISOString(),
  };
}

// Löst nur dann erfolgreich auf, wenn der Empfänger die Anfrage angenommen hat.
export async function sendeAnfrage(anfrage) {
  const ziel = STATISCHER_EXPORT ? DIREKTES_ZIEL : "/api/analyse";
  if (!ziel) {
    throw new Error(MELDUNGEN.nichtEingerichtet);
  }
  let antwort;
  try {
    antwort = await fetch(ziel, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(anfrage),
    });
  } catch {
    throw new Error(MELDUNGEN.fehlgeschlagen);
  }
  if (!antwort.ok) {
    const inhalt = STATISCHER_EXPORT
      ? null
      : await antwort.json().catch(() => null);
    throw new Error(inhalt?.meldung || MELDUNGEN.fehlgeschlagen);
  }
}
