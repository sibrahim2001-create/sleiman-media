import { findeFrage } from "@/lib/analyse/ablauf";

// Der Zwischenstand steckt vollständig im Link (#stand=…). Der Teil nach dem
// Rautezeichen wird vom Browser nicht an den Server übertragen. Kontaktdaten
// werden bewusst nicht aufgenommen.
const PRAEFIX = "#stand=";
const PHASEN = ["intro", "questions", "result"];
const GEWERKE = [
  "",
  "elektro",
  "shk",
  "gebaeudetechnik",
  "maler",
  "tischler",
  "gebaeudereinigung",
  "anderes",
];

function kodiere(text) {
  const zeichen = Array.from(new TextEncoder().encode(text), (byte) =>
    String.fromCharCode(byte),
  );
  return btoa(zeichen.join(""))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function dekodiere(text) {
  const binaer = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(
    Uint8Array.from(binaer, (zeichen) => zeichen.charCodeAt(0)),
  );
}

export function erzeugeStandLink(origin, daten, phase) {
  const stand = {
    v3Answers: daten.v3Answers ?? {},
    gewerk: daten.gewerk ?? "",
    phase,
  };
  return `${origin}/analyse${PRAEFIX}${kodiere(JSON.stringify(stand))}`;
}

export function leseStandAusAdresse(hash) {
  if (!hash?.startsWith(PRAEFIX)) {
    return null;
  }
  try {
    const stand = JSON.parse(dekodiere(hash.slice(PRAEFIX.length)));
    const v3Answers = {};
    for (const [id, wert] of Object.entries(stand.v3Answers ?? {})) {
      if (
        typeof wert === "string" &&
        findeFrage(id.replace(/__andersText$/, ""))
      ) {
        v3Answers[id] = wert;
      }
    }
    return {
      data: {
        v3Answers,
        gewerk: GEWERKE.includes(stand.gewerk) ? stand.gewerk : "",
      },
      phase: PHASEN.includes(stand.phase) ? stand.phase : "intro",
    };
  } catch {
    return null;
  }
}
